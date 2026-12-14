(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function r(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=r(i);fetch(i.href,o)}})();const K=(function(){if(typeof globalThis<"u")return globalThis;if(typeof global<"u")return global;if(typeof self<"u")return self;if(typeof window<"u")return window;try{return new Function("return this")()}catch{return{}}})();K.trustedTypes===void 0&&(K.trustedTypes={createPolicy:(t,e)=>e});const fn={configurable:!1,enumerable:!1,writable:!1};K.FAST===void 0&&Reflect.defineProperty(K,"FAST",Object.assign({value:Object.create(null)},fn));const Ot=K.FAST;if(Ot.getById===void 0){const t=Object.create(null);Reflect.defineProperty(Ot,"getById",Object.assign({value(e,r){let n=t[e];return n===void 0&&(n=r?t[e]=r():null),n}},fn))}const At=Object.freeze([]);function pn(){const t=new WeakMap;return function(e){let r=t.get(e);if(r===void 0){let n=Reflect.getPrototypeOf(e);for(;r===void 0&&n!==null;)r=t.get(n),n=Reflect.getPrototypeOf(n);r=r===void 0?[]:r.slice(0),t.set(e,r)}return r}}const qe=K.FAST.getById(1,()=>{const t=[],e=[];function r(){if(e.length)throw e.shift()}function n(s){try{s.call()}catch(a){e.push(a),setTimeout(r,0)}}function i(){let a=0;for(;a<t.length;)if(n(t[a]),a++,a>1024){for(let u=0,c=t.length-a;u<c;u++)t[u]=t[u+a];t.length-=a,a=0}t.length=0}function o(s){t.length<1&&K.requestAnimationFrame(i),t.push(s)}return Object.freeze({enqueue:o,process:i})}),gn=K.trustedTypes.createPolicy("fast-html",{createHTML:t=>t});let We=gn;const Pt=`fast-${Math.random().toString(36).substring(2,8)}`,vn=`${Pt}{`,fr=`}${Pt}`,m=Object.freeze({supportsAdoptedStyleSheets:Array.isArray(document.adoptedStyleSheets)&&"replace"in CSSStyleSheet.prototype,setHTMLPolicy(t){if(We!==gn)throw new Error("The HTML policy can only be set once.");We=t},createHTML(t){return We.createHTML(t)},isMarker(t){return t&&t.nodeType===8&&t.data.startsWith(Pt)},extractDirectiveIndexFromMarker(t){return parseInt(t.data.replace(`${Pt}:`,""))},createInterpolationPlaceholder(t){return`${vn}${t}${fr}`},createCustomAttributePlaceholder(t,e){return`${t}="${this.createInterpolationPlaceholder(e)}"`},createBlockPlaceholder(t){return`<!--${Pt}:${t}-->`},queueUpdate:qe.enqueue,processUpdates:qe.process,nextUpdate(){return new Promise(qe.enqueue)},setAttribute(t,e,r){r==null?t.removeAttribute(e):t.setAttribute(e,r)},setBooleanAttribute(t,e,r){r?t.setAttribute(e,""):t.removeAttribute(e)},removeChildNodes(t){for(let e=t.firstChild;e!==null;e=t.firstChild)t.removeChild(e)},createTemplateWalker(t){return document.createTreeWalker(t,133,null,!1)}});class lr{constructor(e,r){this.sub1=void 0,this.sub2=void 0,this.spillover=void 0,this.source=e,this.sub1=r}has(e){return this.spillover===void 0?this.sub1===e||this.sub2===e:this.spillover.indexOf(e)!==-1}subscribe(e){const r=this.spillover;if(r===void 0){if(this.has(e))return;if(this.sub1===void 0){this.sub1=e;return}if(this.sub2===void 0){this.sub2=e;return}this.spillover=[this.sub1,this.sub2,e],this.sub1=void 0,this.sub2=void 0}else r.indexOf(e)===-1&&r.push(e)}unsubscribe(e){const r=this.spillover;if(r===void 0)this.sub1===e?this.sub1=void 0:this.sub2===e&&(this.sub2=void 0);else{const n=r.indexOf(e);n!==-1&&r.splice(n,1)}}notify(e){const r=this.spillover,n=this.source;if(r===void 0){const i=this.sub1,o=this.sub2;i!==void 0&&i.handleChange(n,e),o!==void 0&&o.handleChange(n,e)}else for(let i=0,o=r.length;i<o;++i)r[i].handleChange(n,e)}}class bn{constructor(e){this.subscribers={},this.sourceSubscribers=null,this.source=e}notify(e){var r;const n=this.subscribers[e];n!==void 0&&n.notify(e),(r=this.sourceSubscribers)===null||r===void 0||r.notify(e)}subscribe(e,r){var n;if(r){let i=this.subscribers[r];i===void 0&&(this.subscribers[r]=i=new lr(this.source)),i.subscribe(e)}else this.sourceSubscribers=(n=this.sourceSubscribers)!==null&&n!==void 0?n:new lr(this.source),this.sourceSubscribers.subscribe(e)}unsubscribe(e,r){var n;if(r){const i=this.subscribers[r];i!==void 0&&i.unsubscribe(e)}else(n=this.sourceSubscribers)===null||n===void 0||n.unsubscribe(e)}}const k=Ot.getById(2,()=>{const t=/(:|&&|\|\||if)/,e=new WeakMap,r=m.queueUpdate;let n,i=c=>{throw new Error("Must call enableArrayObservation before observing arrays.")};function o(c){let d=c.$fastController||e.get(c);return d===void 0&&(Array.isArray(c)?d=i(c):e.set(c,d=new bn(c))),d}const s=pn();class a{constructor(d){this.name=d,this.field=`_${d}`,this.callback=`${d}Changed`}getValue(d){return n!==void 0&&n.watch(d,this.name),d[this.field]}setValue(d,g){const y=this.field,F=d[y];if(F!==g){d[y]=g;const w=d[this.callback];typeof w=="function"&&w.call(d,F,g),o(d).notify(this.name)}}}class u extends lr{constructor(d,g,y=!1){super(d,g),this.binding=d,this.isVolatileBinding=y,this.needsRefresh=!0,this.needsQueue=!0,this.first=this,this.last=null,this.propertySource=void 0,this.propertyName=void 0,this.notifier=void 0,this.next=void 0}observe(d,g){this.needsRefresh&&this.last!==null&&this.disconnect();const y=n;n=this.needsRefresh?this:void 0,this.needsRefresh=this.isVolatileBinding;const F=this.binding(d,g);return n=y,F}disconnect(){if(this.last!==null){let d=this.first;for(;d!==void 0;)d.notifier.unsubscribe(this,d.propertyName),d=d.next;this.last=null,this.needsRefresh=this.needsQueue=!0}}watch(d,g){const y=this.last,F=o(d),w=y===null?this.first:{};if(w.propertySource=d,w.propertyName=g,w.notifier=F,F.subscribe(this,g),y!==null){if(!this.needsRefresh){let C;n=void 0,C=y.propertySource[y.propertyName],n=this,d===C&&(this.needsRefresh=!0)}y.next=w}this.last=w}handleChange(){this.needsQueue&&(this.needsQueue=!1,r(this))}call(){this.last!==null&&(this.needsQueue=!0,this.notify(this))}records(){let d=this.first;return{next:()=>{const g=d;return g===void 0?{value:void 0,done:!0}:(d=d.next,{value:g,done:!1})},[Symbol.iterator]:function(){return this}}}}return Object.freeze({setArrayObserverFactory(c){i=c},getNotifier:o,track(c,d){n!==void 0&&n.watch(c,d)},trackVolatile(){n!==void 0&&(n.needsRefresh=!0)},notify(c,d){o(c).notify(d)},defineProperty(c,d){typeof d=="string"&&(d=new a(d)),s(c).push(d),Reflect.defineProperty(c,d.name,{enumerable:!0,get:function(){return d.getValue(this)},set:function(g){d.setValue(this,g)}})},getAccessors:s,binding(c,d,g=this.isVolatileBinding(c)){return new u(c,d,g)},isVolatileBinding(c){return t.test(c.toString())}})});function St(t,e){k.defineProperty(t,e)}const Tr=Ot.getById(3,()=>{let t=null;return{get(){return t},set(e){t=e}}});class It{constructor(){this.index=0,this.length=0,this.parent=null,this.parentContext=null}get event(){return Tr.get()}get isEven(){return this.index%2===0}get isOdd(){return this.index%2!==0}get isFirst(){return this.index===0}get isInMiddle(){return!this.isFirst&&!this.isLast}get isLast(){return this.index===this.length-1}static setEvent(e){Tr.set(e)}}k.defineProperty(It.prototype,"index");k.defineProperty(It.prototype,"length");const Bt=Object.seal(new It);class pr{constructor(){this.targetIndex=0}}class yn extends pr{constructor(){super(...arguments),this.createPlaceholder=m.createInterpolationPlaceholder}}class mn extends pr{constructor(e,r,n){super(),this.name=e,this.behavior=r,this.options=n}createPlaceholder(e){return m.createCustomAttributePlaceholder(this.name,e)}createBehavior(e){return new this.behavior(e,this.options)}}function pi(t,e){this.source=t,this.context=e,this.bindingObserver===null&&(this.bindingObserver=k.binding(this.binding,this,this.isBindingVolatile)),this.updateTarget(this.bindingObserver.observe(t,e))}function gi(t,e){this.source=t,this.context=e,this.target.addEventListener(this.targetName,this)}function vi(){this.bindingObserver.disconnect(),this.source=null,this.context=null}function bi(){this.bindingObserver.disconnect(),this.source=null,this.context=null;const t=this.target.$fastView;t!==void 0&&t.isComposed&&(t.unbind(),t.needsBindOnly=!0)}function yi(){this.target.removeEventListener(this.targetName,this),this.source=null,this.context=null}function mi(t){m.setAttribute(this.target,this.targetName,t)}function wi(t){m.setBooleanAttribute(this.target,this.targetName,t)}function Si(t){if(t==null&&(t=""),t.create){this.target.textContent="";let e=this.target.$fastView;e===void 0?e=t.create():this.target.$fastTemplate!==t&&(e.isComposed&&(e.remove(),e.unbind()),e=t.create()),e.isComposed?e.needsBindOnly&&(e.needsBindOnly=!1,e.bind(this.source,this.context)):(e.isComposed=!0,e.bind(this.source,this.context),e.insertBefore(this.target),this.target.$fastView=e,this.target.$fastTemplate=t)}else{const e=this.target.$fastView;e!==void 0&&e.isComposed&&(e.isComposed=!1,e.remove(),e.needsBindOnly?e.needsBindOnly=!1:e.unbind()),this.target.textContent=t}}function $i(t){this.target[this.targetName]=t}function Fi(t){const e=this.classVersions||Object.create(null),r=this.target;let n=this.version||0;if(t!=null&&t.length){const i=t.split(/\s+/);for(let o=0,s=i.length;o<s;++o){const a=i[o];a!==""&&(e[a]=n,r.classList.add(a))}}if(this.classVersions=e,this.version=n+1,n!==0){n-=1;for(const i in e)e[i]===n&&r.classList.remove(i)}}class gr extends yn{constructor(e){super(),this.binding=e,this.bind=pi,this.unbind=vi,this.updateTarget=mi,this.isBindingVolatile=k.isVolatileBinding(this.binding)}get targetName(){return this.originalTargetName}set targetName(e){if(this.originalTargetName=e,e!==void 0)switch(e[0]){case":":if(this.cleanedTargetName=e.substr(1),this.updateTarget=$i,this.cleanedTargetName==="innerHTML"){const r=this.binding;this.binding=(n,i)=>m.createHTML(r(n,i))}break;case"?":this.cleanedTargetName=e.substr(1),this.updateTarget=wi;break;case"@":this.cleanedTargetName=e.substr(1),this.bind=gi,this.unbind=yi;break;default:this.cleanedTargetName=e,e==="class"&&(this.updateTarget=Fi);break}}targetAtContent(){this.updateTarget=Si,this.unbind=bi}createBehavior(e){return new xi(e,this.binding,this.isBindingVolatile,this.bind,this.unbind,this.updateTarget,this.cleanedTargetName)}}class xi{constructor(e,r,n,i,o,s,a){this.source=null,this.context=null,this.bindingObserver=null,this.target=e,this.binding=r,this.isBindingVolatile=n,this.bind=i,this.unbind=o,this.updateTarget=s,this.targetName=a}handleChange(){this.updateTarget(this.bindingObserver.observe(this.source,this.context))}handleEvent(e){It.setEvent(e);const r=this.binding(this.source,this.context);It.setEvent(null),r!==!0&&e.preventDefault()}}let Ge=null;class vr{addFactory(e){e.targetIndex=this.targetIndex,this.behaviorFactories.push(e)}captureContentBinding(e){e.targetAtContent(),this.addFactory(e)}reset(){this.behaviorFactories=[],this.targetIndex=-1}release(){Ge=this}static borrow(e){const r=Ge||new vr;return r.directives=e,r.reset(),Ge=null,r}}function ki(t){if(t.length===1)return t[0];let e;const r=t.length,n=t.map(s=>typeof s=="string"?()=>s:(e=s.targetName||e,s.binding)),i=(s,a)=>{let u="";for(let c=0;c<r;++c)u+=n[c](s,a);return u},o=new gr(i);return o.targetName=e,o}const Di=fr.length;function wn(t,e){const r=e.split(vn);if(r.length===1)return null;const n=[];for(let i=0,o=r.length;i<o;++i){const s=r[i],a=s.indexOf(fr);let u;if(a===-1)u=s;else{const c=parseInt(s.substring(0,a));n.push(t.directives[c]),u=s.substring(a+Di)}u!==""&&n.push(u)}return n}function Lr(t,e,r=!1){const n=e.attributes;for(let i=0,o=n.length;i<o;++i){const s=n[i],a=s.value,u=wn(t,a);let c=null;u===null?r&&(c=new gr(()=>a),c.targetName=s.name):c=ki(u),c!==null&&(e.removeAttributeNode(s),i--,o--,t.addFactory(c))}}function Ri(t,e,r){const n=wn(t,e.textContent);if(n!==null){let i=e;for(let o=0,s=n.length;o<s;++o){const a=n[o],u=o===0?e:i.parentNode.insertBefore(document.createTextNode(""),i.nextSibling);typeof a=="string"?u.textContent=a:(u.textContent=" ",t.captureContentBinding(a)),i=u,t.targetIndex++,u!==e&&r.nextNode()}t.targetIndex--}}function Ci(t,e){const r=t.content;document.adoptNode(r);const n=vr.borrow(e);Lr(n,t,!0);const i=n.behaviorFactories;n.reset();const o=m.createTemplateWalker(r);let s;for(;s=o.nextNode();)switch(n.targetIndex++,s.nodeType){case 1:Lr(n,s);break;case 3:Ri(n,s,o);break;case 8:m.isMarker(s)&&n.addFactory(e[m.extractDirectiveIndexFromMarker(s)])}let a=0;(m.isMarker(r.firstChild)||r.childNodes.length===1&&e.length)&&(r.insertBefore(document.createComment(""),r.firstChild),a=-1);const u=n.behaviorFactories;return n.release(),{fragment:r,viewBehaviorFactories:u,hostBehaviorFactories:i,targetOffset:a}}const _e=document.createRange();class Vi{constructor(e,r){this.fragment=e,this.behaviors=r,this.source=null,this.context=null,this.firstChild=e.firstChild,this.lastChild=e.lastChild}appendTo(e){e.appendChild(this.fragment)}insertBefore(e){if(this.fragment.hasChildNodes())e.parentNode.insertBefore(this.fragment,e);else{const r=this.lastChild;if(e.previousSibling===r)return;const n=e.parentNode;let i=this.firstChild,o;for(;i!==r;)o=i.nextSibling,n.insertBefore(i,e),i=o;n.insertBefore(r,e)}}remove(){const e=this.fragment,r=this.lastChild;let n=this.firstChild,i;for(;n!==r;)i=n.nextSibling,e.appendChild(n),n=i;e.appendChild(r)}dispose(){const e=this.firstChild.parentNode,r=this.lastChild;let n=this.firstChild,i;for(;n!==r;)i=n.nextSibling,e.removeChild(n),n=i;e.removeChild(r);const o=this.behaviors,s=this.source;for(let a=0,u=o.length;a<u;++a)o[a].unbind(s)}bind(e,r){const n=this.behaviors;if(this.source!==e)if(this.source!==null){const i=this.source;this.source=e,this.context=r;for(let o=0,s=n.length;o<s;++o){const a=n[o];a.unbind(i),a.bind(e,r)}}else{this.source=e,this.context=r;for(let i=0,o=n.length;i<o;++i)n[i].bind(e,r)}}unbind(){if(this.source===null)return;const e=this.behaviors,r=this.source;for(let n=0,i=e.length;n<i;++n)e[n].unbind(r);this.source=null}static disposeContiguousBatch(e){if(e.length!==0){_e.setStartBefore(e[0].firstChild),_e.setEndAfter(e[e.length-1].lastChild),_e.deleteContents();for(let r=0,n=e.length;r<n;++r){const i=e[r],o=i.behaviors,s=i.source;for(let a=0,u=o.length;a<u;++a)o[a].unbind(s)}}}}class Ar{constructor(e,r){this.behaviorCount=0,this.hasHostBehaviors=!1,this.fragment=null,this.targetOffset=0,this.viewBehaviorFactories=null,this.hostBehaviorFactories=null,this.html=e,this.directives=r}create(e){if(this.fragment===null){let c;const d=this.html;if(typeof d=="string"){c=document.createElement("template"),c.innerHTML=m.createHTML(d);const y=c.content.firstElementChild;y!==null&&y.tagName==="TEMPLATE"&&(c=y)}else c=d;const g=Ci(c,this.directives);this.fragment=g.fragment,this.viewBehaviorFactories=g.viewBehaviorFactories,this.hostBehaviorFactories=g.hostBehaviorFactories,this.targetOffset=g.targetOffset,this.behaviorCount=this.viewBehaviorFactories.length+this.hostBehaviorFactories.length,this.hasHostBehaviors=this.hostBehaviorFactories.length>0}const r=this.fragment.cloneNode(!0),n=this.viewBehaviorFactories,i=new Array(this.behaviorCount),o=m.createTemplateWalker(r);let s=0,a=this.targetOffset,u=o.nextNode();for(let c=n.length;s<c;++s){const d=n[s],g=d.targetIndex;for(;u!==null;)if(a===g){i[s]=d.createBehavior(u);break}else u=o.nextNode(),a++}if(this.hasHostBehaviors){const c=this.hostBehaviorFactories;for(let d=0,g=c.length;d<g;++d,++s)i[s]=c[d].createBehavior(e)}return new Vi(r,i)}render(e,r,n){typeof r=="string"&&(r=document.getElementById(r)),n===void 0&&(n=r);const i=this.create(n);return i.bind(e,Bt),i.appendTo(r),i}}const Ti=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;function et(t,...e){const r=[];let n="";for(let i=0,o=t.length-1;i<o;++i){const s=t[i];let a=e[i];if(n+=s,a instanceof Ar){const u=a;a=()=>u}if(typeof a=="function"&&(a=new gr(a)),a instanceof yn){const u=Ti.exec(s);u!==null&&(a.targetName=u[2])}a instanceof pr?(n+=a.createPlaceholder(r.length),r.push(a)):n+=a}return n+=t[t.length-1],new Ar(n,r)}class O{constructor(){this.targets=new WeakSet}addStylesTo(e){this.targets.add(e)}removeStylesFrom(e){this.targets.delete(e)}isAttachedTo(e){return this.targets.has(e)}withBehaviors(...e){return this.behaviors=this.behaviors===null?e:this.behaviors.concat(e),this}}O.create=(()=>{if(m.supportsAdoptedStyleSheets){const t=new Map;return e=>new Li(e,t)}return t=>new Bi(t)})();function br(t){return t.map(e=>e instanceof O?br(e.styles):[e]).reduce((e,r)=>e.concat(r),[])}function Sn(t){return t.map(e=>e instanceof O?e.behaviors:null).reduce((e,r)=>r===null?e:(e===null&&(e=[]),e.concat(r)),null)}const $n=Symbol("prependToAdoptedStyleSheets");function Fn(t){const e=[],r=[];return t.forEach(n=>(n[$n]?e:r).push(n)),{prepend:e,append:r}}let xn=(t,e)=>{const{prepend:r,append:n}=Fn(e);t.adoptedStyleSheets=[...r,...t.adoptedStyleSheets,...n]},kn=(t,e)=>{t.adoptedStyleSheets=t.adoptedStyleSheets.filter(r=>e.indexOf(r)===-1)};if(m.supportsAdoptedStyleSheets)try{document.adoptedStyleSheets.push(),document.adoptedStyleSheets.splice(),xn=(t,e)=>{const{prepend:r,append:n}=Fn(e);t.adoptedStyleSheets.splice(0,0,...r),t.adoptedStyleSheets.push(...n)},kn=(t,e)=>{for(const r of e){const n=t.adoptedStyleSheets.indexOf(r);n!==-1&&t.adoptedStyleSheets.splice(n,1)}}}catch{}class Li extends O{constructor(e,r){super(),this.styles=e,this.styleSheetCache=r,this._styleSheets=void 0,this.behaviors=Sn(e)}get styleSheets(){if(this._styleSheets===void 0){const e=this.styles,r=this.styleSheetCache;this._styleSheets=br(e).map(n=>{if(n instanceof CSSStyleSheet)return n;let i=r.get(n);return i===void 0&&(i=new CSSStyleSheet,i.replaceSync(n),r.set(n,i)),i})}return this._styleSheets}addStylesTo(e){xn(e,this.styleSheets),super.addStylesTo(e)}removeStylesFrom(e){kn(e,this.styleSheets),super.removeStylesFrom(e)}}let Ai=0;function Pi(){return`fast-style-class-${++Ai}`}class Bi extends O{constructor(e){super(),this.styles=e,this.behaviors=null,this.behaviors=Sn(e),this.styleSheets=br(e),this.styleClass=Pi()}addStylesTo(e){const r=this.styleSheets,n=this.styleClass;e=this.normalizeTarget(e);for(let i=0;i<r.length;i++){const o=document.createElement("style");o.innerHTML=r[i],o.className=n,e.append(o)}super.addStylesTo(e)}removeStylesFrom(e){e=this.normalizeTarget(e);const r=e.querySelectorAll(`.${this.styleClass}`);for(let n=0,i=r.length;n<i;++n)e.removeChild(r[n]);super.removeStylesFrom(e)}isAttachedTo(e){return super.isAttachedTo(this.normalizeTarget(e))}normalizeTarget(e){return e===document?document.body:e}}const oe=Object.freeze({locate:pn()}),Ei={toView(t){return t?"true":"false"},fromView(t){return!(t==null||t==="false"||t===!1||t===0)}};class se{constructor(e,r,n=r.toLowerCase(),i="reflect",o){this.guards=new Set,this.Owner=e,this.name=r,this.attribute=n,this.mode=i,this.converter=o,this.fieldName=`_${r}`,this.callbackName=`${r}Changed`,this.hasCallback=this.callbackName in e.prototype,i==="boolean"&&o===void 0&&(this.converter=Ei)}setValue(e,r){const n=e[this.fieldName],i=this.converter;i!==void 0&&(r=i.fromView(r)),n!==r&&(e[this.fieldName]=r,this.tryReflectToAttribute(e),this.hasCallback&&e[this.callbackName](n,r),e.$fastController.notify(this.name))}getValue(e){return k.track(e,this.name),e[this.fieldName]}onAttributeChangedCallback(e,r){this.guards.has(e)||(this.guards.add(e),this.setValue(e,r),this.guards.delete(e))}tryReflectToAttribute(e){const r=this.mode,n=this.guards;n.has(e)||r==="fromView"||m.queueUpdate(()=>{n.add(e);const i=e[this.fieldName];switch(r){case"reflect":const o=this.converter;m.setAttribute(e,this.attribute,o!==void 0?o.toView(i):i);break;case"boolean":m.setBooleanAttribute(e,this.attribute,i);break}n.delete(e)})}static collect(e,...r){const n=[];r.push(oe.locate(e));for(let i=0,o=r.length;i<o;++i){const s=r[i];if(s!==void 0)for(let a=0,u=s.length;a<u;++a){const c=s[a];typeof c=="string"?n.push(new se(e,c)):n.push(new se(e,c.property,c.attribute,c.mode,c.converter))}}return n}}function v(t,e){let r;function n(i,o){arguments.length>1&&(r.property=o),oe.locate(i.constructor).push(r)}if(arguments.length>1){r={},n(t,e);return}return r=t===void 0?{}:t,n}const Pr={mode:"open"},Br={},cr=Ot.getById(4,()=>{const t=new Map;return Object.freeze({register(e){return t.has(e.type)?!1:(t.set(e.type,e),!0)},getByType(e){return t.get(e)}})});class ge{constructor(e,r=e.definition){typeof r=="string"&&(r={name:r}),this.type=e,this.name=r.name,this.template=r.template;const n=se.collect(e,r.attributes),i=new Array(n.length),o={},s={};for(let a=0,u=n.length;a<u;++a){const c=n[a];i[a]=c.attribute,o[c.name]=c,s[c.attribute]=c}this.attributes=n,this.observedAttributes=i,this.propertyLookup=o,this.attributeLookup=s,this.shadowOptions=r.shadowOptions===void 0?Pr:r.shadowOptions===null?void 0:Object.assign(Object.assign({},Pr),r.shadowOptions),this.elementOptions=r.elementOptions===void 0?Br:Object.assign(Object.assign({},Br),r.elementOptions),this.styles=r.styles===void 0?void 0:Array.isArray(r.styles)?O.create(r.styles):r.styles instanceof O?r.styles:O.create([r.styles])}get isDefined(){return!!cr.getByType(this.type)}define(e=customElements){const r=this.type;if(cr.register(this)){const n=this.attributes,i=r.prototype;for(let o=0,s=n.length;o<s;++o)k.defineProperty(i,n[o]);Reflect.defineProperty(r,"observedAttributes",{value:this.observedAttributes,enumerable:!0})}return e.get(this.name)||e.define(this.name,r,this.elementOptions),this}}ge.forType=cr.getByType;const Dn=new WeakMap,Oi={bubbles:!0,composed:!0,cancelable:!0};function Qe(t){return t.shadowRoot||Dn.get(t)||null}class yr extends bn{constructor(e,r){super(e),this.boundObservables=null,this.behaviors=null,this.needsInitialization=!0,this._template=null,this._styles=null,this._isConnected=!1,this.$fastController=this,this.view=null,this.element=e,this.definition=r;const n=r.shadowOptions;if(n!==void 0){const o=e.attachShadow(n);n.mode==="closed"&&Dn.set(e,o)}const i=k.getAccessors(e);if(i.length>0){const o=this.boundObservables=Object.create(null);for(let s=0,a=i.length;s<a;++s){const u=i[s].name,c=e[u];c!==void 0&&(delete e[u],o[u]=c)}}}get isConnected(){return k.track(this,"isConnected"),this._isConnected}setIsConnected(e){this._isConnected=e,k.notify(this,"isConnected")}get template(){return this._template}set template(e){this._template!==e&&(this._template=e,this.needsInitialization||this.renderTemplate(e))}get styles(){return this._styles}set styles(e){this._styles!==e&&(this._styles!==null&&this.removeStyles(this._styles),this._styles=e,!this.needsInitialization&&e!==null&&this.addStyles(e))}addStyles(e){const r=Qe(this.element)||this.element.getRootNode();if(e instanceof HTMLStyleElement)r.append(e);else if(!e.isAttachedTo(r)){const n=e.behaviors;e.addStylesTo(r),n!==null&&this.addBehaviors(n)}}removeStyles(e){const r=Qe(this.element)||this.element.getRootNode();if(e instanceof HTMLStyleElement)r.removeChild(e);else if(e.isAttachedTo(r)){const n=e.behaviors;e.removeStylesFrom(r),n!==null&&this.removeBehaviors(n)}}addBehaviors(e){const r=this.behaviors||(this.behaviors=new Map),n=e.length,i=[];for(let o=0;o<n;++o){const s=e[o];r.has(s)?r.set(s,r.get(s)+1):(r.set(s,1),i.push(s))}if(this._isConnected){const o=this.element;for(let s=0;s<i.length;++s)i[s].bind(o,Bt)}}removeBehaviors(e,r=!1){const n=this.behaviors;if(n===null)return;const i=e.length,o=[];for(let s=0;s<i;++s){const a=e[s];if(n.has(a)){const u=n.get(a)-1;u===0||r?n.delete(a)&&o.push(a):n.set(a,u)}}if(this._isConnected){const s=this.element;for(let a=0;a<o.length;++a)o[a].unbind(s)}}onConnectedCallback(){if(this._isConnected)return;const e=this.element;this.needsInitialization?this.finishInitialization():this.view!==null&&this.view.bind(e,Bt);const r=this.behaviors;if(r!==null)for(const[n]of r)n.bind(e,Bt);this.setIsConnected(!0)}onDisconnectedCallback(){if(!this._isConnected)return;this.setIsConnected(!1);const e=this.view;e!==null&&e.unbind();const r=this.behaviors;if(r!==null){const n=this.element;for(const[i]of r)i.unbind(n)}}onAttributeChangedCallback(e,r,n){const i=this.definition.attributeLookup[e];i!==void 0&&i.onAttributeChangedCallback(this.element,n)}emit(e,r,n){return this._isConnected?this.element.dispatchEvent(new CustomEvent(e,Object.assign(Object.assign({detail:r},Oi),n))):!1}finishInitialization(){const e=this.element,r=this.boundObservables;if(r!==null){const i=Object.keys(r);for(let o=0,s=i.length;o<s;++o){const a=i[o];e[a]=r[a]}this.boundObservables=null}const n=this.definition;this._template===null&&(this.element.resolveTemplate?this._template=this.element.resolveTemplate():n.template&&(this._template=n.template||null)),this._template!==null&&this.renderTemplate(this._template),this._styles===null&&(this.element.resolveStyles?this._styles=this.element.resolveStyles():n.styles&&(this._styles=n.styles||null)),this._styles!==null&&this.addStyles(this._styles),this.needsInitialization=!1}renderTemplate(e){const r=this.element,n=Qe(r)||r;this.view!==null?(this.view.dispose(),this.view=null):this.needsInitialization||m.removeChildNodes(n),e&&(this.view=e.render(r,n,r))}static forCustomElement(e){const r=e.$fastController;if(r!==void 0)return r;const n=ge.forType(e.constructor);if(n===void 0)throw new Error("Missing FASTElement definition.");return e.$fastController=new yr(e,n)}}function Er(t){return class extends t{constructor(){super(),yr.forCustomElement(this)}$emit(e,r,n){return this.$fastController.emit(e,r,n)}connectedCallback(){this.$fastController.onConnectedCallback()}disconnectedCallback(){this.$fastController.onDisconnectedCallback()}attributeChangedCallback(e,r,n){this.$fastController.onAttributeChangedCallback(e,r,n)}}}const ve=Object.assign(Er(HTMLElement),{from(t){return Er(t)},define(t,e){return new ge(t,e).define().type}});class mr{createCSS(){return""}createBehavior(){}}function Rn(t,e){const r=[];let n="";const i=[];for(let o=0,s=t.length-1;o<s;++o){n+=t[o];let a=e[o];if(a instanceof mr){const u=a.createBehavior();a=a.createCSS(),u&&i.push(u)}a instanceof O||a instanceof CSSStyleSheet?(n.trim()!==""&&(r.push(n),n=""),r.push(a)):n+=a}return n+=t[t.length-1],n.trim()!==""&&r.push(n),{styles:r,behaviors:i}}function P(t,...e){const{styles:r,behaviors:n}=Rn(t,e),i=O.create(r);return n.length&&i.withBehaviors(...n),i}class Ii extends mr{constructor(e,r){super(),this.behaviors=r,this.css="";const n=e.reduce((i,o)=>(typeof o=="string"?this.css+=o:i.push(o),i),[]);n.length&&(this.styles=O.create(n))}createBehavior(){return this}createCSS(){return this.css}bind(e){this.styles&&e.$fastController.addStyles(this.styles),this.behaviors.length&&e.$fastController.addBehaviors(this.behaviors)}unbind(e){this.styles&&e.$fastController.removeStyles(this.styles),this.behaviors.length&&e.$fastController.removeBehaviors(this.behaviors)}}function M(t,...e){const{styles:r,behaviors:n}=Rn(t,e);return new Ii(r,n)}class Ni{constructor(e,r){this.target=e,this.propertyName=r}bind(e){e[this.propertyName]=this.target}unbind(){}}function Y(t){return new mn("fast-ref",Ni,t)}class Mi{constructor(e,r){this.target=e,this.options=r,this.source=null}bind(e){const r=this.options.property;this.shouldUpdate=k.getAccessors(e).some(n=>n.name===r),this.source=e,this.updateTarget(this.computeNodes()),this.shouldUpdate&&this.observe()}unbind(){this.updateTarget(At),this.source=null,this.shouldUpdate&&this.disconnect()}handleEvent(){this.updateTarget(this.computeNodes())}computeNodes(){let e=this.getNodes();return this.options.filter!==void 0&&(e=e.filter(this.options.filter)),e}updateTarget(e){this.source[this.options.property]=e}}class Hi extends Mi{constructor(e,r){super(e,r)}observe(){this.target.addEventListener("slotchange",this)}disconnect(){this.target.removeEventListener("slotchange",this)}getNodes(){return this.target.assignedNodes(this.options)}}function zi(t){return typeof t=="string"&&(t={property:t}),new mn("fast-slotted",Hi,t)}class ji{handleStartContentChange(){this.startContainer.classList.toggle("start",this.start.assignedNodes().length>0)}handleEndContentChange(){this.endContainer.classList.toggle("end",this.end.assignedNodes().length>0)}}const Ui=(t,e)=>et`
    <span
        part="end"
        ${Y("endContainer")}
        class=${r=>e.end?"end":void 0}
    >
        <slot name="end" ${Y("end")} @slotchange="${r=>r.handleEndContentChange()}">
            ${e.end||""}
        </slot>
    </span>
`,qi=(t,e)=>et`
    <span
        part="start"
        ${Y("startContainer")}
        class="${r=>e.start?"start":void 0}"
    >
        <slot
            name="start"
            ${Y("start")}
            @slotchange="${r=>r.handleStartContentChange()}"
        >
            ${e.start||""}
        </slot>
    </span>
`,zl=et`
    <span part="end" ${Y("endContainer")}>
        <slot
            name="end"
            ${Y("end")}
            @slotchange="${t=>t.handleEndContentChange()}"
        ></slot>
    </span>
`,jl=et`
    <span part="start" ${Y("startContainer")}>
        <slot
            name="start"
            ${Y("start")}
            @slotchange="${t=>t.handleStartContentChange()}"
        ></slot>
    </span>
`;/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */function b(t,e,r,n){var i=arguments.length,o=i<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,r):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,r,n);else for(var a=t.length-1;a>=0;a--)(s=t[a])&&(o=(i<3?s(o):i>3?s(e,r,o):s(e,r))||o);return i>3&&o&&Object.defineProperty(e,r,o),o}const Ye=new Map;"metadata"in Reflect||(Reflect.metadata=function(t,e){return function(r){Reflect.defineMetadata(t,e,r)}},Reflect.defineMetadata=function(t,e,r){let n=Ye.get(r);n===void 0&&Ye.set(r,n=new Map),n.set(t,e)},Reflect.getOwnMetadata=function(t,e){const r=Ye.get(e);if(r!==void 0)return r.get(t)});class Wi{constructor(e,r){this.container=e,this.key=r}instance(e){return this.registerResolver(0,e)}singleton(e){return this.registerResolver(1,e)}transient(e){return this.registerResolver(2,e)}callback(e){return this.registerResolver(3,e)}cachedCallback(e){return this.registerResolver(3,Vn(e))}aliasTo(e){return this.registerResolver(5,e)}registerResolver(e,r){const{container:n,key:i}=this;return this.container=this.key=void 0,n.registerResolver(i,new N(i,e,r))}}function kt(t){const e=t.slice(),r=Object.keys(t),n=r.length;let i;for(let o=0;o<n;++o)i=r[o],Tn(i)||(e[i]=t[i]);return e}const Gi=Object.freeze({none(t){throw Error(`${t.toString()} not registered, did you forget to add @singleton()?`)},singleton(t){return new N(t,1,t)},transient(t){return new N(t,2,t)}}),Ze=Object.freeze({default:Object.freeze({parentLocator:()=>null,responsibleForOwnerRequests:!1,defaultResolver:Gi.singleton})}),Or=new Map;function Ir(t){return e=>Reflect.getOwnMetadata(t,e)}let Nr=null;const x=Object.freeze({createContainer(t){return new Et(null,Object.assign({},Ze.default,t))},findResponsibleContainer(t){const e=t.$$container$$;return e&&e.responsibleForOwnerRequests?e:x.findParentContainer(t)},findParentContainer(t){const e=new CustomEvent(Cn,{bubbles:!0,composed:!0,cancelable:!0,detail:{container:void 0}});return t.dispatchEvent(e),e.detail.container||x.getOrCreateDOMContainer()},getOrCreateDOMContainer(t,e){return t?t.$$container$$||new Et(t,Object.assign({},Ze.default,e,{parentLocator:x.findParentContainer})):Nr||(Nr=new Et(null,Object.assign({},Ze.default,e,{parentLocator:()=>null})))},getDesignParamtypes:Ir("design:paramtypes"),getAnnotationParamtypes:Ir("di:paramtypes"),getOrCreateAnnotationParamTypes(t){let e=this.getAnnotationParamtypes(t);return e===void 0&&Reflect.defineMetadata("di:paramtypes",e=[],t),e},getDependencies(t){let e=Or.get(t);if(e===void 0){const r=t.inject;if(r===void 0){const n=x.getDesignParamtypes(t),i=x.getAnnotationParamtypes(t);if(n===void 0)if(i===void 0){const o=Object.getPrototypeOf(t);typeof o=="function"&&o!==Function.prototype?e=kt(x.getDependencies(o)):e=[]}else e=kt(i);else if(i===void 0)e=kt(n);else{e=kt(n);let o=i.length,s;for(let c=0;c<o;++c)s=i[c],s!==void 0&&(e[c]=s);const a=Object.keys(i);o=a.length;let u;for(let c=0;c<o;++c)u=a[c],Tn(u)||(e[u]=i[u])}}else e=kt(r);Or.set(t,e)}return e},defineProperty(t,e,r,n=!1){const i=`$di_${e}`;Reflect.defineProperty(t,e,{get:function(){let o=this[i];if(o===void 0&&(o=(this instanceof HTMLElement?x.findResponsibleContainer(this):x.getOrCreateDOMContainer()).get(r),this[i]=o,n&&this instanceof ve)){const a=this.$fastController,u=()=>{const d=x.findResponsibleContainer(this).get(r),g=this[i];d!==g&&(this[i]=o,a.notify(e))};a.subscribe({handleChange:u},"isConnected")}return o}})},createInterface(t,e){const r=typeof t=="function"?t:e,n=typeof t=="string"?t:t&&"friendlyName"in t&&t.friendlyName||jr,i=typeof t=="string"?!1:t&&"respectConnection"in t&&t.respectConnection||!1,o=function(s,a,u){if(s==null||new.target!==void 0)throw new Error(`No registration for interface: '${o.friendlyName}'`);if(a)x.defineProperty(s,a,o,i);else{const c=x.getOrCreateAnnotationParamTypes(s);c[u]=o}};return o.$isInterface=!0,o.friendlyName=n??"(anonymous)",r!=null&&(o.register=function(s,a){return r(new Wi(s,a??o))}),o.toString=function(){return`InterfaceSymbol<${o.friendlyName}>`},o},inject(...t){return function(e,r,n){if(typeof n=="number"){const i=x.getOrCreateAnnotationParamTypes(e),o=t[0];o!==void 0&&(i[n]=o)}else if(r)x.defineProperty(e,r,t[0]);else{const i=n?x.getOrCreateAnnotationParamTypes(n.value):x.getOrCreateAnnotationParamTypes(e);let o;for(let s=0;s<t.length;++s)o=t[s],o!==void 0&&(i[s]=o)}}},transient(t){return t.register=function(r){return Nt.transient(t,t).register(r)},t.registerInRequestor=!1,t},singleton(t,e=Qi){return t.register=function(n){return Nt.singleton(t,t).register(n)},t.registerInRequestor=e.scoped,t}}),_i=x.createInterface("Container");x.inject;const Qi={scoped:!1};class N{constructor(e,r,n){this.key=e,this.strategy=r,this.state=n,this.resolving=!1}get $isResolver(){return!0}register(e){return e.registerResolver(this.key,this)}resolve(e,r){switch(this.strategy){case 0:return this.state;case 1:{if(this.resolving)throw new Error(`Cyclic dependency found: ${this.state.name}`);return this.resolving=!0,this.state=e.getFactory(this.state).construct(r),this.strategy=0,this.resolving=!1,this.state}case 2:{const n=e.getFactory(this.state);if(n===null)throw new Error(`Resolver for ${String(this.key)} returned a null factory`);return n.construct(r)}case 3:return this.state(e,r,this);case 4:return this.state[0].resolve(e,r);case 5:return r.get(this.state);default:throw new Error(`Invalid resolver strategy specified: ${this.strategy}.`)}}getFactory(e){var r,n,i;switch(this.strategy){case 1:case 2:return e.getFactory(this.state);case 5:return(i=(n=(r=e.getResolver(this.state))===null||r===void 0?void 0:r.getFactory)===null||n===void 0?void 0:n.call(r,e))!==null&&i!==void 0?i:null;default:return null}}}function Mr(t){return this.get(t)}function Yi(t,e){return e(t)}class Zi{constructor(e,r){this.Type=e,this.dependencies=r,this.transformers=null}construct(e,r){let n;return r===void 0?n=new this.Type(...this.dependencies.map(Mr,e)):n=new this.Type(...this.dependencies.map(Mr,e),...r),this.transformers==null?n:this.transformers.reduce(Yi,n)}registerTransformer(e){(this.transformers||(this.transformers=[])).push(e)}}const Ji={$isResolver:!0,resolve(t,e){return e}};function ne(t){return typeof t.register=="function"}function Xi(t){return ne(t)&&typeof t.registerInRequestor=="boolean"}function Hr(t){return Xi(t)&&t.registerInRequestor}function Ki(t){return t.prototype!==void 0}const to=new Set(["Array","ArrayBuffer","Boolean","DataView","Date","Error","EvalError","Float32Array","Float64Array","Function","Int8Array","Int16Array","Int32Array","Map","Number","Object","Promise","RangeError","ReferenceError","RegExp","Set","SharedArrayBuffer","String","SyntaxError","TypeError","Uint8Array","Uint8ClampedArray","Uint16Array","Uint32Array","URIError","WeakMap","WeakSet"]),Cn="__DI_LOCATE_PARENT__",Je=new Map;class Et{constructor(e,r){this.owner=e,this.config=r,this._parent=void 0,this.registerDepth=0,this.context=null,e!==null&&(e.$$container$$=this),this.resolvers=new Map,this.resolvers.set(_i,Ji),e instanceof Node&&e.addEventListener(Cn,n=>{n.composedPath()[0]!==this.owner&&(n.detail.container=this,n.stopImmediatePropagation())})}get parent(){return this._parent===void 0&&(this._parent=this.config.parentLocator(this.owner)),this._parent}get depth(){return this.parent===null?0:this.parent.depth+1}get responsibleForOwnerRequests(){return this.config.responsibleForOwnerRequests}registerWithContext(e,...r){return this.context=e,this.register(...r),this.context=null,this}register(...e){if(++this.registerDepth===100)throw new Error("Unable to autoregister dependency");let r,n,i,o,s;const a=this.context;for(let u=0,c=e.length;u<c;++u)if(r=e[u],!!Ur(r))if(ne(r))r.register(this,a);else if(Ki(r))Nt.singleton(r,r).register(this);else for(n=Object.keys(r),o=0,s=n.length;o<s;++o)i=r[n[o]],Ur(i)&&(ne(i)?i.register(this,a):this.register(i));return--this.registerDepth,this}registerResolver(e,r){Yt(e);const n=this.resolvers,i=n.get(e);return i==null?n.set(e,r):i instanceof N&&i.strategy===4?i.state.push(r):n.set(e,new N(e,4,[i,r])),r}registerTransformer(e,r){const n=this.getResolver(e);if(n==null)return!1;if(n.getFactory){const i=n.getFactory(this);return i==null?!1:(i.registerTransformer(r),!0)}return!1}getResolver(e,r=!0){if(Yt(e),e.resolve!==void 0)return e;let n=this,i;for(;n!=null;)if(i=n.resolvers.get(e),i==null){if(n.parent==null){const o=Hr(e)?this:n;return r?this.jitRegister(e,o):null}n=n.parent}else return i;return null}has(e,r=!1){return this.resolvers.has(e)?!0:r&&this.parent!=null?this.parent.has(e,!0):!1}get(e){if(Yt(e),e.$isResolver)return e.resolve(this,this);let r=this,n;for(;r!=null;)if(n=r.resolvers.get(e),n==null){if(r.parent==null){const i=Hr(e)?this:r;return n=this.jitRegister(e,i),n.resolve(r,this)}r=r.parent}else return n.resolve(r,this);throw new Error(`Unable to resolve key: ${String(e)}`)}getAll(e,r=!1){Yt(e);const n=this;let i=n,o;if(r){let s=At;for(;i!=null;)o=i.resolvers.get(e),o!=null&&(s=s.concat(zr(o,i,n))),i=i.parent;return s}else for(;i!=null;)if(o=i.resolvers.get(e),o==null){if(i=i.parent,i==null)return At}else return zr(o,i,n);return At}getFactory(e){let r=Je.get(e);if(r===void 0){if(eo(e))throw new Error(`${e.name} is a native function and therefore cannot be safely constructed by DI. If this is intentional, please use a callback or cachedCallback resolver.`);Je.set(e,r=new Zi(e,x.getDependencies(e)))}return r}registerFactory(e,r){Je.set(e,r)}createChild(e){return new Et(null,Object.assign({},this.config,e,{parentLocator:()=>this}))}jitRegister(e,r){if(typeof e!="function")throw new Error(`Attempted to jitRegister something that is not a constructor: '${e}'. Did you forget to register this dependency?`);if(to.has(e.name))throw new Error(`Attempted to jitRegister an intrinsic type: ${e.name}. Did you forget to add @inject(Key)`);if(ne(e)){const n=e.register(r);if(!(n instanceof Object)||n.resolve==null){const i=r.resolvers.get(e);if(i!=null)return i;throw new Error("A valid resolver was not returned from the static register method")}return n}else{if(e.$isInterface)throw new Error(`Attempted to jitRegister an interface: ${e.friendlyName}`);{const n=this.config.defaultResolver(e,r);return r.resolvers.set(e,n),n}}}}const Xe=new WeakMap;function Vn(t){return function(e,r,n){if(Xe.has(n))return Xe.get(n);const i=t(e,r,n);return Xe.set(n,i),i}}const Nt=Object.freeze({instance(t,e){return new N(t,0,e)},singleton(t,e){return new N(t,1,e)},transient(t,e){return new N(t,2,e)},callback(t,e){return new N(t,3,e)},cachedCallback(t,e){return new N(t,3,Vn(e))},aliasTo(t,e){return new N(e,5,t)}});function Yt(t){if(t==null)throw new Error("key/value cannot be null or undefined. Are you trying to inject/register something that doesn't exist with DI?")}function zr(t,e,r){if(t instanceof N&&t.strategy===4){const n=t.state;let i=n.length;const o=new Array(i);for(;i--;)o[i]=n[i].resolve(e,r);return o}return[t.resolve(e,r)]}const jr="(anonymous)";function Ur(t){return typeof t=="object"&&t!==null||typeof t=="function"}const eo=(function(){const t=new WeakMap;let e=!1,r="",n=0;return function(i){return e=t.get(i),e===void 0&&(r=i.toString(),n=r.length,e=n>=29&&n<=100&&r.charCodeAt(n-1)===125&&r.charCodeAt(n-2)<=32&&r.charCodeAt(n-3)===93&&r.charCodeAt(n-4)===101&&r.charCodeAt(n-5)===100&&r.charCodeAt(n-6)===111&&r.charCodeAt(n-7)===99&&r.charCodeAt(n-8)===32&&r.charCodeAt(n-9)===101&&r.charCodeAt(n-10)===118&&r.charCodeAt(n-11)===105&&r.charCodeAt(n-12)===116&&r.charCodeAt(n-13)===97&&r.charCodeAt(n-14)===110&&r.charCodeAt(n-15)===88,t.set(i,e)),e}})(),Zt={};function Tn(t){switch(typeof t){case"number":return t>=0&&(t|0)===t;case"string":{const e=Zt[t];if(e!==void 0)return e;const r=t.length;if(r===0)return Zt[t]=!1;let n=0;for(let i=0;i<r;++i)if(n=t.charCodeAt(i),i===0&&n===48&&r>1||n<48||n>57)return Zt[t]=!1;return Zt[t]=!0}default:return!1}}function qr(t){return`${t.toLowerCase()}:presentation`}const Jt=new Map,Ln=Object.freeze({define(t,e,r){const n=qr(t);Jt.get(n)===void 0?Jt.set(n,e):Jt.set(n,!1),r.register(Nt.instance(n,e))},forTag(t,e){const r=qr(t),n=Jt.get(r);return n===!1?x.findResponsibleContainer(e).get(r):n||null}});class ro{constructor(e,r){this.template=e||null,this.styles=r===void 0?null:Array.isArray(r)?O.create(r):r instanceof O?r:O.create([r])}applyTo(e){const r=e.$fastController;r.template===null&&(r.template=this.template),r.styles===null&&(r.styles=this.styles)}}class W extends ve{constructor(){super(...arguments),this._presentation=void 0}get $presentation(){return this._presentation===void 0&&(this._presentation=Ln.forTag(this.tagName,this)),this._presentation}templateChanged(){this.template!==void 0&&(this.$fastController.template=this.template)}stylesChanged(){this.styles!==void 0&&(this.$fastController.styles=this.styles)}connectedCallback(){this.$presentation!==null&&this.$presentation.applyTo(this),super.connectedCallback()}static compose(e){return(r={})=>new no(this===W?class extends W{}:this,e,r)}}b([St],W.prototype,"template",void 0);b([St],W.prototype,"styles",void 0);function Dt(t,e,r){return typeof t=="function"?t(e,r):t}class no{constructor(e,r,n){this.type=e,this.elementDefinition=r,this.overrideDefinition=n,this.definition=Object.assign(Object.assign({},this.elementDefinition),this.overrideDefinition)}register(e,r){const n=this.definition,i=this.overrideDefinition,s=`${n.prefix||r.elementPrefix}-${n.baseName}`;r.tryDefineElement({name:s,type:this.type,baseClass:this.elementDefinition.baseClass,callback:a=>{const u=new ro(Dt(n.template,a,n),Dt(n.styles,a,n));a.definePresentation(u);let c=Dt(n.shadowOptions,a,n);a.shadowRootMode&&(c?i.shadowOptions||(c.mode=a.shadowRootMode):c!==null&&(c={mode:a.shadowRootMode})),a.defineElement({elementOptions:Dt(n.elementOptions,a,n),shadowOptions:c,attributes:Dt(n.attributes,a,n)})}})}}function An(t,...e){const r=oe.locate(t);e.forEach(n=>{Object.getOwnPropertyNames(n.prototype).forEach(o=>{o!=="constructor"&&Object.defineProperty(t.prototype,o,Object.getOwnPropertyDescriptor(n.prototype,o))}),oe.locate(n).forEach(o=>r.push(o))})}const io={horizontal:"horizontal",vertical:"vertical"};function oo(){return!!(typeof window<"u"&&window.document&&window.document.createElement)}function so(){const t=document.querySelector('meta[property="csp-nonce"]');return t?t.getAttribute("content"):null}let nt;function ao(){if(typeof nt=="boolean")return nt;if(!oo())return nt=!1,nt;const t=document.createElement("style"),e=so();e!==null&&t.setAttribute("nonce",e),document.head.appendChild(t);try{t.sheet.insertRule("foo:focus-visible {color:inherit}",0),nt=!0}catch{nt=!1}finally{document.head.removeChild(t)}return nt}var Wr;(function(t){t[t.alt=18]="alt",t[t.arrowDown=40]="arrowDown",t[t.arrowLeft=37]="arrowLeft",t[t.arrowRight=39]="arrowRight",t[t.arrowUp=38]="arrowUp",t[t.back=8]="back",t[t.backSlash=220]="backSlash",t[t.break=19]="break",t[t.capsLock=20]="capsLock",t[t.closeBracket=221]="closeBracket",t[t.colon=186]="colon",t[t.colon2=59]="colon2",t[t.comma=188]="comma",t[t.ctrl=17]="ctrl",t[t.delete=46]="delete",t[t.end=35]="end",t[t.enter=13]="enter",t[t.equals=187]="equals",t[t.equals2=61]="equals2",t[t.equals3=107]="equals3",t[t.escape=27]="escape",t[t.forwardSlash=191]="forwardSlash",t[t.function1=112]="function1",t[t.function10=121]="function10",t[t.function11=122]="function11",t[t.function12=123]="function12",t[t.function2=113]="function2",t[t.function3=114]="function3",t[t.function4=115]="function4",t[t.function5=116]="function5",t[t.function6=117]="function6",t[t.function7=118]="function7",t[t.function8=119]="function8",t[t.function9=120]="function9",t[t.home=36]="home",t[t.insert=45]="insert",t[t.menu=93]="menu",t[t.minus=189]="minus",t[t.minus2=109]="minus2",t[t.numLock=144]="numLock",t[t.numPad0=96]="numPad0",t[t.numPad1=97]="numPad1",t[t.numPad2=98]="numPad2",t[t.numPad3=99]="numPad3",t[t.numPad4=100]="numPad4",t[t.numPad5=101]="numPad5",t[t.numPad6=102]="numPad6",t[t.numPad7=103]="numPad7",t[t.numPad8=104]="numPad8",t[t.numPad9=105]="numPad9",t[t.numPadDivide=111]="numPadDivide",t[t.numPadDot=110]="numPadDot",t[t.numPadMinus=109]="numPadMinus",t[t.numPadMultiply=106]="numPadMultiply",t[t.numPadPlus=107]="numPadPlus",t[t.openBracket=219]="openBracket",t[t.pageDown=34]="pageDown",t[t.pageUp=33]="pageUp",t[t.period=190]="period",t[t.print=44]="print",t[t.quote=222]="quote",t[t.scrollLock=145]="scrollLock",t[t.shift=16]="shift",t[t.space=32]="space",t[t.tab=9]="tab",t[t.tilde=192]="tilde",t[t.windowsLeft=91]="windowsLeft",t[t.windowsOpera=219]="windowsOpera",t[t.windowsRight=92]="windowsRight"})(Wr||(Wr={}));const lo="Enter";var ur;(function(t){t.ltr="ltr",t.rtl="rtl"})(ur||(ur={}));var p;(function(t){t.Canvas="Canvas",t.CanvasText="CanvasText",t.LinkText="LinkText",t.VisitedText="VisitedText",t.ActiveText="ActiveText",t.ButtonFace="ButtonFace",t.ButtonText="ButtonText",t.Field="Field",t.FieldText="FieldText",t.Highlight="Highlight",t.HighlightText="HighlightText",t.GrayText="GrayText"})(p||(p={}));class V{}b([v({attribute:"aria-atomic"})],V.prototype,"ariaAtomic",void 0);b([v({attribute:"aria-busy"})],V.prototype,"ariaBusy",void 0);b([v({attribute:"aria-controls"})],V.prototype,"ariaControls",void 0);b([v({attribute:"aria-current"})],V.prototype,"ariaCurrent",void 0);b([v({attribute:"aria-describedby"})],V.prototype,"ariaDescribedby",void 0);b([v({attribute:"aria-details"})],V.prototype,"ariaDetails",void 0);b([v({attribute:"aria-disabled"})],V.prototype,"ariaDisabled",void 0);b([v({attribute:"aria-errormessage"})],V.prototype,"ariaErrormessage",void 0);b([v({attribute:"aria-flowto"})],V.prototype,"ariaFlowto",void 0);b([v({attribute:"aria-haspopup"})],V.prototype,"ariaHaspopup",void 0);b([v({attribute:"aria-hidden"})],V.prototype,"ariaHidden",void 0);b([v({attribute:"aria-invalid"})],V.prototype,"ariaInvalid",void 0);b([v({attribute:"aria-keyshortcuts"})],V.prototype,"ariaKeyshortcuts",void 0);b([v({attribute:"aria-label"})],V.prototype,"ariaLabel",void 0);b([v({attribute:"aria-labelledby"})],V.prototype,"ariaLabelledby",void 0);b([v({attribute:"aria-live"})],V.prototype,"ariaLive",void 0);b([v({attribute:"aria-owns"})],V.prototype,"ariaOwns",void 0);b([v({attribute:"aria-relevant"})],V.prototype,"ariaRelevant",void 0);b([v({attribute:"aria-roledescription"})],V.prototype,"ariaRoledescription",void 0);const co=(t,e)=>et`
    <template class="${r=>r.circular?"circular":""}">
        <div class="control" part="control" style="${r=>r.generateBadgeStyle()}">
            <slot></slot>
        </div>
    </template>
`;let Ut=class extends W{constructor(){super(...arguments),this.generateBadgeStyle=()=>{if(!this.fill&&!this.color)return;const e=`background-color: var(--badge-fill-${this.fill});`,r=`color: var(--badge-color-${this.color});`;return this.fill&&!this.color?e:this.color&&!this.fill?r:`${r} ${e}`}}};b([v({attribute:"fill"})],Ut.prototype,"fill",void 0);b([v({attribute:"color"})],Ut.prototype,"color",void 0);b([v({mode:"boolean"})],Ut.prototype,"circular",void 0);const uo=(t,e)=>et`
    <button
        class="control"
        part="control"
        ?autofocus="${r=>r.autofocus}"
        ?disabled="${r=>r.disabled}"
        form="${r=>r.formId}"
        formaction="${r=>r.formaction}"
        formenctype="${r=>r.formenctype}"
        formmethod="${r=>r.formmethod}"
        formnovalidate="${r=>r.formnovalidate}"
        formtarget="${r=>r.formtarget}"
        name="${r=>r.name}"
        type="${r=>r.type}"
        value="${r=>r.value}"
        aria-atomic="${r=>r.ariaAtomic}"
        aria-busy="${r=>r.ariaBusy}"
        aria-controls="${r=>r.ariaControls}"
        aria-current="${r=>r.ariaCurrent}"
        aria-describedby="${r=>r.ariaDescribedby}"
        aria-details="${r=>r.ariaDetails}"
        aria-disabled="${r=>r.ariaDisabled}"
        aria-errormessage="${r=>r.ariaErrormessage}"
        aria-expanded="${r=>r.ariaExpanded}"
        aria-flowto="${r=>r.ariaFlowto}"
        aria-haspopup="${r=>r.ariaHaspopup}"
        aria-hidden="${r=>r.ariaHidden}"
        aria-invalid="${r=>r.ariaInvalid}"
        aria-keyshortcuts="${r=>r.ariaKeyshortcuts}"
        aria-label="${r=>r.ariaLabel}"
        aria-labelledby="${r=>r.ariaLabelledby}"
        aria-live="${r=>r.ariaLive}"
        aria-owns="${r=>r.ariaOwns}"
        aria-pressed="${r=>r.ariaPressed}"
        aria-relevant="${r=>r.ariaRelevant}"
        aria-roledescription="${r=>r.ariaRoledescription}"
        ${Y("control")}
    >
        ${qi(t,e)}
        <span class="content" part="content">
            <slot ${zi("defaultSlottedContent")}></slot>
        </span>
        ${Ui(t,e)}
    </button>
`,Gr="form-associated-proxy",_r="ElementInternals",Qr=_r in window&&"setFormValue"in window[_r].prototype,Yr=new WeakMap;function ho(t){const e=class extends t{constructor(...r){super(...r),this.dirtyValue=!1,this.disabled=!1,this.proxyEventsToBlock=["change","click"],this.proxyInitialized=!1,this.required=!1,this.initialValue=this.initialValue||"",this.elementInternals||(this.formResetCallback=this.formResetCallback.bind(this))}static get formAssociated(){return Qr}get validity(){return this.elementInternals?this.elementInternals.validity:this.proxy.validity}get form(){return this.elementInternals?this.elementInternals.form:this.proxy.form}get validationMessage(){return this.elementInternals?this.elementInternals.validationMessage:this.proxy.validationMessage}get willValidate(){return this.elementInternals?this.elementInternals.willValidate:this.proxy.willValidate}get labels(){if(this.elementInternals)return Object.freeze(Array.from(this.elementInternals.labels));if(this.proxy instanceof HTMLElement&&this.proxy.ownerDocument&&this.id){const r=this.proxy.labels,n=Array.from(this.proxy.getRootNode().querySelectorAll(`[for='${this.id}']`)),i=r?n.concat(Array.from(r)):n;return Object.freeze(i)}else return At}valueChanged(r,n){this.dirtyValue=!0,this.proxy instanceof HTMLElement&&(this.proxy.value=this.value),this.currentValue=this.value,this.setFormValue(this.value),this.validate()}currentValueChanged(){this.value=this.currentValue}initialValueChanged(r,n){this.dirtyValue||(this.value=this.initialValue,this.dirtyValue=!1)}disabledChanged(r,n){this.proxy instanceof HTMLElement&&(this.proxy.disabled=this.disabled),m.queueUpdate(()=>this.classList.toggle("disabled",this.disabled))}nameChanged(r,n){this.proxy instanceof HTMLElement&&(this.proxy.name=this.name)}requiredChanged(r,n){this.proxy instanceof HTMLElement&&(this.proxy.required=this.required),m.queueUpdate(()=>this.classList.toggle("required",this.required)),this.validate()}get elementInternals(){if(!Qr)return null;let r=Yr.get(this);return r||(r=this.attachInternals(),Yr.set(this,r)),r}connectedCallback(){super.connectedCallback(),this.addEventListener("keypress",this._keypressHandler),this.value||(this.value=this.initialValue,this.dirtyValue=!1),this.elementInternals||(this.attachProxy(),this.form&&this.form.addEventListener("reset",this.formResetCallback))}disconnectedCallback(){super.disconnectedCallback(),this.proxyEventsToBlock.forEach(r=>this.proxy.removeEventListener(r,this.stopPropagation)),!this.elementInternals&&this.form&&this.form.removeEventListener("reset",this.formResetCallback)}checkValidity(){return this.elementInternals?this.elementInternals.checkValidity():this.proxy.checkValidity()}reportValidity(){return this.elementInternals?this.elementInternals.reportValidity():this.proxy.reportValidity()}setValidity(r,n,i){this.elementInternals?this.elementInternals.setValidity(r,n,i):typeof n=="string"&&this.proxy.setCustomValidity(n)}formDisabledCallback(r){this.disabled=r}formResetCallback(){this.value=this.initialValue,this.dirtyValue=!1}attachProxy(){var r;this.proxyInitialized||(this.proxyInitialized=!0,this.proxy.style.display="none",this.proxyEventsToBlock.forEach(n=>this.proxy.addEventListener(n,this.stopPropagation)),this.proxy.disabled=this.disabled,this.proxy.required=this.required,typeof this.name=="string"&&(this.proxy.name=this.name),typeof this.value=="string"&&(this.proxy.value=this.value),this.proxy.setAttribute("slot",Gr),this.proxySlot=document.createElement("slot"),this.proxySlot.setAttribute("name",Gr)),(r=this.shadowRoot)===null||r===void 0||r.appendChild(this.proxySlot),this.appendChild(this.proxy)}detachProxy(){var r;this.removeChild(this.proxy),(r=this.shadowRoot)===null||r===void 0||r.removeChild(this.proxySlot)}validate(r){this.proxy instanceof HTMLElement&&this.setValidity(this.proxy.validity,this.proxy.validationMessage,r)}setFormValue(r,n){this.elementInternals&&this.elementInternals.setFormValue(r,n||r)}_keypressHandler(r){switch(r.key){case lo:if(this.form instanceof HTMLFormElement){const n=this.form.querySelector("[type=submit]");n?.click()}break}}stopPropagation(r){r.stopPropagation()}};return v({mode:"boolean"})(e.prototype,"disabled"),v({mode:"fromView",attribute:"value"})(e.prototype,"initialValue"),v({attribute:"current-value"})(e.prototype,"currentValue"),v(e.prototype,"name"),v({mode:"boolean"})(e.prototype,"required"),St(e.prototype,"value"),e}class fo extends W{}class po extends ho(fo){constructor(){super(...arguments),this.proxy=document.createElement("input")}}let H=class extends po{constructor(){super(...arguments),this.handleClick=e=>{var r;this.disabled&&((r=this.defaultSlottedContent)===null||r===void 0?void 0:r.length)<=1&&e.stopPropagation()},this.handleSubmission=()=>{if(!this.form)return;const e=this.proxy.isConnected;e||this.attachProxy(),typeof this.form.requestSubmit=="function"?this.form.requestSubmit(this.proxy):this.proxy.click(),e||this.detachProxy()},this.handleFormReset=()=>{var e;(e=this.form)===null||e===void 0||e.reset()},this.handleUnsupportedDelegatesFocus=()=>{var e;window.ShadowRoot&&!window.ShadowRoot.prototype.hasOwnProperty("delegatesFocus")&&(!((e=this.$fastController.definition.shadowOptions)===null||e===void 0)&&e.delegatesFocus)&&(this.focus=()=>{this.control.focus()})}}formactionChanged(){this.proxy instanceof HTMLInputElement&&(this.proxy.formAction=this.formaction)}formenctypeChanged(){this.proxy instanceof HTMLInputElement&&(this.proxy.formEnctype=this.formenctype)}formmethodChanged(){this.proxy instanceof HTMLInputElement&&(this.proxy.formMethod=this.formmethod)}formnovalidateChanged(){this.proxy instanceof HTMLInputElement&&(this.proxy.formNoValidate=this.formnovalidate)}formtargetChanged(){this.proxy instanceof HTMLInputElement&&(this.proxy.formTarget=this.formtarget)}typeChanged(e,r){this.proxy instanceof HTMLInputElement&&(this.proxy.type=this.type),r==="submit"&&this.addEventListener("click",this.handleSubmission),e==="submit"&&this.removeEventListener("click",this.handleSubmission),r==="reset"&&this.addEventListener("click",this.handleFormReset),e==="reset"&&this.removeEventListener("click",this.handleFormReset)}validate(){super.validate(this.control)}connectedCallback(){var e;super.connectedCallback(),this.proxy.setAttribute("type",this.type),this.handleUnsupportedDelegatesFocus();const r=Array.from((e=this.control)===null||e===void 0?void 0:e.children);r&&r.forEach(n=>{n.addEventListener("click",this.handleClick)})}disconnectedCallback(){var e;super.disconnectedCallback();const r=Array.from((e=this.control)===null||e===void 0?void 0:e.children);r&&r.forEach(n=>{n.removeEventListener("click",this.handleClick)})}};b([v({mode:"boolean"})],H.prototype,"autofocus",void 0);b([v({attribute:"form"})],H.prototype,"formId",void 0);b([v],H.prototype,"formaction",void 0);b([v],H.prototype,"formenctype",void 0);b([v],H.prototype,"formmethod",void 0);b([v({mode:"boolean"})],H.prototype,"formnovalidate",void 0);b([v],H.prototype,"formtarget",void 0);b([v],H.prototype,"type",void 0);b([St],H.prototype,"defaultSlottedContent",void 0);class be{}b([v({attribute:"aria-expanded"})],be.prototype,"ariaExpanded",void 0);b([v({attribute:"aria-pressed"})],be.prototype,"ariaPressed",void 0);An(be,V);An(H,ji,be);const go=(t,e)=>et`
    <slot></slot>
`;let Pn=class extends W{};function ae(t){const e=t.parentElement;if(e)return e;{const r=t.getRootNode();if(r.host instanceof HTMLElement)return r.host}return null}function vo(t,e){let r=e;for(;r!==null;){if(r===t)return!0;r=ae(r)}return!1}const _=document.createElement("div");function bo(t){return t instanceof ve}class wr{setProperty(e,r){m.queueUpdate(()=>this.target.setProperty(e,r))}removeProperty(e){m.queueUpdate(()=>this.target.removeProperty(e))}}class yo extends wr{constructor(e){super();const r=new CSSStyleSheet;r[$n]=!0,this.target=r.cssRules[r.insertRule(":host{}")].style,e.$fastController.addStyles(O.create([r]))}}class mo extends wr{constructor(){super();const e=new CSSStyleSheet;this.target=e.cssRules[e.insertRule(":root{}")].style,document.adoptedStyleSheets=[...document.adoptedStyleSheets,e]}}class wo extends wr{constructor(){super(),this.style=document.createElement("style"),document.head.appendChild(this.style);const{sheet:e}=this.style;if(e){const r=e.insertRule(":root{}",e.cssRules.length);this.target=e.cssRules[r].style}}}class Bn{constructor(e){this.store=new Map,this.target=null;const r=e.$fastController;this.style=document.createElement("style"),r.addStyles(this.style),k.getNotifier(r).subscribe(this,"isConnected"),this.handleChange(r,"isConnected")}targetChanged(){if(this.target!==null)for(const[e,r]of this.store.entries())this.target.setProperty(e,r)}setProperty(e,r){this.store.set(e,r),m.queueUpdate(()=>{this.target!==null&&this.target.setProperty(e,r)})}removeProperty(e){this.store.delete(e),m.queueUpdate(()=>{this.target!==null&&this.target.removeProperty(e)})}handleChange(e,r){const{sheet:n}=this.style;if(n){const i=n.insertRule(":host{}",n.cssRules.length);this.target=n.cssRules[i].style}else this.target=null}}b([St],Bn.prototype,"target",void 0);class So{constructor(e){this.target=e.style}setProperty(e,r){m.queueUpdate(()=>this.target.setProperty(e,r))}removeProperty(e){m.queueUpdate(()=>this.target.removeProperty(e))}}class T{setProperty(e,r){T.properties[e]=r;for(const n of T.roots.values())pt.getOrCreate(T.normalizeRoot(n)).setProperty(e,r)}removeProperty(e){delete T.properties[e];for(const r of T.roots.values())pt.getOrCreate(T.normalizeRoot(r)).removeProperty(e)}static registerRoot(e){const{roots:r}=T;if(!r.has(e)){r.add(e);const n=pt.getOrCreate(this.normalizeRoot(e));for(const i in T.properties)n.setProperty(i,T.properties[i])}}static unregisterRoot(e){const{roots:r}=T;if(r.has(e)){r.delete(e);const n=pt.getOrCreate(T.normalizeRoot(e));for(const i in T.properties)n.removeProperty(i)}}static normalizeRoot(e){return e===_?document:e}}T.roots=new Set;T.properties={};const Ke=new WeakMap,$o=m.supportsAdoptedStyleSheets?yo:Bn,pt=Object.freeze({getOrCreate(t){if(Ke.has(t))return Ke.get(t);let e;return t===_?e=new T:t instanceof Document?e=m.supportsAdoptedStyleSheets?new mo:new wo:bo(t)?e=new $o(t):e=new So(t),Ke.set(t,e),e}});class B extends mr{constructor(e){super(),this.subscribers=new WeakMap,this._appliedTo=new Set,this.name=e.name,e.cssCustomPropertyName!==null&&(this.cssCustomProperty=`--${e.cssCustomPropertyName}`,this.cssVar=`var(${this.cssCustomProperty})`),this.id=B.uniqueId(),B.tokensById.set(this.id,this)}get appliedTo(){return[...this._appliedTo]}static from(e){return new B({name:typeof e=="string"?e:e.name,cssCustomPropertyName:typeof e=="string"?e:e.cssCustomPropertyName===void 0?e.name:e.cssCustomPropertyName})}static isCSSDesignToken(e){return typeof e.cssCustomProperty=="string"}static isDerivedDesignTokenValue(e){return typeof e=="function"}static getTokenById(e){return B.tokensById.get(e)}getOrCreateSubscriberSet(e=this){return this.subscribers.get(e)||this.subscribers.set(e,new Set)&&this.subscribers.get(e)}createCSS(){return this.cssVar||""}getValueFor(e){const r=D.getOrCreate(e).get(this);if(r!==void 0)return r;throw new Error(`Value could not be retrieved for token named "${this.name}". Ensure the value is set for ${e} or an ancestor of ${e}.`)}setValueFor(e,r){return this._appliedTo.add(e),r instanceof B&&(r=this.alias(r)),D.getOrCreate(e).set(this,r),this}deleteValueFor(e){return this._appliedTo.delete(e),D.existsFor(e)&&D.getOrCreate(e).delete(this),this}withDefault(e){return this.setValueFor(_,e),this}subscribe(e,r){const n=this.getOrCreateSubscriberSet(r);r&&!D.existsFor(r)&&D.getOrCreate(r),n.has(e)||n.add(e)}unsubscribe(e,r){const n=this.subscribers.get(r||this);n&&n.has(e)&&n.delete(e)}notify(e){const r=Object.freeze({token:this,target:e});this.subscribers.has(this)&&this.subscribers.get(this).forEach(n=>n.handleChange(r)),this.subscribers.has(e)&&this.subscribers.get(e).forEach(n=>n.handleChange(r))}alias(e){return(r=>e.getValueFor(r))}}B.uniqueId=(()=>{let t=0;return()=>(t++,t.toString(16))})();B.tokensById=new Map;class Fo{startReflection(e,r){e.subscribe(this,r),this.handleChange({token:e,target:r})}stopReflection(e,r){e.unsubscribe(this,r),this.remove(e,r)}handleChange(e){const{token:r,target:n}=e;this.add(r,n)}add(e,r){pt.getOrCreate(r).setProperty(e.cssCustomProperty,this.resolveCSSValue(D.getOrCreate(r).get(e)))}remove(e,r){pt.getOrCreate(r).removeProperty(e.cssCustomProperty)}resolveCSSValue(e){return e&&typeof e.createCSS=="function"?e.createCSS():e}}class xo{constructor(e,r,n){this.source=e,this.token=r,this.node=n,this.dependencies=new Set,this.observer=k.binding(e,this,!1),this.observer.handleChange=this.observer.call,this.handleChange()}disconnect(){this.observer.disconnect()}handleChange(){try{this.node.store.set(this.token,this.observer.observe(this.node.target,Bt))}catch(e){console.error(e)}}}class ko{constructor(){this.values=new Map}set(e,r){this.values.get(e)!==r&&(this.values.set(e,r),k.getNotifier(this).notify(e.id))}get(e){return k.track(this,e.id),this.values.get(e)}delete(e){this.values.delete(e),k.getNotifier(this).notify(e.id)}all(){return this.values.entries()}}const Rt=new WeakMap,Ct=new WeakMap;class D{constructor(e){this.target=e,this.store=new ko,this.children=[],this.assignedValues=new Map,this.reflecting=new Set,this.bindingObservers=new Map,this.tokenValueChangeHandler={handleChange:(r,n)=>{const i=B.getTokenById(n);i&&(i.notify(this.target),this.updateCSSTokenReflection(r,i))}},Rt.set(e,this),k.getNotifier(this.store).subscribe(this.tokenValueChangeHandler),e instanceof ve?e.$fastController.addBehaviors([this]):e.isConnected&&this.bind()}static getOrCreate(e){return Rt.get(e)||new D(e)}static existsFor(e){return Rt.has(e)}static findParent(e){if(_!==e.target){let r=ae(e.target);for(;r!==null;){if(Rt.has(r))return Rt.get(r);r=ae(r)}return D.getOrCreate(_)}return null}static findClosestAssignedNode(e,r){let n=r;do{if(n.has(e))return n;n=n.parent?n.parent:n.target!==_?D.getOrCreate(_):null}while(n!==null);return null}get parent(){return Ct.get(this)||null}updateCSSTokenReflection(e,r){if(B.isCSSDesignToken(r)){const n=this.parent,i=this.isReflecting(r);if(n){const o=n.get(r),s=e.get(r);o!==s&&!i?this.reflectToCSS(r):o===s&&i&&this.stopReflectToCSS(r)}else i||this.reflectToCSS(r)}}has(e){return this.assignedValues.has(e)}get(e){const r=this.store.get(e);if(r!==void 0)return r;const n=this.getRaw(e);if(n!==void 0)return this.hydrate(e,n),this.get(e)}getRaw(e){var r;return this.assignedValues.has(e)?this.assignedValues.get(e):(r=D.findClosestAssignedNode(e,this))===null||r===void 0?void 0:r.getRaw(e)}set(e,r){B.isDerivedDesignTokenValue(this.assignedValues.get(e))&&this.tearDownBindingObserver(e),this.assignedValues.set(e,r),B.isDerivedDesignTokenValue(r)?this.setupBindingObserver(e,r):this.store.set(e,r)}delete(e){this.assignedValues.delete(e),this.tearDownBindingObserver(e);const r=this.getRaw(e);r?this.hydrate(e,r):this.store.delete(e)}bind(){const e=D.findParent(this);e&&e.appendChild(this);for(const r of this.assignedValues.keys())r.notify(this.target)}unbind(){this.parent&&Ct.get(this).removeChild(this);for(const e of this.bindingObservers.keys())this.tearDownBindingObserver(e)}appendChild(e){e.parent&&Ct.get(e).removeChild(e);const r=this.children.filter(n=>e.contains(n));Ct.set(e,this),this.children.push(e),r.forEach(n=>e.appendChild(n)),k.getNotifier(this.store).subscribe(e);for(const[n,i]of this.store.all())e.hydrate(n,this.bindingObservers.has(n)?this.getRaw(n):i),e.updateCSSTokenReflection(e.store,n)}removeChild(e){const r=this.children.indexOf(e);if(r!==-1&&this.children.splice(r,1),k.getNotifier(this.store).unsubscribe(e),e.parent!==this)return!1;const n=Ct.delete(e);for(const[i]of this.store.all())e.hydrate(i,e.getRaw(i)),e.updateCSSTokenReflection(e.store,i);return n}contains(e){return vo(this.target,e.target)}reflectToCSS(e){this.isReflecting(e)||(this.reflecting.add(e),D.cssCustomPropertyReflector.startReflection(e,this.target))}stopReflectToCSS(e){this.isReflecting(e)&&(this.reflecting.delete(e),D.cssCustomPropertyReflector.stopReflection(e,this.target))}isReflecting(e){return this.reflecting.has(e)}handleChange(e,r){const n=B.getTokenById(r);n&&(this.hydrate(n,this.getRaw(n)),this.updateCSSTokenReflection(this.store,n))}hydrate(e,r){if(!this.has(e)){const n=this.bindingObservers.get(e);B.isDerivedDesignTokenValue(r)?n?n.source!==r&&(this.tearDownBindingObserver(e),this.setupBindingObserver(e,r)):this.setupBindingObserver(e,r):(n&&this.tearDownBindingObserver(e),this.store.set(e,r))}}setupBindingObserver(e,r){const n=new xo(r,e,this);return this.bindingObservers.set(e,n),n}tearDownBindingObserver(e){return this.bindingObservers.has(e)?(this.bindingObservers.get(e).disconnect(),this.bindingObservers.delete(e),!0):!1}}D.cssCustomPropertyReflector=new Fo;b([St],D.prototype,"children",void 0);function Do(t){return B.from(t)}const A=Object.freeze({create:Do,notifyConnection(t){return!t.isConnected||!D.existsFor(t)?!1:(D.getOrCreate(t).bind(),!0)},notifyDisconnection(t){return t.isConnected||!D.existsFor(t)?!1:(D.getOrCreate(t).unbind(),!0)},registerRoot(t=_){T.registerRoot(t)},unregisterRoot(t=_){T.unregisterRoot(t)}}),tr=Object.freeze({definitionCallbackOnly:null,ignoreDuplicate:Symbol()}),er=new Map,ie=new Map;let gt=null;const Vt=x.createInterface(t=>t.cachedCallback(e=>(gt===null&&(gt=new On(null,e)),gt))),En=Object.freeze({tagFor(t){return ie.get(t)},responsibleFor(t){const e=t.$$designSystem$$;return e||x.findResponsibleContainer(t).get(Vt)},getOrCreate(t){if(!t)return gt===null&&(gt=x.getOrCreateDOMContainer().get(Vt)),gt;const e=t.$$designSystem$$;if(e)return e;const r=x.getOrCreateDOMContainer(t);if(r.has(Vt,!1))return r.get(Vt);{const n=new On(t,r);return r.register(Nt.instance(Vt,n)),n}}});function Ro(t,e,r){return typeof t=="string"?{name:t,type:e,callback:r}:t}class On{constructor(e,r){this.owner=e,this.container=r,this.designTokensInitialized=!1,this.prefix="fast",this.shadowRootMode=void 0,this.disambiguate=()=>tr.definitionCallbackOnly,e!==null&&(e.$$designSystem$$=this)}withPrefix(e){return this.prefix=e,this}withShadowRootMode(e){return this.shadowRootMode=e,this}withElementDisambiguation(e){return this.disambiguate=e,this}withDesignTokenRoot(e){return this.designTokenRoot=e,this}register(...e){const r=this.container,n=[],i=this.disambiguate,o=this.shadowRootMode,s={elementPrefix:this.prefix,tryDefineElement(a,u,c){const d=Ro(a,u,c),{name:g,callback:y,baseClass:F}=d;let{type:w}=d,C=g,z=er.get(C),rt=!0;for(;z;){const j=i(C,w,z);switch(j){case tr.ignoreDuplicate:return;case tr.definitionCallbackOnly:rt=!1,z=void 0;break;default:C=j,z=er.get(C);break}}rt&&((ie.has(w)||w===W)&&(w=class extends w{}),er.set(C,w),ie.set(w,C),F&&ie.set(F,C)),n.push(new Co(r,C,w,o,y,rt))}};this.designTokensInitialized||(this.designTokensInitialized=!0,this.designTokenRoot!==null&&A.registerRoot(this.designTokenRoot)),r.registerWithContext(s,...e);for(const a of n)a.callback(a),a.willDefine&&a.definition!==null&&a.definition.define();return this}}class Co{constructor(e,r,n,i,o,s){this.container=e,this.name=r,this.type=n,this.shadowRootMode=i,this.callback=o,this.willDefine=s,this.definition=null}definePresentation(e){Ln.define(this.name,e,this.container)}defineElement(e){this.definition=new ge(this.type,Object.assign(Object.assign({},e),{name:this.name}))}tagFor(e){return En.tagFor(e)}}const Vo=(t,e)=>et`
    <template role="${r=>r.role}" aria-orientation="${r=>r.orientation}"></template>
`,To={separator:"separator"};class Sr extends W{constructor(){super(...arguments),this.role=To.separator,this.orientation=io.horizontal}}b([v],Sr.prototype,"role",void 0);b([v],Sr.prototype,"orientation",void 0);class Lo{constructor(e){this.listenerCache=new WeakMap,this.query=e}bind(e){const{query:r}=this,n=this.constructListener(e);n.bind(r)(),r.addListener(n),this.listenerCache.set(e,n)}unbind(e){const r=this.listenerCache.get(e);r&&(this.query.removeListener(r),this.listenerCache.delete(e))}}class qt extends Lo{constructor(e,r){super(e),this.styles=r}static with(e){return r=>new qt(e,r)}constructListener(e){let r=!1;const n=this.styles;return function(){const{matches:o}=this;o&&!r?(e.$fastController.addStyles(n),r=o):!o&&r&&(e.$fastController.removeStyles(n),r=o)}}unbind(e){super.unbind(e),e.$fastController.removeStyles(this.styles)}}const $t=qt.with(window.matchMedia("(forced-colors)"));qt.with(window.matchMedia("(prefers-color-scheme: dark)"));qt.with(window.matchMedia("(prefers-color-scheme: light)"));class Ao{constructor(e,r,n){this.propertyName=e,this.value=r,this.styles=n}bind(e){k.getNotifier(e).subscribe(this,this.propertyName),this.handleChange(e,this.propertyName)}unbind(e){k.getNotifier(e).unsubscribe(this,this.propertyName),e.$fastController.removeStyles(this.styles)}handleChange(e,r){e[r]===this.value?e.$fastController.addStyles(this.styles):e.$fastController.removeStyles(this.styles)}}const Po="not-allowed",Bo=":host([hidden]){display:none}";function ye(t){return`${Bo}:host{display:${t}}`}const lt=ao()?"focus-visible":"focus";function st(t,e,r){return isNaN(t)||t<=e?e:t>=r?r:t}function rr(t,e,r){return isNaN(t)||t<=e?0:t>=r?1:t/(r-e)}function it(t,e,r){return isNaN(t)?e:e+t*(r-e)}function Eo(t){const e=Math.round(st(t,0,255)).toString(16);return e.length===1?"0"+e:e}function Xt(t,e,r){return isNaN(t)||t<=0?e:t>=1?r:e+t*(r-e)}function E(t,e){const r=Math.pow(10,e);return Math.round(t*r)/r}class Mt{constructor(e,r,n){this.h=e,this.s=r,this.l=n}static fromObject(e){return e&&!isNaN(e.h)&&!isNaN(e.s)&&!isNaN(e.l)?new Mt(e.h,e.s,e.l):null}equalValue(e){return this.h===e.h&&this.s===e.s&&this.l===e.l}roundToPrecision(e){return new Mt(E(this.h,e),E(this.s,e),E(this.l,e))}toObject(){return{h:this.h,s:this.s,l:this.l}}}class L{constructor(e,r,n){this.l=e,this.a=r,this.b=n}static fromObject(e){return e&&!isNaN(e.l)&&!isNaN(e.a)&&!isNaN(e.b)?new L(e.l,e.a,e.b):null}equalValue(e){return this.l===e.l&&this.a===e.a&&this.b===e.b}roundToPrecision(e){return new L(E(this.l,e),E(this.a,e),E(this.b,e))}toObject(){return{l:this.l,a:this.a,b:this.b}}}L.epsilon=216/24389;L.kappa=24389/27;class R{constructor(e,r,n,i){this.r=e,this.g=r,this.b=n,this.a=typeof i=="number"&&!isNaN(i)?i:1}static fromObject(e){return e&&!isNaN(e.r)&&!isNaN(e.g)&&!isNaN(e.b)?new R(e.r,e.g,e.b,e.a):null}equalValue(e){return this.r===e.r&&this.g===e.g&&this.b===e.b&&this.a===e.a}toStringHexRGB(){return"#"+[this.r,this.g,this.b].map(this.formatHexValue).join("")}toStringHexRGBA(){return this.toStringHexRGB()+this.formatHexValue(this.a)}toStringHexARGB(){return"#"+[this.a,this.r,this.g,this.b].map(this.formatHexValue).join("")}toStringWebRGB(){return`rgb(${Math.round(it(this.r,0,255))},${Math.round(it(this.g,0,255))},${Math.round(it(this.b,0,255))})`}toStringWebRGBA(){return`rgba(${Math.round(it(this.r,0,255))},${Math.round(it(this.g,0,255))},${Math.round(it(this.b,0,255))},${st(this.a,0,1)})`}roundToPrecision(e){return new R(E(this.r,e),E(this.g,e),E(this.b,e),E(this.a,e))}clamp(){return new R(st(this.r,0,1),st(this.g,0,1),st(this.b,0,1),st(this.a,0,1))}toObject(){return{r:this.r,g:this.g,b:this.b,a:this.a}}formatHexValue(e){return Eo(it(e,0,255))}}class I{constructor(e,r,n){this.x=e,this.y=r,this.z=n}static fromObject(e){return e&&!isNaN(e.x)&&!isNaN(e.y)&&!isNaN(e.z)?new I(e.x,e.y,e.z):null}equalValue(e){return this.x===e.x&&this.y===e.y&&this.z===e.z}roundToPrecision(e){return new I(E(this.x,e),E(this.y,e),E(this.z,e))}toObject(){return{x:this.x,y:this.y,z:this.z}}}I.whitePoint=new I(.95047,1,1.08883);function Oo(t){return t.r*.2126+t.g*.7152+t.b*.0722}function In(t){function e(r){return r<=.03928?r/12.92:Math.pow((r+.055)/1.055,2.4)}return Oo(new R(e(t.r),e(t.g),e(t.b),1))}function nr(t,e,r){return r-e===0?0:(t-e)/(r-e)}function ir(t,e,r){const n=nr(t.r,e.r,r.r),i=nr(t.g,e.g,r.g),o=nr(t.b,e.b,r.b);return(n+i+o)/3}function Io(t,e,r=null){let n=0,i=r;return i!==null?n=ir(t,e,i):(i=new R(0,0,0,1),n=ir(t,e,i),n<=0&&(i=new R(1,1,1,1),n=ir(t,e,i))),n=Math.round(n*1e3)/1e3,new R(i.r,i.g,i.b,n)}function Zr(t){const e=Math.max(t.r,t.g,t.b),r=Math.min(t.r,t.g,t.b),n=e-r;let i=0;n!==0&&(e===t.r?i=60*((t.g-t.b)/n%6):e===t.g?i=60*((t.b-t.r)/n+2):i=60*((t.r-t.g)/n+4)),i<0&&(i+=360);const o=(e+r)/2;let s=0;return n!==0&&(s=n/(1-Math.abs(2*o-1))),new Mt(i,s,o)}function No(t,e=1){const r=(1-Math.abs(2*t.l-1))*t.s,n=r*(1-Math.abs(t.h/60%2-1)),i=t.l-r/2;let o=0,s=0,a=0;return t.h<60?(o=r,s=n,a=0):t.h<120?(o=n,s=r,a=0):t.h<180?(o=0,s=r,a=n):t.h<240?(o=0,s=n,a=r):t.h<300?(o=n,s=0,a=r):t.h<360&&(o=r,s=0,a=n),new R(o+i,s+i,a+i,e)}function Mo(t){const e=(t.l+16)/116,r=e+t.a/500,n=e-t.b/200,i=Math.pow(r,3),o=Math.pow(e,3),s=Math.pow(n,3);let a=0;i>L.epsilon?a=i:a=(116*r-16)/L.kappa;let u=0;t.l>L.epsilon*L.kappa?u=o:u=t.l/L.kappa;let c=0;return s>L.epsilon?c=s:c=(116*n-16)/L.kappa,a=I.whitePoint.x*a,u=I.whitePoint.y*u,c=I.whitePoint.z*c,new I(a,u,c)}function Ho(t){function e(u){return u>L.epsilon?Math.pow(u,1/3):(L.kappa*u+16)/116}const r=e(t.x/I.whitePoint.x),n=e(t.y/I.whitePoint.y),i=e(t.z/I.whitePoint.z),o=116*n-16,s=500*(r-n),a=200*(n-i);return new L(o,s,a)}function zo(t){function e(u){return u<=.04045?u/12.92:Math.pow((u+.055)/1.055,2.4)}const r=e(t.r),n=e(t.g),i=e(t.b),o=r*.4124564+n*.3575761+i*.1804375,s=r*.2126729+n*.7151522+i*.072175,a=r*.0193339+n*.119192+i*.9503041;return new I(o,s,a)}function jo(t,e=1){function r(s){return s<=.0031308?s*12.92:1.055*Math.pow(s,1/2.4)-.055}const n=r(t.x*3.2404542-t.y*1.5371385-t.z*.4985314),i=r(t.x*-.969266+t.y*1.8760108+t.z*.041556),o=r(t.x*.0556434-t.y*.2040259+t.z*1.0572252);return new R(n,i,o,e)}function Uo(t){return Ho(zo(t))}function or(t,e=1){return jo(Mo(t),e)}var Jr;(function(t){t[t.Burn=0]="Burn",t[t.Color=1]="Color",t[t.Darken=2]="Darken",t[t.Dodge=3]="Dodge",t[t.Lighten=4]="Lighten",t[t.Multiply=5]="Multiply",t[t.Overlay=6]="Overlay",t[t.Screen=7]="Screen"})(Jr||(Jr={}));function qo(t,e){if(e.a>=1)return e;if(e.a<=0)return new R(t.r,t.g,t.b,1);const r=e.a*e.r+(1-e.a)*t.r,n=e.a*e.g+(1-e.a)*t.g,i=e.a*e.b+(1-e.a)*t.b;return new R(r,n,i,1)}function Kt(t,e,r){return isNaN(t)||t<=0?e:t>=1?r:new R(Xt(t,e.r,r.r),Xt(t,e.g,r.g),Xt(t,e.b,r.b),Xt(t,e.a,r.a))}var Xr;(function(t){t[t.RGB=0]="RGB",t[t.HSL=1]="HSL",t[t.HSV=2]="HSV",t[t.XYZ=3]="XYZ",t[t.LAB=4]="LAB",t[t.LCH=5]="LCH"})(Xr||(Xr={}));const Wo=/^#((?:[0-9a-f]{6}|[0-9a-f]{3}))$/i;function vt(t){const e=Wo.exec(t);if(e===null)return null;let r=e[1];if(r.length===3){const i=r.charAt(0),o=r.charAt(1),s=r.charAt(2);r=i.concat(i,o,o,s,s)}const n=parseInt(r,16);return isNaN(n)?null:new R(rr((n&16711680)>>>16,0,255),rr((n&65280)>>>8,0,255),rr(n&255,0,255),1)}function le(t,e){const r=t.relativeLuminance>e.relativeLuminance?t:e,n=t.relativeLuminance>e.relativeLuminance?e:t;return(r.relativeLuminance+.05)/(n.relativeLuminance+.05)}const U=Object.freeze({create(t,e,r){return new ce(t,e,r)},from(t){return new ce(t.r,t.g,t.b)}});function Go(t){const e={r:0,g:0,b:0,toColorString:()=>"",contrast:()=>0,relativeLuminance:0};for(const r in e)if(typeof e[r]!=typeof t[r])return!1;return!0}class ce extends R{constructor(e,r,n){super(e,r,n,1),this.toColorString=this.toStringHexRGB,this.contrast=le.bind(null,this),this.createCSS=this.toColorString,this.relativeLuminance=In(this)}static fromObject(e){return new ce(e.r,e.g,e.b)}}function hr(t,e,r=0,n=t.length-1){if(n===r)return t[r];const i=Math.floor((n-r)/2)+r;return e(t[i])?hr(t,e,r,i):hr(t,e,i+1,n)}const _o=(-.1+Math.sqrt(.21))/2;function Wt(t){return t.relativeLuminance<=_o}function ut(t){return Wt(t)?-1:1}const Kr={stepContrast:1.03,stepContrastRamp:.03,preserveSource:!1};function Qo(t,e,r){return typeof t=="number"?Ht.from(U.create(t,e,r)):Ht.from(t)}function Yo(t,e){return Go(t)?q.from(t,e):q.from(U.create(t.r,t.g,t.b),e)}const Ht=Object.freeze({create:Qo,from:Yo});class q{constructor(e,r){this.closestIndexCache=new Map,this.source=e,this.swatches=r,this.reversedSwatches=Object.freeze([...this.swatches].reverse()),this.lastIndex=this.swatches.length-1}colorContrast(e,r,n,i){n===void 0&&(n=this.closestIndexOf(e));let o=this.swatches;const s=this.lastIndex;let a=n;i===void 0&&(i=ut(e));const u=c=>le(e,c)>=r;return i===-1&&(o=this.reversedSwatches,a=s-a),hr(o,u,a,s)}get(e){return this.swatches[e]||this.swatches[st(e,0,this.lastIndex)]}closestIndexOf(e){if(this.closestIndexCache.has(e.relativeLuminance))return this.closestIndexCache.get(e.relativeLuminance);let r=this.swatches.indexOf(e);if(r!==-1)return this.closestIndexCache.set(e.relativeLuminance,r),r;const n=this.swatches.reduce((i,o)=>Math.abs(o.relativeLuminance-e.relativeLuminance)<Math.abs(i.relativeLuminance-e.relativeLuminance)?o:i);return r=this.swatches.indexOf(n),this.closestIndexCache.set(e.relativeLuminance,r),r}static saturationBump(e,r){const i=Zr(e).s,o=Zr(r);if(o.s<i){const s=new Mt(o.h,i,o.l);return No(s)}return r}static ramp(e){const r=e/100;return r>.5?(r-.5)/.5:2*r}static createHighResolutionPalette(e){const r=[],n=Uo(R.fromObject(e).roundToPrecision(4)),i=or(new L(0,n.a,n.b)).clamp().roundToPrecision(4),o=or(new L(50,n.a,n.b)).clamp().roundToPrecision(4),s=or(new L(100,n.a,n.b)).clamp().roundToPrecision(4),a=new R(0,0,0),u=new R(1,1,1),c=s.equalValue(u)?0:14,d=i.equalValue(a)?0:14;for(let g=100+c;g>=0-d;g-=.5){let y;if(g<0){const F=g/d+1;y=Kt(F,a,i)}else if(g<=50)y=Kt(q.ramp(g),i,o);else if(g<=100)y=Kt(q.ramp(g),o,s);else{const F=(g-100)/c;y=Kt(F,s,u)}y=q.saturationBump(o,y).roundToPrecision(4),r.push(U.from(y))}return new q(e,r)}static adjustEnd(e,r,n,i){const o=i===-1?r.swatches:r.reversedSwatches,s=c=>{const d=r.closestIndexOf(c);return i===1?r.lastIndex-d:d};i===1&&n.reverse();const a=e(n[n.length-2]);if(E(le(n[n.length-1],n[n.length-2]),2)<a){n.pop();const c=r.colorContrast(o[r.lastIndex],a,void 0,i),d=s(c),g=s(n[n.length-2]),y=d-g;let F=1;for(let w=n.length-y-1;w<n.length;w++){const C=s(n[w]),z=w===n.length-1?r.lastIndex:C+F;n[w]=o[z],F++}}i===1&&n.reverse()}static createColorPaletteByContrast(e,r){const n=q.createHighResolutionPalette(e),i=a=>{const u=r.stepContrast+r.stepContrast*(1-a.relativeLuminance)*r.stepContrastRamp;return E(u,2)},o=[];let s=r.preserveSource?e:n.swatches[0];o.push(s);do{const a=i(s);s=n.colorContrast(s,a,void 0,1),o.push(s)}while(s.relativeLuminance>0);if(r.preserveSource){s=e;do{const a=i(s);s=n.colorContrast(s,a,void 0,-1),o.unshift(s)}while(s.relativeLuminance<1)}return this.adjustEnd(i,n,o,-1),r.preserveSource&&this.adjustEnd(i,n,o,1),o}static from(e,r){const n=r===void 0?Kr:Object.assign(Object.assign({},Kr),r);return new q(e,Object.freeze(q.createColorPaletteByContrast(e,n)))}}const ue=U.create(1,1,1),$r=U.create(0,0,0),Zo=U.create(.5,.5,.5),sr=vt("#0078D4"),Jo=U.create(sr.r,sr.g,sr.b);function Nn(t,e,r,n,i){const o=d=>d.contrast(ue)>=i?ue:$r,s=o(t),a=o(e),u=s.relativeLuminance===a.relativeLuminance?s:o(r),c=o(n);return{rest:s,hover:a,active:u,focus:c}}class me{constructor(e,r,n,i){this.toColorString=()=>this.cssGradient,this.contrast=le.bind(null,this),this.createCSS=this.toColorString,this.color=new R(e,r,n),this.cssGradient=i,this.relativeLuminance=In(this.color),this.r=e,this.g=r,this.b=n}static fromObject(e,r){return new me(e.r,e.g,e.b,r)}}const Xo=new R(0,0,0),Ko=new R(1,1,1);function Mn(t,e,r,n,i,o,s,a,u=10,c=!1){const d=t.closestIndexOf(e);a===void 0&&(a=ut(e));function g(G){if(c){const Ft=t.closestIndexOf(e),xt=t.get(Ft),_t=G.relativeLuminance<e.relativeLuminance?Xo:Ko,Qt=Io(vt(G.toColorString()),vt(xt.toColorString()),_t).roundToPrecision(2),Ue=qo(vt(e.toColorString()),Qt);return U.from(Ue)}else return G}const y=d+a*r,F=y+a*(n-r),w=y+a*(i-r),C=y+a*(o-r),z=a===-1?0:100-u,rt=a===-1?u:100;function j(G,Ft){const xt=t.get(G);if(Ft){const _t=t.get(G+a*s),Qt=a===-1?_t:xt,Ue=a===-1?xt:_t,fi=`linear-gradient(${g(Qt).toColorString()} ${z}%, ${g(Ue).toColorString()} ${rt}%)`;return me.fromObject(Qt,fi)}else return g(xt)}return{rest:j(y,!0),hover:j(F,!0),active:j(w,!1),focus:j(C,!0)}}function ts(t,e,r,n,i,o,s,a){const u=t.closestIndexOf(e),c=ut(e),d=u+c*r,g=d+c*(n-r),y=d+c*(i-r),F=d+c*(o-r),w=`calc(100% - ${a})`;function C(z,rt){const j=t.get(z);if(rt){const G=t.get(z+c*s),Ft=`linear-gradient(${j.toColorString()} ${w}, ${G.toColorString()} ${w}, ${G.toColorString()})`;return me.fromObject(j,Ft)}else return j}return{rest:C(d,!0),hover:C(g,!0),active:C(y,!1),focus:C(F,!0)}}function es(t,e,r){return t.colorContrast(e,r)}function yt(t,e,r,n,i,o,s,a){a==null&&(a=ut(e));const u=t.closestIndexOf(t.colorContrast(e,r));return{rest:t.get(u+a*n),hover:t.get(u+a*i),active:t.get(u+a*o),focus:t.get(u+a*s)}}function rs(t,e,r,n,i,o,s,a=void 0,u,c,d,g,y,F=void 0){return Wt(e)?yt(t,e,u,c,d,g,y,F):yt(t,e,r,n,i,o,s,a)}function ns(t,e,r){return t.get(t.closestIndexOf(e)+ut(e)*r)}function tt(t,e,r,n,i,o,s){const a=t.closestIndexOf(e);return s==null&&(s=ut(e)),{rest:t.get(a+s*r),hover:t.get(a+s*n),active:t.get(a+s*i),focus:t.get(a+s*o)}}function Fr(t,e,r,n,i,o,s=void 0,a,u,c,d,g=void 0){return Wt(e)?tt(t,e,a,u,c,d,g):tt(t,e,r,n,i,o,s)}function is(t,e){return Wt(e)?ue:$r}function os(t,e,r){return Wt(e)?$r:ue}function ss(t){return U.create(t,t,t)}var zt;(function(t){t[t.LightMode=.98]="LightMode",t[t.DarkMode=.15]="DarkMode"})(zt||(zt={}));function Gt(t,e){return t.closestIndexOf(ss(e))}function as(t,e){return t.get(Gt(t,e))}function ls(t,e,r){return t.get(Gt(t,e)+r)}function Hn(t,e,r){return t.get(Gt(t,e)+r*-1)}function cs(t,e,r){return t.get(Gt(t,e)+r*-1*2)}function us(t,e,r){return t.get(Gt(t,e)+r*-1*3)}const hs={Normal:400},{create:l}=A;function f(t){return A.create({name:t,cssCustomPropertyName:null})}const Gl=l("direction").withDefault(ur.ltr),ds=l("disabled-opacity").withDefault(.3),fs=l("base-height-multiplier").withDefault(8),_l=l("base-horizontal-spacing-multiplier").withDefault(3),zn=l("density").withDefault(0),bt=l("design-unit").withDefault(4),jn=l("control-corner-radius").withDefault(4),ps=l("layer-corner-radius").withDefault(8),Q=l("stroke-width").withDefault(1),jt=l("focus-stroke-width").withDefault(2),Z=l("body-font").withDefault('"Segoe UI Variable", "Segoe UI", sans-serif'),gs=l("font-weight").withDefault(hs.Normal);function J(t){return e=>{const r=t.getValueFor(e),n=gs.getValueFor(e);if(r.endsWith("px")){const i=Number.parseFloat(r.replace("px",""));if(i<=12)return`"wght" ${n}, "opsz" 8`;if(i>24)return`"wght" ${n}, "opsz" 36`}return`"wght" ${n}, "opsz" 10.5`}}const Un=l("type-ramp-base-font-size").withDefault("14px"),vs=l("type-ramp-base-line-height").withDefault("20px"),bs=l("type-ramp-base-font-variations").withDefault(J(Un)),qn=l("type-ramp-minus-1-font-size").withDefault("12px"),Wn=l("type-ramp-minus-1-line-height").withDefault("16px"),ys=l("type-ramp-minus-1-font-variations").withDefault(J(qn)),Gn=l("type-ramp-minus-2-font-size").withDefault("10px"),ms=l("type-ramp-minus-2-line-height").withDefault("14px"),ws=l("type-ramp-minus-2-font-variations").withDefault(J(Gn)),_n=l("type-ramp-plus-1-font-size").withDefault("16px"),Ss=l("type-ramp-plus-1-line-height").withDefault("22px"),$s=l("type-ramp-plus-1-font-variations").withDefault(J(_n)),Qn=l("type-ramp-plus-2-font-size").withDefault("20px"),Fs=l("type-ramp-plus-2-line-height").withDefault("26px"),xs=l("type-ramp-plus-2-font-variations").withDefault(J(Qn)),Yn=l("type-ramp-plus-3-font-size").withDefault("24px"),ks=l("type-ramp-plus-3-line-height").withDefault("32px"),Ds=l("type-ramp-plus-3-font-variations").withDefault(J(Yn)),Zn=l("type-ramp-plus-4-font-size").withDefault("28px"),Rs=l("type-ramp-plus-4-line-height").withDefault("36px"),Cs=l("type-ramp-plus-4-font-variations").withDefault(J(Zn)),Jn=l("type-ramp-plus-5-font-size").withDefault("32px"),Vs=l("type-ramp-plus-5-line-height").withDefault("40px"),Ts=l("type-ramp-plus-5-font-variations").withDefault(J(Jn)),Xn=l("type-ramp-plus-6-font-size").withDefault("40px"),Ls=l("type-ramp-plus-6-line-height").withDefault("52px"),As=l("type-ramp-plus-6-font-variations").withDefault(J(Xn)),ht=l("base-layer-luminance").withDefault(zt.LightMode),tn=f("accent-fill-rest-delta").withDefault(0),en=f("accent-fill-hover-delta").withDefault(-2),rn=f("accent-fill-active-delta").withDefault(-5),nn=f("accent-fill-focus-delta").withDefault(0),Ps=f("accent-foreground-rest-delta").withDefault(0),Bs=f("accent-foreground-hover-delta").withDefault(3),Es=f("accent-foreground-active-delta").withDefault(-8),Os=f("accent-foreground-focus-delta").withDefault(0),Is=f("neutral-fill-rest-delta").withDefault(-1),Ns=f("neutral-fill-hover-delta").withDefault(1),Ms=f("neutral-fill-active-delta").withDefault(0),Hs=f("neutral-fill-focus-delta").withDefault(0),zs=f("neutral-fill-input-rest-delta").withDefault(-1),js=f("neutral-fill-input-hover-delta").withDefault(1),Us=f("neutral-fill-input-active-delta").withDefault(0),qs=f("neutral-fill-input-focus-delta").withDefault(-2),te=f("neutral-fill-input-alt-rest-delta").withDefault(2),on=f("neutral-fill-input-alt-hover-delta").withDefault(4),sn=f("neutral-fill-input-alt-active-delta").withDefault(6),an=f("neutral-fill-input-alt-focus-delta").withDefault(2),ct=f("neutral-fill-layer-rest-delta").withDefault(-2),Ws=f("neutral-fill-layer-hover-delta").withDefault(-3),Gs=f("neutral-fill-layer-active-delta").withDefault(-3),ee=f("neutral-fill-layer-alt-rest-delta").withDefault(-1),_s=f("neutral-fill-secondary-rest-delta").withDefault(3),Qs=f("neutral-fill-secondary-hover-delta").withDefault(2),Ys=f("neutral-fill-secondary-active-delta").withDefault(1),Zs=f("neutral-fill-secondary-focus-delta").withDefault(3),Js=f("neutral-fill-stealth-rest-delta").withDefault(0),Xs=f("neutral-fill-stealth-hover-delta").withDefault(3),Ks=f("neutral-fill-stealth-active-delta").withDefault(2),ta=f("neutral-fill-stealth-focus-delta").withDefault(0),ea=f("neutral-fill-strong-rest-delta").withDefault(0),ra=f("neutral-fill-strong-hover-delta").withDefault(8),na=f("neutral-fill-strong-active-delta").withDefault(-5),ia=f("neutral-fill-strong-focus-delta").withDefault(0),oa=f("neutral-stroke-rest-delta").withDefault(8),sa=f("neutral-stroke-hover-delta").withDefault(12),aa=f("neutral-stroke-active-delta").withDefault(6),la=f("neutral-stroke-focus-delta").withDefault(8),Kn=f("neutral-stroke-control-rest-delta").withDefault(3),ti=f("neutral-stroke-control-hover-delta").withDefault(5),ei=f("neutral-stroke-control-active-delta").withDefault(5),ri=f("neutral-stroke-control-focus-delta").withDefault(5),ca=f("neutral-stroke-divider-rest-delta").withDefault(4),ln=f("neutral-stroke-layer-rest-delta").withDefault(3),ua=f("neutral-stroke-layer-hover-delta").withDefault(3),ha=f("neutral-stroke-layer-active-delta").withDefault(3),da=f("neutral-stroke-strong-hover-delta").withDefault(0),fa=f("neutral-stroke-strong-active-delta").withDefault(0),pa=f("neutral-stroke-strong-focus-delta").withDefault(0),ga=l("neutral-base-color").withDefault(Zo),$=f("neutral-palette").withDefault(t=>Ht.from(ga.getValueFor(t))),va=l("accent-base-color").withDefault(Jo),xr=f("accent-palette").withDefault(t=>Ht.from(va.getValueFor(t))),ba=f("neutral-layer-card-container-recipe").withDefault({evaluate:t=>Hn($.getValueFor(t),ht.getValueFor(t),ct.getValueFor(t))});l("neutral-layer-card-container").withDefault(t=>ba.getValueFor(t).evaluate(t));const ya=f("neutral-layer-floating-recipe").withDefault({evaluate:t=>ls($.getValueFor(t),ht.getValueFor(t),ct.getValueFor(t))}),Ql=l("neutral-layer-floating").withDefault(t=>ya.getValueFor(t).evaluate(t)),ma=f("neutral-layer-1-recipe").withDefault({evaluate:t=>as($.getValueFor(t),ht.getValueFor(t))}),wa=l("neutral-layer-1").withDefault(t=>ma.getValueFor(t).evaluate(t)),Sa=f("neutral-layer-2-recipe").withDefault({evaluate:t=>Hn($.getValueFor(t),ht.getValueFor(t),ct.getValueFor(t))});l("neutral-layer-2").withDefault(t=>Sa.getValueFor(t).evaluate(t));const $a=f("neutral-layer-3-recipe").withDefault({evaluate:t=>cs($.getValueFor(t),ht.getValueFor(t),ct.getValueFor(t))});l("neutral-layer-3").withDefault(t=>$a.getValueFor(t).evaluate(t));const Fa=f("neutral-layer-4-recipe").withDefault({evaluate:t=>us($.getValueFor(t),ht.getValueFor(t),ct.getValueFor(t))});l("neutral-layer-4").withDefault(t=>Fa.getValueFor(t).evaluate(t));const S=l("fill-color").withDefault(t=>wa.getValueFor(t));var he;(function(t){t[t.normal=4.5]="normal",t[t.large=3]="large"})(he||(he={}));const we=f("accent-fill-recipe").withDefault({evaluate:(t,e)=>rs(xr.getValueFor(t),e||S.getValueFor(t),5,tn.getValueFor(t),en.getValueFor(t),rn.getValueFor(t),nn.getValueFor(t),void 0,8,tn.getValueFor(t),en.getValueFor(t),rn.getValueFor(t),nn.getValueFor(t),void 0)}),at=l("accent-fill-rest").withDefault(t=>we.getValueFor(t).evaluate(t).rest),mt=l("accent-fill-hover").withDefault(t=>we.getValueFor(t).evaluate(t).hover),wt=l("accent-fill-active").withDefault(t=>we.getValueFor(t).evaluate(t).active),Se=l("accent-fill-focus").withDefault(t=>we.getValueFor(t).evaluate(t).focus),$e=f("foreground-on-accent-recipe").withDefault({evaluate:t=>Nn(at.getValueFor(t),mt.getValueFor(t),wt.getValueFor(t),Se.getValueFor(t),he.normal)}),ni=l("foreground-on-accent-rest").withDefault(t=>$e.getValueFor(t).evaluate(t).rest),xa=l("foreground-on-accent-hover").withDefault(t=>$e.getValueFor(t).evaluate(t).hover),ka=l("foreground-on-accent-active").withDefault(t=>$e.getValueFor(t).evaluate(t).active);l("foreground-on-accent-focus").withDefault(t=>$e.getValueFor(t).evaluate(t).focus);const Fe=f("accent-foreground-recipe").withDefault({evaluate:(t,e)=>yt(xr.getValueFor(t),e||S.getValueFor(t),9.5,Ps.getValueFor(t),Bs.getValueFor(t),Es.getValueFor(t),Os.getValueFor(t))}),Da=l("accent-foreground-rest").withDefault(t=>Fe.getValueFor(t).evaluate(t).rest),Ra=l("accent-foreground-hover").withDefault(t=>Fe.getValueFor(t).evaluate(t).hover),Ca=l("accent-foreground-active").withDefault(t=>Fe.getValueFor(t).evaluate(t).active);l("accent-foreground-focus").withDefault(t=>Fe.getValueFor(t).evaluate(t).focus);const xe=f("accent-stroke-control-recipe").withDefault({evaluate:(t,e)=>Mn($.getValueFor(t),e||S.getValueFor(t),-3,-3,-3,-3,10,1,void 0,!0)}),Va=l("accent-stroke-control-rest").withDefault(t=>xe.getValueFor(t).evaluate(t,at.getValueFor(t)).rest),Ta=l("accent-stroke-control-hover").withDefault(t=>xe.getValueFor(t).evaluate(t,mt.getValueFor(t)).hover),La=l("accent-stroke-control-active").withDefault(t=>xe.getValueFor(t).evaluate(t,wt.getValueFor(t)).active);l("accent-stroke-control-focus").withDefault(t=>xe.getValueFor(t).evaluate(t,Se.getValueFor(t)).focus);const ke=f("neutral-fill-recipe").withDefault({evaluate:(t,e)=>Fr($.getValueFor(t),e||S.getValueFor(t),Is.getValueFor(t),Ns.getValueFor(t),Ms.getValueFor(t),Hs.getValueFor(t),void 0,2,3,1,2,void 0)}),re=l("neutral-fill-rest").withDefault(t=>ke.getValueFor(t).evaluate(t).rest),cn=l("neutral-fill-hover").withDefault(t=>ke.getValueFor(t).evaluate(t).hover),un=l("neutral-fill-active").withDefault(t=>ke.getValueFor(t).evaluate(t).active);l("neutral-fill-focus").withDefault(t=>ke.getValueFor(t).evaluate(t).focus);const De=f("neutral-fill-input-recipe").withDefault({evaluate:(t,e)=>Fr($.getValueFor(t),e||S.getValueFor(t),zs.getValueFor(t),js.getValueFor(t),Us.getValueFor(t),qs.getValueFor(t),void 0,2,3,1,0,void 0)}),Yl=l("neutral-fill-input-rest").withDefault(t=>De.getValueFor(t).evaluate(t).rest),Zl=l("neutral-fill-input-hover").withDefault(t=>De.getValueFor(t).evaluate(t).hover);l("neutral-fill-input-active").withDefault(t=>De.getValueFor(t).evaluate(t).active);const Jl=l("neutral-fill-input-focus").withDefault(t=>De.getValueFor(t).evaluate(t).focus),Re=f("neutral-fill-input-alt-recipe").withDefault({evaluate:(t,e)=>Fr($.getValueFor(t),e||S.getValueFor(t),te.getValueFor(t),on.getValueFor(t),sn.getValueFor(t),an.getValueFor(t),1,te.getValueFor(t),te.getValueFor(t)-on.getValueFor(t),te.getValueFor(t)-sn.getValueFor(t),an.getValueFor(t),1)}),Xl=l("neutral-fill-input-alt-rest").withDefault(t=>Re.getValueFor(t).evaluate(t).rest),Kl=l("neutral-fill-input-alt-hover").withDefault(t=>Re.getValueFor(t).evaluate(t).hover),tc=l("neutral-fill-input-alt-active").withDefault(t=>Re.getValueFor(t).evaluate(t).active),ec=l("neutral-fill-input-alt-focus").withDefault(t=>Re.getValueFor(t).evaluate(t).focus),Ce=f("neutral-fill-layer-recipe").withDefault({evaluate:(t,e)=>tt($.getValueFor(t),e||S.getValueFor(t),ct.getValueFor(t),Ws.getValueFor(t),Gs.getValueFor(t),ct.getValueFor(t),1)}),rc=l("neutral-fill-layer-rest").withDefault(t=>Ce.getValueFor(t).evaluate(t).rest);l("neutral-fill-layer-hover").withDefault(t=>Ce.getValueFor(t).evaluate(t).hover);l("neutral-fill-layer-active").withDefault(t=>Ce.getValueFor(t).evaluate(t).active);const Aa=f("neutral-fill-layer-alt-recipe").withDefault({evaluate:(t,e)=>tt($.getValueFor(t),e||S.getValueFor(t),ee.getValueFor(t),ee.getValueFor(t),ee.getValueFor(t),ee.getValueFor(t))}),nc=l("neutral-fill-layer-alt-rest").withDefault(t=>Aa.getValueFor(t).evaluate(t).rest),Ve=f("neutral-fill-secondary-recipe").withDefault({evaluate:(t,e)=>tt($.getValueFor(t),e||S.getValueFor(t),_s.getValueFor(t),Qs.getValueFor(t),Ys.getValueFor(t),Zs.getValueFor(t))}),Pa=l("neutral-fill-secondary-rest").withDefault(t=>Ve.getValueFor(t).evaluate(t).rest),ic=l("neutral-fill-secondary-hover").withDefault(t=>Ve.getValueFor(t).evaluate(t).hover),oc=l("neutral-fill-secondary-active").withDefault(t=>Ve.getValueFor(t).evaluate(t).active),sc=l("neutral-fill-secondary-focus").withDefault(t=>Ve.getValueFor(t).evaluate(t).focus),Te=f("neutral-fill-stealth-recipe").withDefault({evaluate:(t,e)=>tt($.getValueFor(t),e||S.getValueFor(t),Js.getValueFor(t),Xs.getValueFor(t),Ks.getValueFor(t),ta.getValueFor(t))}),de=l("neutral-fill-stealth-rest").withDefault(t=>Te.getValueFor(t).evaluate(t).rest),ii=l("neutral-fill-stealth-hover").withDefault(t=>Te.getValueFor(t).evaluate(t).hover),oi=l("neutral-fill-stealth-active").withDefault(t=>Te.getValueFor(t).evaluate(t).active),ac=l("neutral-fill-stealth-focus").withDefault(t=>Te.getValueFor(t).evaluate(t).focus),Le=f("neutral-fill-strong-recipe").withDefault({evaluate:(t,e)=>yt($.getValueFor(t),e||S.getValueFor(t),4.5,ea.getValueFor(t),ra.getValueFor(t),na.getValueFor(t),ia.getValueFor(t))}),lc=l("neutral-fill-strong-rest").withDefault(t=>Le.getValueFor(t).evaluate(t).rest),cc=l("neutral-fill-strong-hover").withDefault(t=>Le.getValueFor(t).evaluate(t).hover),uc=l("neutral-fill-strong-active").withDefault(t=>Le.getValueFor(t).evaluate(t).active);l("neutral-fill-strong-focus").withDefault(t=>Le.getValueFor(t).evaluate(t).focus);const Ae=f("neutral-foreground-recipe").withDefault({evaluate:(t,e)=>yt($.getValueFor(t),e||S.getValueFor(t),16,0,-19,-30,0)}),fe=l("neutral-foreground-rest").withDefault(t=>Ae.getValueFor(t).evaluate(t).rest),hc=l("neutral-foreground-hover").withDefault(t=>Ae.getValueFor(t).evaluate(t).hover),dc=l("neutral-foreground-active").withDefault(t=>Ae.getValueFor(t).evaluate(t).active);l("neutral-foreground-focus").withDefault(t=>Ae.getValueFor(t).evaluate(t).focus);const Ba=f("neutral-foreground-hint-recipe").withDefault({evaluate:(t,e)=>es($.getValueFor(t),e||S.getValueFor(t),4.5)}),fc=l("neutral-foreground-hint").withDefault(t=>Ba.getValueFor(t).evaluate(t)),Pe=f("neutral-stroke-recipe").withDefault({evaluate:(t,e)=>tt($.getValueFor(t),e||S.getValueFor(t),oa.getValueFor(t),sa.getValueFor(t),aa.getValueFor(t),la.getValueFor(t))}),dr=l("neutral-stroke-rest").withDefault(t=>Pe.getValueFor(t).evaluate(t).rest),Ea=l("neutral-stroke-hover").withDefault(t=>Pe.getValueFor(t).evaluate(t).hover),Oa=l("neutral-stroke-active").withDefault(t=>Pe.getValueFor(t).evaluate(t).active);l("neutral-stroke-focus").withDefault(t=>Pe.getValueFor(t).evaluate(t).focus);const Be=f("neutral-stroke-control-recipe").withDefault({evaluate:(t,e)=>Mn($.getValueFor(t),e||S.getValueFor(t),Kn.getValueFor(t),ti.getValueFor(t),ei.getValueFor(t),ri.getValueFor(t),5)}),Ia=l("neutral-stroke-control-rest").withDefault(t=>Be.getValueFor(t).evaluate(t).rest),Na=l("neutral-stroke-control-hover").withDefault(t=>Be.getValueFor(t).evaluate(t).hover),Ma=l("neutral-stroke-control-active").withDefault(t=>Be.getValueFor(t).evaluate(t).active);l("neutral-stroke-control-focus").withDefault(t=>Be.getValueFor(t).evaluate(t).focus);const Ha=f("neutral-stroke-divider-recipe").withDefault({evaluate:(t,e)=>ns($.getValueFor(t),e||S.getValueFor(t),ca.getValueFor(t))}),hn=l("neutral-stroke-divider-rest").withDefault(t=>Ha.getValueFor(t).evaluate(t)),Ee=f("neutral-stroke-input-recipe").withDefault({evaluate:(t,e)=>ts($.getValueFor(t),e||S.getValueFor(t),Kn.getValueFor(t),ti.getValueFor(t),ei.getValueFor(t),ri.getValueFor(t),20,Q.getValueFor(t)+"px")}),pc=l("neutral-stroke-input-rest").withDefault(t=>Ee.getValueFor(t).evaluate(t).rest),gc=l("neutral-stroke-input-hover").withDefault(t=>Ee.getValueFor(t).evaluate(t).hover);l("neutral-stroke-input-active").withDefault(t=>Ee.getValueFor(t).evaluate(t).active);l("neutral-stroke-input-focus").withDefault(t=>Ee.getValueFor(t).evaluate(t).focus);const kr=f("neutral-stroke-layer-recipe").withDefault({evaluate:(t,e)=>tt($.getValueFor(t),e||S.getValueFor(t),ln.getValueFor(t),ua.getValueFor(t),ha.getValueFor(t),ln.getValueFor(t))}),za=l("neutral-stroke-layer-rest").withDefault(t=>kr.getValueFor(t).evaluate(t).rest);l("neutral-stroke-layer-hover").withDefault(t=>kr.getValueFor(t).evaluate(t).hover);l("neutral-stroke-layer-active").withDefault(t=>kr.getValueFor(t).evaluate(t).active);const Oe=f("neutral-stroke-strong-recipe").withDefault({evaluate:(t,e)=>yt($.getValueFor(t),e||S.getValueFor(t),5.5,0,da.getValueFor(t),fa.getValueFor(t),pa.getValueFor(t))}),vc=l("neutral-stroke-strong-rest").withDefault(t=>Oe.getValueFor(t).evaluate(t).rest),bc=l("neutral-stroke-strong-hover").withDefault(t=>Oe.getValueFor(t).evaluate(t).hover),yc=l("neutral-stroke-strong-active").withDefault(t=>Oe.getValueFor(t).evaluate(t).active);l("neutral-stroke-strong-focus").withDefault(t=>Oe.getValueFor(t).evaluate(t).focus);const ja=f("focus-stroke-outer-recipe").withDefault({evaluate:t=>is($.getValueFor(t),S.getValueFor(t))}),Dr=l("focus-stroke-outer").withDefault(t=>ja.getValueFor(t).evaluate(t)),Ua=f("focus-stroke-inner-recipe").withDefault({evaluate:t=>os(xr.getValueFor(t),S.getValueFor(t),Dr.getValueFor(t))}),qa=l("focus-stroke-inner").withDefault(t=>Ua.getValueFor(t).evaluate(t)),Ie=f("foreground-on-accent-large-recipe").withDefault({evaluate:t=>Nn(at.getValueFor(t),mt.getValueFor(t),wt.getValueFor(t),Se.getValueFor(t),he.large)});l("foreground-on-accent-rest-large").withDefault(t=>Ie.getValueFor(t).evaluate(t).rest);l("foreground-on-accent-hover-large").withDefault(t=>Ie.getValueFor(t).evaluate(t,mt.getValueFor(t)).hover);l("foreground-on-accent-active-large").withDefault(t=>Ie.getValueFor(t).evaluate(t,wt.getValueFor(t)).active);l("foreground-on-accent-focus-large").withDefault(t=>Ie.getValueFor(t).evaluate(t,Se.getValueFor(t)).focus);const Wa=l("neutral-fill-inverse-rest-delta").withDefault(0),Ga=l("neutral-fill-inverse-hover-delta").withDefault(-3),_a=l("neutral-fill-inverse-active-delta").withDefault(7),Qa=l("neutral-fill-inverse-focus-delta").withDefault(0);function Ya(t,e,r,n,i,o){const s=ut(e),a=t.closestIndexOf(t.colorContrast(e,14)),u=a+s*Math.abs(r-n),c=s===1?r<n:s*r>s*n;let d,g;return c?(d=a,g=u):(d=u,g=a),{rest:t.get(d),hover:t.get(g),active:t.get(d+s*i),focus:t.get(d+s*o)}}const Ne=f("neutral-fill-inverse-recipe").withDefault({evaluate:(t,e)=>Ya($.getValueFor(t),e||S.getValueFor(t),Wa.getValueFor(t),Ga.getValueFor(t),_a.getValueFor(t),Qa.getValueFor(t))});l("neutral-fill-inverse-rest").withDefault(t=>Ne.getValueFor(t).evaluate(t).rest);l("neutral-fill-inverse-hover").withDefault(t=>Ne.getValueFor(t).evaluate(t).hover);l("neutral-fill-inverse-active").withDefault(t=>Ne.getValueFor(t).evaluate(t).active);l("neutral-fill-inverse-focus").withDefault(t=>Ne.getValueFor(t).evaluate(t).focus);const Za=M`
  font-family: ${Z};
  font-size: ${Un};
  line-height: ${vs};
  font-weight: initial;
  font-variation-settings: ${bs};
`,Ja=M`
  font-family: ${Z};
  font-size: ${qn};
  line-height: ${Wn};
  font-weight: initial;
  font-variation-settings: ${ys};
`;M`
  font-family: ${Z};
  font-size: ${Gn};
  line-height: ${ms};
  font-weight: initial;
  font-variation-settings: ${ws};
`;M`
  font-family: ${Z};
  font-size: ${_n};
  line-height: ${Ss};
  font-weight: initial;
  font-variation-settings: ${$s};
`;M`
  font-family: ${Z};
  font-size: ${Qn};
  line-height: ${Fs};
  font-weight: initial;
  font-variation-settings: ${xs};
`;M`
  font-family: ${Z};
  font-size: ${Yn};
  line-height: ${ks};
  font-weight: initial;
  font-variation-settings: ${Ds};
`;M`
  font-family: ${Z};
  font-size: ${Zn};
  line-height: ${Rs};
  font-weight: initial;
  font-variation-settings: ${Cs};
`;M`
  font-family: ${Z};
  font-size: ${Jn};
  line-height: ${Vs};
  font-weight: initial;
  font-variation-settings: ${Ts};
`;M`
  font-family: ${Z};
  font-size: ${Xn};
  line-height: ${Ls};
  font-weight: initial;
  font-variation-settings: ${As};
`;const Xa=M`
  outline: calc(${jt} * 1px) solid ${Dr};
  outline-offset: calc(${jt} * -1px);
`,mc=M`
  outline: calc(${jt} * 1px) solid ${Dr};
  outline-offset: calc(${Q} * 1px);
`,dn=M`(${fs} + ${zn}) * ${bt}`;function Me(t,e,r,n){var i=arguments.length,o=i<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,r):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(t,e,r,n);else for(var a=t.length-1;a>=0;a--)(s=t[a])&&(o=(i<3?s(o):i>3?s(e,r,o):s(e,r))||o);return i>3&&o&&Object.defineProperty(e,r,o),o}const dt=A.create({name:"elevation-shadow",cssCustomPropertyName:null}).withDefault({evaluate:(t,e,r)=>{let n=.12,i=.14;e>16&&(n=.2,i=.24);const o=`0 0 2px rgba(0, 0, 0, ${n})`,s=`0 calc(${e} * 0.5px) calc((${e} * 1px)) rgba(0, 0, 0, ${i})`;return`${o}, ${s}`}}),Ka=A.create("elevation-shadow-card-rest-size").withDefault(4),tl=A.create("elevation-shadow-card-hover-size").withDefault(8),el=A.create("elevation-shadow-card-active-size").withDefault(0),rl=A.create("elevation-shadow-card-focus-size").withDefault(8),nl=A.create("elevation-shadow-card-rest").withDefault(t=>dt.getValueFor(t).evaluate(t,Ka.getValueFor(t)));A.create("elevation-shadow-card-hover").withDefault(t=>dt.getValueFor(t).evaluate(t,tl.getValueFor(t)));A.create("elevation-shadow-card-active").withDefault(t=>dt.getValueFor(t).evaluate(t,el.getValueFor(t)));A.create("elevation-shadow-card-focus").withDefault(t=>dt.getValueFor(t).evaluate(t,rl.getValueFor(t)));const il=A.create("elevation-shadow-tooltip-size").withDefault(16),wc=A.create("elevation-shadow-tooltip").withDefault(t=>dt.getValueFor(t).evaluate(t,il.getValueFor(t))),ol=A.create("elevation-shadow-flyout-size").withDefault(32),Sc=A.create("elevation-shadow-flyout").withDefault(t=>dt.getValueFor(t).evaluate(t,ol.getValueFor(t))),sl=A.create("elevation-shadow-dialog-size").withDefault(128),$c=A.create("elevation-shadow-dialog").withDefault(t=>dt.getValueFor(t).evaluate(t,sl.getValueFor(t))),al=(t,e,r,n="[disabled]")=>P`
    ${ye("inline-flex")}
    
    :host {
      position: relative;
      box-sizing: border-box;
      ${Za}
      height: calc(${dn} * 1px);
      min-width: calc(${dn} * 1px);
      color: ${fe};
      border-radius: calc(${jn} * 1px);
      fill: currentcolor;
    }

    .control {
      border: calc(${Q} * 1px) solid transparent;
      flex-grow: 1;
      box-sizing: border-box;
      display: inline-flex;
      justify-content: center;
      align-items: center;
      padding: 0 calc((10 + (${bt} * 2 * ${zn})) * 1px);
      white-space: nowrap;
      outline: none;
      text-decoration: none;
      color: inherit;
      border-radius: inherit;
      fill: inherit;
      font-family: inherit;
    }

    .control,
    .end,
    .start {
      font: inherit;
    }

    .control.icon-only {
      padding: 0;
      line-height: 0;
    }

    .control:${lt} {
      ${Xa}
    }

    .control::-moz-focus-inner {
      border: 0;
    }

    .content {
      pointer-events: none;
    }

    .start,
    .end {
      display: flex;
      pointer-events: none;
    }

    .start {
      margin-inline-end: 11px;
    }

    .end {
      margin-inline-start: 11px;
    }
  `,ll=(t,e,r,n="[disabled]")=>P`
    .control {
      background: padding-box linear-gradient(${re}, ${re}),
        border-box ${Ia};
    }

    :host(${r}:hover) .control {
      background: padding-box linear-gradient(${cn}, ${cn}),
        border-box ${Na};
    }

    :host(${r}:active) .control {
      background: padding-box linear-gradient(${un}, ${un}),
        border-box ${Ma};
    }

    :host(${n}) .control {
      background: padding-box linear-gradient(${re}, ${re}),
        border-box ${dr};
    }
  `.withBehaviors($t(P`
        .control {
          background: ${p.ButtonFace};
          border-color: ${p.ButtonText};
          color: ${p.ButtonText};
        }

        :host(${r}:hover) .control,
        :host(${r}:active) .control {
          forced-color-adjust: none;
          background: ${p.HighlightText};
          border-color: ${p.Highlight};
          color: ${p.Highlight};
        }

        :host(${n}) .control {
          background: transparent;
          border-color: ${p.GrayText};
          color: ${p.GrayText};
        }

        .control:${lt} {
          outline-color: ${p.CanvasText};
        }

        :host([href]) .control {
          background: transparent;
          border-color: ${p.LinkText};
          color: ${p.LinkText};
        }

        :host([href]:hover) .control,
        :host([href]:active) .control {
          background: transparent;
          border-color: ${p.CanvasText};
          color: ${p.CanvasText};
        }
    `)),cl=(t,e,r,n="[disabled]")=>P`
    .control {
      background: padding-box linear-gradient(${at}, ${at}),
        border-box ${Va};
      color: ${ni};
    }

    :host(${r}:hover) .control {
      background: padding-box linear-gradient(${mt}, ${mt}),
        border-box ${Ta};
      color: ${xa};
    }

    :host(${r}:active) .control {
      background: padding-box linear-gradient(${wt}, ${wt}),
        border-box ${La};
      color: ${ka};
    }

    :host(${n}) .control {
      background: ${at};
    }

    .control:${lt} {
      box-shadow: 0 0 0 calc(${jt} * 1px) ${qa} inset !important;
    }
  `.withBehaviors($t(P`
        .control {
          forced-color-adjust: none;
          background: ${p.Highlight};
          color: ${p.HighlightText};
        }

        :host(${r}:hover) .control,
        :host(${r}:active) .control {
          background: ${p.HighlightText};
          border-color: ${p.Highlight};
          color: ${p.Highlight};
        }

        :host(${n}) .control {
          background: transparent;
          border-color: ${p.GrayText};
          color: ${p.GrayText};
        }

        .control:${lt} {
          outline-color: ${p.CanvasText};
          box-shadow: 0 0 0 calc(${jt} * 1px) ${p.HighlightText} inset !important;
        }

        :host([href]) .control {
          background: ${p.LinkText};
          color: ${p.HighlightText};
        }

        :host([href]:hover) .control,
        :host([href]:active) .control {
          background: ${p.ButtonFace};
          border-color: ${p.LinkText};
          color: ${p.LinkText};
        }
      `));const ul=(t,e,r,n="[disabled]")=>P`
    :host {
      color: ${Da};
    }

    .control {
      background: ${de};
    }

    :host(${r}:hover) .control {
      background: ${ii};
      color: ${Ra};
    }

    :host(${r}:active) .control {
      background: ${oi};
      color: ${Ca};
    }

    :host(${n}) .control {
      background: ${de};
    }
  `.withBehaviors($t(P`
        :host {
          color: ${p.ButtonText};
        }

        .control {
          forced-color-adjust: none;
          background: transparent;
        }

        :host(${r}:hover) .control,
        :host(${r}:active) .control {
          background: transparent;
          border-color: ${p.ButtonText};
          color: ${p.ButtonText};
        }

        :host(${n}) .control {
          background: transparent;
          color: ${p.GrayText};
        }

        .control:${lt} {
          outline-color: ${p.CanvasText};
        }

        :host([href]) .control {
          color: ${p.LinkText};
        }

        :host([href]:hover) .control,
        :host([href]:active) .control {
          border-color: ${p.LinkText};
          color: ${p.LinkText};
        }
      `)),hl=(t,e,r,n="[disabled]")=>P`
    .control {
      background: transparent !important;
      border-color: ${dr};
    }

    :host(${r}:hover) .control {
      border-color: ${Ea};
    }

    :host(${r}:active) .control {
      border-color: ${Oa};
    }

    :host(${n}) .control {
      background: transparent !important;
      border-color: ${dr};
    }
  `.withBehaviors($t(P`
        .control {
          border-color: ${p.ButtonText};
          color: ${p.ButtonText};
        }

        :host(${r}:hover) .control,
        :host(${r}:active) .control {
          background: ${p.HighlightText};
          border-color: ${p.Highlight};
          color: ${p.Highlight};
        }

        :host(${n}) .control {
          border-color: ${p.GrayText};
          color: ${p.GrayText};
        }

        .control:${lt} {
          outline-color: ${p.CanvasText};
        }

        :host([href]) .control {
          border-color: ${p.LinkText};
          color: ${p.LinkText};
        }

        :host([href]:hover) .control,
        :host([href]:active) .control {
          border-color: ${p.CanvasText};
          color: ${p.CanvasText};
        }
      `)),dl=(t,e,r,n="[disabled]")=>P`
    .control {
      background: ${de};
    }

    :host(${r}:hover) .control {
      background: ${ii};
    }

    :host(${r}:active) .control {
      background: ${oi};
    }

    :host(${n}) .control {
      background: ${de};
    }
  `.withBehaviors($t(P`
        .control {
          forced-color-adjust: none;
          background: transparent;
          color: ${p.ButtonText};
        }

        :host(${r}:hover) .control,
        :host(${r}:active) .control {
          background: transparent;
          border-color: ${p.ButtonText};
          color: ${p.ButtonText};
        }

        :host(${n}) .control {
          background: transparent;
          color: ${p.GrayText};
        }
        
        .control:${lt} {
          outline-color: ${p.CanvasText};
        }

        :host([href]) .control {
          color: ${p.LinkText};
        }

        :host([href]:hover) .control,
        :host([href]:active) .control {
          background: transparent;
          border-color: ${p.LinkText};
          color: ${p.LinkText};
        }
      `));function Tt(t,e){return new Ao("appearance",t,e)}const fl=(t,e)=>P`
    ${ye("inline-block")} :host {
      box-sizing: border-box;
      ${Ja};
    }

    .control {
      border-radius: calc(${jn} * 1px);
      padding: calc(((${bt} * 0.5) - ${Q}) * 1px) calc((${bt} - ${Q}) * 1px);
      border: calc(${Q} * 1px) solid transparent;
    }

    :host(.lightweight) .control {
      background: transparent;
      color: ${fe};
      font-weight: 600;
    }

    :host(.accent) .control {
      background: ${at};
      color: ${ni};
    }

    :host(.neutral) .control {
      background: ${Pa};
      color: ${fe};
    }

    :host([circular]) .control {
      border-radius: 100px;
      min-width: calc(${Wn} - calc(${bt} * 1px));
      display: flex;
      align-items: center;
      justify-content: center;
    }
  `;class si extends Ut{constructor(){super(...arguments),this.appearance="lightweight"}appearanceChanged(e,r){e!==r&&m.queueUpdate(()=>{this.classList.add(r),this.classList.remove(e)})}}Me([v({mode:"fromView"})],si.prototype,"appearance",void 0);const pl=si.compose({baseName:"badge",baseClass:Ut,template:co,styles:fl}),ot=":not([disabled])",X="[disabled]",gl=(t,e)=>P`
    :host(${ot}) .control {
      cursor: pointer;
    }

    :host(${X}) .control {
      cursor: ${Po};
    }

    @media (forced-colors: none) {
      :host(${X}) .control {
        opacity: ${ds};
      }
    }

    ${al(t,e,ot,X)}
  `.withBehaviors(Tt("neutral",ll(t,e,ot,X)),Tt("accent",cl(t,e,ot,X)),Tt("lightweight",ul(t,e,ot,X)),Tt("outline",hl(t,e,ot,X)),Tt("stealth",dl(t,e,ot,X)));class ai extends H{appearanceChanged(e,r){e!==r&&(this.classList.add(r),this.classList.remove(e))}connectedCallback(){super.connectedCallback(),this.appearance||(this.appearance="neutral")}defaultSlottedContentChanged(){const e=this.defaultSlottedContent.filter(r=>r.nodeType===Node.ELEMENT_NODE);e.length===1&&e[0]instanceof SVGElement?this.control.classList.add("icon-only"):this.control.classList.remove("icon-only")}}Me([v],ai.prototype,"appearance",void 0);const vl=ai.compose({baseName:"button",baseClass:H,template:uo,styles:gl,shadowOptions:{delegatesFocus:!0}}),bl=(t,e)=>P`
    ${ye("block")} :host {
      display: block;
      contain: content;
      height: var(--card-height, 100%);
      width: var(--card-width, 100%);
      box-sizing: border-box;
      background: ${S};
      color: ${fe};
      border: calc(${Q} * 1px) solid ${za};
      border-radius: calc(${ps} * 1px);
      box-shadow: ${nl};
    }

    :host {
      content-visibility: auto;
    }
  `.withBehaviors($t(P`
        :host {
          background: ${p.Canvas};
          color: ${p.CanvasText};
        }
      `));class Rr extends Pn{cardFillColorChanged(e,r){if(r){const n=vt(r);n!==null&&(this.neutralPaletteSource=r,S.setValueFor(this,U.create(n.r,n.g,n.b)))}}neutralPaletteSourceChanged(e,r){if(r){const n=vt(r),i=U.create(n.r,n.g,n.b);$.setValueFor(this,Ht.create(i))}}handleChange(e,r){this.cardFillColor||S.setValueFor(this,n=>Ce.getValueFor(n).evaluate(n,S.getValueFor(e)).rest)}connectedCallback(){super.connectedCallback();const e=ae(this);if(e){const r=k.getNotifier(e);r.subscribe(this,"fillColor"),r.subscribe(this,"neutralPalette"),this.handleChange(e,"fillColor")}}}Me([v({attribute:"card-fill-color",mode:"fromView"})],Rr.prototype,"cardFillColor",void 0);Me([v({attribute:"neutral-palette-source",mode:"fromView"})],Rr.prototype,"neutralPaletteSource",void 0);const yl=Rr.compose({baseName:"card",baseClass:Pn,template:go,styles:bl}),ml=(t,e)=>P`
    ${ye("block")} :host {
      box-sizing: content-box;
      height: 0;
      border: none;
      border-top: calc(${Q} * 1px) solid ${hn};
    }

    :host([orientation="vertical"]) {
      border: none;
      height: 100%;
      margin: 0 calc(${bt} * 1px);
      border-left: calc(${Q} * 1px) solid ${hn};
  }
  `,wl=Sr.compose({baseName:"divider",template:Vo,styles:ml});function Sl(t){return En.getOrCreate(t).withPrefix("fluent")}/**
 * @license MIT
 * ============================================================================
 * src/data/launcherData.ts — Consumer-Friendly Content for RaggieSoft Launcher
 * Property: https://launcher.raggiesoft.com (raggiesoft-launcher)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL TYPESCRIPT DATA GUIDE):
 *   What is this file?
 *     This TypeScript module stores all routes, application cards, update
 *     walkthrough steps, and everyday questions for `https://launcher.raggiesoft.com`.
 *
 *   Consumer-Friendly Language Rule:
 *     Every headline, description, and bullet point here is written in warm,
 *     everyday language for book readers, music listeners, and PC gamers—with
 *     zero intimidating developer or compiler jargon!
 * ============================================================================
 */const $l="https://assets.raggiesoft.com/raggiesoft-launcher/images",Fl={logoSvg:`${$l}/launcher-logo.svg`},He=[{path:"/",navLabel:"Overview",seoTitle:"RaggieSoft Launcher | Desktop App Hub for Books & Music",seoDescription:"Discover, install, open, and update RaggieSoft Book Reader, The Listening Room, Backstage, and StoreTrainer from one calm, account-free desktop home.",inMainNav:!0},{path:"/apps",navLabel:"Included Apps",seoTitle:"Desktop Apps in RaggieSoft Launcher | Books, Music & Games",seoDescription:"Explore all applications managed by RaggieSoft Launcher: Book Reader, The Listening Room, RaggieSoft Backstage, and StoreTrainer.",inMainNav:!0},{path:"/updates",navLabel:"Easy Updates & Safety",seoTitle:"One-Click Updates & Safe Uninstalls | RaggieSoft Launcher",seoDescription:"See how RaggieSoft Launcher and the built-in Software Update Wizard keep your apps current while protecting your saved books, music, and games.",inMainNav:!0},{path:"/cleanup",navLabel:"Cleanup Tool",seoTitle:"RaggieSoft Cleanup | Portable Book & Account Remover",seoDescription:"Download the standalone RaggieSoft Cleanup utility to remove leftover downloaded books, music, and broken shortcuts on shared computers without installing.",inMainNav:!0},{path:"/faq",navLabel:"Questions & Tips",seoTitle:"Questions & Offline Reading Tips | RaggieSoft Launcher",seoDescription:"Plain-English answers about offline reading and listening, account-free setup, Light and Dark themes, and managing offline library space.",inMainNav:!0},{path:"/404",navLabel:"404",seoTitle:"Page Not Found | RaggieSoft Launcher",seoDescription:"We could not find a page at this address—return to RaggieSoft Launcher or explore the full RaggieSoft directory at The Uncharted Waystation.",inMainNav:!1,noindex:!0}],ar=[{id:"book-reader",title:"RaggieSoft Book Reader",imprint:"Ocean View Archives & Story Crossroads",category:"reading",categoryBadge:"Books & Interactive Novels",icon:"📖",summary:"Read every Ocean View Archives novel and interactive Story Crossroads adventure offline on your computer with adjustable font sizes, warm reading themes, full-color illustrations, and one-click chapter soundtracks.",highlights:["Download complete novels with artwork for airplane, commuter, or cabin offline reading.","Customize text size, line spacing, and Daylight, Sepia, or Night reading palettes.","Jump straight into chapter songs in The Listening Room or bonus notes in Backstage without losing your page."],webUrl:"https://books.raggiesoft.com",webLabel:"Open Web Edition (books.raggiesoft.com)",secondaryUrl:"https://crossroads.raggiesoft.com",secondaryLabel:"Explore Story Crossroads"},{id:"listening-room",title:"The Listening Room",imprint:"Engine Room Records",category:"music",categoryBadge:"Music & Sing-Along Lyrics",icon:"🎧",summary:"Stream or save full Engine Room Records albums on your desktop with gapless playback, synchronized line-by-line lyrics, album liner notes, and keyboard media controls.",highlights:["Save favorite albums from The Stardust Engine, Crimson Node, Firelight, and more for offline listening.","Watch lyrics highlight in time with the vocals—or jump to any verse by clicking a line.","Plays seamlessly alongside RaggieSoft Book Reader when exploring soundtrack-paired chapters."],webUrl:"https://music.raggiesoft.com",webLabel:"Open Web Edition (music.raggiesoft.com)",secondaryUrl:"https://engineroom.raggiesoft.com",secondaryLabel:"Meet All 7 Bands"},{id:"backstage",title:"RaggieSoft Backstage",imprint:"RaggieSoft Media Bonus Features",category:"reading",categoryBadge:"Behind the Scenes & Story Arcs",icon:"🎬",summary:"Like the bonus-features disc inside a favorite box set: explore behind-the-scenes essays, character correspondence, curated multi-book Story Arcs, and standalone alternate-path stories.",highlights:["Browse spoiler-marked commentary and production stories organized by book and musical era.","Follow guided Story Arcs across interconnected novels in chronological order.","Opens instantly when clicking a Bonus Feature card inside RaggieSoft Book Reader."],webUrl:"https://backstage.raggiesoft.com",webLabel:"Open Web Edition (backstage.raggiesoft.com)"},{id:"storetrainer",title:"RaggieSoft StoreTrainer 2.0",imprint:"PC Game & Trainer Organizer",category:"games",categoryBadge:"PC Games & Trainers",icon:"🕹️",summary:"Keep your classic and modern PC games paired with their companion trainers, downloaded trainer ZIP archives, pre-launch save-game backups, and floating shortcut key cheat cards.",highlights:['Launch with your chosen trainer—or click "Launch Game Only (No Trainer)" anytime for standard play.',"Extract trainer ZIP files straight into your game folder, view classic ASCII info files, and pop out an Always-On-Top Cheat Card.","Includes a 3-step StoreFile Upgrade Wizard that imports classic StoreTrainer 1.0 & 1.1 profiles while leaving your originals untouched."],webUrl:"https://storetrainer.raggiesoft.com",webLabel:"Visit StoreTrainer Portal",secondaryUrl:"https://github.com/raggiesoft/storetrainer",secondaryLabel:"View Open-Source Archive"},{id:"storetrainer-classic",title:"StoreTrainer Classic (v1.1 Retro Edition)",imprint:"Vintage Windows 95 – 2000 Preservation",category:"games",categoryBadge:"Retro PC Preservation",icon:"💾",summary:"Built for collectors running real vintage Windows 95, Windows 98, or Windows 2000 gaming PCs—and automatically recognized by RaggieSoft Launcher when installed on modern PCs too.",highlights:["Preserves the lightweight classic design Michael originally hand-built inside Windows 2000.","Saves classic My StoreFiles profiles that remain 100% compatible between v1.0 and v1.1.","Automatically disables internet update checks when installed on offline vintage PCs."],webUrl:"https://storetrainer.raggiesoft.com/installer",webLabel:"Explore Retro Edition"}],xl=[{icon:"🔓",title:"Zero Sign-Ins, Zero Background Bloat",body:"RaggieSoft Launcher only runs when you open it—never sitting in your system tray, never asking for an email account, and never interrupting your day with pop-ups."},{icon:"⚡",title:"Express Setup or Custom Control",body:"Every RaggieSoft setup wizard lets you pick one-click Express Setup for sensible defaults, or Custom Setup to choose your exact folder, shortcuts, and file preferences."},{icon:"🛡️",title:"Your Offline Library Always Stays Safe",body:"Updating or removing an app never deletes your downloaded books, music albums, reading preferences, or saved game profiles unless you explicitly check the box to clear them."}],kl="https://assets.raggiesoft.com/desktop-apps/windows/utilities/raggiesoft-cleanup/RaggieSoftCleanup.exe",Dl=[{icon:"🔄",title:"Shared Software Update Wizard",body:'Click "Check for Updates" inside RaggieSoft Launcher—or inside the About window of any RaggieSoft app—to check all of your installed RaggieSoft apps in one step.'},{icon:"🎛️",title:"Step-by-Step or One-Click Quiet Mode",body:"Prefer seeing every setup screen? Leave Quick Install unchecked. Prefer updating in a single click? Turn on Quick Install inside Launcher for smooth, hands-free updates."},{icon:"👤",title:"Works With or Without Administrator Access",body:'Install for everyone on a family PC, or choose "Install for me only" to set up RaggieSoft apps inside your personal account folder with zero administrator password prompts.'}],Rl=[{question:"Do I need to create an account or stay connected to the internet?",answer:"Never! None of our desktop apps or websites use accounts, subscriptions, or sign-in walls. Once you download a book in Book Reader or an album in The Listening Room, you can read and listen completely offline."},{question:"Can I still read books and listen to music in my web browser without installing anything?",answer:"Yes! Every RaggieSoft desktop app has a full-featured web twin—including books.raggiesoft.com, music.raggiesoft.com, and backstage.raggiesoft.com—that works immediately on phones, tablets, Macs, Linux PCs, and Windows computers."},{question:"What happens to my downloaded books, music, and StoreTrainer profiles when an app updates?",answer:"They stay 100% untouched. Even if you uninstall an app, your offline downloads and personal font/theme preferences are kept safe by default so you never lose your spot."},{question:"How do I check how much disk space my offline books and albums are using?",answer:"Look at the bottom bar of RaggieSoft Launcher: it shows the exact size of your downloaded offline library alongside one-click buttons to open the folder or clear cached downloads whenever you want."},{question:"What if someone else removed a RaggieSoft app on our shared computer, and I still have downloaded books or music in my account?",answer:"Grab our standalone RaggieSoft Cleanup tool on the Cleanup Tool page! It runs right from your Downloads folder without installing anything and lets you remove leftover downloaded books, music albums, caches, and broken shortcuts from your own account—even without an administrator password."},{question:"Where can I see the full map of every RaggieSoft website and story world?",answer:"Visit The Uncharted Waystation (waystation.raggiesoft.com) for our complete searchable directory of every RaggieSoft site, or visit Jessica’s Study (jessica.raggiesoft.com) to read the personal story behind why each project was created!"}];/**
 * @license MIT
 * ============================================================================
 * src/data/launcherI18n.ts — 9-Language Consumer Dictionary for Launcher Portal
 * Property: https://launcher.raggiesoft.com (raggiesoft-launcher)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL MULTILINGUAL ARCHITECTURE GUIDE):
 *   What does this file do?
 *     Provides full 9-language translations (`en-us`, `x-valdauran`, `fr-ca`,
 *     `en-gb`, `en-ca`, `de`, `fr`, `cs`, `la`) for `launcher.raggiesoft.com`
 *     so visitors switching languages anywhere across RaggieSoft see every
 *     navigation item, headline, app card, search filter, update guide,
 *     cleanup page, FAQ, theme button, and footer translated immediately with
 *     slug-free URLs and zero page reloads.
 *
 *   Valdauràn Protection Rule:
 *     Whenever `x-valdauran` is active, `syncLauncherDocumentLocale()` stamps
 *     `lang="x-valdauran" translate="no" class="notranslate"` on `<html>` plus
 *     `<meta name="google" content="notranslate">` in `<head>`.
 * ============================================================================
 */const Cl={"en-us":"en-US"};function Vl(t){return"en-us"}const Tl={skipToMain:"Skip to main content",brandSub:"RaggieSoft Home • Books, Music & Games",openMenu:"Open menu",closeMenu:"Close menu",navAria:"RaggieSoft Launcher Navigation",nav:{"/":"Overview","/apps":"Included Apps","/updates":"Easy Updates & Safety","/cleanup":"Cleanup Tool","/faq":"Questions & Tips"},pageTitles:Object.fromEntries(He.map(t=>[t.path,t.seoTitle])),settingsLink:"⚙️ Settings",themeSwitchAria:"Switch between light and dark color scheme",themeDark:"🌙 Dark",themeLight:"☀️ Light",themeSysDark:"🌓 System (Dark)",themeSysLight:"🌓 System (Light)",themeDefault:"🌓 Theme",noAppsTitle:"No desktop apps matched that search",noAppsBody:`Clear the search filter to view all ${ar.length} applications managed by RaggieSoft Launcher.`,heroEyebrow:"RaggieSoft Home • Everyday Reading, Music & Games",heroTitle:"One Calm Home for Every RaggieSoft Book, Album & Game.",heroLeadHtml:"Welcome to <strong>RaggieSoft Home</strong>—our family of account-free, everyday apps built for enjoying stories, music, and classic games at your own pace. <strong>RaggieSoft Launcher</strong> brings <em>Book Reader</em>, <em>The Listening Room</em>, <em>RaggieSoft Backstage</em>, <em>RaggieSoft Settings</em>, and <em>StoreTrainer</em> together in one clean, friendly window so you can install, open, update, and manage offline downloads effortlessly.",heroBtnApps:"Explore Included Desktop Apps →",heroBtnUpdates:"How One-Click Updates Work",heroBtnSettings:"⚙️ Open RaggieSoft Settings",heroBtnJessica:"🛡️ Read Jessica’s Story Behind Our Apps",previewAria:"Preview of RaggieSoft Launcher showing Book Reader, The Listening Room, Backstage, and StoreTrainer",previewTitle:"🚀 RaggieSoft Launcher — Installed & Available Apps",readyToOpen:"Ready to Open",pillarsTitle:"Designed for Readers, Listeners & Everyday Comfort",pillarsLead:"Everything you need to enjoy RaggieSoft offline—and nothing getting in your way.",featuredAppsTitle:"Applications Managed by RaggieSoft Launcher",featuredAppsLead:"Install only the ones you want—or enjoy their instant web editions right in your browser anytime.",appsEyebrow:"5 Desktop Applications • Web Companions Included",appsTitle:"Every RaggieSoft Desktop Application in One Place",appsLead:"Filter by Books, Music, or PC Games below to explore what each RaggieSoft desktop app does.",filterRegionAria:"Filter RaggieSoft desktop applications",filterGroupAria:"Filter by category",filterAll:`All Apps (${ar.length})`,filterReading:"📖 Books & Bonus Features",filterMusic:"🎧 Music & Lyrics",filterGames:"🕹️ PC Games & Retro",searchLabel:"Search RaggieSoft desktop apps",searchPlaceholder:"Search apps (e.g. lyrics, offline, trainers)...",updatesEyebrow:"Built-In Software Update Wizard",updatesTitle:"Effortless Updates That Respect Your Computer & Files",updatesLead:"Whether you install one RaggieSoft app or the whole family, keeping up with new features is always on your schedule.",setupChoiceTitle:"Express Setup vs. Custom Setup — Your Choice Every Time",setupChoiceLead:"Inspired by classic desktop setup wizards that respected experienced users while staying effortless for newcomers, every RaggieSoft installer offers two clear paths right after the open-culture license screen:",setupExpressHtml:"<strong>Express Setup (Recommended):</strong> Skips straight to installing with standard Start Menu shortcuts and default settings in a single click.",setupCustomHtml:"<strong>Custom Setup:</strong> Lets you pick a custom installation folder, choose Desktop &amp; Start Menu shortcuts, pre-load offline books, or customize double-click behavior in StoreTrainer.",setupUninstallerHtml:"<strong>Thoughtful Uninstaller:</strong> Uninstalling RaggieSoft Launcher even shows a live checklist of your other installed RaggieSoft apps—with every data-removal box unchecked by default so you never lose books, music, or game profiles by mistake!",btnCleanup:"🧹 Shared-Computer Cleanup Tool →",btnFaq:"Read Common Questions & Tips",btnWaystation:"🔮 Browse Full RaggieSoft Directory",cleanupEyebrow:"Standalone Portable Utility • Zero Installation",cleanupTitle:"RaggieSoft Cleanup & Shared-Computer Book Remover",cleanupLeadHtml:"Did someone else on your family, school, or shared PC uninstall <em>RaggieSoft Book Reader</em> or <em>The Listening Room</em> while your own user account still has downloaded books or music albums? <strong>RaggieSoft Cleanup</strong> runs right from your Downloads folder—it never installs itself anywhere—and tidies leftover books, caches, broken shortcuts, and account entries in seconds.",cleanupPill:"Signed by RaggieSoft • Runs Instantly",cleanupCardTitle:"Download Standalone RaggieSoft Cleanup",cleanupCardLead:"Save the file below and double-click it whenever you want to tidy your personal account or selectively remove individual offline books and music albums. When you close the window, nothing stays behind on your computer.",cleanupBulletsHtml:["<strong>Does Not Install Anywhere:</strong> Portable single-file tool—just run it from Downloads and delete it when you are done.","<strong>Made for Shared Computers:</strong> Works inside your own personal user account without needing an administrator password.","<strong>Safe by Default:</strong> Pre-checks only leftover items from apps that are no longer installed; keeps your bookmarks, reading progress, and still-installed apps untouched unless you choose to include them.","<strong>Selective Book &amp; Album Remover:</strong> Switch to the <em>Books &amp; Music</em> tab anytime to remove individual downloaded books or albums one by one."],cleanupDownloadBtn:"⬇ Download RaggieSoft Cleanup (RaggieSoftCleanup.exe)",cleanupBackBtn:"← Back to Easy Updates & Safety",faqEyebrow:"Helpful Everyday Answers",faqTitle:"Questions & Offline Tips",faqLead:"Quick plain-English answers about using RaggieSoft Launcher and its companion apps.",notFoundEyebrow:"404 • Address Not Found",notFoundTitle:"That Page Isn’t in RaggieSoft Launcher",notFoundLeadHtml:"We couldn’t find a page at this web address. Head back to the RaggieSoft Launcher overview below, or visit Nolan, Gwen &amp; Mallory at <strong>The Uncharted Waystation</strong> to search every corner of RaggieSoft!",notFoundBackBtn:"← Back to RaggieSoft Launcher Home",notFoundDirBtn:"🔮 Open Global RaggieSoft Directory",footerHomeSub:"(Launcher & Everyday Apps)",footerPortals:"Companion portals:",footerHub:"RaggieSoft Hub",footerSettings:"RaggieSoft Settings",footerWaystation:"Global Directory (Waystation)",footerJessica:"Project Stories (Jessica)",footerPortfolio:"Creator Portfolio",footerCode:"Code:",footerCreative:"Creative Works:",footerPrivacy:"Privacy Policy",footerTerms:"Terms of Service",footerAi:"AI & Creative Process | RaggieSoft Governance",footerDisclaimerAria:"Fictitious Persons and Entities Disclaimer",footerDisclaimerHtml:"<strong>Work of Fiction Disclaimer:</strong> While <strong>RaggieSoft Home</strong>, <strong>RaggieSoft Launcher</strong>, and its companion desktop applications are real software tools created by <strong>Michael P. Ragsdale</strong> (as unincorporated personal imprints alongside <strong>RaggieSoft Studio</strong>), all narrative characters, bands, biographies, universities (including CPI, VDU, The Forgers, and The Crucible), corporations (including OmniCorp, Apex Records, Prairie Coachworks, and Sainte-Claire), transit agencies (BRT, CVTA), in-universe legal filings, and any entity with “LLC”, “Trust”, or “Holdings” in its name across RaggieSoft’s creative works are works of fiction. Any resemblance to actual persons, living or dead, or real-world entities is purely coincidental.",pillars:xl,updateHighlights:Dl,faqs:Rl,apps:ar};function ze(t){return Tl}/**
 * @license MIT
 * ============================================================================
 * src/entry-server.ts — Isomorphic Route HTML Renderer for RaggieSoft Launcher
 * Property: https://launcher.raggiesoft.com (raggiesoft-launcher)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL STATIC SSG & 9-LANGUAGE RENDERER GUIDE):
 *   What does this module do?
 *     Both `scripts/prerender.mjs` (at build time on Node.js) and `entry-client.ts`
 *     (when clicking between `/`, `/apps`, `/updates`, `/cleanup`, and `/faq`
 *     OR when switching between any of the 9 supported RaggieSoft languages)
 *     call `renderRoute(pathname, locale)` here!
 *
 *   How Fluent UI Web Components (`<fluent-card>`, `<fluent-badge>`, `<fluent-divider>`)
 *   work with Static Pre-Rendering:
 *     - Build Time: `renderRoute()` emits clean semantic HTML5 (`<header>`, `<main>`,
 *       `<section>`, `<details>`) wrapped inside `<fluent-card class="fl-card">`
 *       and `<fluent-divider>` custom element tags so search engines, screen readers,
 *       and no-JS browsers get 100% of the content immediately!
 *     - Browser Time: `entry-client.ts` registers `@fluentui/web-components` with
 *       the browser's `CustomElementRegistry`, upgrading those `<fluent-*>` elements
 *       with Fluent Design System tokens and keyboard behaviors seamlessly!
 * ============================================================================
 */function h(t){return t.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Cr(t){if(!t||t==="/"||t==="/index.html")return"/";const e=t.replace(/\.html$/i,"").replace(/\/+$/,"");return He.some(r=>r.path===e)?e:"/404"}function Vr(t="all",e="",r="en-us"){const n=ze(),i=e.trim().toLowerCase(),o=n.apps.filter(s=>t==="all"||s.category===t?i?s.title.toLowerCase().includes(i)||s.imprint.toLowerCase().includes(i)||s.summary.toLowerCase().includes(i):!0:!1);return o.length===0?`
      <fluent-card class="fl-card">
        <div>
          <h3>${h(n.noAppsTitle)}</h3>
          <p>${h(n.noAppsBody)}</p>
        </div>
      </fluent-card>`:`
    <div class="fl-grid-2">
      ${o.map(s=>`
        <fluent-card class="fl-card" data-app-category="${h(s.category)}">
          <div>
            <span class="fl-status-pill">${h(s.categoryBadge)}</span>
            <h3><span aria-hidden="true">${h(s.icon)} </span>${h(s.title)}</h3>
            <p><strong>${h(s.imprint)}.</strong> ${h(s.summary)}</p>
            <ul class="fl-feature-list">
              ${s.highlights.map(a=>`<li>${h(a)}</li>`).join("")}
            </ul>
          </div>
          <div class="fl-btn-row">
            <a href="${h(s.webUrl)}" class="fl-btn-primary">${h(s.webLabel)} →</a>
            ${s.secondaryUrl&&s.secondaryLabel?`<a href="${h(s.secondaryUrl)}" class="fl-btn-secondary">${h(s.secondaryLabel)}</a>`:""}
          </div>
        </fluent-card>`).join(`
`)}
    </div>`}function Ll(t,e){return`
    <section class="fl-hero" aria-labelledby="hero-heading">
      <div>
        <span class="fl-eyebrow"><span aria-hidden="true">🏠</span> ${h(t.heroEyebrow)}</span>
        <h1 id="hero-heading">${h(t.heroTitle)}</h1>
        <p class="fl-lead">${t.heroLeadHtml}</p>
        <div class="fl-btn-row">
          <a href="/apps" data-local-nav="true" class="fl-btn-primary">${h(t.heroBtnApps)}</a>
          <a href="/updates" data-local-nav="true" class="fl-btn-secondary">${h(t.heroBtnUpdates)}</a>
          <a href="https://settings.raggiesoft.com" class="fl-btn-secondary">${h(t.heroBtnSettings)}</a>
          <a href="https://jessica.raggiesoft.com" class="fl-btn-secondary">${h(t.heroBtnJessica)}</a>
        </div>
      </div>

      <div class="fl-window-preview" role="img" aria-label="${h(t.previewAria)}">
        <div class="fl-window-titlebar">
          <span>${h(t.previewTitle)}</span>
          <span class="fl-window-dots" aria-hidden="true">_ □ ×</span>
        </div>
        <div class="fl-window-body">
          ${t.apps.slice(0,4).map(r=>`
            <div class="fl-mini-app-row">
              <div>
                <div class="fl-mini-app-title"><span aria-hidden="true">${h(r.icon)} </span>${h(r.title)}</div>
                <div class="fl-mini-app-sub">${h(r.imprint)}</div>
              </div>
              <span class="fl-status-pill">${h(t.readyToOpen)}</span>
            </div>`).join("")}
        </div>
      </div>
    </section>

    <section class="fl-section" aria-labelledby="pillars-heading">
      <div class="fl-section-head">
        <h2 id="pillars-heading">${h(t.pillarsTitle)}</h2>
        <p>${h(t.pillarsLead)}</p>
      </div>
      <div class="fl-grid-3">
        ${t.pillars.map(r=>`
          <fluent-card class="fl-card">
            <div>
              <h3><span aria-hidden="true">${h(r.icon)} </span>${h(r.title)}</h3>
              <p>${h(r.body)}</p>
            </div>
          </fluent-card>`).join(`
`)}
      </div>
    </section>

    <fluent-divider role="separator"></fluent-divider>

    <section class="fl-section" style="margin-top: 2rem;" aria-labelledby="featured-apps-heading">
      <div class="fl-section-head">
        <h2 id="featured-apps-heading">${h(t.featuredAppsTitle)}</h2>
        <p>${h(t.featuredAppsLead)}</p>
      </div>
      ${Vr("all","",e)}
    </section>`}function Al(t,e){return`
    <section class="fl-section" aria-labelledby="apps-page-heading">
      <div class="fl-section-head">
        <span class="fl-eyebrow"><span aria-hidden="true">📦</span> ${h(t.appsEyebrow)}</span>
        <h1 id="apps-page-heading" style="margin: 0 0 0.4rem; font-size: clamp(1.75rem, 3vw, 2.3rem);">${h(t.appsTitle)}</h1>
        <p>${h(t.appsLead)}</p>
      </div>

      <div class="fl-filter-panel" role="region" aria-label="${h(t.filterRegionAria)}">
        <div class="fl-pill-row" role="group" aria-label="${h(t.filterGroupAria)}">
          <button type="button" class="fl-filter-pill" data-cat="all" aria-pressed="true">${h(t.filterAll)}</button>
          <button type="button" class="fl-filter-pill" data-cat="reading" aria-pressed="false">${h(t.filterReading)}</button>
          <button type="button" class="fl-filter-pill" data-cat="music" aria-pressed="false">${h(t.filterMusic)}</button>
          <button type="button" class="fl-filter-pill" data-cat="games" aria-pressed="false">${h(t.filterGames)}</button>
        </div>
        <div>
          <label for="fl-app-search" class="fl-skip-link">${h(t.searchLabel)}</label>
          <input id="fl-app-search" type="search" class="fl-search-input" placeholder="${h(t.searchPlaceholder)}" aria-label="${h(t.searchLabel)}" />
        </div>
      </div>

      <div id="fl-apps-results">
        ${Vr("all","",e)}
      </div>
    </section>`}function Pl(t){return`
    <section class="fl-section" aria-labelledby="updates-heading">
      <div class="fl-section-head">
        <span class="fl-eyebrow"><span aria-hidden="true">🔄</span> ${h(t.updatesEyebrow)}</span>
        <h1 id="updates-heading" style="margin: 0 0 0.4rem; font-size: clamp(1.75rem, 3vw, 2.3rem);">${h(t.updatesTitle)}</h1>
        <p>${h(t.updatesLead)}</p>
      </div>

      <div class="fl-grid-3" style="margin-bottom: 2rem;">
        ${t.updateHighlights.map(e=>`
          <fluent-card class="fl-card">
            <div>
              <h3><span aria-hidden="true">${h(e.icon)} </span>${h(e.title)}</h3>
              <p>${h(e.body)}</p>
            </div>
          </fluent-card>`).join(`
`)}
      </div>

      <fluent-card class="fl-card">
        <div>
          <h2>${h(t.setupChoiceTitle)}</h2>
          <p>${h(t.setupChoiceLead)}</p>
          <ul class="fl-feature-list">
            <li>${t.setupExpressHtml}</li>
            <li>${t.setupCustomHtml}</li>
            <li>${t.setupUninstallerHtml}</li>
          </ul>
        </div>
        <div class="fl-btn-row">
          <a href="/cleanup" data-local-nav="true" class="fl-btn-primary">${h(t.btnCleanup)}</a>
          <a href="/faq" data-local-nav="true" class="fl-btn-secondary">${h(t.btnFaq)}</a>
          <a href="https://waystation.raggiesoft.com/realms" class="fl-btn-secondary">${h(t.btnWaystation)}</a>
        </div>
      </fluent-card>
    </section>`}function Bl(t){return`
    <section class="fl-section" aria-labelledby="cleanup-heading">
      <div class="fl-section-head">
        <span class="fl-eyebrow"><span aria-hidden="true">🧹</span> ${h(t.cleanupEyebrow)}</span>
        <h1 id="cleanup-heading" style="margin: 0 0 0.4rem; font-size: clamp(1.75rem, 3vw, 2.3rem);">${h(t.cleanupTitle)}</h1>
        <p>${t.cleanupLeadHtml}</p>
      </div>

      <fluent-card class="fl-card" style="margin-bottom: 2rem;">
        <div>
          <span class="fl-status-pill">${h(t.cleanupPill)}</span>
          <h2>${h(t.cleanupCardTitle)}</h2>
          <p>${h(t.cleanupCardLead)}</p>
          <ul class="fl-feature-list">
            ${t.cleanupBulletsHtml.map(e=>`<li>${e}</li>`).join(`
            `)}
          </ul>
        </div>
        <div class="fl-btn-row">
          <a href="${h(kl)}" download="RaggieSoftCleanup.exe" class="fl-btn-primary">${h(t.cleanupDownloadBtn)}</a>
          <a href="/updates" data-local-nav="true" class="fl-btn-secondary">${h(t.cleanupBackBtn)}</a>
        </div>
      </fluent-card>
    </section>`}function El(t){return`
    <section class="fl-section" aria-labelledby="faq-heading">
      <div class="fl-section-head">
        <span class="fl-eyebrow"><span aria-hidden="true">💡</span> ${h(t.faqEyebrow)}</span>
        <h1 id="faq-heading" style="margin: 0 0 0.4rem; font-size: clamp(1.75rem, 3vw, 2.3rem);">${h(t.faqTitle)}</h1>
        <p>${h(t.faqLead)}</p>
      </div>

      <div>
        ${t.faqs.map((e,r)=>`
          <details class="fl-faq-item"${r===0?" open":""}>
            <summary>${h(e.question)}</summary>
            <p>${h(e.answer)}</p>
          </details>`).join(`
`)}
      </div>
    </section>`}function Ol(t){return`
    <section class="fl-section" aria-labelledby="not-found-heading">
      <fluent-card class="fl-card">
        <div>
          <span class="fl-eyebrow">${h(t.notFoundEyebrow)}</span>
          <h1 id="not-found-heading" style="margin: 0.35rem 0 0.6rem;">${h(t.notFoundTitle)}</h1>
          <p>${t.notFoundLeadHtml}</p>
        </div>
        <div class="fl-btn-row">
          <a href="/" data-local-nav="true" class="fl-btn-primary">${h(t.notFoundBackBtn)}</a>
          <a href="https://waystation.raggiesoft.com" class="fl-btn-secondary">${h(t.notFoundDirBtn)}</a>
        </div>
      </fluent-card>
    </section>`}function Il(t,e="en-us"){const r=Cr(t),n=Vl(),i=ze(),o=He.filter(u=>u.inMainNav).map(u=>{const c=r===u.path,d=i.nav[u.path]||u.navLabel;return`<li><a href="${h(u.path)}" data-local-nav="true" class="fl-nav-link"${c?' aria-current="page"':""}>${h(d)}</a></li>`}).join(`
              `),s=r==="/"?Ll(i,n):r==="/apps"?Al(i,n):r==="/updates"?Pl(i):r==="/cleanup"?Bl(i):r==="/faq"?El(i):Ol(i);return{html:`
    <header class="fl-header">
      <div class="fl-container fl-header-inner">
        <a href="/" data-local-nav="true" class="fl-brand">
          <img src="${h(Fl.logoSvg)}" alt="" width="40" height="40" class="fl-brand-icon" />
          <span>
            <span class="fl-brand-title">RaggieSoft Launcher</span>
            <span class="fl-brand-sub">${h(i.brandSub)}</span>
          </span>
        </a>

        <button
          type="button"
          class="rs-mobile-header-toggle"
          data-rs-mobile-toggle
          data-open-label="${h(i.openMenu)}"
          data-close-label="${h(i.closeMenu)}"
          aria-expanded="false"
          aria-controls="header-navigation-panel"
          aria-label="${h(i.openMenu)}"
        >
          <svg class="rs-icon-bars" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true" focusable="false">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
          <svg class="rs-icon-close" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true" focusable="false">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div id="header-navigation-panel" class="fl-nav-cluster" data-rs-collapsible="true">
          <nav aria-label="${h(i.navAria)}">
            <ul class="fl-nav-list">
              ${o}
              <li><a href="https://settings.raggiesoft.com" class="fl-nav-link">${h(i.settingsLink)}</a></li>
            </ul>
          </nav>
          <button type="button" id="fl-theme-toggle" class="fl-theme-btn" aria-label="${h(i.themeSwitchAria)}">
            <span id="fl-theme-label">${h(i.themeDefault)}</span>
          </button>
        </div>
      </div>
    </header>

    <main id="main-content" class="fl-main" tabindex="-1">
      <div class="fl-container">
        ${s}
      </div>
    </main>

    <footer class="fl-footer">
      <div class="fl-container">
        <div class="fl-btn-row" style="justify-content: space-between;">
          <div>
            <strong>RaggieSoft Home</strong> ${h(i.footerHomeSub)} • ${h(i.footerPortals)}
            <a href="https://raggiesoft.com">${h(i.footerHub)}</a> •
            <a href="https://settings.raggiesoft.com">${h(i.footerSettings)}</a> •
            <a href="https://raggiesoftstudio.com">RaggieSoft Studio</a> •
            <a href="https://waystation.raggiesoft.com/realms">${h(i.footerWaystation)}</a> •
            <a href="https://jessica.raggiesoft.com">${h(i.footerJessica)}</a> •
            <a href="https://michaelpragsdale.com">${h(i.footerPortfolio)}</a>
          </div>
          <div>
            ${h(i.footerCode)} <a href="https://opensource.org/licenses/MIT">MIT</a> •
            ${h(i.footerCreative)} <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> •
            <a href="https://raggiesoft.com/about/privacy">${h(i.footerPrivacy)}</a> •
            <a href="https://raggiesoft.com/about/terms">${h(i.footerTerms)}</a> •
            <a href="https://raggiesoft.com/about/ai-disclaimer">${h(i.footerAi)}</a>
          </div>
        </div>

        <div class="fl-disclaimer" role="note" aria-label="${h(i.footerDisclaimerAria)}">
          ${i.footerDisclaimerHtml}
        </div>
      </div>
    </footer>`,normalizedPath:r}}/**
 * @license MIT
 * ============================================================================
 * src/entry-client.ts — Fluent UI Web Components, Router & 9-Language Sync
 * Property: https://launcher.raggiesoft.com (raggiesoft-launcher)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL FLUENT WEB COMPONENTS & I18N GUIDE):
 *   What happens when this script loads in a visitor's browser?
 *     1. Registers Microsoft's official Fluent UI Web Components (`<fluent-card>`,
 *        `<fluent-button>`, `<fluent-badge>`, `<fluent-divider>`) powered by
 *        `@microsoft/fast-element`.
 *     2. Reads the visitor's remembered RaggieSoft language (`rs_valdaura_locale`)
 *        across all 9 supported consumer languages (`en-us`, `x-valdauran`,
 *        `fr-ca`, `en-gb`, `en-ca`, `de`, `fr`, `cs`, `la`), re-rendering the
 *        current route immediately if non-`en-us` and listening to
 *        `rs:locale-change` for instant zero-reload language switching!
 *     3. Synchronizes Fluent's `baseLayerLuminance` design token (`LightMode` vs.
 *        `DarkMode`) with `prefers-color-scheme` and our two-state theme toggle.
 *     4. Wires instant client-side navigation between `/`, `/apps`, `/updates`,
 *        `/cleanup`, and `/faq` plus live category & keyword filtering on `/apps`.
 * ============================================================================
 */Sl().register(yl(),vl(),pl(),wl());function Nl(){return"en-us"}const pe=Nl();function li(t,e){const r=document.documentElement;r.setAttribute("lang",Cl[t]),r.setAttribute("data-site-locale","en-us"),r.removeAttribute("translate"),r.classList.remove("notranslate");const n=ze(),i=document.querySelector('a.fl-skip-link[href="#main-content"]');i&&(i.textContent=n.skipToMain);const o=He.find(s=>s.path===e);document.title=n.pageTitles[e]||o?.seoTitle||"RaggieSoft Launcher"}function ci(){return window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function ui(){try{const t=localStorage.getItem("color-scheme");if(t==="light"||t==="dark")return t}catch{}return ci()}function je(){const t=ui(),e=ze();ht.setValueFor(document.body,t==="dark"?zt.DarkMode:zt.LightMode);const r=document.getElementById("fl-theme-label");if(r){let n=null;try{n=localStorage.getItem("color-scheme")}catch{}n==="light"||n==="dark"?r.textContent=t==="dark"?e.themeDark:e.themeLight:r.textContent=t==="dark"?e.themeSysDark:e.themeSysLight}}function Ml(){const t=document.querySelector('meta[name="color-scheme"]');if(!t)return;const r=ui()==="dark"?"light":"dark",n=ci();try{r===n?(localStorage.removeItem("color-scheme"),t.content="light dark"):(localStorage.setItem("color-scheme",r),t.content=r)}catch{t.content=r}je()}let Lt="all",ft="";function hi(){je(),document.getElementById("fl-theme-toggle")?.addEventListener("click",Ml);const e=document.getElementById("fl-apps-results"),r=document.getElementById("fl-app-search"),n=document.querySelectorAll(".fl-filter-pill[data-cat]");if(e){r&&ft&&(r.value=ft),n.forEach(o=>{const s=o.getAttribute("data-cat")||"all";o.setAttribute("aria-pressed",s===Lt?"true":"false")});const i=()=>{e.innerHTML=Vr(Lt,ft,pe)};(Lt!=="all"||ft)&&i(),n.forEach(o=>{o.addEventListener("click",()=>{Lt=o.getAttribute("data-cat")||"all",n.forEach(s=>s.setAttribute("aria-pressed",s===o?"true":"false")),i()})}),r?.addEventListener("input",()=>{ft=r.value,i()})}}function di(t,e,r=!1){const n=document.getElementById("launcher-app");if(!n)return;r||(Lt="all",ft="");const{html:i,normalizedPath:o}=Il(t,pe);n.innerHTML=i,e&&window.history.pushState({},"",o),li(pe,o),hi(),window.initRaggieSoftNetworkMenu?.(),e&&document.getElementById("main-content")?.focus()}document.addEventListener("click",t=>{if(t.defaultPrevented||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0)return;const r=t.target?.closest('a[data-local-nav="true"]');if(!r)return;const n=r.getAttribute("href");!n||!n.startsWith("/")||(t.preventDefault(),di(n,!0))});window.addEventListener("popstate",()=>{di(Cr(window.location.pathname),!1)});window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",je);window.addEventListener("storage",t=>{if(t.key==="color-scheme"){const e=document.querySelector('meta[name="color-scheme"]');e&&(e.content=t.newValue==="light"||t.newValue==="dark"?t.newValue:"light dark"),je()}});const Hl=Cr(window.location.pathname);li(pe,Hl);hi();
