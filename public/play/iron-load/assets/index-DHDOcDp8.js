import{a as pt,c as mt,i as nn,l as M,n as i,o as a,r as o,s,t as c,u as l}from"./cannon-Bc4eXRc8.js";import{$ as u,B as d,C as f,Dn as p,E as m,G as h,I as g,J as _,K as v,M as y,N as b,O as x,On as S,P,Q as ee,Qt as w,R as te,U as ne,Y,Yt as re,_n as ie,a as ae,an as E,at,c as se,cn,ct,en,et as D,fn,g as O,gn,h as pe,hn,j as he,jn as ge,kn as k,l as _e,ln,lt,mn,nt,ot,q as oe,r as A,s as it,sn,st,u as j,un,z as ut}from"./three-core-B7Ute6vf.js";import{t as dt}from"./three-eZj9yFu9.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ft=String.raw,e=(()=>{try{document.createElement(`div`).animate({opacity:0},{easing:`linear(0, 1)`})}catch{return!1}return!0})(),t=typeof CSS<`u`&&CSS.supports&&CSS.supports(`line-height`,`mod(1,1)`),ht=typeof matchMedia<`u`?matchMedia(`(prefers-reduced-motion: reduce)`):null,gt=`--_number-flow-d-opacity`,_t=`--_number-flow-d-width`,ue=`--_number-flow-dx`,tn=`--_number-flow-d`,n=(()=>{try{return CSS.registerProperty({name:gt,syntax:`<number>`,inherits:!1,initialValue:`0`}),CSS.registerProperty({name:ue,syntax:`<length>`,inherits:!0,initialValue:`0px`}),CSS.registerProperty({name:_t,syntax:`<number>`,inherits:!1,initialValue:`0`}),CSS.registerProperty({name:tn,syntax:`<number>`,inherits:!0,initialValue:`0`}),!0}catch{return!1}})(),r=`round(nearest, calc(var(--number-flow-mask-height, 0.25em) / 2), 1px)`,rn=`calc(${r} * 2)`,an=`var(--number-flow-mask-width, 0.5em)`,on=`calc(${an} / var(--scale-x))`,le=`#000 0, transparent 71%`,ce=ft`:host{display:inline-block;direction:ltr;white-space:nowrap;isolation:isolate;line-height:1}.number,.number__inner{display:inline-block;transform-origin:left top}:host([data-will-change]) :is(.number,.number__inner,.section,.digit,.digit__num,.symbol){will-change:transform}.number{--scale-x:calc(1 + var(${_t}) / var(--width));transform:translateX(var(${ue})) scaleX(var(--scale-x));margin:0 calc(-1 * ${an});position:relative;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 ${on},#000 calc(100% - ${on}),transparent ),linear-gradient(to bottom,transparent 0,#000 ${rn},#000 calc(100% - ${rn}),transparent 100% ),radial-gradient(at bottom right,${le}),radial-gradient(at bottom left,${le}),radial-gradient(at top left,${le}),radial-gradient(at top right,${le});-webkit-mask-size:100% calc(100% - ${rn} * 2),calc(100% - ${on} * 2) 100%,${on} ${rn},${on} ${rn},${on} ${rn},${on} ${rn};-webkit-mask-position:center,center,top left,top right,bottom right,bottom left;-webkit-mask-repeat:no-repeat}.number__inner{padding:${r} ${an};transform:scaleX(calc(1 / var(--scale-x))) translateX(calc(-1 * var(${ue})))}:host > :not(.number){z-index:5}.section,.symbol{display:inline-block;position:relative;isolation:isolate}.section::after{content:'\200b';display:inline-block}.section--justify-left{transform-origin:center left}.section--justify-right{transform-origin:center right}.section > [inert],.symbol > [inert]{margin:0 !important;position:absolute !important;z-index:-1}.digit{display:inline-block;position:relative;--c:var(--current) + var(${tn})}.digit__num,.number .section::after{padding:${r} 0}.digit__num{display:inline-block;--offset-raw:mod(var(--length) + var(--n) - mod(var(--c),var(--length)),var(--length));--offset:calc( var(--offset-raw) - var(--length) * round(down,var(--offset-raw) / (var(--length) / 2),1) );--y:clamp(-100%,var(--offset) * 100%,100%);transform:translateY(var(--y))}.digit__num[inert]{position:absolute;top:0;left:50%;transform:translateX(-50%) translateY(var(--y))}.digit:not(.is-spinning) .digit__num[inert]{display:none}.symbol__value{display:inline-block;mix-blend-mode:plus-lighter;white-space:pre}.section--justify-left .symbol > [inert]{left:0}.section--justify-right .symbol > [inert]{right:0}.animate-presence{opacity:calc(1 + var(${gt}))}`,et=typeof HTMLElement<`u`?HTMLElement:class{},tt=ft`:host{display:inline-block;direction:ltr;white-space:nowrap;line-height:1}span{display:inline-block}:host([data-will-change]) span{will-change:transform}.number,.digit{padding:${r} 0}.symbol{white-space:pre}`,dn=(e=``)=>ft`:where(number-flow${e}){line-height:1}number-flow${e} > span{font-kerning:none;display:inline-block;padding:${rn} 0}`,de=(e,t,n)=>{let r=document.createElement(e),[i,a]=Array.isArray(t)?[void 0,t]:[t,n];return i&&Object.assign(r,i),a?.forEach(e=>r.appendChild(e)),r},pn=(e,t)=>{typeof HTMLElement<`u`&&typeof customElements<`u`&&!customElements.get(e)&&customElements.define(e,t)};function rt(e,t,{reverse:n=!1}={}){let r=e.length;for(let i=n?r-1:0;n?i>=0:i<r;n?i--:i++)t(e[i],i)}var me=t&&e&&n,fe=class extends et{constructor(){super(),this.created=!1,this.batched=!1,this._preUpdated=!1;let{animated:e,...t}=this.constructor.defaultProps;this._animated=this.computedAnimated=e,Object.assign(this,t)}get animated(){return this._animated}set animated(e){var t;this.animated!==e&&(this._animated=e,(t=this.shadowRoot)==null||t.getAnimations().forEach(e=>e.finish()))}set data(e){var t,n;if(e==null||e===this._data)return;let{pre:r,integer:i,fraction:a,post:o,value:s}=e;if(this.created){let c=this._data;this._data=e,this.computedTrend=typeof this.trend==`function`?this.trend(c.value,s):this.trend,this.computedAnimated=me&&this._animated&&(!this.respectMotionPreference||!((t=ht)!=null&&t.matches))&&(e=>e.offsetWidth>0&&e.offsetHeight>0)(this)&&this.ownerDocument.visibilityState===`visible`,(n=this.plugins)==null||n.forEach(t=>t.onUpdate?.call(t,e,c,this)),this.batched||this.willUpdate(),this._pre.update(r),this._num.update({integer:i,fraction:a}),this._post.update(o),this.batched||this.didUpdate()}else{this._data=e,this.attachShadow({mode:`open`});try{this._internals??=this.attachInternals(),this._internals.role=`img`}catch{}let t=document.createElement(`style`);this.nonce&&(t.nonce=this.nonce),t.textContent=ce,this.shadowRoot.appendChild(t),this._pre=new nr(this,r,{justify:`right`,part:`left`}),this.shadowRoot.appendChild(this._pre.el),this._num=new _n(this,i,a),this.shadowRoot.appendChild(this._num.el),this._post=new nr(this,o,{justify:`left`,part:`right`}),this.shadowRoot.appendChild(this._post.el),this.created=!0}try{this._internals.ariaLabel=e.valueAsString}catch{}}willUpdate(){var e;this._preUpdated=me&&this._animated&&(!this.respectMotionPreference||!((e=ht)!=null&&e.matches))&&this.ownerDocument.visibilityState===`visible`,this._preUpdated&&(this._pre.willUpdate(),this._num.willUpdate(),this._post.willUpdate())}didUpdate(){if(!this.computedAnimated||!this._preUpdated)return;this._abortAnimationsFinish?this._abortAnimationsFinish.abort():this.dispatchEvent(new Event(`animationsstart`)),this._pre.didUpdate(),this._num.didUpdate(),this._post.didUpdate();let e=new AbortController;Promise.all(this.shadowRoot.getAnimations().map(e=>e.finished)).then(()=>{e.signal.aborted||(this.dispatchEvent(new Event(`animationsfinish`)),this._abortAnimationsFinish=void 0)}),this._abortAnimationsFinish=e}};fe.defaultProps={transformTiming:{duration:900,easing:`linear(0,.005,.019,.039,.066,.096,.129,.165,.202,.24,.278,.316,.354,.39,.426,.461,.494,.526,.557,.586,.614,.64,.665,.689,.711,.731,.751,.769,.786,.802,.817,.831,.844,.856,.867,.877,.887,.896,.904,.912,.919,.925,.931,.937,.942,.947,.951,.955,.959,.962,.965,.968,.971,.973,.976,.978,.98,.981,.983,.984,.986,.987,.988,.989,.99,.991,.992,.992,.993,.994,.994,.995,.995,.996,.996,.9963,.9967,.9969,.9972,.9975,.9977,.9979,.9981,.9982,.9984,.9985,.9987,.9988,.9989,1)`},spinTiming:void 0,opacityTiming:{duration:450,easing:`ease-out`},animated:!0,trend:(e,t)=>Math.sign(t-e),respectMotionPreference:!0,plugins:void 0,digits:void 0};var _n=class{constructor(e,t,n,{className:r,...i}={}){this.flow=e,this._integer=new tr(e,t,{justify:`right`,part:`integer`}),this._fraction=new tr(e,n,{justify:`left`,part:`fraction`}),this._inner=de(`span`,{className:`number__inner`},[this._integer.el,this._fraction.el]),this.el=de(`span`,{...i,part:`number`,className:`number ${r??``}`},[this._inner])}willUpdate(){this._prevWidth=this.el.offsetWidth,this._prevLeft=this.el.getBoundingClientRect().left,this._integer.willUpdate(),this._fraction.willUpdate()}update({integer:e,fraction:t}){this._integer.update(e),this._fraction.update(t)}didUpdate(){let e=this.el.getBoundingClientRect();this._integer.didUpdate(),this._fraction.didUpdate();let t=this._prevLeft-e.left,n=this.el.offsetWidth,r=this._prevWidth-n;this.el.style.setProperty(`--width`,String(n)),this.el.animate({[ue]:[`${t}px`,`0px`],[_t]:[r,0]},{...this.flow.transformTiming,composite:`accumulate`})}},er=class{constructor(e,t,{justify:n,className:r,...i},a){this.flow=e,this.children=new Map,this.onCharRemove=e=>()=>{this.children.delete(e)},this.justify=n;let o=t.map(e=>this.addChar(e).el);this.el=de(`span`,{...i,className:`section section--justify-${n} ${r??``}`},a?a(o):o)}addChar(e,{startDigitsAtZero:t=!1,...n}={}){let r=e.type===`integer`||e.type===`fraction`?new ar(this,e.type,t?0:e.value,e.pos,{...n,onRemove:this.onCharRemove(e.key)}):new or(this,e.type,e.value,{...n,onRemove:this.onCharRemove(e.key)});return this.children.set(e.key,r),r}unpop(e){e.el.removeAttribute(`inert`),e.el.style.top=``,e.el.style[this.justify]=``}pop(e){e.forEach(e=>{e.el.style.top=`${e.el.offsetTop}px`,e.el.style[this.justify]=`${((e,t)=>t===`left`?e.offsetLeft:((e.offsetParent instanceof HTMLElement?e.offsetParent:null)?.offsetWidth??0)-e.offsetWidth-e.offsetLeft)(e.el,this.justify)}px`}),e.forEach(e=>{e.el.setAttribute(`inert`,``),e.present=!1})}addNewAndUpdateExisting(e){let t=new Map,n=new Map,r=this.justify===`left`,i=r?`prepend`:`append`;if(rt(e,e=>{let r;this.children.has(e.key)?(r=this.children.get(e.key),n.set(e,r),this.unpop(r),r.present=!0):(r=this.addChar(e,{startDigitsAtZero:!0,animateIn:!0}),t.set(e,r)),this.el[i](r.el)},{reverse:r}),this.flow.computedAnimated){let e=this.el.getBoundingClientRect();t.forEach(t=>{t.willUpdate(e)})}t.forEach((e,t)=>{e.update(t.value)}),n.forEach((e,t)=>{e.update(t.value)})}willUpdate(){let e=this.el.getBoundingClientRect();this._prevOffset=e[this.justify],this.children.forEach(t=>t.willUpdate(e))}didUpdate(){let e=this.el.getBoundingClientRect();this.children.forEach(t=>t.didUpdate(e));let t=e[this.justify],n=this._prevOffset-t;n&&this.children.size&&this.el.animate({transform:[`translateX(${n}px)`,`none`]},{...this.flow.transformTiming,composite:`accumulate`})}},tr=class extends er{update(e){let t=new Map;this.children.forEach((n,r)=>{e.find(e=>e.key===r)||t.set(r,n),this.unpop(n)}),this.addNewAndUpdateExisting(e),t.forEach(e=>{e instanceof ar&&e.update(0)}),this.pop(t)}},nr=class extends er{update(e){let t=new Map;this.children.forEach((n,r)=>{e.find(e=>e.key===r)||t.set(r,n)}),this.pop(t),this.addNewAndUpdateExisting(e)}},rr=class{constructor(e,t,{onRemove:n,animateIn:r=!1}={}){this.flow=e,this.el=t,this._present=!0,this._remove=()=>{var e;this.el.remove(),(e=this._onRemove)==null||e.call(this)},this.el.classList.add(`animate-presence`),this.flow.computedAnimated&&r&&this.el.animate({"--_number-flow-d-opacity":[-.9999,0]},{...this.flow.opacityTiming,composite:`accumulate`}),this._onRemove=n}get present(){return this._present}set present(e){if(this._present!==e){if(this._present=e,e?this.el.removeAttribute(`inert`):this.el.setAttribute(`inert`,``),!this.flow.computedAnimated){e||this._remove();return}this.el.style.setProperty(`--_number-flow-d-opacity`,e?`0`:`-.999`),this.el.animate({[gt]:e?[-.9999,0]:[.999,0]},{...this.flow.opacityTiming,composite:`accumulate`}),e?this.flow.removeEventListener(`animationsfinish`,this._remove):this.flow.addEventListener(`animationsfinish`,this._remove,{once:!0})}}},ir=class extends rr{constructor(e,t,n,r){super(e.flow,n,r),this.section=e,this.value=t,this.el=n}},ar=class extends ir{constructor(e,t,n,r,i){let a=(e.flow.digits?.[r]?.max??9)+1,o=Array.from({length:a}).map((e,t)=>{let r=de(`span`,{className:`digit__num`},[document.createTextNode(String(t))]);return t!==n&&r.setAttribute(`inert`,``),r.style.setProperty(`--n`,String(t)),r}),s=de(`span`,{part:`digit ${t}-digit`,className:`digit`},o);s.style.setProperty(`--current`,String(n)),s.style.setProperty(`--length`,String(a)),super(e,n,s,i),this.pos=r,this._onAnimationsFinish=()=>{this.el.classList.remove(`is-spinning`)},this._numbers=o,this.length=a}willUpdate(e){let t=this.el.getBoundingClientRect();this._prevValue=this.value;let n=t[this.section.justify]-e[this.section.justify],r=t.width/2;this._prevCenter=this.section.justify===`left`?n+r:n-r}update(e){this.el.style.setProperty(`--current`,String(e)),this._numbers.forEach((t,n)=>n===e?t.removeAttribute(`inert`):t.setAttribute(`inert`,``)),this.value=e}didUpdate(e){let t=this.el.getBoundingClientRect(),n=t[this.section.justify]-e[this.section.justify],r=t.width/2,i=this.section.justify===`left`?n+r:n-r,a=this._prevCenter-i;a&&this.el.animate({transform:[`translateX(${a}px)`,`none`]},{...this.flow.transformTiming,composite:`accumulate`});let o=this.getDelta();o&&(this.el.classList.add(`is-spinning`),this.el.animate({"--_number-flow-d":[-o,0]},{...this.flow.spinTiming??this.flow.transformTiming,composite:`accumulate`}),this.flow.addEventListener(`animationsfinish`,this._onAnimationsFinish,{once:!0}))}getDelta(){if(this.flow.plugins)for(let e of this.flow.plugins){let t=e.getDelta?.call(e,this.value,this._prevValue,this);if(t!=null)return t}let e=this.value-this._prevValue,t=this.flow.computedTrend||Math.sign(e);return t<0&&this.value>this._prevValue?this.value-this.length-this._prevValue:t>0&&this.value<this._prevValue?this.length-this._prevValue+this.value:e}},or=class extends ir{constructor(e,t,n,r){let i=de(`span`,{className:`symbol__value`,textContent:n});super(e,n,de(`span`,{part:`symbol ${t}`,className:`symbol`},[i]),r),this.type=t,this._children=new Map,this._onChildRemove=e=>()=>{this._children.delete(e)},this._children.set(n,new rr(this.flow,i,{onRemove:this._onChildRemove(n)}))}willUpdate(e){if(this.type===`decimal`)return;let t=this.el.getBoundingClientRect();this._prevOffset=t[this.section.justify]-e[this.section.justify]}update(e){if(this.value!==e){let t=this._children.get(this.value);t&&(t.present=!1);let n=this._children.get(e);if(n)n.present=!0;else{let t=de(`span`,{className:`symbol__value`,textContent:e});this.el.appendChild(t),this._children.set(e,new rr(this.flow,t,{animateIn:!0,onRemove:this._onChildRemove(e)}))}}this.value=e}didUpdate(e){if(this.type===`decimal`)return;let t=this.el.getBoundingClientRect()[this.section.justify]-e[this.section.justify],n=this._prevOffset-t;n&&this.el.animate({transform:[`translateX(${n}px)`,`none`]},{...this.flow.transformTiming,composite:`accumulate`})}};(e=>[tt,dn(e),ce])();var sr=`number-flow-connect`,cr=`number-flow-update`;pn(`number-flow`,class extends fe{constructor(){super(...arguments),this.connected=!1}connectedCallback(){this.connected=!0,this.dispatchEvent(new Event(sr,{bubbles:!0}))}disconnectedCallback(){this.connected=!1}get value(){return this._value}update(e){this._formatter&&this._prevFormat===this.format&&this._prevLocales===this.locales||(this._formatter=new Intl.NumberFormat(this.locales,this.format),this._prevFormat=this.format,this._prevLocales=this.locales),e!=null&&(this._value=e),this.dispatchEvent(new Event(cr,{bubbles:!0})),this.data=function(e,t,n,r){let i=t.formatToParts(e);n&&i.unshift({type:`prefix`,value:n}),r&&i.push({type:`suffix`,value:r});let a=[],o=[],s=[],c=[],l={},u=e=>`${e}:${l[e]=(l[e]??-1)+1}`,d=``,f=!1,p=!1;for(let e of i){d+=e.value;let t=e.type===`minusSign`||e.type===`plusSign`?`sign`:e.type;t===`integer`?(f=!0,o.push(...e.value.split(``).map(e=>({type:t,value:parseInt(e)})))):t===`group`?o.push({type:t,value:e.value}):t===`decimal`?(p=!0,s.push({type:t,value:e.value,key:u(t)})):t===`fraction`?s.push(...e.value.split(``).map(e=>({type:t,value:parseInt(e),key:u(t),pos:-1-l[t]}))):(f||p?c:a).push({type:t,value:e.value,key:u(t)})}let m=[];for(let e=o.length-1;e>=0;e--){let t=o[e];m.unshift(t.type===`integer`?{...t,key:u(t.type),pos:l[t.type]}:{...t,key:u(t.type)})}return{pre:a,integer:m,fraction:s,post:c,valueAsString:d,value:typeof e==`string`?parseFloat(e):e}}(this._value,this._formatter,this.numberPrefix,this.numberSuffix)}});function lr(e=320,t=()=>Date.now()){let n=new Map;return{shouldTrigger(r){let i=t(),a=n.get(r);return a!==void 0&&i-a<e?!1:(n.set(r,i),!0)},reset(){n.clear()}}}function ur(e,t,n,r=`default`,i){if(n&&!n.shouldTrigger(r))return!1;let a=(e,t)=>{e&&(e.classList.remove(t),e instanceof HTMLElement&&e.offsetWidth,e.classList.add(t))};return a(e,`ck-nudge-wrong`),a(t,`ck-nudge-right`),i?.(),!0}function dr(e,t={}){let n=t.input&&t.input!==`auto`?t.input:typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches?`touch`:`mouse`;e.classList.add(`ck-drag-host`),e.dataset.ckDir=t.dir??`left`,e.dataset.ckInput=n,e.innerHTML=`<svg class="ck-drag" viewBox="0 0 184 96" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M132 36H20m18-16L20 36l18 16" stroke="#14171a" stroke-width="14"/><path d="M132 36H20m18-16L20 36l18 16" stroke="#ffd136" stroke-width="6.5"/><path class="ck-flow" d="M126 36H28" stroke="#fff9eb" stroke-width="2.6" stroke-dasharray="6 14" opacity=".68"/><path class="ck-streak" d="M128 36H34" stroke="#fff9eb" stroke-width="4" stroke-dasharray="22 108"/><circle class="ck-contact" cx="132" cy="36" r="19" stroke="#fff9eb" stroke-width="4.5"/><circle class="ck-release" cx="20" cy="36" r="14" stroke="#ffd136" stroke-width="3.5"/><g class="ck-flick"><path d="M14 17 7 8m20 2 1-9M9 28l-8-1" stroke="#14171a" stroke-width="8"/><path d="M14 17 7 8" stroke="#ff6650" stroke-width="3.8"/><path d="M27 10l1-9" stroke="#ffd136" stroke-width="3.8"/><path d="M9 28l-8-1" stroke="#fff9eb" stroke-width="3.8"/></g><g class="ck-pull"><g class="ck-wrist"><g class="ck-touch" stroke-linejoin="round" stroke-linecap="round"><path d="M126 57V36a6 6 0 0 1 12 0v11q6-4 11 2 6-2 10 4 8-1 8 6v7q0 10-9 18h-26l-19-23q-4-8 4-10 4-1 9 6Z" fill="#fff9eb" stroke="#fff9eb" stroke-width="8"/><path d="M126 57V36a6 6 0 0 1 12 0v11q6-4 11 2 6-2 10 4 8-1 8 6v7q0 10-9 18h-26l-19-23q-4-8 4-10 4-1 9 6Z" fill="#fff9eb" stroke="#14171a" stroke-width="3.4"/><path d="M138 47v8m11-6v8m10-4v7" stroke="#14171a" stroke-width="2.8"/><rect class="ck-nail" x="129" y="32.5" width="6" height="8" rx="3" fill="#ff6650"/></g><g class="ck-mouse" stroke-linejoin="round" stroke-linecap="round"><rect x="118" y="20" width="40" height="58" rx="20" fill="#fff9eb" stroke="#fff9eb" stroke-width="8"/><rect x="118" y="20" width="40" height="58" rx="20" fill="#fff9eb" stroke="#14171a" stroke-width="3.4"/><path class="ck-click" d="M138 20a20 20 0 0 0-20 20v6h20Z" fill="#ff6650" stroke="#14171a" stroke-width="3"/><path d="M138 20v26m-20 0h40" stroke="#14171a" stroke-width="3"/><rect x="135" y="30" width="6" height="11" rx="3" fill="#fff9eb" stroke="#14171a" stroke-width="2.6"/></g></g></g></svg>`;let r=e.querySelector(`.ck-pull`),i=new AbortController,a=t=>{e.dataset.ckInput=t===`touch`||t===`pen`?`touch`:`mouse`};return typeof window>`u`||t.input&&t.input!==`auto`||window.addEventListener(`pointerdown`,e=>a(e.pointerType),{capture:!0,passive:!0,signal:i.signal}),{input:a,setDirection(t){e.dataset.ckDir=t},preview(){let e=(r?.getAnimations?.()[0])?.effect?.getComputedTiming?.().progress;return typeof e==`number`&&Number.isFinite(e)?function(e){if(!Number.isFinite(e)||e<=.22||e>=.79)return 0;let t=e=>e*e*(3-2*e);return e<.52?t((e-.22)/.3):e<.63?1:1-t((e-.63)/.16)}(e):0},destroy(){i.abort(),e.innerHTML=``,e.classList.remove(`ck-drag-host`,`ck-nudge-right`,`ck-nudge-wrong`),delete e.dataset.ckInput,delete e.dataset.ckDir}}}var fr=[{id:25,kg:25,q:100,label:`25`,color:`#D92B2B`,rimColor:`#9E1A1A`,textColor:`#F4F4EE`,radiusRatio:1,thicknessRatio:1,hubRatio:.44,maxPerSide:6,mass:1,isBumper:!0,keyHint:`1`},{id:20,kg:20,q:80,label:`20`,color:`#1F63D8`,rimColor:`#123F91`,textColor:`#F4F4EE`,radiusRatio:1,thicknessRatio:.86,hubRatio:.44,maxPerSide:4,mass:.86,isBumper:!0,keyHint:`2`},{id:15,kg:15,q:60,label:`15`,color:`#E4B621`,rimColor:`#A67E0D`,textColor:`#1B1D1F`,radiusRatio:.89,thicknessRatio:.78,hubRatio:.45,maxPerSide:2,mass:.7,isBumper:!0,keyHint:`3`},{id:10,kg:10,q:40,label:`10`,color:`#229A4D`,rimColor:`#146632`,textColor:`#F4F4EE`,radiusRatio:.76,thicknessRatio:.68,hubRatio:.47,maxPerSide:2,mass:.52,isBumper:!0,keyHint:`4`},{id:5,kg:5,q:20,label:`5`,color:`#ECECE6`,rimColor:`#AEB2AC`,textColor:`#1A1E21`,radiusRatio:.56,thicknessRatio:.56,hubRatio:.37,maxPerSide:2,mass:.36,isBumper:!1,keyHint:`5`},{id:2.5,kg:2.5,q:10,label:`2.5`,color:`#C6252B`,rimColor:`#7E1418`,textColor:`#F5F2EC`,radiusRatio:.45,thicknessRatio:.46,hubRatio:.31,maxPerSide:2,mass:.24,isBumper:!1,keyHint:`6`},{id:1.25,kg:1.25,q:5,label:`1.25`,color:`#A8B2BA`,rimColor:`#69737B`,textColor:`#161A1D`,radiusRatio:.36,thicknessRatio:.36,hubRatio:.28,maxPerSide:2,mass:.14,isBumper:!1,keyHint:`7`}],pr=fr.reduce((e,t)=>(e[t.kg]=t,e),{});function mr(e){let t=Math.round(e*100)/100;return Number.isInteger(t)?String(t):Math.round(t*10)===t*10?t.toFixed(1):t.toFixed(2)}var N=.258,hr=.685,gr=.025,_r=.015;function C(e){let t=e===20?.415:.32;return{overall:e===20?2.2:2.01,sleeveStart:hr,sleeveLen:t,sleeveEnd:hr+t,sleeveRadius:gr,collarRadius:.034,shaftRadius:e===20?.014:.0125,axisY:N}}var ei={25:{radius:.225,thickness:.0635,boreRadius:.035},20:{radius:.225,thickness:.0538,boreRadius:.035},15:{radius:.225,thickness:.0445,boreRadius:.035},10:{radius:.225,thickness:.0318,boreRadius:.035},5:{radius:.115,thickness:.026,boreRadius:.035},2.5:{radius:.105,thickness:.019,boreRadius:.035},1.25:{radius:.095,thickness:.016,boreRadius:.035}},ti={25:.225,20:.225,15:.202,10:.175,5:.115,2.5:.105,1.25:.092},ni=1/180,ri=-9.81;function ii(e){return 380-Math.max(0,Math.min(1,(e-1.25)/23.75))**.72*304}var ai=class{world;plates=[];barKg;sleeveBody;collarBody;floorBody;barMat;plateMat;floorMat;grab=null;collarLocked=!1;simTime=0;accumulator=0;nextId=1;events=[];bodyToPlate=new Map;constructor(e=20){this.barKg=e,this.world=new l,this.world.gravity.set(0,ri,0),this.world.broadphase=new a,this.world.allowSleep=!1,this.world.solver.iterations=14,this.world.solver.tolerance=5e-4,this.barMat=new pt(`steel`),this.plateMat=new pt(`iron`),this.floorMat=new pt(`rubber`),this.world.addContactMaterial(new o(this.plateMat,this.barMat,{friction:.11,restitution:.22})),this.world.addContactMaterial(new o(this.plateMat,this.plateMat,{friction:.34,restitution:.14})),this.world.addContactMaterial(new o(this.plateMat,this.floorMat,{friction:.62,restitution:.32})),this.floorBody=new c({mass:0,material:this.floorMat}),this.floorBody.addShape(new s),this.floorBody.quaternion.setFromEuler(-Math.PI/2,0,0),this.world.addBody(this.floorBody),this.rebuildBarColliders()}rebuildBarColliders(){this.sleeveBody&&this.world.removeBody(this.sleeveBody),this.collarBody&&this.world.removeBody(this.collarBody);let e=C(this.barKg),t=e.sleeveRadius-.003,n=new nn(t,t,e.sleeveLen,16),r=new mt().setFromEuler(0,0,-Math.PI/2);this.sleeveBody=new c({mass:0,material:this.barMat,position:new M(e.sleeveStart+e.sleeveLen/2,e.axisY,0)}),this.sleeveBody.addShape(n,new M(0,0,0),r),this.world.addBody(this.sleeveBody);let i=new nn(.088,.088,_r*2,16);this.collarBody=new c({mass:0,material:this.barMat,position:new M(e.sleeveStart-_r,e.axisY,0)}),this.collarBody.addShape(i,new M(0,0,0),r),this.world.addBody(this.collarBody)}setBarKg(e){if(this.barKg===e)return;this.barKg=e,this.collarLocked=!1,this.rebuildBarColliders();let t=C(e);for(let e of this.plates)e.onSleeve&&e.body.position.x>t.sleeveEnd&&(e.onSleeve=!1,e.seated=!1,e.body.velocity.x=1.2)}spawnPlate(e,t,n,r=0,a){let o=ei[e],s=ti[e],l=o.thickness/2,u=o.boreRadius,d=Math.max(.03,s-u),f=u+d*.5,p=Math.PI*f/12*.94,m=new c({mass:e,material:this.plateMat,position:new M(t,Math.max(s+.002,n),r),linearDamping:.14,angularDamping:.32});for(let e=0;e<12;e+=1){let t=e/12*Math.PI*2,n=new i(new M(l,d*.5,p)),r=new M(0,Math.cos(t)*f,Math.sin(t)*f),a=new mt().setFromAxisAngle(new M(1,0,0),t);m.addShape(n,r,a)}let h={id:this.nextId++,kg:e,mass:pr[e].kg,radius:s,thickness:o.thickness,boreRadius:u,body:m,onSleeve:!!a?.onSleeve,seated:!!a?.seated,hadFloorDrop:!1,spinAngle:a?.spinAngle??0,lastImpactAt:-10,createdAt:this.simTime};return m.addEventListener(`collide`,e=>{let t=Math.abs(e.contact.getImpactVelocityAlongNormal());if(t<.35||this.simTime-h.lastImpactAt<.055)return;h.lastImpactAt=this.simTime;let n=`floor`;e.body===this.sleeveBody?n=`sleeve`:e.body===this.collarBody?n=`collar`:this.bodyToPlate.has(e.body.id)&&(n=`plate`);let r=m.position,i=this.bodyToPlate.get(e.body.id);(!i||h.id>i.id)&&this.events.push({type:`impact`,plateId:h.id,kg:h.kg,speed:t,target:n,x:r.x,y:r.y,z:r.z}),n===`floor`&&!h.hadFloorDrop&&t>.7&&(h.hadFloorDrop=!0,this.events.push({type:`floor-drop`,plateId:h.id,kg:h.kg,speed:t})),(n===`collar`||n===`plate`)&&h.onSleeve&&!h.seated&&t>.25&&(h.seated=!0,this.events.push({type:`seated`,plateId:h.id,kg:h.kg,speed:t,x:r.x,y:r.y,z:r.z}))}),this.bodyToPlate.set(m.id,h),this.plates.push(h),this.world.addBody(m),h}loadSeatedStack(e){this.clearAllPlates();let t=hr,n=[];for(let r of e){let e=ei[r].thickness,i=t+e/2+.001,a=this.spawnPlate(r,i,N,0,{onSleeve:!0,seated:!0});a.body.velocity.set(0,0,0),a.body.angularVelocity.set(0,0,0),n.push(a),t+=e+.0015}return n}clearAllPlates(){this.grab=null,this.collarLocked=!1;for(let e of this.plates)this.world.removeBody(e.body),this.bodyToPlate.delete(e.body.id);this.plates.length=0}removePlate(e){let t=this.plates.findIndex(t=>t.id===e);if(t===-1)return!1;let[n]=this.plates.splice(t,1);return this.grab?.plateId===e&&(this.grab=null),this.world.removeBody(n.body),this.bodyToPlate.delete(n.body.id),!0}startGrab(e,t,n,r=0){let i=this.plates.find(t=>t.id===e);return!i||this.collarLocked&&i.onSleeve?!1:(this.grab={plateId:e,targetX:t,targetY:n,targetZ:r,targetTilt:0,grabLocalY:i.radius*.42},!0)}updateGrabTarget(e,t,n=0){this.grab&&(this.grab.targetX=e,this.grab.targetY=t,this.grab.targetZ=n)}adjustGrabTilt(e){this.grab&&(this.grab.targetTilt=Math.max(-.55,Math.min(.55,this.grab.targetTilt+e)))}releaseGrab(){this.grab=null}getLoadedPlates(){return this.plates.filter(e=>e.onSleeve).sort((e,t)=>e.body.position.x-t.body.position.x)}getOutermostLoaded(){let e=this.getLoadedPlates();return e.length>0?e[e.length-1]:null}getTotalLoadedKg(){let e=0;for(let t of this.getLoadedPlates())e+=pr[t.kg].q;return this.barKg+2*e/4}getEachSideKgList(){return this.getLoadedPlates().map(e=>e.kg)}drainEvents(){if(this.events.length===0)return[];let e=this.events;return this.events=[],e}step(e){let t=Math.max(0,Math.min(.05,e));for(this.accumulator+=t;this.accumulator>=ni;)this.substep(ni),this.accumulator-=ni}substep(e=ni){let t=C(this.barKg),n=this.grab?this.plates.find(e=>e.id===this.grab.plateId):void 0;if(n&&this.grab){let e=n.mass,t=this.grab,r=e*ii(e),i=2*Math.sqrt(r*e)*(e>=15?.68:.84),a=t.targetX,o=Math.max(n.radius+.015,t.targetY),s=t.targetZ,c=a-n.body.position.x,l=o-n.body.position.y,u=s-n.body.position.z,d=r*c-i*n.body.velocity.x,f=r*l-i*n.body.velocity.y,p=r*u*1.4-i*n.body.velocity.z*1.1,m=e*95;n.body.force.x+=Math.max(-m,Math.min(m,d)),n.body.force.y+=Math.max(-m,Math.min(m,f)),n.body.force.z+=Math.max(-m,Math.min(m,p));let h=Math.max(.004,.35*e*n.radius*n.radius),g=Math.max(-.34,Math.min(.34,-c*(e>=15?1.45:.42))),_=n.body.quaternion.vmult(new M(1,0,0)),v=t.targetTilt+g,y=new M(Math.cos(v),Math.sin(v),0),b=_.cross(y),x=h*(e>=15?55:95),S=2*Math.sqrt(x*h)*(e>=15?.72:.88);n.body.torque.x+=-n.body.angularVelocity.x*S*.35,n.body.torque.y+=b.y*x-n.body.angularVelocity.y*S,n.body.torque.z+=b.z*x-n.body.angularVelocity.z*S}for(let r of this.plates){r.body.position.z<-.55?(r.body.position.z=-.55,r.body.velocity.z=Math.abs(r.body.velocity.z)*.3):r.body.position.z>.65&&(r.body.position.z=.65,r.body.velocity.z=-Math.abs(r.body.velocity.z)*.3),r.body.position.x<-.2?(r.body.position.x=-.2,r.body.velocity.x=Math.abs(r.body.velocity.x)*.2):r.body.position.x>1.75&&(r.body.position.x=1.75,r.body.velocity.x=-Math.abs(r.body.velocity.x)*.2);let i=r.body.position.x-t.sleeveEnd,a=r.body.position.y-t.axisY,o=r.body.position.z,s=Math.hypot(a,o);if(r.body.position.x>t.sleeveStart-.02&&r.body.position.x<t.sleeveEnd-.008&&s<.036){r.onSleeve||(r.onSleeve=!0,r.seated=!1,this.events.push({type:`threaded`,plateId:r.id,kg:r.kg})),r.body.velocity.z*=.85,r.body.position.z*=.88,n&&n.id===r.id||r.seated||(r.body.velocity.x=Math.min(r.body.velocity.x-4.8*e,-.35),r.body.velocity.x<-1.8&&(r.body.velocity.x=-1.8));let t=Math.max(.004,.35*r.mass*r.radius*r.radius),i=t*80,a=2*Math.sqrt(i*t)*.9,o=r.body.quaternion.vmult(new M(1,0,0)).cross(new M(1,0,0));r.body.torque.y+=o.y*i-r.body.angularVelocity.y*a,r.body.torque.z+=o.z*i-r.body.angularVelocity.z*a}else(i>.018||s>.068)&&r.onSleeve&&(r.onSleeve=!1,r.seated=!1,this.events.push({type:`unthreaded`,plateId:r.id,kg:r.kg}));this.collarLocked&&r.onSleeve&&(r.body.velocity.set(0,0,0),r.body.angularVelocity.set(0,0,0)),r.spinAngle+=r.body.angularVelocity.x*e}this.world.step(e),this.simTime+=e;for(let e of this.plates){let n=e.body.velocity.length();if(n>6.5&&e.body.velocity.scale(6.5/n,e.body.velocity),e.onSleeve){let n=t.sleeveStart+e.thickness/2;e.body.position.x<n&&(e.body.position.x=n,e.body.velocity.x<0&&(e.body.velocity.x=0))}}}},oi=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,si=`
uniform sampler2D tInput;
uniform vec2 uResolution;
uniform float uPixelSize;
uniform int uMatrixSize;     // 4 or 8
uniform int uMode;           // 0 = 1-bit duotone, 1 = 4-shade ramp, 2 = RGB colour quantized
uniform float uLevels;       // colour levels per channel in mode 2
uniform float uContrast;
uniform float uBrightness;
uniform float uEdgeBoost;
uniform float uScanlines;
uniform float uInvert;
uniform vec3 uColor0;        // darkest ink / background
uniform vec3 uColor1;        // mid-dark (ramp4)
uniform vec3 uColor2;        // mid-light (ramp4)
uniform vec3 uColor3;        // lightest paper / phosphor
varying vec2 vUv;

// 2x2 canonical Bayer kernel: [[0, 2], [3, 1]]
float bayer2(vec2 p) {
  p = floor(mod(p, 2.0));
  return mod(2.0 * p.x + 3.0 * p.y, 4.0);
}

// 4x4 ordered Bayer threshold (from niccolofanton/dithering-shader DitheringShader.ts, normalized to [0, 1])
float bayer4(vec2 p) {
  vec2 cell = floor(mod(p, 4.0));
  int x = int(cell.x);
  int y = int(cell.y);
  float v = 0.0;
  if (x == 0) {
    if (y == 0) v = 16.0;
    else if (y == 1) v = 5.0;
    else if (y == 2) v = 13.0;
    else v = 1.0;
  } else if (x == 1) {
    if (y == 0) v = 8.0;
    else if (y == 1) v = 12.0;
    else if (y == 2) v = 4.0;
    else v = 9.0;
  } else if (x == 2) {
    if (y == 0) v = 14.0;
    else if (y == 1) v = 2.0;
    else if (y == 2) v = 15.0;
    else v = 3.0;
  } else {
    if (y == 0) v = 6.0;
    else if (y == 1) v = 10.0;
    else if (y == 2) v = 7.0;
    else v = 11.0;
  }
  return v / 17.0;
}

// 8x8 recursive Bayer matrix (64 ordered thresholds for smooth monochrome gradients)
float bayer8(vec2 p) {
  vec2 c = floor(mod(p, 8.0));
  float m4 = 4.0 * bayer2(mod(c, 2.0)) + bayer2(floor(mod(c, 4.0) * 0.5));
  float m8 = 4.0 * m4 + bayer2(floor(c * 0.25));
  return (m8 + 0.5) / 64.0;
}

float sampleLuma(vec2 uv) {
  vec3 c = clamp(texture2D(tInput, uv).rgb, 0.0, 16.0);
  // approximate sRGB perceptual luma for edge detection
  c = pow(max(c, 0.0), vec3(1.0 / 2.2));
  return dot(c, vec3(0.299, 0.587, 0.114));
}

void main() {
  float px = max(1.0, floor(uPixelSize + 0.5));
  vec2 fragCoord = vUv * uResolution;
  vec2 blockCoord = floor(fragCoord / px);
  vec2 snappedUv = clamp((blockCoord + 0.5) * px / uResolution, vec2(0.0005), vec2(0.9995));

  gl_FragColor = vec4(texture2D(tInput, snappedUv).rgb, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  vec3 col = clamp(gl_FragColor.rgb, 0.0, 1.0);

  // Subtle luminance contrast + brightness shaping before quantization
  col = clamp((col - 0.5) * uContrast + 0.5 + uBrightness, 0.0, 1.0);

  // Subtle luminance silhouette edge accent so thin masts, rigging and rims read sharply in 1-bit
  if (uEdgeBoost > 0.001) {
    vec2 stepUv = vec2(px) / uResolution;
    float lC = sampleLuma(snappedUv);
    float lL = sampleLuma(snappedUv - vec2(stepUv.x, 0.0));
    float lR = sampleLuma(snappedUv + vec2(stepUv.x, 0.0));
    float lU = sampleLuma(snappedUv + vec2(0.0, stepUv.y));
    float lD = sampleLuma(snappedUv - vec2(0.0, stepUv.y));
    float lap = lC * 4.0 - (lL + lR + lU + lD);
    col = clamp(col + lap * uEdgeBoost, 0.0, 1.0);
  }

  float threshold = (uMatrixSize >= 8) ? bayer8(blockCoord) : bayer4(blockCoord);
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  vec3 outCol;

  if (uMode == 0) {
    // 1-bit duotone (Obra Dinn / Mac Classic / Amber CRT)
    float bit = step(threshold, lum);
    if (uInvert > 0.5) bit = 1.0 - bit;
    outCol = mix(uColor0, uColor3, bit);
  } else if (uMode == 1) {
    // 4-shade ordered dither ramp (Game Boy DMG)
    float scaled = clamp(lum, 0.0, 1.0) * 3.0;
    float base = floor(scaled);
    float idx = clamp(base + step(threshold, fract(scaled)), 0.0, 3.0);
    if (uInvert > 0.5) idx = 3.0 - idx;
    if (idx < 0.5) outCol = uColor0;
    else if (idx < 1.5) outCol = uColor1;
    else if (idx < 2.5) outCol = uColor2;
    else outCol = uColor3;
  } else {
    // Per-channel RGB ordered Bayer quantization (retro 4-level colour)
    float n = max(1.0, uLevels - 1.0);
    vec3 scaled = clamp(col, 0.0, 1.0) * n;
    vec3 q = floor(scaled) + step(vec3(threshold), fract(scaled));
    outCol = clamp(q / n, 0.0, 1.0);
    if (uInvert > 0.5) outCol = 1.0 - outCol;
  }

  // Optional subtle CRT scanlines (used by amber-crt preset)
  if (uScanlines > 0.001) {
    float line = 0.5 + 0.5 * sin(fragCoord.y * 3.14159265);
    outCol *= mix(1.0, 0.78 + 0.22 * line, uScanlines);
  }

  gl_FragColor = vec4(clamp(outCol, 0.0, 1.0), 1.0);
}
`,ci={"obra-dinn":{mode:`1bit`,matrixSize:8,pixelSize:2,contrast:1.18,brightness:.02,edgeBoost:.35,scanlines:0,colors:[`#24201b`,`#5d5548`,`#a39985`,`#e5dec9`]},"mac-1bit":{mode:`1bit`,matrixSize:8,pixelSize:2,contrast:1.24,brightness:0,edgeBoost:.3,scanlines:0,colors:[`#121316`,`#565960`,`#a6a9b0`,`#f3f2ec`]},gameboy:{mode:`ramp4`,matrixSize:4,pixelSize:3,contrast:1.14,brightness:.03,edgeBoost:.2,scanlines:0,colors:[`#0f380f`,`#306230`,`#8bac0f`,`#9bbc0f`]},"amber-crt":{mode:`1bit`,matrixSize:8,pixelSize:2,contrast:1.2,brightness:.04,edgeBoost:.3,scanlines:.42,colors:[`#170c02`,`#5c2f06`,`#b86814`,`#ffb638`]},"color-4":{mode:`color`,matrixSize:4,pixelSize:3,levels:4,contrast:1.12,brightness:.02,edgeBoost:.12,scanlines:0,colors:[`#18141c`,`#524860`,`#a094a8`,`#f0e8d8`]}},li=Object.keys(ci),ui={enabled:!0,palette:`obra-dinn`,mode:`1bit`,matrixSize:8,pixelSize:2,levels:4,contrast:1.18,brightness:.02,edgeBoost:.35,scanlines:0,invert:!1,colors:[`#24201b`,`#5d5548`,`#a39985`,`#e5dec9`]};function di(e){return e===`ramp4`?1:e===`color`?2:0}var fi=class{constructor(e,t,n,r={}){this.renderer=e,this.scene=t,this.camera=n,this.settings={...ui},this._appliedPalette=null,r.palette&&ci[r.palette]?this.setPalette(r.palette):this.setPalette(this.settings.palette),Object.assign(this.settings,r);let i=e.getDrawingBufferSize(new p),a=Math.max(1,i.x),o=Math.max(1,i.y);this.rt=new ge(a,o,{type:y,minFilter:d,magFilter:d}),this.material=new cn({vertexShader:oi,fragmentShader:si,depthTest:!1,depthWrite:!1,uniforms:{tInput:{value:this.rt.texture},uResolution:{value:new p(a,o)},uPixelSize:{value:this.settings.pixelSize},uMatrixSize:{value:this.settings.matrixSize},uMode:{value:di(this.settings.mode)},uLevels:{value:this.settings.levels},uContrast:{value:this.settings.contrast},uBrightness:{value:this.settings.brightness},uEdgeBoost:{value:this.settings.edgeBoost},uScanlines:{value:this.settings.scanlines},uInvert:{value:+!!this.settings.invert},uColor0:{value:new j},uColor1:{value:new j},uColor2:{value:new j},uColor3:{value:new j}}});let s=new ae;s.setAttribute(`position`,new m([-1,-1,0,3,-1,0,-1,3,0],3)),s.setAttribute(`uv`,new m([0,0,2,0,0,2],2)),this.quad=new _(s,this.material),this.quad.frustumCulled=!1,this.quadCamera=new at}setPalette(e){let t=ci[e];t&&(this.settings.palette=e,this.settings.mode=t.mode,this.settings.matrixSize=t.matrixSize,this.settings.pixelSize=t.pixelSize,typeof t.levels==`number`&&(this.settings.levels=t.levels),this.settings.contrast=t.contrast,this.settings.brightness=t.brightness,this.settings.edgeBoost=t.edgeBoost,this.settings.scanlines=t.scanlines,this.settings.colors=[...t.colors],this._appliedPalette=e)}cyclePalette(){let e=li[(li.indexOf(this.settings.palette)+1)%li.length];return this.setPalette(e),e}setSize(e,t){let n=this.renderer.getPixelRatio(),r=Math.max(1,Math.round(e*n)),i=Math.max(1,Math.round(t*n));this.rt.setSize(r,i),this.material.uniforms.uResolution.value.set(r,i)}render(){let e=this.settings;if(e.palette!==this._appliedPalette&&ci[e.palette]&&this.setPalette(e.palette),!e.enabled){this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera);return}this.renderer.setRenderTarget(this.rt),this.renderer.render(this.scene,this.camera);let t=this.material.uniforms;t.tInput.value=this.rt.texture,t.uPixelSize.value=e.pixelSize,t.uMatrixSize.value=e.matrixSize,t.uMode.value=di(e.mode),t.uLevels.value=e.levels,t.uContrast.value=e.contrast,t.uBrightness.value=e.brightness,t.uEdgeBoost.value=e.edgeBoost,t.uScanlines.value=e.scanlines,t.uInvert.value=+!!e.invert;let n=e.colors;t.uColor0.value.setStyle(n[0],ne),t.uColor1.value.setStyle(n[1]??n[0],ne),t.uColor2.value.setStyle(n[2]??n[3],ne),t.uColor3.value.setStyle(n[3]??n[1],ne),this.renderer.setRenderTarget(null),this.renderer.render(this.quad,this.quadCamera)}dispose(){this.rt.dispose(),this.material.dispose(),this.quad.geometry.dispose()}},pi={id:`bumper-plates`,name:`Bumper Plates (5-25 kg, 450 mm)`,category:`plates`,description:`Olympic bumper plates, kg set 5 / 10 / 15 / 20 / 25 kg, all 450 mm (IWF), 50.4 mm bore. Colour style: solid coloured virgin rubber, raised 20 mm lip band at the rim, recessed matte face, raised collar ring round a 190 mm zinc-plated steel disc with a bore tube, printed white weight numerals left and right of the hub; thicknesses 31.8 / 44.5 / 53.8 / 63.5 mm (official), 5 kg estimated. Black training style: crumb rubber with flecks, wide raised outer band, recessed field, raised 176 mm hub boss, small steel bore ring, raised moulded numerals; thicker (estimated). No brand text. Instanced with LODs (high / low / far); loads onto every Olympic sleeve and horn through src/assets/_shared/plate-loading.js (material 'bumper' / 'bumper-black').`,dims_m:{width:.45,depth:.0538,height:.45},materials:[`plate rubber (coloured virgin rubber) / crumb rubber with flecks`,`turned zinc-plated steel disc / bore ring`,`white paint numerals`],options:{weight:20,style:`color`,set:`off`,plateColor:`auto`,detail:`high`},finishSlots:{plate:{label:`Plate (rubber)`,types:[`plateRubber`,`rubber`,`plateUrethane`,`powderCoat`],default:{type:`plateRubber`,color:`#ffffff`}},numbers:{label:`Numbers`,types:[`plateRubber`,`paint`,`rubber`,`powderCoat`],default:{type:`plateRubber`,color:`#e9e9e4`,roughness:.62}},insert:{label:`Steel disc / ring`,types:[`zinc`,`chrome`,`bareSteel`,`blackZinc`,`brass`],default:{type:`zinc`,color:`#c9d0d6`},presetFrom:`metal`}},presetPlateColor:{_note:`plate colour per house preset: 'coded' = IWF colour by weight (per-instance tint), a PLATE_COLORS name or '#hex'`,"Stealth Black":`#121314`,"Platinum / Navy":`navy`,"Platinum / Black":`black`,"Red / Black":`black`,"White / Grey":`grey`,"Raw Steel":`#2c2b29`,Competition:`coded`},presetFinish:{"Stealth Black":{numbers:{type:`plateRubber`,color:`#3a3c3f`,roughness:.62},insert:{type:`blackZinc`,color:`#2d2e31`,roughness:.62}},"Platinum / Navy":{numbers:{type:`plateRubber`,color:`#e9e9e4`,roughness:.62},insert:{type:`chrome`,color:`#e4e6e8`,roughness:.32}},"Platinum / Black":{numbers:{type:`plateRubber`,color:`#e9e9e4`,roughness:.62},insert:{type:`zinc`,color:`#c9d0d6`,roughness:.45}},"Red / Black":{numbers:{type:`plateRubber`,color:`#b3232a`,roughness:.62},insert:{type:`blackZinc`,color:`#2d2e31`,roughness:.62}},"White / Grey":{numbers:{type:`plateRubber`,color:`#f2f2ee`,roughness:.62},insert:{type:`chrome`,color:`#e4e6e8`,roughness:.32}},"Raw Steel":{numbers:{type:`plateRubber`,color:`#2c2b29`},insert:{type:`bareSteel`,color:`#a9abad`,roughness:.5}},Competition:{numbers:{type:`plateRubber`,color:`#f4f4f0`,roughness:.62},insert:{type:`chrome`,color:`#e4e6e8`,roughness:.28}}},controls:[{key:`weight`,label:`Weight`,type:`steps`,unit:`kg`,values:[5,10,15,20,25],default:20},{key:`style`,label:`Style`,type:`select`,values:[`color`,`black`],labels:[`Colour`,`Black training`],default:`color`},{key:`set`,label:`Set`,type:`select`,values:[`off`,`lineup`,`stack`,`bar`,`bar-max`],labels:[`Single`,`Line-up`,`Stack`,`On a bar`,`Bar max load`],default:`off`},{key:`plateColor`,label:`Plate colour`,type:`select`,values:[`auto`,`coded`,`black`,`grey`,`navy`],labels:[`Auto`,`Colour-coded`,`Black`,`Grey`,`Navy`],default:`auto`,live:`setPlateColor`},{key:`detail`,label:`Detail`,type:`select`,values:[`high`,`low`,`far`],labels:[`High`,`Low`,`Far (bulk)`],default:`high`}],licence:`MIT`,views:{"ref-3q":{dir:[-.42,.12,1],margin:1.08},"face-on":{dir:[0,0,1],margin:1.08},edge:{dir:[1,.08,.02],margin:1.1},"macro-hub":{target:[-.06,.26,.02],dir:[-.4,.35,1],distance:.42},"macro-rim":{target:[-.13,.4,0],dir:[-.55,.5,.75],distance:.36}}},mi=`
varying vec3 vGymObjPos;
varying vec3 vGymObjNormal;
varying vec3 vGymWorldPos;
`,hi=`
	vGymObjPos = transformed;
	vGymObjNormal = objectNormal;
	{
		vec4 gymWP = vec4( transformed, 1.0 );
		#ifdef USE_BATCHING
			gymWP = batchingMatrix * gymWP;
		#endif
		#ifdef USE_INSTANCING
			gymWP = instanceMatrix * gymWP;
		#endif
		vGymWorldPos = ( modelMatrix * gymWP ).xyz;
	}
`,gi=`
uniform mat3 normalMatrix;
varying vec3 vGymObjPos;
varying vec3 vGymObjNormal;
varying vec3 vGymWorldPos;

#ifndef GYM_NOISE_LIB
#define GYM_NOISE_LIB

uvec3 gymPcg3d( uvec3 v ) {
	v = v * 1664525u + 1013904223u;
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	v ^= v >> 16u;
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	return v;
}

// vec3 in [-1, 1] per integer lattice point
vec3 gymHash33( vec3 p ) {
	uvec3 u = uvec3( ivec3( floor( p ) ) );
	return vec3( gymPcg3d( u ) ) * ( 2.0 / 4294967295.0 ) - 1.0;
}

// scalar in [0, 1] per integer lattice point
float gymHash13( vec3 p ) {
	uvec3 u = uvec3( ivec3( floor( p ) ) );
	return float( gymPcg3d( u ).x ) / 4294967295.0;
}

float gymHash12( vec2 p ) {
	return gymHash13( vec3( p, 17.0 ) );
}

vec2 gymHash22( vec2 p ) {
	uvec3 u = uvec3( ivec3( floor( vec3( p, 31.0 ) ) ) );
	return vec2( gymPcg3d( u ).xy ) / 4294967295.0;
}

// Gradient noise with analytic derivatives (after Inigo Quilez).
vec4 gymNoised( vec3 x ) {
	vec3 i = floor( x );
	vec3 f = fract( x );
	vec3 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 );
	vec3 du = 30.0 * f * f * ( f * ( f - 2.0 ) + 1.0 );

	vec3 ga = gymHash33( i + vec3( 0.0, 0.0, 0.0 ) );
	vec3 gb = gymHash33( i + vec3( 1.0, 0.0, 0.0 ) );
	vec3 gc = gymHash33( i + vec3( 0.0, 1.0, 0.0 ) );
	vec3 gd = gymHash33( i + vec3( 1.0, 1.0, 0.0 ) );
	vec3 ge = gymHash33( i + vec3( 0.0, 0.0, 1.0 ) );
	vec3 gf = gymHash33( i + vec3( 1.0, 0.0, 1.0 ) );
	vec3 gg = gymHash33( i + vec3( 0.0, 1.0, 1.0 ) );
	vec3 gh = gymHash33( i + vec3( 1.0, 1.0, 1.0 ) );

	float va = dot( ga, f - vec3( 0.0, 0.0, 0.0 ) );
	float vb = dot( gb, f - vec3( 1.0, 0.0, 0.0 ) );
	float vc = dot( gc, f - vec3( 0.0, 1.0, 0.0 ) );
	float vd = dot( gd, f - vec3( 1.0, 1.0, 0.0 ) );
	float ve = dot( ge, f - vec3( 0.0, 0.0, 1.0 ) );
	float vf = dot( gf, f - vec3( 1.0, 0.0, 1.0 ) );
	float vg = dot( gg, f - vec3( 0.0, 1.0, 1.0 ) );
	float vh = dot( gh, f - vec3( 1.0, 1.0, 1.0 ) );

	float v = va
		+ u.x * ( vb - va ) + u.y * ( vc - va ) + u.z * ( ve - va )
		+ u.x * u.y * ( va - vb - vc + vd )
		+ u.y * u.z * ( va - vc - ve + vg )
		+ u.z * u.x * ( va - vb - ve + vf )
		+ ( - va + vb + vc - vd + ve - vf - vg + vh ) * u.x * u.y * u.z;

	vec3 d = ga
		+ u.x * ( gb - ga ) + u.y * ( gc - ga ) + u.z * ( ge - ga )
		+ u.x * u.y * ( ga - gb - gc + gd )
		+ u.y * u.z * ( ga - gc - ge + gg )
		+ u.z * u.x * ( ga - gb - ge + gf )
		+ ( - ga + gb + gc - gd + ge - gf - gg + gh ) * u.x * u.y * u.z
		+ du * ( vec3( vb - va, vc - va, ve - va )
			+ u.yzx * vec3( va - vb - vc + vd, va - vc - ve + vg, va - vb - ve + vf )
			+ u.zxy * vec3( va - vb - ve + vf, va - vb - vc + vd, va - vc - ve + vg )
			+ u.yzx * u.zxy * ( - va + vb + vc - vd + ve - vf - vg + vh ) );

	return vec4( v, d );
}

float gymNoise( vec3 x ) { return gymNoised( x ).x; }

// Fractal sum with derivatives. Octave count is a compile-time constant
// so loops unroll on every driver.
vec4 gymFbmd( vec3 x, const int octaves ) {
	vec4 sum = vec4( 0.0 );
	float amp = 0.5;
	float freq = 1.0;
	for ( int i = 0; i < 6; i ++ ) {
		if ( i >= octaves ) break;
		vec4 n = gymNoised( x * freq + float( i ) * 17.13 );
		sum += amp * vec4( n.x, n.yzw * freq );
		freq *= 2.03;
		amp *= 0.5;
	}
	return sum;
}

float gymFbm( vec3 x, const int octaves ) { return gymFbmd( x, octaves ).x; }

// 2D cellular (Worley F1) distance, jittered points; returns vec3(F1, cellHash, unused).
vec3 gymWorley2( vec2 p ) {
	vec2 ip = floor( p );
	vec2 fp = fract( p );
	float best = 8.0;
	float id = 0.0;
	for ( int y = - 1; y <= 1; y ++ ) {
		for ( int x = - 1; x <= 1; x ++ ) {
			vec2 o = vec2( float( x ), float( y ) );
			vec2 h = gymHash22( ip + o );
			vec2 r = o + h - fp;
			float d = dot( r, r );
			if ( d < best ) { best = d; id = gymHash12( ip + o + 0.5 * 91.7 ); }
		}
	}
	return vec3( sqrt( best ), id, 0.0 );
}

// 3D cellular (Worley F1), 27-cell search; returns vec2(F1, cellHash).
vec2 gymWorley3( vec3 p ) {
	vec3 ip = floor( p );
	vec3 fp = fract( p );
	float best = 8.0;
	float id = 0.0;
	for ( int z = - 1; z <= 1; z ++ )
	for ( int y = - 1; y <= 1; y ++ )
	for ( int x = - 1; x <= 1; x ++ ) {
		vec3 o = vec3( float( x ), float( y ), float( z ) );
		vec3 h = gymHash33( ip + o ) * 0.5 + 0.5;
		vec3 r = o + h - fp;
		float d = dot( r, r );
		if ( d < best ) { best = d; id = gymHash13( ip + o + 53.0 ); }
	}
	return vec2( sqrt( best ), id );
}

#endif


#ifndef GYM_TRIPLANAR_LIB
#define GYM_TRIPLANAR_LIB

// Blend weights from a (object/world space) normal. sharpness ~4..8.
vec3 gymTriplanarWeights( vec3 n, float sharpness ) {
	vec3 w = pow( abs( n ), vec3( sharpness ) );
	return w / max( w.x + w.y + w.z, 1e-5 );
}

// Sample an image texture triplanar. p in metres, scale = repeats per metre.
vec4 gymTriplanarSample( sampler2D tex, vec3 p, vec3 n, float scale, float sharpness ) {
	vec3 w = gymTriplanarWeights( n, sharpness );
	vec4 x = texture( tex, p.zy * scale );
	vec4 y = texture( tex, p.xz * scale );
	vec4 z = texture( tex, p.xy * scale );
	return x * w.x + y * w.y + z * w.z;
}

// 2D planar coordinates of p on the dominant axis plane of n.
vec2 gymDominantPlane( vec3 p, vec3 n ) {
	vec3 a = abs( n );
	if ( a.x > a.y && a.x > a.z ) return p.zy;
	if ( a.y > a.z ) return p.xz;
	return p.xy;
}

#endif


#ifndef GYM_SURFACE_LIB
#define GYM_SURFACE_LIB

// 0..1 visibility of a pattern of 'freq' cycles per unit at position p.
// Fades detail out before it aliases (footprint ~ pixel size).
float gymDetailFade( vec3 p, float freq ) {
	float footprint = length( fwidth( p ) ) * freq;
	return 1.0 - smoothstep( 0.25, 0.9, footprint );
}

float gymDetailFade2( vec2 coord ) {
	float footprint = length( fwidth( coord ) );
	return 1.0 - smoothstep( 0.25, 0.9, footprint );
}

// Screen-space curvature (1/metres) from the interpolated geometric normal.
// Only smooth-shaded curvature registers (rounded corners, cylinders); creases
// split by separate vertices do not, by design.
float gymCurvature( vec3 nView, vec3 posView ) {
	vec3 dn = fwidth( nView );
	vec3 dp = fwidth( posView );
	return length( dn ) / max( length( dp ), 1e-6 );
}

// Tilt a view-space normal by an object-space height gradient (slope, unitless).
// normalMatrix maps object-space covectors to view space.
vec3 gymPerturb( vec3 n, vec3 gradObj, mat3 nm ) {
	vec3 g = nm * gradObj;
	g -= dot( g, n ) * n;
	return normalize( n - g );
}

// Specular anti-aliasing: widen roughness where the normal varies within a pixel.
float gymSpecularAA( vec3 n, float roughness ) {
	vec3 dndu = dFdx( n );
	vec3 dndv = dFdy( n );
	float variance = 0.25 * ( dot( dndu, dndu ) + dot( dndv, dndv ) );
	float kernelRoughness = min( 2.0 * variance, 0.18 );
	return sqrt( clamp( roughness * roughness + kernelRoughness, 0.0, 1.0 ) );
}

#endif

`,_i=`#include <clearcoat_normal_fragment_maps>`,ea=new WeakMap;function ta(e,t){let n=t.uniforms||{},r={...e.defines||{},...t.defines||{}};e.defines=r,e.onBeforeCompile=r=>{Object.assign(r.uniforms,n),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
${mi}
${t.vertexPars||``}`).replace(`#include <project_vertex>`,`#include <project_vertex>
${hi}
${t.vertexMain||``}`);let i=r.fragmentShader.replace(`#include <common>`,`#include <common>
${gi}
${t.fragmentPars||``}`);if(!i.includes(_i))throw Error(`extendMaterial(${t.name}): material type ${e.type} has no surface anchor; use MeshStandardMaterial or MeshPhysicalMaterial`);i=i.replace(_i,`${_i}
	{
		#ifdef FLAT_SHADED
			vec3 gymGeomN = normal;
		#else
			vec3 gymGeomN = normalize( vNormal ) * faceDirection;
		#endif
		${t.fragmentSurface||``}
		roughnessFactor = clamp( gymSpecularAA( normal, roughnessFactor ), 0.03, 1.0 );
	}
`);for(let[e,n]of Object.entries(t.fragmentReplace||{}))i=i.replace(e,n);r.fragmentShader=i};let i=`gym:${t.name}:${JSON.stringify(r)}`;return e.customProgramCacheKey=()=>i,e.gymUniforms=n,e.gymShaderName=t.name,e.needsUpdate=!0,t.fallback&&ea.set(e,t.fallback),e}function na(e){return ea.get(e)||e}var ra=`
uniform vec3 uGymSeed;
#ifdef GYM_ROUGH_VAR
uniform vec2 uRoughVar; // amount, scale
#endif
#ifdef GYM_TINT_VAR
uniform vec2 uTintVar; // amount, scale
#endif
#ifdef GYM_MICRO
uniform vec3 uMicro; // scale, strength(slope), roughBoost
#endif
#ifdef GYM_WEAR
uniform float uWear;
uniform vec3 uWearColor;
uniform vec4 uWearParams; // roughness, metalness, scale, unused
uniform vec2 uWearCurv;
#endif
#ifdef GYM_KNURL
uniform vec3 uKnurlAxis;
uniform vec3 uKnurlOrigin;
uniform vec4 uKnurl;      // radius, pitchAround, pitchAlong, depth(m)
uniform vec4 uKnurlBands; // [x,y] and [z,w] along-axis ranges (object metres)
uniform vec3 uKnurlLook;  // flat(0..1, 1 = sharp peaks), roughness, cavity darkening
#endif
#ifdef GYM_LINES
uniform vec3 uLineDir;
uniform vec2 uLines; // freq (rad/m), strength (slope)
#endif
#ifdef GYM_FLECKS
uniform vec4 uFleck;      // scale, density, size, unused
uniform vec3 uFleckColor;
#endif
#ifdef GYM_TILES
uniform vec4 uTiles;      // size, seam, bevel, variation
#endif
`,ia=`
vec3 gymP = vGymObjPos + uGymSeed;

#ifdef GYM_ROUGH_VAR
	roughnessFactor += gymFbm( gymP * uRoughVar.y, 3 ) * uRoughVar.x;
#endif

#ifdef GYM_TINT_VAR
	diffuseColor.rgb *= 1.0 + gymFbm( gymP * uTintVar.y + 3.7, 3 ) * uTintVar.x;
#endif

#ifdef GYM_TILES
{
	vec2 tp = vGymObjPos.xz / uTiles.x;
	vec2 tid = floor( tp );
	vec2 tf = fract( tp );
	vec2 de = min( tf, 1.0 - tf ) * uTiles.x;
	float edgeDist = min( de.x, de.y );
	float th = gymHash12( tid + 7.0 );
	diffuseColor.rgb *= 1.0 + ( th - 0.5 ) * uTiles.w;
	roughnessFactor += ( gymHash12( tid + 3.0 ) - 0.5 ) * 0.06;
	float aa = max( fwidth( edgeDist ), 1e-5 );
	float seam = 1.0 - smoothstep( uTiles.y * 0.5 - aa, uTiles.y * 0.5 + aa, edgeDist );
	float fade = gymDetailFade2( vGymObjPos.xz / max( uTiles.z, 1e-4 ) * 0.25 );
	float bev = 1.0 - clamp( ( edgeDist - uTiles.y * 0.5 ) / uTiles.z, 0.0, 1.0 );
	vec2 dir = ( de.x < de.y ) ? vec2( tf.x < 0.5 ? - 1.0 : 1.0, 0.0 ) : vec2( 0.0, tf.y < 0.5 ? - 1.0 : 1.0 );
	float slope = 0.9 * bev * bev * fade * ( 1.0 - seam );
	normal = gymPerturb( normal, vec3( - dir.x, 0.0, - dir.y ) * slope, normalMatrix );
	diffuseColor.rgb *= mix( 1.0, 0.35, seam );
	roughnessFactor = mix( roughnessFactor, 1.0, seam );
}
#endif

#ifdef GYM_FLECKS
{
	float coverage = uFleck.y * 3.14159 * uFleck.z * uFleck.z * 0.6;
	#ifdef GYM_FLECKS_PLANAR
		vec3 w = gymWorley2( vGymObjPos.xz * uFleck.x + uGymSeed.xz );
		float f = ( 1.0 - smoothstep( uFleck.z * 0.75, uFleck.z, w.x ) ) * step( 1.0 - uFleck.y, w.y );
		float fade = gymDetailFade2( vGymObjPos.xz * uFleck.x );
		float tone = w.y;
	#else
		vec2 w = gymWorley3( gymP * uFleck.x );
		float f = ( 1.0 - smoothstep( uFleck.z * 0.75, uFleck.z, w.x ) ) * step( 1.0 - uFleck.y, w.y );
		float fade = gymDetailFade( gymP, uFleck.x );
		float tone = w.y;
	#endif
	float m = mix( coverage, f, fade );
	diffuseColor.rgb = mix( diffuseColor.rgb, uFleckColor * ( 0.75 + 0.5 * tone ), m );
	roughnessFactor -= 0.05 * m;
}
#endif

#ifdef GYM_MICRO
{
	float fade = gymDetailFade( gymP, uMicro.x );
	if ( fade > 0.0 ) {
		vec3 mp = gymP * uMicro.x;
		vec4 n1 = gymNoised( mp );
		vec4 n2 = gymNoised( mp * 2.37 + 11.0 );
		vec3 grad = ( n1.yzw + 0.45 * 2.37 * n2.yzw ) * ( uMicro.y * fade );
		normal = gymPerturb( normal, grad, normalMatrix );
		#ifdef USE_CLEARCOAT
			clearcoatNormal = gymPerturb( clearcoatNormal, grad, normalMatrix );
		#endif
	}
	roughnessFactor += uMicro.z * ( 1.0 - fade );
}
#endif

#ifdef GYM_LINES
{
	float lp = dot( gymP, uLineDir ) * uLines.x + gymNoise( gymP * 60.0 ) * 1.5;
	float fade = gymDetailFade( gymP, uLines.x * 0.159 );
	vec3 grad = uLineDir * ( cos( lp ) * uLines.y * fade );
	normal = gymPerturb( normal, grad, normalMatrix );
	roughnessFactor += 0.06 * ( 1.0 - fade );
}
#endif

#ifdef GYM_KNURL
{
	vec3 rel = vGymObjPos - uKnurlOrigin;
	float ax = dot( rel, uKnurlAxis );
	vec3 radial = rel - ax * uKnurlAxis;
	vec3 ref = abs( uKnurlAxis.y ) < 0.9 ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
	vec3 b1 = normalize( cross( uKnurlAxis, ref ) );
	vec3 b2 = cross( uKnurlAxis, b1 );
	float ang = atan( dot( radial, b2 ), dot( radial, b1 ) );
	vec3 et = normalize( cross( uKnurlAxis, radial ) + 1e-6 );
	float s = ang * uKnurl.x;
	vec2 kc = vec2( s / uKnurl.y + ax / uKnurl.z, s / uKnurl.y - ax / uKnurl.z );
	vec2 fr = fract( kc ) - 0.5;
	vec2 tri = 1.0 - 2.0 * abs( fr );
	float h = min( tri.x, tri.y );
	// band-limited facet slopes: the pyramid facets' slope flips are box-filtered
	// over the pixel footprint (in cell units), so the knurl never moires
	float footprint = length( fwidth( vGymObjPos ) ) / min( uKnurl.y, uKnurl.z );
	float hw = clamp( footprint, 0.03, 0.5 );
	vec2 sfr = clamp( fr / hw, - 1.0, 1.0 ) * clamp( ( 0.5 - abs( fr ) ) / hw, 0.0, 1.0 );
	float wsel = smoothstep( - hw, hw, tri.y - tri.x ); // 1 where the x-ridge is the lower one
	vec2 dhdk = - 2.0 * vec2( sfr.x * wsel, sfr.y * ( 1.0 - wsel ) );
	dhdk *= 1.0 - smoothstep( uKnurlLook.x - hw, uKnurlLook.x + hw, h ); // flat tops
	h = min( h, uKnurlLook.x );
	float dhds = ( dhdk.x + dhdk.y ) / uKnurl.y;
	float dhda = ( dhdk.x - dhdk.y ) / uKnurl.z;
	float band = 0.0;
	float edgeSoft = 0.15 * min( uKnurl.y, uKnurl.z );
	band = max( band, smoothstep( uKnurlBands.x - edgeSoft, uKnurlBands.x + edgeSoft, ax ) * ( 1.0 - smoothstep( uKnurlBands.y - edgeSoft, uKnurlBands.y + edgeSoft, ax ) ) );
	band = max( band, smoothstep( uKnurlBands.z - edgeSoft, uKnurlBands.z + edgeSoft, ax ) * ( 1.0 - smoothstep( uKnurlBands.w - edgeSoft, uKnurlBands.w + edgeSoft, ax ) ) );
	// faceted pyramids alias fast: fade to the averaged look well before Nyquist
	float fade = 1.0 - smoothstep( 0.15, 0.6, footprint );
	vec3 grad = uKnurl.w * ( dhds * et + dhda * uKnurlAxis ) * ( band * fade );
	normal = gymPerturb( normal, grad, normalMatrix );
	float hn = h / max( uKnurlLook.x, 1e-3 );
	float cavityLocal = mix( 1.0 - uKnurlLook.z, 1.0, hn );
	float cavityAvg = 1.0 - uKnurlLook.z * 0.45;
	diffuseColor.rgb *= mix( 1.0, mix( cavityAvg, cavityLocal, fade ), band );
	roughnessFactor = mix( roughnessFactor, uKnurlLook.y, band );
}
#endif

#ifdef GYM_WEAR
{
	float curv = gymCurvature( gymGeomN, - vViewPosition );
	float edge = smoothstep( uWearCurv.x, uWearCurv.y, curv );
	float brk = gymFbm( gymP * uWearParams.z + 5.3, 4 );
	float field = edge * ( 0.6 + 1.2 * brk );
	float t = 1.0 - uWear;
	float mask = smoothstep( t - 0.06, t + 0.06, field ) * step( 0.001, uWear );
	float thin = edge * uWear * 0.5;
	diffuseColor.rgb = mix( diffuseColor.rgb * ( 1.0 + 0.15 * thin ), uWearColor, mask );
	metalnessFactor = mix( metalnessFactor, uWearParams.y, mask );
	roughnessFactor = mix( roughnessFactor, uWearParams.x, mask );
}
#endif
`,aa=(e,t)=>e===void 0?t.clone():e.isVector3?e.clone():new S().fromArray(e),oa=(e,t)=>new j(e===void 0?t:e);function sa(e){let t=e.type===`physical`?u:D,n=new t({...e.base,...e.fallbackBase||{},name:`${e.name} (fallback)`}),r=new t({...e.base,name:e.name}),i=e.features||{},a={},o=e.seed??0,s={uGymSeed:{value:new S(o*13.17,o*7.31,o*3.77)}};if(i.roughVar&&(a.GYM_ROUGH_VAR=``,s.uRoughVar={value:new p(i.roughVar.amount??.08,i.roughVar.scale??6)}),i.tintVar&&(a.GYM_TINT_VAR=``,s.uTintVar={value:new p(i.tintVar.amount??.06,i.tintVar.scale??4)}),i.micro&&(a.GYM_MICRO=``,s.uMicro={value:new S(i.micro.scale??600,i.micro.strength??.03,i.micro.roughBoost??.03)}),i.wear){a.GYM_WEAR=``,s.uWear={value:i.wear.amount??.25},s.uWearColor={value:oa(i.wear.color,7040626)},s.uWearParams={value:new k(i.wear.roughness??.35,i.wear.metalness??1,i.wear.scale??90,0)};let e=i.wear.curvature||[45,150];s.uWearCurv={value:new p(e[0],e[1])}}if(i.knurl){a.GYM_KNURL=``;let e=i.knurl,t=e.radius??.0125,n=e.pitch??.0016,r=Math.max(3,Math.round(2*Math.PI*t/n)),o=2*Math.PI*t/r,c=e.bands||[[-1e3,1e3]],l=c[0]||[0,0],u=c[1]||[0,0];s.uKnurlAxis={value:aa(e.axis,new S(1,0,0)).normalize()},s.uKnurlOrigin={value:aa(e.origin,new S)},s.uKnurl={value:new k(t,o,e.pitchAlong??n,e.depth??45e-5)},s.uKnurlBands={value:new k(l[0],l[1],u[0],u[1])},s.uKnurlLook={value:new S(e.flat??.8,e.roughness??.42,e.cavity??.45)}}return i.lines&&(a.GYM_LINES=``,s.uLineDir={value:aa(i.lines.dir,new S(0,1,0)).normalize()},s.uLines={value:new p(2*Math.PI/(i.lines.spacing??4e-4),i.lines.strength??.02)}),i.flecks&&(a.GYM_FLECKS=``,i.flecks.planar&&(a.GYM_FLECKS_PLANAR=``),s.uFleck={value:new k(i.flecks.scale??250,i.flecks.density??.25,i.flecks.size??.35,0)},s.uFleckColor={value:oa(i.flecks.color,5922144)}),i.tiles&&(a.GYM_TILES=``,s.uTiles={value:new k(i.tiles.size??1,i.tiles.seam??.0015,i.tiles.bevel??.004,i.tiles.variation??.12)}),ta(r,{name:`gym-surface`,uniforms:s,defines:a,fragmentPars:ra,fragmentSurface:ia,fallback:n})}function ca(e={}){let t=e.roughness??.4,n=e.sheen??.32,r=new j(e.color??1776670),i=.2126*r.r+.7152*r.g+.0722*r.b,a=e.blackFloor??.012;return i<a&&i>0?r.multiplyScalar(a/i):i===0&&a>0&&r.setScalar(a),sa({name:`powder-coat`,type:`physical`,seed:e.seed,base:{color:r,roughness:t,metalness:0,clearcoat:n,clearcoatRoughness:e.clearcoatRoughness??Math.min(1,t*.65)},fallbackBase:{roughness:Math.min(1,t+.03)},features:{micro:{scale:e.peelScale??1300,strength:.0055*(e.peel??1),roughBoost:.03},roughVar:{amount:.06,scale:4},tintVar:{amount:.02,scale:3},wear:{amount:e.wear??.2,color:9080208,roughness:.3,metalness:1,curvature:[50,160],scale:70}}})}function la(e={}){let t=e.roughness??.26;return sa({name:`painted-steel`,type:`physical`,seed:e.seed,base:{color:e.color??0xc8102e,roughness:t,metalness:0,clearcoat:.5,clearcoatRoughness:.12},fallbackBase:{roughness:t+.02},features:{micro:{scale:45,strength:.004,roughBoost:0},roughVar:{amount:.07,scale:8},tintVar:{amount:.03,scale:2.5},wear:{amount:e.wear??.25,color:e.chipColor??3816511,roughness:.55,metalness:.4,curvature:[45,150],scale:110}}})}function ua(e={}){let t=e.roughness??.06;return sa({name:`chrome`,seed:e.seed,base:{color:e.color??0xe4e6e8,roughness:t,metalness:1},features:{roughVar:{amount:.035*(e.smudge??1),scale:9},micro:{scale:140,strength:.004,roughBoost:0}}})}function da(e={}){let t=e.roughness??.28,n=!!e.yellow;return sa({name:n?`zinc-yellow`:`zinc`,type:n?`physical`:`standard`,seed:e.seed,base:n?{color:e.color??0xd9c27a,roughness:t,metalness:1,iridescence:.35,iridescenceIOR:1.6,iridescenceThicknessMinimum:250,iridescenceThicknessMaximum:500}:{color:e.color??0xc9d0d6,roughness:t,metalness:1},features:{roughVar:{amount:.09,scale:14},tintVar:{amount:.05,scale:18},micro:{scale:260,strength:.01,roughBoost:.02}}})}var fa=`
uniform vec3 uTnAxis;
uniform vec3 uTnOrigin;
uniform vec4 uTn;     // streak freq (1/m across the marks), streak roughness, smudge roughness, smudge scale (1/m)
uniform vec2 uTnFeed; // feed-mark ripple: freq (1/m), slope
uniform vec3 uTnSeed;
`,pa=`
{
	vec3 rel = vGymObjPos - uTnOrigin;
	float ax = dot( rel, uTnAxis );
	vec3 radv = rel - ax * uTnAxis;
	float rho = length( radv );
	vec3 rdir = radv / max( rho, 1e-6 );
	float faceW = smoothstep( 0.6, 0.9, abs( dot( normalize( vGymObjNormal ), uTnAxis ) ) );
	float u = mix( ax, rho, faceW );
	vec3 sp = vec3( u * uTn.x, 0.0, 0.0 ) + rdir * 1.6 + uTnSeed;
	float fadeS = gymDetailFade( vec3( u, 0.0, 0.0 ), uTn.x * 0.35 );
	float st = gymNoise( sp ) * 0.65 + gymNoise( sp * vec3( 2.7, 1.3, 1.3 ) + 7.1 ) * 0.35;
	roughnessFactor += uTn.y * st * fadeS;
	roughnessFactor += gymFbm( vGymObjPos * uTn.w + uTnSeed * 3.1, 3 ) * uTn.z;
	float fadeF = gymDetailFade( vec3( u, 0.0, 0.0 ), uTnFeed.x * 0.159 );
	if ( fadeF > 0.0 ) {
		float ph = u * uTnFeed.x + gymNoise( sp * vec3( 0.02, 1.0, 1.0 ) ) * 2.0;
		vec3 du = normalize( mix( uTnAxis, rdir, faceW ) );
		normal = gymPerturb( normal, du * ( cos( ph ) * uTnFeed.y * fadeF ), normalMatrix );
	}
}
`,ma={chrome:{color:0xd3d5d7,roughness:.075,streak:.045,smudge:.03,feed:.0025},satinChrome:{color:0xcfd1d3,roughness:.15,streak:.07,smudge:.04,feed:.004},zinc:{color:0xc3cad0,roughness:.26,streak:.07,smudge:.08,feed:.004},blackOxide:{color:2763565,roughness:.36,streak:.06,smudge:.06,feed:.004},bronze:{color:0xb5814c,roughness:.3,streak:.08,smudge:.06,feed:.006},steel:{color:0xb2b4b6,roughness:.2,streak:.08,smudge:.05,feed:.005}};function ha(e={}){let t=ma[e.finish??`chrome`],n=e.roughness??t.roughness,r=e.color??t.color,i=`turned-${e.finish??`chrome`}`,a=new D({name:i,color:r,roughness:n,metalness:1}),o=new D({name:`${i} (fallback)`,color:r,roughness:n+t.streak*.3,metalness:1}),s=e.seed??0;return ta(a,{name:`turned-metal`,uniforms:{uTnAxis:{value:new S().fromArray(e.axis??[1,0,0]).normalize()},uTnOrigin:{value:new S().fromArray(e.origin??[0,0,0])},uTn:{value:new k(1/(e.streakSpacing??35e-5),t.streak,t.smudge,11)},uTnFeed:{value:new p(2*Math.PI/25e-5,t.feed)},uTnSeed:{value:new S(s*3.17,s*1.31,s*2.07)}},fragmentPars:fa,fragmentSurface:pa,fallback:o})}function ga(e={}){let t=e.roughness??.82,n={micro:{scale:900,strength:.06,roughBoost:.04},roughVar:{amount:.06,scale:7},tintVar:{amount:.08,scale:5}};return e.flecks&&(n.flecks={scale:260,density:e.flecks,size:.3,color:e.fleckColor??6974832}),sa({name:`rubber`,seed:e.seed,base:{color:e.color??1447704,roughness:t,metalness:0},fallbackBase:{roughness:Math.min(1,t+.04)},features:n})}function _a(e={}){let t=e.roughness??.5;return sa({name:`uhmw`,type:`physical`,seed:e.seed,base:{color:e.color??1315860,roughness:t,metalness:0,sheen:.4,sheenRoughness:.6,sheenColor:4473924,specularIntensity:.8},fallbackBase:{sheen:0},features:{lines:{dir:e.lineDir??[0,1,0],spacing:6e-4,strength:.012},roughVar:{amount:.06,scale:10},micro:{scale:500,strength:.012,roughBoost:.02}}})}function eo(e={}){let t={bright:{color:0xb9bcc0,roughness:.32,knurlRough:.45},black:{color:2763565,roughness:.38,knurlRough:.5},chrome:{color:0xdfe1e3,roughness:.12,knurlRough:.22}}[e.finish??`bright`],n=e.pitch??.0016/(e.density??1);return sa({name:`knurl`,seed:e.seed,base:{color:t.color,roughness:t.roughness,metalness:1},fallbackBase:{roughness:(t.roughness+t.knurlRough)*.5+.05,color:t.color},features:{knurl:{radius:e.radius??.0125,pitch:n,pitchAlong:n,depth:.32*n,axis:e.axis??[1,0,0],origin:e.origin??[0,0,0],bands:e.bands,flat:e.sharpness??.8,roughness:t.knurlRough,cavity:.5},roughVar:{amount:.04,scale:12}}})}var to=`
uniform vec3 uBkAxis;
uniform vec3 uBkOrigin;
uniform vec4 uBk;        // R (peak radius), pitch around, pitch along, depth
uniform vec4 uBkLook;    // flat (top truncation, 1 = sharp), knurl roughness, cavity, far roughness
uniform vec4 uBkSegs[ 4 ]; // up to 8 knurl intervals along the axis (object metres)
uniform int uBkSegN;
uniform vec3 uBkSeed;   // xy seed, z = top wear (0..1)

void bkBasis( out vec3 b1, out vec3 b2 ) {
	vec3 ref = abs( uBkAxis.y ) < 0.9 ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
	b1 = normalize( cross( uBkAxis, ref ) );
	b2 = cross( uBkAxis, b1 );
}

vec2 bkCell( float s, float ax ) {
	return vec2( s / uBk.y + ax / uBk.z, s / uBk.y - ax / uBk.z );
}

// 0 in the grooves .. 1 on the (truncated) pyramid tops
// per-pyramid top height: worn pyramids are lower with wider flats
float bkFlat( vec2 kc ) {
	return uBkLook.x * ( 1.0 - uBkSeed.z * gymHash12( floor( kc ) + uBkSeed.xy ) );
}

float bkHeight( vec2 kc ) {
	vec2 tri = 1.0 - 2.0 * abs( fract( kc ) - 0.5 );
	return min( min( tri.x, tri.y ), bkFlat( kc ) ) / uBkLook.x;
}

vec2 bkSegment( float ax ) {
	for ( int i = 0; i < 4; i ++ ) {
		if ( i * 2 >= uBkSegN ) break;
		vec4 s = uBkSegs[ i ];
		if ( ax >= s.x - 2e-4 && ax <= s.y + 2e-4 ) return s.xy;
		if ( i * 2 + 1 < uBkSegN && ax >= s.z - 2e-4 && ax <= s.w + 2e-4 ) return s.zw;
	}
	return vec2( - 1e3, 1e3 );
}

// signed gap between a point (local: x = along axis, yz = across) and the knurled solid
float bkF( vec3 q, vec2 seg ) {
	float rho = length( q.yz );
	if ( q.x < seg.x || q.x > seg.y ) return rho - uBk.x; // smooth neighbour: solid up to R
	float s = atan( q.z, q.y ) * uBk.x;
	return rho - ( uBk.x - uBk.w * ( 1.0 - bkHeight( bkCell( s, q.x ) ) ) );
}
`,no=`
{
	vec3 b1, b2;
	bkBasis( b1, b2 );
	vec3 rel = vGymObjPos - uBkOrigin;
	vec3 q0 = vec3( dot( rel, uBkAxis ), dot( rel, b1 ), dot( rel, b2 ) );
	float pmin = min( uBk.y, uBk.z );
	float fp = length( fwidth( vGymObjPos ) ) / pmin; // knurl cells per pixel
	vec2 seg = bkSegment( q0.x );
	float marchW = 1.0 - smoothstep( 0.07, 0.14, fp );
	vec3 qh = q0;
	bool wall = false;
	if ( marchW > 0.0 ) {
		vec3 vV = isOrthographic ? vec3( 0.0, 0.0, - 1.0 ) : - vViewPosition;
		vec3 dO = normalize( transpose( normalMatrix ) * vV );
		vec3 dq = normalize( vec3( dot( dO, uBkAxis ), dot( dO, b1 ), dot( dO, b2 ) ) );
		vec3 qs = vec3( q0.x, q0.yz * ( uBk.x / max( length( q0.yz ), 1e-6 ) ) );
		float A = dot( dq.yz, dq.yz ), B = dot( qs.yz, dq.yz ), C0 = dot( qs.yz, qs.yz );
		float Rv = uBk.x - uBk.w;
		float tEnd = 0.0;
		bool toInner = false;
		if ( A > 1e-8 ) {
			float disc = B * B - A * ( C0 - Rv * Rv );
			if ( disc > 0.0 ) {
				float t = ( - B - sqrt( disc ) ) / A;
				if ( t > 0.0 ) { tEnd = t; toInner = true; }
			}
			if ( ! toInner ) {
				float disc2 = B * B - A * ( C0 - uBk.x * uBk.x );
				tEnd = max( 0.0, ( - B + sqrt( max( disc2, 0.0 ) ) ) / A );
			}
		}
		// never march further than ~4 cells (grazing rays near the silhouette)
		tEnd = min( tEnd, 4.0 * pmin );
		float tPrev = 0.0, tHit = - 1.0;
		for ( int i = 1; i <= 32; i ++ ) {
			float t = tEnd * float( i ) / 32.0;
			if ( bkF( qs + dq * t, seg ) <= 0.0 ) {
				float lo = tPrev, hi = t;
				for ( int j = 0; j < 7; j ++ ) {
					float m = 0.5 * ( lo + hi );
					if ( bkF( qs + dq * m, seg ) <= 0.0 ) hi = m; else lo = m;
				}
				tHit = hi;
				break;
			}
			tPrev = t;
		}
		if ( tHit < 0.0 ) {
			if ( ! toInner && marchW > 0.5 ) discard;
			tHit = tEnd;
		}
		vec3 qHit = qs + dq * tHit;
		wall = qHit.x < seg.x || qHit.x > seg.y;
		qh = mix( q0, qHit, marchW );
	}

	float ang = atan( qh.z, qh.y );
	vec2 kc = bkCell( ang * uBk.x, qh.x );
	vec2 fr = fract( kc ) - 0.5;
	vec2 tri = 1.0 - 2.0 * abs( fr );
	float hRaw = min( tri.x, tri.y );
	float hw = clamp( fp, 0.012, 0.5 );
	vec2 sfr = clamp( fr / hw, - 1.0, 1.0 ) * clamp( ( 0.5 - abs( fr ) ) / hw, 0.0, 1.0 );
	float wsel = smoothstep( - hw, hw, tri.y - tri.x ); // 1 where the x ridge is the lower one
	vec2 dhdk = - 2.0 * vec2( sfr.x * wsel, sfr.y * ( 1.0 - wsel ) );
	float flatC = bkFlat( kc );
	float topMask = smoothstep( flatC - hw, flatC + hw, hRaw );
	dhdk *= ( 1.0 - topMask ) / uBkLook.x;
	float hn = min( hRaw, flatC ) / uBkLook.x;
	float dhds = ( dhdk.x + dhdk.y ) / uBk.y;
	float dhda = ( dhdk.x - dhdk.y ) / uBk.z;
	float fade = 1.0 - smoothstep( 0.2, 0.65, fp );

	// per-pyramid variation: tiny facet tilt + roughness jitter (rolled, worn tops)
	vec2 cid = floor( kc ) + uBkSeed.xy + 5.3;
	vec2 jit = gymHash22( cid ) - 0.5;
	float rj = gymHash12( cid + 17.0 ) - 0.5;

	vec3 radial = normalize( qh.y * b1 + qh.z * b2 );
	vec3 tang = cross( uBkAxis, radial );
	vec3 nObj = radial - uBk.w * fade * ( ( dhds + jit.x * 0.12 / uBk.y * ( 1.0 - topMask ) ) * tang + ( dhda + jit.y * 0.12 / uBk.z * ( 1.0 - topMask ) ) * uBkAxis );
	if ( wall ) {
		nObj = ( qh.x > seg.y ? - uBkAxis : uBkAxis );
		hn = 0.5;
	}
	normal = normalize( normalMatrix * nObj );

	float cav = uBkLook.z;
	float cavityLocal = mix( 1.0 - cav, 1.0, pow( hn, 0.7 ) );
	float cavityAvg = 1.0 - cav * 0.25;
	diffuseColor.rgb *= mix( cavityAvg, cavityLocal, fade );
	roughnessFactor = mix( uBkLook.w, uBkLook.y + rj * 0.08 - 0.07 * topMask, fade );
}
`,ro={hardChrome:{color:0xcdd0d2,roughness:.22,knurlRough:.24,farRough:.46,metalness:1,cavity:.5},blackZinc:{color:2960945,roughness:.3,knurlRough:.34,farRough:.46,metalness:1,cavity:.45},bareSteel:{color:0xa9abad,roughness:.26,knurlRough:.3,farRough:.44,metalness:1,cavity:.6},ceramicCoat:{color:3625070,roughness:.48,knurlRough:.5,farRough:.56,metalness:0,cavity:.45}};function io(e={}){let t=ro[e.finish??`hardChrome`]??ro.hardChrome,n=e.color??t.color,r=e.knurl!==!1,i=e.radius??.014,a=e.pitch??.0012,o=Math.max(3,Math.round(2*Math.PI*i/a)),s=2*Math.PI*i/o,c=e.depth??.33*a,l=e.roughness??t.roughness,u=`barbell-shaft-${r?`knurl`:`smooth`}-${e.finish??`hardChrome`}`,d={name:u,color:n,roughness:l,metalness:t.metalness},f=new D(d),m=new D({...d,name:`${u} (fallback)`,color:r?new j(n).multiplyScalar(1-t.cavity*.42):n,roughness:r?t.farRough:l+.02}),h=e.seed??0,g=new S().fromArray(e.axis??[1,0,0]).normalize(),_=new S().fromArray(e.origin??[0,0,0]),v={uTnAxis:{value:g},uTnOrigin:{value:_},uTn:{value:new k(2500,t.metalness?.05:.02,.03,9)},uTnFeed:{value:new p(2*Math.PI/25e-5,t.metalness?.003:0)},uTnSeed:{value:new S(h*3.17,h*1.31,h*2.07)}},y=fa,b=pa,x={};if(r){let n=(e.segments??[[-1e3,1e3]]).slice(0,8),r=[...n.flat()];for(;r.length<16;)r.push(0);Object.assign(v,{uBkAxis:{value:g},uBkOrigin:{value:_},uBk:{value:new k(i,s,a,c)},uBkLook:{value:new k(e.flat??.85,t.knurlRough,t.cavity,t.farRough)},uBkSegs:{value:[0,4,8,12].map(e=>new k(r[e],r[e+1],r[e+2],r[e+3]))},uBkSegN:{value:n.length},uBkSeed:{value:new S(h*31.7,h*17.3,e.wear??.14)}}),y=to,b=no,x.GYM_BARBELL_KNURL=``}return f.userData.knurl=r?{radius:i,pitch:a,pitchAround:s,teeth:o,depth:c}:null,ta(f,{name:r?`barbell-knurl`:`barbell-smooth`,uniforms:v,defines:x,fragmentPars:y,fragmentSurface:b,fallback:m})}var ao=`
attribute vec3 gymSeam;
varying vec3 vUphSeam;
`,oo=`
	vUphSeam = gymSeam;
`,so=`
varying vec3 vUphSeam;
uniform vec3 uUphSeed;
uniform vec4 uUphGrain;   // scale (cells/m), depth (m), valley width (cell units), crease
uniform vec4 uUphWear;    // amount, curvature lo, curvature hi, edge gloss
uniform vec4 uUphStitch;  // pitch (m), width (m), strength, row count
uniform vec4 uUphRows;    // up to 4 row offsets (m)
uniform vec3 uUphThread;  // thread colour (linear)
uniform float uUphThreadMix; // 0 = pad colour lightened, 1 = uUphThread

// Worley F1/F2 with the unit vectors from the two nearest feature points to p
// (gradients of F1 and F2). 27-cell search.
void uphWorley( vec3 p, out float f1, out float f2, out vec3 g1, out vec3 g2 ) {
	vec3 ip = floor( p );
	vec3 fp = fract( p );
	f1 = 8.0; f2 = 8.0;
	vec3 r1 = vec3( 1.0 ), r2 = vec3( 1.0 );
	for ( int z = - 1; z <= 1; z ++ )
	for ( int y = - 1; y <= 1; y ++ )
	for ( int x = - 1; x <= 1; x ++ ) {
		vec3 o = vec3( float( x ), float( y ), float( z ) );
		vec3 r = o + ( gymHash33( ip + o ) * 0.42 + 0.5 ) - fp;
		float d = dot( r, r );
		if ( d < f1 ) { f2 = f1; r2 = r1; f1 = d; r1 = r; }
		else if ( d < f2 ) { f2 = d; r2 = r; }
	}
	f1 = sqrt( f1 ); f2 = sqrt( f2 );
	g1 = - r1 / max( f1, 1e-5 );
	g2 = - r2 / max( f2, 1e-5 );
}

// Pebble height (0..1) and its gradient in pattern units: rounded domes
// separated by narrow valleys along the cell borders.
vec4 uphPebble( vec3 p, float valley ) {
	float f1, f2; vec3 g1, g2;
	uphWorley( p, f1, f2, g1, g2 );
	float e = f2 - f1;
	float t = clamp( e / valley, 0.0, 1.0 );
	float s = t * t * ( 3.0 - 2.0 * t );
	float ds = ( e < valley ) ? 6.0 * t * ( 1.0 - t ) / valley : 0.0;
	float h = 0.75 * s + 0.25 * ( 1.0 - f1 );
	vec3 g = 0.75 * ds * ( g2 - g1 ) - 0.25 * g1;
	return vec4( h, g );
}

// Object-space gradient of a scalar varying (surface gradient from screen derivatives).
vec3 uphSurfaceGrad( float s, vec3 pos ) {
	vec3 dp1 = dFdx( pos );
	vec3 dp2 = dFdy( pos );
	vec3 n = cross( dp1, dp2 );
	vec3 r1 = cross( dp2, n );
	vec3 r2 = cross( n, dp1 );
	float det = dot( dp1, r1 );
	if ( abs( det ) < 1e-14 ) return vec3( 0.0 );
	return ( dFdx( s ) * r1 + dFdy( s ) * r2 ) / det;
}
`,co=`
{
	vec3 up = vGymObjPos + uUphSeed;
	vec3 grad = vec3( 0.0 );

	// --- pebbled grain: two octaves of rounded pebbles -------------------------
	float gScale = uUphGrain.x;
	float fadeA = gymDetailFade( up, gScale );
	float fadeB = gymDetailFade( up, gScale * 2.31 );
	float cavity = 0.0;
	if ( fadeA > 0.0 && uUphGrain.y > 0.0 ) {
		vec4 pa = uphPebble( up * gScale, uUphGrain.z );
		grad += pa.yzw * ( uUphGrain.y * gScale * fadeA );
		cavity += ( 1.0 - pa.x ) * fadeA;
		if ( fadeB > 0.0 ) {
			vec4 pb = uphPebble( up * gScale * 2.31 + 7.7, uUphGrain.z * 1.2 );
			grad += pb.yzw * ( 0.38 * uUphGrain.y * gScale * 2.31 * fadeB );
		}
	}
	// grain the eye can no longer resolve still scatters light: rougher, not smoother
	roughnessFactor += 0.07 * ( 1.0 - fadeA ) * step( 1e-6, uUphGrain.y );
	diffuseColor.rgb *= 1.0 - 0.10 * cavity * step( 1e-6, uUphGrain.y );

	// --- crease lines: thin ridged-noise crinkles of the embossed skin ---------
	if ( uUphGrain.w > 0.0 ) {
		float cScale = 55.0;
		float fadeC = gymDetailFade( up, cScale * 4.0 );
		if ( fadeC > 0.0 ) {
			vec3 cp = up * cScale * vec3( 1.0, 1.6, 0.7 );
			vec4 n = gymFbmd( cp, 3 );
			float a = 1.0 - abs( n.x ) * 3.0;
			float ridge = max( a, 0.0 );
			// crease height h = ridge^6, ridge = 1 - 3|n|  ->  dh = -18 ridge^5 sign(n) dn
			float r5 = ridge * ridge * ridge * ridge * ridge;
			vec3 dn = n.yzw * vec3( 1.0, 1.6, 0.7 ) * cScale;
			vec3 cg = - sign( n.x ) * 18.0 * r5 * dn;
			grad += cg * ( 0.00003 * uUphGrain.w * fadeC );
			roughnessFactor -= 0.06 * r5 * ridge * uUphGrain.w * fadeC;
		}
	}

	// --- wear: compression drift on the flats, burnished roll edges ------------
	if ( uUphWear.x > 0.0 ) {
		float lf = gymFbm( up * 3.1 + 2.1, 3 );
		roughnessFactor += lf * 0.08 * uUphWear.x;
		diffuseColor.rgb *= 1.0 + lf * 0.05 * uUphWear.x;
		float curv = gymCurvature( gymGeomN, - vViewPosition );
		float edge = smoothstep( uUphWear.y, uUphWear.z, curv );
		float brk = 0.55 + 0.9 * gymFbm( up * 40.0, 3 );
		float e = clamp( edge * brk, 0.0, 1.0 ) * uUphWear.x;
		roughnessFactor -= 0.12 * e * uUphWear.w;
		diffuseColor.rgb *= 1.0 + 0.10 * e;
	}

	// --- stitching ---------------------------------------------------------------
	#ifdef UPH_STITCH
	if ( vUphSeam.z > 0.5 ) {
		vec3 aGrad = uphSurfaceGrad( vUphSeam.x, vGymObjPos );
		float aLen = length( aGrad );
		vec3 aDir = aLen > 1e-6 ? aGrad / aLen : vec3( 0.0 );
		float pitch = uUphStitch.x;
		float w = uUphStitch.y;
		float foot = max( fwidth( vUphSeam.x ), 1e-6 );
		float fade = 1.0 - smoothstep( w * 0.6, w * 2.5, foot );
		float threadM = 0.0;
		float holeM = 0.0;
		vec3 sg = vec3( 0.0 );
		for ( int i = 0; i < 4; i ++ ) {
			if ( float( i ) >= uUphStitch.w ) break;
			float row = i == 0 ? uUphRows.x : i == 1 ? uUphRows.y : i == 2 ? uUphRows.z : uUphRows.w;
			float g = ( vUphSeam.x - row ) / w;
			// shallow trench the thread is pulled into
			float tr = exp( - g * g * 0.35 );
			sg += aDir * ( 0.35 * g * tr ) * ( 0.0006 / w ) * uUphStitch.z;
			// thread dashes along the seam
			float ph = fract( ( vUphSeam.y + g * w * 0.45 ) / pitch ) - 0.5; // slightly slanted lock stitch
			float aaS = max( fwidth( vUphSeam.y / pitch ), 1e-4 );
			float dash = 1.0 - smoothstep( 0.3 - aaS, 0.38 + aaS, abs( ph ) );
			float across = 1.0 - smoothstep( 0.42, 0.62, abs( g ) * 0.5 );
			float tm = dash * across;
			// rounded thread: tilt across and along inside the dash
			vec3 alongGrad = uphSurfaceGrad( vUphSeam.y, vGymObjPos );
			vec3 alDir = length( alongGrad ) > 1e-6 ? normalize( alongGrad ) : vec3( 0.0 );
			sg += ( - aDir * g * 0.45 - alDir * ph * 0.6 ) * tm * uUphStitch.z;
			threadM = max( threadM, tm );
			holeM = max( holeM, ( 1.0 - dash ) * smoothstep( 0.42, 0.2, abs( ph ) - 0.38 ) * ( 1.0 - smoothstep( 0.2, 0.5, abs( g ) * 0.5 ) ) );
		}
		grad += sg * fade;
		vec3 thread = mix( diffuseColor.rgb * 1.2 + 0.004, uUphThread, uUphThreadMix );
		diffuseColor.rgb = mix( diffuseColor.rgb, thread, threadM * fade );
		diffuseColor.rgb *= 1.0 - 0.3 * holeM * fade;
		// thread is matte compared with the vinyl skin
		roughnessFactor = mix( roughnessFactor, 0.7, threadM * fade );
		// unresolved stitch rows read as a faint darker line
		float rowAvg = 0.0;
		for ( int i = 0; i < 4; i ++ ) {
			if ( float( i ) >= uUphStitch.w ) break;
			float row = i == 0 ? uUphRows.x : i == 1 ? uUphRows.y : i == 2 ? uUphRows.z : uUphRows.w;
			rowAvg = max( rowAvg, 1.0 - smoothstep( 0.0, max( foot, w ), abs( vUphSeam.x - row ) ) );
		}
		diffuseColor.rgb *= 1.0 - 0.18 * rowAvg * ( 1.0 - fade );
	}
	#endif

	normal = gymPerturb( normal, grad, normalMatrix );
	#ifdef USE_CLEARCOAT
		clearcoatNormal = gymPerturb( clearcoatNormal, grad * 0.85, normalMatrix );
	#endif
}
`;function lo(e={}){let t=new j(e.color??1454175),n=h.clamp(e.sheen??.5,0,1),r=e.roughness??.46,i=e.grain??1,a=e.seed??0,o=t.clone().lerp(new j(0xffffff),.2),s={color:t,roughness:r,metalness:0,clearcoat:.55*n,clearcoatRoughness:h.lerp(.42,.2,n),sheen:.35*n,sheenRoughness:.55,sheenColor:o,specularIntensity:.9},c=new u({...s,roughness:Math.min(1,r+.06),clearcoatRoughness:Math.min(1,s.clearcoatRoughness+.06),name:`upholstery (fallback)`}),l=new u({...s,name:`upholstery`}),d=e.stitch===!1?null:e.stitch||{},f=d&&d.offsets||[-.006],p=d&&d.color!=null?new j(d.color):new j(0xffffff),m={};return d&&(m.UPH_STITCH=``),ta(l,{name:`upholstery`,uniforms:{uUphSeed:{value:new S(a*13.17+.37,a*7.31+.11,a*3.77+.73)},uUphGrain:{value:new k(e.grainScale??850,5e-5*i,.22,e.crease??.35)},uUphWear:{value:new k(e.wear??.25,40,140,1)},uUphStitch:{value:new k(d?.pitch??.0045,d?.width??.0011,1,Math.min(4,f.length))},uUphRows:{value:new k(f[0]??0,f[1]??0,f[2]??0,f[3]??0)},uUphThread:{value:p},uUphThreadMix:{value:d&&d.color!=null?1:0}},defines:m,vertexPars:ao,vertexMain:oo,fragmentPars:so,fragmentSurface:co,fallback:c})}function uo(e={}){let t=new j(e.color??7237746),n=h.clamp(e.fuzz??.6,0,1),r=h.clamp(e.speckle??.55,0,1),i=t.clone().lerp(new j(0xd8d8d6),.55),a={micro:{scale:e.gritScale??1600,strength:.16*(e.grit??1),roughBoost:.02},roughVar:{amount:.05+.08*(e.wear??.2),scale:6},tintVar:{amount:.06+.12*(e.wear??.2),scale:4.5}};return r>0&&(a.flecks={scale:900,density:.5*r,size:.38,color:i}),sa({name:`grip-tape`,type:`physical`,seed:e.seed,base:{color:t,roughness:.9,metalness:0,sheen:n,sheenRoughness:.75,sheenColor:t.clone().lerp(new j(0xffffff),.4),specularIntensity:.6},fallbackBase:{roughness:.94},features:a})}var fo=`
attribute vec2 cableST;
attribute vec3 cableT;
varying vec2 vCableST;
varying vec3 vCableT;
`,po=`
	vCableST = cableST;
	vCableT = cableT;
`,mo=`
varying vec2 vCableST;
varying vec3 vCableT;
uniform vec4 uCable;   // strand height (m), lay length (m), wire strength, radius (m)
uniform vec3 uCableLook; // steel core (0/1), coat normal share, cavity darkening
uniform float uCableSeed;
`,ho=`
{
	float tl = length( vCableT );
	if ( tl > 0.5 ) {
		vec3 T = vCableT / tl;
		vec3 R = normalize( vGymObjNormal );
		R = normalize( R - dot( R, T ) * T );
		vec3 B = cross( T, R );
		float A = uCable.x, lay = uCable.y, rad = max( uCable.w, 1e-4 );
		float s = vCableST.x, th = vCableST.y + uCableSeed;
		float k = 6.2831853 / lay;
		float g = 6.0 * ( th - k * s );
		// wires: about 30 wire crowns around the cable at the opposite (regular) lay
		float gw = 30.0 * ( th + 0.55 * k * s );
		float Aw = A * 0.25 * uCable.z;
		float fade = 1.0 - smoothstep( 0.8, 2.4, fwidth( g ) );
		float fadeW = 1.0 - smoothstep( 0.6, 1.8, fwidth( gw ) );
		// d h / d theta and d h / d s  ( h = A cos g + Aw cos gw )
		float dhdth = - 6.0 * A * sin( g ) * fade - 30.0 * Aw * sin( gw ) * fadeW;
		float dhds = 6.0 * A * k * sin( g ) * fade - 30.0 * 0.55 * k * Aw * sin( gw ) * fadeW;
		vec3 grad = T * dhds + B * ( dhdth / rad );
		vec3 nStrand = gymPerturb( normal, grad, normalMatrix );
		normal = nStrand;
		#ifdef USE_CLEARCOAT
			clearcoatNormal = normalize( mix( clearcoatNormal, gymPerturb( clearcoatNormal, grad, normalMatrix ), uCableLook.y ) );
		#endif
		// valleys between strands hold a little more pigment / less light
		float cav = 0.5 - 0.5 * cos( g );
		diffuseColor.rgb *= 1.0 - uCableLook.z * cav * fade;
		roughnessFactor += 0.06 * cav * fade;
	}
}
`;function go(e={}){let t=e.core===`steel`,n=new j(e.color??1710877),r=e.roughness??(t?.3:.34),i=e.coat??1,a=e.coatRoughness??.09,o=t?.75:0,s=new u({name:`cable`,color:n,roughness:r,metalness:o,clearcoat:i,clearcoatRoughness:a,specularIntensity:.8}),c=new u({name:`cable (fallback)`,color:n.clone(),roughness:Math.min(1,r+.04),metalness:o,clearcoat:i,clearcoatRoughness:a,specularIntensity:.8}),l=e.seed??0;return ta(s,{name:`cable`,uniforms:{uCable:{value:new k(e.strands??28e-5,e.lay??.034,e.wires??.4,e.radius??.003)},uCableLook:{value:new S(+!!t,t?.5:.3,t?.35:.25)},uCableSeed:{value:l*1.7}},vertexPars:fo,vertexMain:po,fragmentPars:mo,fragmentSurface:ho,fallback:c})}var _o=1776670,es=1784435,ts={type:`powderCoat`,color:8223865,metalness:.35},ns=[{name:`Stealth Black`,slots:{frame:{type:`powderCoat`,color:_o},upholstery:{type:`vinyl`,color:1513498},metal:{type:`blackZinc`,color:2960945},hardware:{type:`blackZinc`,color:2960945},rubber:{type:`rubber`,color:1447704},plastic:{type:`uhmw`,color:1315860},grip:{type:`gripTape`,color:3816253},accent:{type:`powderCoat`,color:_o},shaft:{type:`blackZinc`,color:2960945}}},{name:`Platinum / Navy`,slots:{frame:{...ts},upholstery:{type:`vinyl`,color:es},metal:{type:`chrome`,color:0xe4e6e8},hardware:{type:`zinc`,color:0xc9d0d6},rubber:{type:`rubber`,color:1447704},plastic:{type:`uhmw`,color:es},grip:{type:`gripTape`,color:7237746},accent:{type:`paint`,color:es},shaft:{type:`chrome`,color:0xcdd0d2}}},{name:`Platinum / Black`,slots:{frame:{...ts},upholstery:{type:`vinyl`,color:1513498},metal:{type:`chrome`,color:0xe4e6e8},hardware:{type:`blackZinc`,color:2960945},rubber:{type:`rubber`,color:1447704},plastic:{type:`uhmw`,color:1315860},grip:{type:`gripTape`,color:3816253},accent:{type:`paint`,color:1513498},shaft:{type:`chrome`,color:0xcdd0d2}}},{name:`Red / Black`,slots:{frame:{type:`powderCoat`,color:0xa8141b},upholstery:{type:`vinyl`,color:1513498},metal:{type:`chrome`,color:0xe4e6e8},hardware:{type:`blackZinc`,color:2960945},rubber:{type:`rubber`,color:1447704},plastic:{type:`uhmw`,color:1315860},grip:{type:`gripTape`,color:3816253},accent:{type:`powderCoat`,color:_o},shaft:{type:`blackZinc`,color:2960945}}},{name:`White / Grey`,slots:{frame:{type:`powderCoat`,color:0xe8e8e4},upholstery:{type:`vinyl`,color:7106419},metal:{type:`chrome`,color:0xe4e6e8},hardware:{type:`zinc`,color:0xc9d0d6},rubber:{type:`rubber`,color:2763565},plastic:{type:`uhmw`,color:0xf2f0ea},grip:{type:`gripTape`,color:9277587},accent:{type:`powderCoat`,color:7106419},shaft:{type:`chrome`,color:0xcdd0d2}}},{name:`Raw Steel`,slots:{frame:{type:`bareSteel`,color:0xa9abad},upholstery:{type:`vinyl`,color:7031344},metal:{type:`bareSteel`,color:0xa9abad},hardware:{type:`zinc`,color:0xc9d0d6},rubber:{type:`rubber`,color:1447704},plastic:{type:`uhmw`,color:1315860},grip:{type:`gripTape`,color:3816253},accent:{type:`bareSteel`,color:9408917},shaft:{type:`bareSteel`,color:0xa9abad}}},{name:`Competition`,slots:{frame:{type:`paint`,color:1920924},upholstery:{type:`vinyl`,color:0xa8141b},metal:{type:`chrome`,color:0xe4e6e8},hardware:{type:`chrome`,color:0xe4e6e8},rubber:{type:`rubber`,color:1447704},plastic:{type:`uhmw`,color:1315860},grip:{type:`gripTape`,color:3816253},accent:{type:`paint`,color:0xc8102e},shaft:{type:`chrome`,color:0xcdd0d2}}}],rs=ns.map(e=>e.name),is=e=>String(e).toLowerCase().replace(/[^a-z0-9]+/g,``);function F(e){let t=is(e);return ns.find(e=>is(e.name)===t)??null}function as(e,t){let n=e?.presetFinish,r=typeof t==`string`?F(t):t;if(!n||typeof n!=`object`||!r)return{};for(let[e,t]of Object.entries(n))if(is(e)===is(r.name)&&t&&typeof t==`object`)return t;return{}}function os(e,t,n=()=>void 0){let r=typeof e==`string`?F(e):e;if(!r)return{};let i={};for(let[e,t]of Object.entries(r.slots))i[e]={...t};for(let[e,a]of Object.entries(t?.finishSlots??{})){if(!a||a.presetFrom==null)continue;let t=[].concat(a.presetFrom).find(e=>r.slots[e]!==void 0);if(t===void 0)continue;let o=r.slots[t],s=n(e);i[e]=!s||s.includes(o.type)?{...o}:{color:o.color}}for(let[e,n]of Object.entries(as(t,r)))n===null?delete i[e]:i[e]=typeof n==`object`?{...n}:n;return i}function ss(e,t){let n=function(e){let t=[];for(let[n,r]of Object.entries(e?.finishSlots??{})){if(!r||!r.presetLock)continue;let i=(e.defaultFinish&&typeof e.defaultFinish==`object`?e.defaultFinish[n]:void 0)??r.default;i!=null&&t.push({slot:n,presets:Array.isArray(r.presetLock)?r.presetLock:null,value:i})}return t}(t),r;if(!n.length||e==null||e===``)return e;if(typeof e==`string`){let t=e.trim();if(!t.startsWith(`{`))r={preset:t};else try{r=JSON.parse(t)}catch{return e}}else if(typeof e==`object`)r={...e};else return e;if(!r||r.preset==null)return e;let i=F(r.preset);if(!i)return e;let a=os(i,t),o=as(t,i),s=!1;for(let e of n)e.presets&&!e.presets.some(e=>is(e)===is(i.name))||r[e.slot]!==void 0||!(e.slot in a)||e.slot in o||(r[e.slot]=typeof e.value==`object`?{...e.value}:e.value,s=!0);return s?r:e}var cs=`
uniform vec3 uGymSeed;
uniform float uWear;
uniform vec4 uPlate; // pebble cells per metre, pebble slope, chalk amount, tone drift
`,ls=`
{
	vec3 P = vGymObjPos + uGymSeed;
	vec3 on = normalize( vGymObjNormal );
	float radialFacing = 1.0 - abs( on.z );
	vec3 col = diffuseColor.rgb;

	// moulding texture: two octaves of fine pebble
	float f1 = gymDetailFade( P, uPlate.x );
	if ( f1 > 0.0 ) {
		vec4 n1 = gymNoised( P * uPlate.x );
		vec4 n2 = gymNoised( P * uPlate.x * 2.3 + 17.0 );
		normal = gymPerturb( normal, ( n1.yzw + 0.4 * n2.yzw ) * ( uPlate.y * f1 ), normalMatrix );
		#ifdef USE_CLEARCOAT
			clearcoatNormal = gymPerturb( clearcoatNormal, ( n1.yzw + 0.4 * n2.yzw ) * ( uPlate.y * 0.5 * f1 ), normalMatrix );
		#endif
		roughnessFactor += 0.05 * n1.x * f1;
	}
	roughnessFactor += 0.04 * ( 1.0 - f1 );
	// low-frequency tone + roughness drift (no two plates read identical)
	col *= 1.0 + uPlate.w * gymFbm( P * 6.0 + 3.1, 3 );
	roughnessFactor += 0.05 * gymFbm( P * 9.0 + 7.7, 2 );

	// edge wear: rounded edges (rim, handles, cut-out and hub edges) scuffed lighter + drier
	float curv = gymCurvature( gymGeomN, - vViewPosition );
	float edge = smoothstep( 60.0, 260.0, curv );
	float brk = gymFbm( P * 180.0 + 5.3, 3 ) * 0.5 + 0.5;
	float wm = clamp( edge * ( 0.35 + 1.1 * brk ) * uWear * 1.6, 0.0, 1.0 );
	col = mix( col, max( col * 1.9, vec3( 0.035, 0.036, 0.038 ) ), wm * 0.8 );
	roughnessFactor = mix( roughnessFactor, 0.92, wm * 0.6 );

	// chalk: patchy on gripped (radial-facing) surfaces, faint dust on the faces
	float cp = gymFbm( P * 34.0 + 11.0, 4 ) * 0.5 + 0.5;
	float grain = gymNoise( P * 900.0 ) * 0.5 + 0.5;
	float zone = mix( 0.18, 1.0, radialFacing ) + 0.6 * edge;
	float ck = smoothstep( 0.6, 0.9, cp * zone + 0.1 * grain ) * ( 0.35 + 0.65 * grain );
	ck *= uPlate.z;
	ck = clamp( ck, 0.0, 1.0 );
	col = mix( col, vec3( 0.42, 0.42, 0.41 ), ck * 0.42 );
	roughnessFactor = mix( roughnessFactor, 1.0, ck * 0.8 );

	diffuseColor.rgb = col;
	roughnessFactor = clamp( roughnessFactor, 0.08, 1.0 );
}
`,us={rubber:{roughness:.68,pebble:2400,slope:.06,chalk:.42,wear:.35,drift:.05,sheen:.12,clearcoat:0},urethane:{roughness:.48,pebble:3400,slope:.025,chalk:.3,wear:.2,drift:.03,sheen:.08,clearcoat:.3}};function ds(e={}){let t=us[e.kind===`urethane`?`urethane`:`rubber`],n=new j(e.color??1381911),r=e.roughness??t.roughness,i=n.clone().lerp(new j(0xffffff),.18),a={color:n,roughness:r,metalness:0,sheen:t.sheen,sheenRoughness:.6,sheenColor:i,clearcoat:t.clearcoat,clearcoatRoughness:.4},o=new u({...a,roughness:Math.min(1,r+.05),name:`plate-${e.kind??`rubber`} (fallback)`}),s=new u({...a,name:`plate-${e.kind??`rubber`}`}),c=e.seed??0;return ta(s,{name:`plate-surface`,uniforms:{uGymSeed:{value:new S(c*13.17,c*7.31,c*3.77)},uWear:{value:e.wear??t.wear},uPlate:{value:new k(e.pebble??t.pebble,e.slope??t.slope,e.chalk??t.chalk,t.drift)}},fragmentPars:cs,fragmentSurface:ls,fallback:o})}var fs=`
// returns vec2( mask 0..1, per-streak random 0..1 ). p in metres on the plane.
// cell = grid size, lenR = length range, width = full line width (m), density = 0..1 of cells.
vec2 pwStreaks( vec2 p, float cell, vec2 lenR, float width, float density, float seed ) {
	vec2 id = floor( p / cell );
	float best = 0.0;
	float tone = 0.0;
	for ( int j = - 1; j <= 1; j ++ ) {
		for ( int i = - 1; i <= 1; i ++ ) {
			vec2 c = id + vec2( float( i ), float( j ) );
			float h3 = gymHash12( c + vec2( seed + 7.0, 3.0 ) );
			if ( h3 > density ) continue;
			vec2 h = gymHash22( c + vec2( seed, 0.0 ) );
			vec2 ctr = ( c + h ) * cell;
			float ang = gymHash12( c + vec2( seed + 19.0, 11.0 ) ) * 3.14159265;
			vec2 d = vec2( cos( ang ), sin( ang ) );
			vec2 r = p - ctr;
			float al = dot( r, d );
			float ac = dot( r, vec2( - d.y, d.x ) );
			ac += al * al * ( h.x - 0.5 ) * 3.0; // gentle curve
			float len = mix( lenR.x, lenR.y, h.y ) * 0.5;
			float aw = max( width, fwidth( ac ) * 1.2 );
			float m = ( 1.0 - smoothstep( len * 0.55, len, abs( al ) ) )
				* ( 1.0 - smoothstep( aw * 0.25, aw * 0.5, abs( ac ) ) ) * ( width / aw );
			m *= 1.0 - 0.6 * abs( al ) / len; // tapered ends
			if ( m > best ) { best = m; tone = h3 / max( density, 1e-4 ); }
		}
	}
	return vec2( best, tone );
}
`,ps=`
uniform vec3 uGymSeed;
uniform float uWear;
uniform vec4 uWood;   // board width (m), seam half-width (m), ring contrast, piece tone variation
uniform vec4 uStance; // stance centre x, z, radius x, radius z (where lifters stand: chalk, dull lacquer)
float gymCoatK = 1.0;
${fs}
`,ms=`
{
	vec3 P = vGymObjPos;
	vec2 q = P.xz;
	float sd = uGymSeed.x;
	float bw = uWood.x;
	vec3 col = diffuseColor.rgb;

	// strips run along X (the bar direction), staggered end joints
	float bz = q.y / bw;
	float bi = floor( bz );
	float bf = fract( bz );
	float blen = mix( 1.5, 3.4, gymHash12( vec2( bi, 11.0 + sd ) ) );
	float bx = ( q.x + gymHash12( vec2( bi, 3.0 + sd ) ) * 4.0 ) / blen;
	float pIdx = floor( bx );
	float pf = fract( bx );
	vec2 pid = vec2( bi * 17.0 + pIdx, 23.0 + sd );
	float pr = gymHash12( pid );
	float pr2 = gymHash12( pid + vec2( 0.0, 40.0 ) );

	// per-piece tone and warmth (hardwood strips are sorted, so variation stays modest)
	col *= 1.0 + ( pr - 0.5 ) * uWood.w;
	col *= mix( vec3( 1.0 ), vec3( 1.04, 0.985, 0.93 ), pr2 );

	// growth rings: across the strip (z), gently warped along the strip; contrast wanders
	float lz = ( bf - 0.5 ) * bw;
	float px = q.x + pr * 13.0;
	float warp = gymFbm( vec3( px * 0.8, lz * 3.0, pr * 31.0 ), 3 );
	float warp2 = gymNoise( vec3( px * 5.0, lz * 24.0, pr2 * 17.0 ) );
	// cathedral arches: the ring field bows across the strip, so lines wander instead of
	// running ruler-straight; ring spacing itself breathes along the strip
	float bow = sin( px * ( 7.0 + 8.0 * pr2 ) + pr * 6.28 ) * ( 0.006 + 0.01 * pr ) * ( 0.5 + 0.5 * sin( px * 2.3 + pr2 * 9.0 ) )
		+ 0.008 * gymNoise( vec3( px * 4.0, pr * 11.0, 2.0 ) );
	float spacing = 1.0 + 0.35 * gymNoise( vec3( px * 2.2, lz * 3.0, pr * 13.0 ) );
	float rc = ( lz + bow + warp * 0.014 + warp2 * 0.002 ) * 190.0 * spacing + pr * 40.0;
	float ring = fract( rc );
	float late = smoothstep( 0.35, 0.75, ring ) * ( 1.0 - smoothstep( 0.78, 1.0, ring ) );
	float rf = gymDetailFade( P, 190.0 * 1.4 );
	late = mix( 0.25, late, rf );
	float amp = uWood.z * ( 0.25 + 0.75 * smoothstep( - 0.5, 0.6, gymNoise( vec3( px * 1.1, lz * 7.0, pr * 5.0 ) ) ) );
	amp *= mix( 0.35, 1.0, step( 0.7, abs( vGymObjNormal.y ) / max( length( vGymObjNormal ), 1e-5 ) ) );
	col *= 1.0 - late * amp;
	col *= mix( vec3( 1.0 ), vec3( 0.97, 0.94, 0.9 ), late * amp * 3.0 ); // latewood slightly warmer

	// figure: soft streaks along the strip at 1-3 cm scale (what reads as grain from a few
	// metres away), irregular so it never becomes a uniform stripe pattern
	float fig = gymFbm( vec3( px * 0.7, lz * 55.0 + warp * 2.0, pr * 3.0 + 1.7 ), 3 );
	col *= 1.0 + 0.11 * fig * ( 0.6 + 0.8 * pr2 );
	float stk = gymNoise( vec3( px * 1.6, lz * 140.0 + warp * 4.0, pr * 7.0 ) );
	col *= 1.0 - 0.07 * smoothstep( 0.15, 0.75, stk ) * gymDetailFade( P, 140.0 );

	// fine pores / ray flecks: short dashes along the strip
	float pore = gymNoise( vec3( px * 40.0, lz * 850.0, pr * 9.0 ) );
	pore = smoothstep( 0.42, 0.72, pore ) * gymDetailFade( P, 850.0 );
	col *= 1.0 - 0.07 * pore;
	// soft mottling across the whole centre
	col *= 1.0 + 0.045 * gymFbm( vec3( q * 2.6, 4.2 + sd ), 3 );

	// hairline seams between strips and at end joints, with a tiny eased edge
	float dz = min( bf, 1.0 - bf ) * bw;
	float dx = min( pf, 1.0 - pf ) * blen;
	float sw = uWood.y;
	float aaz = max( fwidth( dz ), 1e-6 ), aax = max( fwidth( dx ), 1e-6 );
	float seamZ = ( 1.0 - smoothstep( sw - aaz, sw + aaz, dz ) ) * min( 1.0, 2.0 * sw / aaz );
	float seamX = ( 1.0 - smoothstep( sw - aax, sw + aax, dx ) ) * min( 1.0, 2.0 * sw / aax );
	float seam = clamp( max( seamZ, seamX * 0.8 ), 0.0, 1.0 );
	float upTop = step( 0.7, abs( vGymObjNormal.y ) / max( length( vGymObjNormal ), 1e-5 ) );
	seam *= upTop;
	col *= 1.0 - 0.5 * seam;
	roughnessFactor = mix( roughnessFactor, 0.8, seam );
	gymCoatK *= 1.0 - 0.7 * seam;
	{
		float eb = 0.0009;
		float ez = 1.0 - clamp( ( dz - sw ) / eb, 0.0, 1.0 );
		float ex = 1.0 - clamp( ( dx - sw ) / eb, 0.0, 1.0 );
		float f = gymDetailFade2( q / eb * 0.3 ) * upTop * ( 1.0 - seam );
		vec3 g = vec3( ( pf < 0.5 ? 1.0 : - 1.0 ) * ex * ex, 0.0, ( bf < 0.5 ? 1.0 : - 1.0 ) * ez * ez ) * ( 0.35 * f );
		normal = gymPerturb( normal, - g, normalMatrix );
	}

	// ---- wear --------------------------------------------------------------------------
	float W = uWear;
	vec2 sr = ( q - uStance.xy ) / uStance.zw;
	float stance = exp( - dot( sr, sr ) );
	// chalk: blotches (densest where lifters stand) + fine dust; settles in the seams
	float cN = gymFbm( vec3( q * 4.5, 9.1 + sd ), 4 ) * 0.5 + 0.5;
	float cF = gymFbm( vec3( q * 38.0, 2.3 + sd ), 3 ) * 0.5 + 0.5;
	float cS = gymNoise( vec3( q * 140.0, 5.5 + sd ) ) * 0.5 + 0.5; // powder speckle
	float chalk = smoothstep( 0.6, 0.78, cN + 0.2 * stance ) * ( 0.25 + 0.75 * cF ) * mix( 1.0, smoothstep( 0.25, 0.7, cS ), gymDetailFade( P, 140.0 ) * 0.8 );
	chalk *= clamp( W * 1.5, 0.0, 1.0 ) * ( 0.3 + 0.7 * stance );
	chalk += W * 0.07 * ( 0.5 + 0.5 * gymFbm( vec3( q * 1.7, 1.7 + sd ), 2 ) );
	chalk += seam * W * 0.6;
	chalk = clamp( chalk, 0.0, 0.85 );
	col = mix( col, vec3( 0.74, 0.74, 0.72 ), chalk * 0.7 );
	roughnessFactor = mix( roughnessFactor, 0.95, chalk );
	gymCoatK *= 1.0 - chalk;

	// dark shoe-sole scuffs (rubber transfer), short curved marks
	vec2 sc = pwStreaks( q, 0.1, vec2( 0.025, 0.07 ), 0.004, clamp( W * ( 0.1 + 0.7 * stance ), 0.0, 0.7 ), 31.0 + sd );
	col *= 1.0 - 0.35 * sc.x * ( 0.4 + 0.6 * sc.y ) * upTop;
	roughnessFactor = mix( roughnessFactor, 0.72, sc.x * upTop );
	gymCoatK *= 1.0 - 0.6 * sc.x * upTop;

	// fine lacquer scratches: rougher, slightly lighter hairlines
	vec2 sk = pwStreaks( q, 0.05, vec2( 0.04, 0.18 ), 0.0004, clamp( W * 0.8, 0.0, 0.8 ), 57.0 + sd );
	float skm = sk.x * upTop * gymDetailFade( P, 400.0 );
	roughnessFactor = mix( roughnessFactor, 0.78, skm );
	gymCoatK *= 1.0 - 0.85 * skm;
	col = mix( col, col * 1.06 + 0.01, skm * 0.4 );

	// lacquer dulled where people stand and turn
	gymCoatK *= 1.0 - 0.5 * W * stance;
	roughnessFactor += 0.14 * W * stance;

	diffuseColor.rgb = col;
	roughnessFactor = clamp( roughnessFactor, 0.05, 1.0 );
}
`;function hs(e={}){let t=new j(e.color??0xb47c42),n=e.roughness??.56,r=e.lacquer??.3,i={color:t,roughness:n,metalness:0,clearcoat:r,clearcoatRoughness:.4},a=new u({...i,roughness:Math.min(1,n+.06),clearcoat:r*.7,name:`platform-wood (fallback)`}),o=new u({...i,name:`platform-wood`}),s=e.seed??0,c=e.stance??[0,.05,.42,.32];return ta(o,{name:`platform-wood`,uniforms:{uGymSeed:{value:new S(s*13.17,s*7.31,s*3.77)},uWear:{value:e.wear??.35},uWood:{value:new k(e.boardWidth??.08255,18e-5,e.grain??.16,e.toneVar??.2)},uStance:{value:new k(...c)}},fragmentPars:ps,fragmentSurface:ms,fragmentReplace:{"#include <lights_physical_fragment>":`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
	material.clearcoat *= clamp( gymCoatK, 0.0, 1.0 );
#endif`},fallback:a})}var gs=`
uniform vec3 uGymSeed;
uniform float uWear;
uniform vec4 uRub;   // granule cells per metre, EPDM fleck density, scuff zone inner |x|, outer |x|
uniform vec4 uDrop;  // scuff band half-depth in z, wood half-length, unused, unused
float gymSheenK = 1.0;
${fs}
`,_s=`
{
	vec3 P = vGymObjPos;
	vec3 an = abs( vGymObjNormal );
	bool top = an.y > max( an.x, an.z );
	vec2 q = top ? P.xz : ( an.x > an.z ? P.zy : P.xy );
	float sd = uGymSeed.x;
	vec3 col = diffuseColor.rgb;

	// crumb granules: per-granule tone (black and charcoal crumb), darker binder between them
	float gs = uRub.x;
	vec2 gq = q * gs + uGymSeed.xz + 0.35 * vec2( gymNoise( vec3( q * gs * 0.35, 1.0 ) ), gymNoise( vec3( q * gs * 0.35, 9.0 ) ) );
	vec3 w1 = gymWorley2( gq );
	float gf = gymDetailFade2( q * gs );
	float gran = mix( 0.62, 1.55, w1.y * w1.y ) * ( 1.0 - 0.38 * smoothstep( 0.45, 0.85, w1.x ) );
	col *= mix( 1.0, gran, gf );
	// medium-scale crumb clusters (visible from further away)
	col *= 1.0 + 0.14 * gymFbm( vec3( q * gs * 0.1, 3.3 + sd ), 2 ) * gymDetailFade2( q * gs * 0.1 );
	// sparse irregular grey EPDM flecks
	vec2 fq = q * gs * 0.45 + uGymSeed.xz + 31.0;
	vec2 fw = fq + 0.45 * vec2( gymNoise( vec3( fq * 0.9, 4.0 ) ), gymNoise( vec3( fq * 0.9, 7.0 ) ) )
		+ 0.22 * vec2( gymNoise( vec3( fq * 3.1, 2.0 ) ), gymNoise( vec3( fq * 3.1, 5.0 ) ) );
	vec3 w2 = gymWorley2( fw );
	float fl = step( 1.0 - uRub.y, w2.y ) * ( 1.0 - smoothstep( 0.1, 0.19, w2.x ) );
	float fm = mix( uRub.y * 0.15, fl, gymDetailFade2( q * gs * 0.45 ) );
	col = mix( col, vec3( 0.022, 0.0225, 0.023 ) * ( 0.7 + 0.6 * fract( w2.y * 13.7 ) ), fm );
	roughnessFactor += ( w1.y - 0.5 ) * 0.12 * gf;
	// domed granule micro-normal
	{
		float mf = gymDetailFade( P, gs * 1.3 );
		if ( mf > 0.0 ) {
			vec4 nd = gymNoised( P * gs * 1.3 + uGymSeed );
			normal = gymPerturb( normal, nd.yzw * ( 0.2 * mf ), normalMatrix );
		}
		roughnessFactor += 0.05 * ( 1.0 - mf );
	}
	// large soft tone drift (no two wings identical)
	col *= 1.0 + 0.07 * gymFbm( vec3( q * 0.9, 7.7 + sd ), 2 );

	// ---- wear ----------------------------------------------------------------------------
	float W = uWear;
	float tp = top ? 1.0 : 0.0;
	float ax = abs( P.x );
	float zone = smoothstep( uRub.z - 0.05, uRub.z + 0.03, ax ) * ( 1.0 - smoothstep( uRub.w - 0.06, uRub.w + 0.05, ax ) )
		* ( 1.0 - smoothstep( uDrop.x * 0.45, uDrop.x, abs( P.z ) ) );
	// plate-drop scuffs: polished, slightly grey smears, long along Z (plate rims roll / bounce
	// that way), broken up so they read as many overlapping marks, not a cloud
	float s1 = gymFbm( vec3( P.x * 45.0, P.z * 6.0, 3.0 + sd ), 3 );
	float s2 = gymNoise( vec3( P.x * 300.0, P.z * 18.0, 8.0 + sd ) );
	float s3 = gymNoise( vec3( P.x * 90.0, P.z * 40.0, 2.0 + sd ) );
	float scuff = smoothstep( 0.05, 0.45, s1 + 0.3 * s2 ) * smoothstep( - 0.3, 0.4, s3 ) * zone * clamp( W * 1.4, 0.0, 1.0 ) * tp;
	col = mix( col, vec3( 0.02, 0.0205, 0.021 ), scuff * 0.55 );
	roughnessFactor = mix( roughnessFactor, 0.55, scuff * 0.75 );
	gymSheenK *= 1.0 - 0.4 * scuff;
	// shoe / slide marks: short soft-edged polished smudges anywhere on the wing
	vec2 sl = pwStreaks( P.xz, 0.13, vec2( 0.04, 0.11 ), 0.01, clamp( W * 0.18, 0.0, 0.3 ), 93.0 + sd );
	float slm = sl.x * tp;
	roughnessFactor = mix( roughnessFactor, 0.6, slm * 0.6 );
	col *= 1.0 + 0.25 * slm;
	// chalk dust tracked onto the rubber next to the wood (faint: dust on black reads strong)
	float nearW = 1.0 - smoothstep( uDrop.y + 0.02, uDrop.y + 0.25, ax );
	float cd = smoothstep( 0.6, 0.9, gymFbm( vec3( P.xz * 6.0, 4.4 + sd ), 3 ) * 0.5 + 0.5 + 0.2 * nearW ) * ( 0.5 + 0.5 * gymNoise( vec3( P.xz * 60.0, 1.0 ) ) );
	cd *= W * ( 0.15 + 0.85 * nearW ) * tp;
	col = mix( col, vec3( 0.22, 0.22, 0.215 ), clamp( cd, 0.0, 1.0 ) * 0.12 );
	roughnessFactor = mix( roughnessFactor, 0.95, clamp( cd, 0.0, 1.0 ) * 0.4 );

	diffuseColor.rgb = col;
	roughnessFactor = clamp( roughnessFactor, 0.08, 1.0 );
}
`;function ec(e={}){let t=new j(e.color??1447704),n=e.roughness??.9,r={color:t,roughness:n,metalness:0,sheen:e.sheen??.2,sheenRoughness:.7,sheenColor:t.clone().lerp(new j(0xffffff),.12)},i=new u({...r,roughness:Math.min(1,n+.04),name:`platform-rubber (fallback)`}),a=new u({...r,name:`platform-rubber`}),o=e.seed??0,s=e.dropZone??[.62,.95,.42];return ta(a,{name:`platform-rubber`,uniforms:{uGymSeed:{value:new S(o*13.17,o*7.31,o*3.77)},uWear:{value:e.wear??.35},uRub:{value:new k(e.granules??400,e.flecks??.025,s[0],s[1])},uDrop:{value:new k(s[2],e.woodHalf??.55,0,0)}},fragmentPars:gs,fragmentSurface:_s,fragmentReplace:{"#include <lights_physical_fragment>":`#include <lights_physical_fragment>
#ifdef USE_SHEEN
	material.sheenColor *= clamp( gymSheenK, 0.0, 1.0 );
#endif`},fallback:i})}var tc={lightBirch:0xdcc29a,maple:0xb47c42,oak:0x9e7444,walnut:9069120,darkStain:6176551},nc=e=>`#${new j(e).getHexString()}`,rc=new j(0xffffff),ic=e=>typeof e==`function`,ac=.012;function oc(e,t=ac){let n=.2126*e.r+.7152*e.g+.0722*e.b;return n<t&&n>0?e.multiplyScalar(t/n):n===0&&e.setScalar(t),e}var sc=(e,t,n=0)=>new u({color:e,roughness:t,metalness:n});function cc(e){return e.metalness=0,na(e).metalness=0,e}var lc={chrome:`chrome`,zinc:`zinc`,blackZinc:`blackOxide`,bareSteel:`steel`,brass:`bronze`,ceramicCoat:`blackOxide`},uc={chrome:`chrome`,zinc:`bright`,blackZinc:`black`,bareSteel:`bright`,brass:`bright`,ceramicCoat:`black`},dc={chrome:`hardChrome`,blackZinc:`blackZinc`,bareSteel:`bareSteel`,ceramicCoat:`ceramicCoat`};function fc(e,t,n,r){let i=new j(n.color).getHex(),a=e===`ceramicCoat`;if(t===`turned`&&ic(ha)){let t=ha({...n.params,finish:lc[e],color:i,seed:n.seed});return a?cc(t):t}if(t===`shaft`&&ic(io))return io({...n.params,finish:dc[e]??`bareSteel`,color:i,seed:n.seed});if(t===`knurl`&&ic(eo)){let t=eo({...n.params,finish:uc[e],seed:n.seed});return a?cc(t):t}return r()}var I={powderCoat:{label:`Powder coat`,kind:`coating`,color:1776670,lift:!0,swatches:[1776670,3816769,8223865,0xe8e8e4,0xa8141b,0xc4471c,1784435,2050613],make:(e,t)=>ca({...t.params,color:t.color,seed:t.seed})},paint:{label:`Gloss paint`,kind:`coating`,color:0xc8102e,swatches:[0xc8102e,1920924,0xe0b020,0xe8e8e4,1513498,3112271],make:(e,t)=>la({...t.params,color:t.color,seed:t.seed})},ceramicCoat:{label:`Ceramic coat`,kind:`coating`,color:3625070,lift:!0,swatches:[3625070,4016698,9075292,2829099,0xa8141b,9409434],make:(e,t)=>fc(`ceramicCoat`,e,t,()=>ca({peel:.25,sheen:.12,roughness:.5,wear:.1,...t.params,color:t.color,seed:t.seed}))},chrome:{label:`Chrome`,kind:`metal`,color:0xe4e6e8,swatches:[0xe4e6e8,0xb8bcc0,7304055,3816511,0xd6b25e],make:(e,t)=>fc(`chrome`,e,t,()=>ua({...t.params,color:t.color,seed:t.seed}))},zinc:{label:`Zinc`,kind:`metal`,color:0xc9d0d6,swatches:[0xc9d0d6,0xd9c27a],make:(e,t)=>fc(`zinc`,e,t,()=>da({...t.params,color:t.color,seed:t.seed}))},blackZinc:{label:`Black zinc`,kind:`metal`,color:2960945,swatches:[2960945,3882304,1710877],make:(e,t)=>fc(`blackZinc`,e,t,()=>da({roughness:.3,...t.params,color:t.color,seed:t.seed}))},bareSteel:{label:`Bare steel`,kind:`metal`,color:0xa9abad,swatches:[0xa9abad,9408917,0xc2c4c6],make:(e,t)=>fc(`bareSteel`,e,t,()=>da({roughness:.26,...t.params,color:t.color,seed:t.seed}))},brass:{label:`Brass`,kind:`metal`,color:0xc9a15a,swatches:[0xc9a15a,0xb5814c,0xd8b36a],make:(e,t)=>fc(`brass`,e,t,()=>ua({roughness:.18,...t.params,color:t.color,seed:t.seed}))},vinyl:{label:`Vinyl`,kind:`coating`,color:1513498,sheenMix:.35,swatches:[1513498,3816769,7106419,1784435,0xa8141b,1920924,0xb08a5a,0xe8e8e4],make:(e,t)=>ic(lo)?lo({...t.params,color:t.color,seed:t.seed}):sc(t.color,.5)},rubber:{label:`Rubber`,kind:`coating`,color:1447704,swatches:[1447704,2763565,9182236,1916794],make:(e,t)=>ga({...t.params,color:t.color,seed:t.seed})},uhmw:{label:`UHMW`,kind:`coating`,color:1315860,swatches:[1315860,0xf2f0ea,3829413,0xa8141b],make:(e,t)=>_a({...t.params,color:t.color,seed:t.seed})},gripTape:{label:`Grip tape`,kind:`coating`,color:7237746,sheenMix:.4,swatches:[7237746,3816253,9277587,0xa8141b],make:(e,t)=>ic(uo)?uo({...t.params,color:t.color,seed:t.seed}):sc(t.color,.92)},cable:{label:`Coated cable`,kind:`coating`,color:1710877,swatches:[1710877,3816769,9277846,0xc9ccd0,0xa8141b,1920924],make:(e,t)=>ic(go)?go({...t.params,color:t.color,seed:t.seed}):sc(t.color,.35)},plateRubber:{label:`Plate rubber`,kind:`coating`,color:1381911,sheenMix:.18,swatches:[1381911,2829616,4935250,9182236,1916794,3107642],make:(e,t)=>ds({...t.params,kind:`rubber`,color:t.color,seed:t.seed})},plateUrethane:{label:`Plate urethane`,kind:`coating`,color:1250326,sheenMix:.18,swatches:[1250326,2829616,4935250,0xa2262a,2051994,3107642,0xc9a227,0xd9d9d4],make:(e,t)=>ds({...t.params,kind:`urethane`,color:t.color,seed:t.seed})},wood:{label:`Lacquered wood`,kind:`coating`,color:tc.maple,swatches:Object.values(tc),make:(e,t)=>hs({...t.params,color:t.color,seed:t.seed})},dropRubber:{label:`Drop-zone rubber`,kind:`coating`,color:1447704,sheenMix:.12,swatches:[1447704,2303015,3026995,3811878],make:(e,t)=>ec({...t.params,color:t.color,seed:t.seed})}},pc=[`chrome`,`zinc`,`blackZinc`,`bareSteel`,`brass`],mc={frame:{label:`Frame`,types:[`powderCoat`,`paint`,`ceramicCoat`,`bareSteel`,`zinc`,`chrome`],default:{type:`powderCoat`,color:1776670}},upholstery:{label:`Upholstery`,types:[`vinyl`],default:{type:`vinyl`,color:1513498}},metal:{label:`Metal`,types:[...pc,`ceramicCoat`],default:{type:`chrome`,color:0xe4e6e8}},hardware:{label:`Hardware`,types:[`zinc`,`blackZinc`,`bareSteel`,`chrome`,`brass`],default:{type:`zinc`,color:0xc9d0d6}},rubber:{label:`Rubber`,types:[`rubber`],default:{type:`rubber`,color:1447704}},plastic:{label:`Plastic`,types:[`uhmw`,`rubber`],default:{type:`uhmw`,color:1315860}},grip:{label:`Grip`,types:[`gripTape`],default:{type:`gripTape`,color:7237746}},accent:{label:`Accent`,types:[`paint`,`powderCoat`,...pc,`ceramicCoat`,`vinyl`],default:{type:`paint`,color:0xc8102e}}};function hc(e){let t={slots:{}};if(e==null||e===``)return t;if(typeof e==`string`){let n=e.trim();if(!n.startsWith(`{`))return t.preset=n,t;try{e=JSON.parse(n)}catch(e){return console.warn(`[finish] could not parse finish JSON:`,e.message),t}}if(typeof e!=`object`)return t;for(let[n,r]of Object.entries(e))n===`preset`?t.preset=r:n===`slots`&&r&&typeof r==`object`?Object.assign(t.slots,r):t.slots[n]=r;return t}var gc=/^(#[0-9a-f]{3}|#?[0-9a-f]{6})$/i;function _c(e,t,n,r){let i=function(e){if(e==null)return{};if(typeof e==`number`||e.isColor)return{color:nc(e)};if(typeof e==`string`)return I[e]?{type:e}:gc.test(e)?{color:nc(e.startsWith(`#`)?e:`#${e}`)}:j.NAMES[e.toLowerCase()]===void 0?(console.warn(`[finish] unrecognised slot value "${e}"`),{}):{color:nc(e.toLowerCase())};let t={};return e.type!==void 0&&(t.type=e.type),e.color!==void 0&&(t.color=nc(e.color)),e.roughness!==void 0&&(t.roughness=e.roughness),e.wear!==void 0&&(t.wear=e.wear),e.metalness!==void 0&&(t.metalness=e.metalness),t}(r),a={...n};if(i.type!==void 0&&i.type!==n.type){if(!I[i.type])console.warn(`[finish] unknown type "${i.type}" for slot "${e}"`);else if(!t.types.includes(i.type))console.warn(`[finish] slot "${e}" does not allow type "${i.type}" (allowed: ${t.types.join(`, `)})`);else{let e=i.color===void 0&&I[n.type].kind===`coating`&&I[i.type].kind===`coating`;a.type=i.type,i.color===void 0&&!e&&(a.color=nc(I[i.type].color)),delete a.roughness,delete a.metalness}}return i.color!==void 0&&(a.color=i.color),i.roughness!==void 0&&(i.roughness===null?delete a.roughness:a.roughness=i.roughness),i.wear!==void 0&&(i.wear===null?delete a.wear:a.wear=i.wear),i.metalness!==void 0&&(i.metalness===null?delete a.metalness:a.metalness=i.metalness),a}function el(e,t,n){let r=n?.type&&t.types.includes(n.type)?n.type:t.types[0],i={type:r,color:nc(n?.color??I[r].color)};return n?.roughness!=null&&(i.roughness=n.roughness),n?.wear!=null&&(i.wear=n.wear),n?.metalness!=null&&(i.metalness=n.metalness),i}function tl(e,t,n,r,i=!1,a=null){let o=hc(r),s=n;if(o.preset!==void 0){s={...t};let n=F(o.preset);if(!n)console.warn(`[finish] unknown preset "${o.preset}" (have: ${rs.join(`, `)})`);else{let r=as(a,n);for(let[o,c]of Object.entries(os(n,a,t=>e[t]?.types))){if(!e[o]){o in r&&!i&&console.warn(`[finish] presetFinish "${n.name}": unknown slot "${o}"`);continue}let a={...t[o]};c&&typeof c==`object`&&c.color!==void 0&&c.metalness===void 0&&delete a.metalness,s[o]=_c(o,e[o],a,c)}}}else s={...s};for(let[t,n]of Object.entries(o.slots))e[t]?s[t]=_c(t,e[t],s[t],n):i||console.warn(`[finish] unknown slot "${t}" (have: ${Object.keys(e).join(`, `)})`);return s}var nl=e=>({rough:e.roughness??.5,cc:e.clearcoatRoughness??0,metal:e.metalness??0}),rl=class{constructor(e,t){this.type=e,this.mat=t,this.fb=na(t),this.baseM=nl(t),this.baseF=nl(this.fb),this.baseWear=t.gymUniforms?.uWear?.value??t.gymUniforms?.uUphWear?.value?.x??null;let n=(e,t)=>t>1e-6?e/t:1;this.tint=new j(n(this.fb.color.r,t.color.r),n(this.fb.color.g,t.color.g),n(this.fb.color.b,t.color.b))}apply(e){let t=I[e.type],n=new j(e.color);t.lift&&oc(n);for(let e of new Set([this.mat,this.fb]))e.color.copy(n),t.sheenMix!==void 0&&e.sheenColor&&e.sheenColor.copy(n).lerp(rc,t.sheenMix);this.fb!==this.mat&&this.fb.color.copy(n).multiply(this.tint),this._rough(this.mat,this.baseM,e.roughness,0),this.fb!==this.mat&&this._rough(this.fb,this.baseF,e.roughness,this.baseF.rough-this.baseM.rough);for(let[t,n]of[[this.mat,this.baseM],[this.fb,this.baseF]])t.metalness!==void 0&&(t.metalness=e.metalness===void 0?n.metal:h.clamp(e.metalness,0,1));let r=e.wear??this.baseWear;r!=null&&function(e,t){let n=e.gymUniforms;n&&(n.uWear&&(n.uWear.value=t),n.uUphWear&&(n.uUphWear.value.x=t))}(this.mat,r)}_rough(e,t,n,r){let i=n===void 0?t.rough:h.clamp(n+r,0,1);e.roughness!==void 0&&(e.roughness=i,t.cc>0&&t.rough>0&&e.clearcoat>0&&(e.clearcoatRoughness=Math.min(1,t.cc*i/t.rough)))}dispose(){this.mat.dispose(),this.fb!==this.mat&&this.fb.dispose()}},il=new WeakMap;function al(e){let t=il.get(e);if(!t)throw Error(`finish: this group was never initialised - call initFinish(root, meta, options.finish) at the end of build()`);return t}function ol(e,t,n={}){return e.userData.finishSlot=t,n.family&&(e.userData.finishFamily=n.family),n.seed!==void 0&&(e.userData.finishSeed=n.seed),n.params&&(e.userData.finishParams=n.params),e}function sl(e,t){e.__gymCustomMaterial?(e.__gymCustomMaterial=t,e.material=na(t)):e.material=t}function cl(e,t,n){let r=new Set;for(let i of e.meshes.get(t)){let a=i.userData,o=a.finishFamily??`default`,s=a.finishSeed??0,c=a.finishParams??{},l=[t,n.type,o,s,JSON.stringify(c)].join(`|`),u=e.entries.get(l);if(!u){let t=I[n.type];u=new rl(n.type,t.make(o,{color:I[n.type].color,seed:s,params:c})),e.entries.set(l,u)}u.apply(n),r.add(u),sl(i,u.mat)}e.live.set(t,r)}var ll=(e,t)=>e.type===t.type&&e.color===t.color&&e.roughness===t.roughness&&e.wear===t.wear&&e.metalness===t.metalness;function ul(e,t,n){for(let e of t.meshes.keys()){let r=t.current[e],i=n[e];if(!(r&&ll(r,i))){if(!r||r.type!==i.type)cl(t,e,i);else for(let n of t.live.get(e))n.apply(i)}}t.current=n,e.userData.finish=tu(e);for(let n of fl(e))pl(n,t.preset)}var dl=new WeakMap;function fl(e){let t=[],n=e=>{for(let r of e.children)il.has(r)?t.push(r):n(r)};return n(e),t}function pl(e,t){let n=e.userData.finishFollow;typeof n==`function`&&(dl.get(e)??null)!==t&&(dl.set(e,t),n(t))}function ml(e,t){let n=e.userData.onFinishPreset;if(!(typeof n!=`function`||t.inHook)){t.inHook=!0;try{n(t.preset)}finally{t.inHook=!1}}}function hl(e,t,n){il.has(e)&&function(e){let t=il.get(e);if(t){for(let e of t.entries.values())e.dispose();il.delete(e)}}(e);let r=function(e){let t={},n=e?.finishSlots??{},r=[...Object.keys(mc),...Object.keys(n).filter(e=>!mc[e])];for(let e of r){let r=mc[e],i=n[e]??{},a=(i.types??r?.types??[]).filter(t=>I[t]?!0:(console.warn(`[finish] slot "${e}": unknown type "${t}" in meta`),!1));if(!a.length)continue;let o={name:e,label:i.label??r?.label??e,types:a};o.default=el(e,o,{...r?.default??{},...i.default??{}}),t[e]=o}return t}(t),i=new Map,a=[],o=[],s=t=>{if(!(t!==e&&il.has(t))){if(t.isMesh){let e=t.userData.finishSlot;e?r[e]?(i.has(e)||i.set(e,[]),i.get(e).push(t)):a.push({mesh:t.name||t.uuid,slot:e}):o.push(t.name||t.uuid)}for(let e of t.children)s(e)}};s(e),o.length&&console.warn(`[finish] ${t?.id??e.name}: ${o.length} untagged mesh(es): ${o.slice(0,6).join(`, `)}${o.length>6?`, ...`:``}`);for(let n of a)console.warn(`[finish] ${t?.id??e.name}: mesh "${n.mesh}" uses undeclared slot "${n.slot}"`);let c=new Map(Object.keys(r).filter(e=>i.has(e)).map(e=>[e,i.get(e)])),l=Object.fromEntries(Object.entries(r).map(([e,t])=>[e,t.default])),u=tl(r,l,l,t?.defaultFinish,!0,t),d={meta:t,slots:r,meshes:c,defaults:u,current:{},entries:new Map,live:new Map,unknown:a,untagged:o,preset:function(e){let t=null;if(typeof e==`string`){let n=e.trim();if(!n)return null;if(!n.startsWith(`{`))t=n;else try{t=JSON.parse(n)?.preset??null}catch{return null}}else e&&typeof e==`object`&&(t=e.preset??null);return t==null?null:F(t)?.name??null}(n),inHook:!1};return il.set(e,d),ul(e,d,tl(r,u,u,ss(n,t),!1,t)),hc(n).preset!==void 0&&ml(e,d),e}function gl(e,t){let n=al(e),r=hc(t).preset;return r!==void 0&&F(r)&&(n.preset=F(r).name),ul(e,n,tl(n.slots,n.defaults,n.current,ss(t,n.meta),!1,n.meta)),r!==void 0&&F(r)&&ml(e,n),tu(e)}function _l(e){let t=al(e);return t.preset=null,ul(e,t,{...t.defaults}),ml(e,t),tu(e)}var eu=e=>({...e});function tu(e){let t=al(e),n=Object.fromEntries([...t.meshes.keys()].map(e=>[e,eu(t.current[e])]));return Object.defineProperty(n,"preset",{value:t.preset,enumerable:!1}),n}var nu=new S,ru=new S,iu=new S,au=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.idx=[]}get count(){return this.pos.length/3}vertex(e,t,n=0,r=0){let i=e.isVector3?e.x:e[0],a=e.isVector3?e.y:e[1],o=e.isVector3?e.z:e[2],s=t.isVector3?t.x:t[0],c=t.isVector3?t.y:t[1],l=t.isVector3?t.z:t[2],u=Math.hypot(s,c,l)||1;return s/=u,c/=u,l/=u,this.pos.push(i,a,o),this.nor.push(s,c,l),this.uv.push(n,r),this.count-1}_p(e,t){return t.set(this.pos[e*3],this.pos[e*3+1],this.pos[e*3+2])}tri(e,t,n){if(e===t||t===n||e===n)return;this._p(e,nu),this._p(t,ru),this._p(n,iu),ru.sub(nu),iu.sub(nu);let r=ru.cross(iu);if(r.lengthSq()<1e-24)return;let i=this.nor[e*3]+this.nor[t*3]+this.nor[n*3],a=this.nor[e*3+1]+this.nor[t*3+1]+this.nor[n*3+1],o=this.nor[e*3+2]+this.nor[t*3+2]+this.nor[n*3+2];r.x*i+r.y*a+r.z*o>=0?this.idx.push(e,t,n):this.idx.push(e,n,t)}quad(e,t,n,r){this.tri(e,t,n),this.tri(e,n,r)}strip(e,t,n=!1){let r=e.length,i=n?r:r-1;for(let n=0;n<i;n++){let i=(n+1)%r;this.quad(e[n],e[i],t[i],t[n])}}merge(e,t){let n=this.count,r=t?new v().getNormalMatrix(t):null,i=new S;for(let n=0;n<e.pos.length;n+=3)i.set(e.pos[n],e.pos[n+1],e.pos[n+2]),t&&i.applyMatrix4(t),this.pos.push(i.x,i.y,i.z),i.set(e.nor[n],e.nor[n+1],e.nor[n+2]),r&&i.applyMatrix3(r).normalize(),this.nor.push(i.x,i.y,i.z);this.uv.push(...e.uv);for(let t of e.idx)this.idx.push(t+n);return this}build(e){let t=new ae;t.setAttribute(`position`,new m(this.pos,3)),t.setAttribute(`normal`,new m(this.nor,3)),t.setAttribute(`uv`,new m(this.uv,2));let n=this.count;return t.setIndex(n>65535?new ie(this.idx,1):new gn(this.idx,1)),t.computeBoundingBox(),t.computeBoundingSphere(),e&&(t.name=e),t}};function ou(e,t=`y`){return t===`x`?e.rotateZ(-Math.PI/2):t===`z`&&e.rotateX(Math.PI/2),e}function su(e,t,n=0,r=8){let i=new ln,a=-e/2,o=-t/2;return(n=Math.min(n,e/2,t/2))<=0?(i.moveTo(a,o),i.lineTo(a+e,o),i.lineTo(a+e,o+t),i.lineTo(a,o+t),i.closePath()):(i.moveTo(a+n,o),i.lineTo(a+e-n,o),i.absarc(a+e-n,o+n,n,-Math.PI/2,0,!1),i.lineTo(a+e,o+t-n),i.absarc(a+e-n,o+t-n,n,0,Math.PI/2,!1),i.lineTo(a+n,o+t),i.absarc(a+n,o+t-n,n,Math.PI/2,Math.PI,!1),i.lineTo(a,o+n),i.absarc(a+n,o+n,n,Math.PI,Math.PI*1.5,!1),i.userData={segments:r}),i}function cu(e,t=0,n=0,r=ot){let i=new r;return i.absarc(t,n,e,0,Math.PI*2,!1),i}function lu(e){let t=[];for(let n of e){let e=t[t.length-1];(!e||e.distanceToSquared(n)>1e-14)&&t.push(n.clone())}for(;t.length>2&&t[0].distanceToSquared(t[t.length-1])<1e-14;)t.pop();return t}function uu(e,t={}){let n=t.thickness??.01,r=Math.max(0,Math.min(t.bevel??.001,n*.499)),i=r>0?Math.max(1,t.bevelSegments??3):0,a=Math.cos(h.degToRad(t.creaseAngle??35)),o=e.extractPoints(t.curveSegments??e.userData?.segments??24),s=lu(o.shape);un.isClockWise(s)&&s.reverse();let c=o.holes.map(e=>{let t=lu(e);return un.isClockWise(t)||t.reverse(),t}),l=new au,u=[s,...c],d=[],f=n/2;if(i===0)d.push({d:0,z:f,nr:1,nz:0},{d:0,z:-f,nr:1,nz:0});else{for(let e=0;e<=i;e++){let t=e/i*Math.PI/2;d.push({d:r*(1-Math.sin(t)),z:f-r+r*Math.cos(t),nr:Math.sin(t),nz:Math.cos(t)})}for(let e=0;e<=i;e++){let t=Math.PI/2+e/i*Math.PI/2;d.push({d:r*(1-Math.sin(t)),z:-f+r+r*Math.cos(t),nr:Math.sin(t),nz:Math.cos(t)})}}let m=[];for(let e of u){let t=e.length,n=[],i=[0];for(let r=0;r<t;r++){let a=e[r],o=e[(r+1)%t],s=new p().subVectors(o,a).normalize();n.push(new p(s.y,-s.x)),r>0&&i.push(i[r-1]+e[r].distanceTo(e[r-1]))}let o=e.map((e,r)=>{let i=n[(r-1+t)%t],o=n[r],s=new p().addVectors(i,o);s.lengthSq()<1e-12&&s.copy(o),s.normalize();let c=1/Math.max(s.dot(o),.3),l=i.dot(o)<a;return{p:e,m:s,miter:c,split:l,nPrev:l?i:s,nNext:l?o:s}});m.push(o.map(e=>e.p.clone().addScaledVector(e.m,-e.miter*r)));let s=d.map(e=>o.map((t,n)=>{let r=t.p.clone().addScaledVector(t.m,-t.miter*e.d),a=t=>l.vertex([r.x,r.y,e.z],[t.x*e.nr,t.y*e.nr,e.nz],i[n],e.z),o=a(t.nPrev);return[o,t.split?a(t.nNext):o]}));for(let e=0;e<d.length-1;e++)if(d[e].z!==d[e+1].z||d[e].d!==d[e+1].d)for(let n=0;n<t;n++){let r=(n+1)%t;l.quad(s[e][n][1],s[e][r][0],s[e+1][r][0],s[e+1][n][1])}}let[g,..._]=m,v=un.triangulateShape(g,_),y=[...g,..._.flat()];for(let[e,t]of[[f,1],[-f,-1]]){let n=y.map(n=>l.vertex([n.x,n.y,e],[0,0,t],n.x,n.y));for(let[e,t,r]of v)l.tri(n[e],n[t],n[r])}return l.build(`plate`)}function du(e={}){let t=e.width??.1,n=e.height??.1,r=e.depth??.1,i=Math.min(e.radius??.002,t/2*.999,n/2*.999,r/2*.499),a=e.segments??4;return uu(su(t,n,i,a),{thickness:r,bevel:i*.97,bevelSegments:a,curveSegments:a,creaseAngle:80})}function fu(e,t={}){let n=t.segments??48,r=Math.cos(h.degToRad(t.creaseAngle??30)),i=!!t.closed,a=t.flip?-1:1,o=t.phiStart??0,s=t.phiLength??Math.PI*2,c=Math.abs(s-Math.PI*2)<1e-6,l=e.length,u=i?l:l-1,d=[],f=[];for(let t=0;t<u;t++){let n=e[t],r=e[(t+1)%l],i=r[0]-n[0],o=r[1]-n[1],s=Math.hypot(i,o)||1;d.push([o/s*a,-i/s*a]),f.push(s)}let p=e.map((e,t)=>{let n=i?d[(t-1+l)%l]:d[t-1],a=d[t];if(!n)return{p:e,a,b:a};if(!a)return{p:e,a:n,b:n};if(n[0]*a[0]+n[1]*a[1]<r)return{p:e,a:n,b:a};let o=[n[0]+a[0],n[1]+a[1]];return{p:e,a:o,b:o}}),m=new au,g=c?n:n+1,_=0;for(let e=0;e<u;e++){let t=p[e],r=p[(e+1)%l],i=[],a=[];for(let c=0;c<g;c++){let l=o+c/n*s,u=Math.cos(l),d=Math.sin(l),p=c/n,h=(e,t,n)=>m.vertex([e[0]*u,e[1],e[0]*d],[t[0]*u,t[1],t[0]*d],p,n);i.push(h(t.p,t.b,_)),a.push(h(r.p,r.a,_+f[e]))}m.strip(i,a,c),_+=f[e]}return m.build(`revolve`)}function pu(e,t){let n=new au;for(let t of e){let e={pos:t.attributes.position.array,nor:t.attributes.normal.array,uv:t.attributes.uv?t.attributes.uv.array:new Float32Array(t.attributes.position.count*2),idx:t.index.array};n.merge(e),t.dispose()}return n.build(t)}var mu=.56,L=(e,t,n,r,i,a=12)=>{let o=Math.max(2,Math.ceil(Math.abs(i-r)/a));return Array.from({length:o+1},(a,s)=>{let c=h.degToRad(r+(i-r)*(s/o));return[e+n*Math.cos(c),t+n*Math.sin(c)]})},hu=(...e)=>e.flat(),R=mu/2,gu=[[[.46,.935],[.3,.82],[.17,.66],[.1,.5]],L(R,.28,.215,165,255),L(R,.28,.215,80,-75)];hu(L(R,.715,.215,100,180),L(R,.285,.215,180,260)),hu(L(R,.715,.215,80,0),L(R,.285,.215,0,-80)),hu(L(R,.715,.215,160,-15),[[.13,.22]]),L(R,.72,.2,160,-25),L(R,.28,.215,25,-160),L(.27,.31,.225,125,-155),L(R,.75,.15,100,260),L(R,.75,.15,80,-80),L(R,.27,.17,100,260),L(R,.27,.17,80,-80),gu.map(e=>e.map(([e,t])=>[mu-e,1-t]));var z=.215,B=.215,_u=(e,t,n,r)=>[[e,t],[n,t],[n,r],[e,r]],ed=e=>e.slice().reverse(),td=e=>e.map(([e,t])=>[1-e,1-t]),nd={0:{outer:_u(0,0,1,1),holes:[ed(_u(z,B,.785,.785))]},1:{outer:[[.42,0],[.6672499999999999,0],[.6672499999999999,1],[.47,1],[.14,.8],[.14,.6],[.42,.76]],holes:[]},2:{outer:[[0,0],[1,0],[1,B],[z,B],[z,.5-B/2],[1,.5-B/2],[1,1],[0,1],[0,.785],[.785,.785],[.785,.6075],[0,.6075]],holes:[]},3:{outer:[[0,0],[1,0],[1,1],[0,1],[0,.785],[.785,.785],[.785,.6075],[.2,.6075],[.2,.5-B/2],[.785,.5-B/2],[.785,B],[0,B]],holes:[]},4:{outer:[[1-z*1.1,0],[1,0],[1,1],[.58,1],[0,.44],[0,.2],[1-z*1.1,.2]],holes:[ed([[.27,.41500000000000004],[1-z*1.1,.41500000000000004],[1-z*1.1,.79]])]},5:{outer:[[0,0],[1,0],[1,.6075],[z,.6075],[z,.785],[1,.785],[1,1],[0,1],[0,.5-B/2],[.785,.5-B/2],[.785,B],[0,B]],holes:[]},6:{outer:[[0,0],[1,0],[1,.6075],[z,.6075],[z,.785],[1,.785],[1,1],[0,1]],holes:[ed(_u(z,B,.785,.5-B/2))]},7:{outer:[[1-z*1.1,0],[1,0],[1,1],[0,1],[0,.785],[1-z*1.1,.785]],holes:[]},8:{outer:_u(0,0,1,1),holes:[ed(_u(z,B,.785,.5-B/2)),ed(_u(z,.6075,.785,.785))]}};nd[9]={outer:td(nd[6].outer),holes:nd[6].holes.map(td)};function rd(e,t,n,r=4){let i=e.length,a=0;for(let t=0;t<i;t++){let n=e[t],r=e[(t+1)%i];a+=n[0]*r[1]-r[0]*n[1]}let o=a>0?1:-1,s=[];for(let a=0;a<i;a++){let c=e[a],l=e[(a-1+i)%i],u=e[(a+1)%i],d=c[0]-l[0],f=c[1]-l[1],p=u[0]-c[0],m=u[1]-c[1],h=Math.hypot(d,f),g=Math.hypot(p,m),_=(d*m-f*p)*o,v=(d*p+f*m)/(h*g),y=Math.acos(Math.min(1,Math.max(-1,v))),b=_>0?t:n;if(b<=0||y<.001){s.push(c);continue}let x=b*Math.tan(y/2);x=Math.min(x,.45*h,.45*g);let S=[c[0]-d/h*x,c[1]-f/h*x],P=[c[0]+p/g*x,c[1]+m/g*x];for(let e=0;e<=r;e++){let t=e/r,n=1-t;s.push([n*n*S[0]+2*n*t*c[0]+t*t*P[0],n*n*S[1]+2*n*t*c[1]+t*t*P[1]])}}return s}function id(e,t,n={}){let r=n.aspect??1.3,i=(n.gap??.2)*t,a=(n.dot??.32)*t,o=String(e).split(``),s=o.map(e=>e===`.`?a:r*t),c=s.reduce((e,t)=>e+t,0)+i*(o.length-1),l=.17*t,u=.035*t,d=.06*t,f=n.seg??4,p=(n.cx??0)-c/2,m=[];return o.forEach((e,n)=>{let r=s[n],o=e=>e.map(([e,n])=>[p+e*r,(n-.5)*t]);e===`.`?m.push({outer:rd(o(_u(0,0,1,a/t*1)),.06*t,0,f),holes:[]}):nd[e]&&m.push({outer:rd(o(nd[e].outer),l,u,f),holes:nd[e].holes.map(e=>rd(o(e),d,d,f))}),p+=r+i}),m}var V=.001,ad=.45359237,od={.5:{D:135,T:12.5},1:{D:160,T:15},1.5:{D:175,T:18},2:{D:190,T:19},2.5:{D:210,T:19},5:{D:230,T:26}},sd=[.5,1,1.5,2,2.5,5],cd={.5:`#e4e4df`,1:`#2c9a3c`,1.5:`#e2b318`,2:`#1b4290`,2.5:`#a51f27`,5:`#e4e4df`},ld=50.4*V,ud=(e,t,n)=>Math.min(n,Math.max(t,e)),dd=new Map;function fd(e,t=`kg`){let n=Number(e);return Number.isFinite(n)?(t===`lb`&&(n*=ad),sd.reduce((e,t)=>Math.abs(t-n)<Math.abs(e-n)?t:e,sd[0])):2.5}var pd=(e,t,n)=>{let r=String(e).split(``);return r.reduce((e,n)=>e+(n===`.`?.32:t),0)+n*(r.length-1)};function md(e,t=`kg`){let n=fd(e,t),r=`change-kg${n}`;if(dd.has(r))return dd.get(r);let i=od[n],a=i.D*V,o=a/2,s=i.T*V,c=s/2,l=ld/2,u=o-ud(.06*a,8*V,12*V),d=Math.max(.0342,(72*V+(a-160*V)*.1)/2),f=String(n),p=u-d-4*V,m=Math.min(ud(.088*a,11*V,20*V),p/pd(f,.6,.14)),h=Object.freeze({key:r,family:`change`,style:`change`,weight:n,units:`kg`,material:`change`,label:f,massKg:n,D:a,R:o,T:s,h:c,bore:ld,rb:l,tubeWall:0,rInsert:null,co:ud(.22*s,2.5*V,4.5*V),rLip:u,lipDrop:1.5*V,lipRound:.8*V,rCol:d,colDrop:.25*V,colRound:+V,boreRound:1.4*V,coded:cd[n],darkPrint:n===.5||n===5,numbers:{h:m,aspect:.6,gap:.14,r:(d+u)/2,raise:.12*V,painted:!0,flipLeft:!1},estimated:!1,source:`SOURCE (published IWF change plate sizes) D + T; section ESTIMATED`});return dd.set(r,h),h}var H=.001,hd=.45359237,gd={color:{5:16,10:31.8,15:44.5,20:53.8,25:63.5},black:{5:24,10:44,15:60,20:74,25:88}},_d=[5,10,15,20,25],ef={color:`bumper`,black:`bumper-black`,change:`change`},tf=e=>e===`bumper-black`||e===`black`?`black`:e===`change`?`change`:`color`,nf={5:`#e4e4df`,10:`#2c9a3c`,15:`#e2b318`,20:`#1b4290`,25:`#a51f27`},rf={D:450*H,bore:50.4*H,tubeWall:2*H},af=(e,t,n)=>Math.min(n,Math.max(t,e)),of=new Map;function sf(e,t=`kg`){let n=Number(e);return Number.isFinite(n)?(t===`lb`&&(n*=hd),_d.reduce((e,t)=>Math.abs(t-n)<Math.abs(e-n)?t:e,_d[0])):20}function cf(e,t=`kg`,n=`bumper`){let r=tf(n);if(r===`change`)return md(e,t);let i=sf(e,t),a=`bumper-${r}-kg${i}`;if(of.has(a))return of.get(a);let o=rf.D,s=o/2,c=gd[r][i]*H,l=c/2,u=rf.bore/2,d;d=r===`color`?{co:af(.2*c,3*H,6.5*H),rLip:s-20*H,lipDrop:2*H,lipRound:1.2*H,rCol:113*H,colDrop:.45*H,colRound:1.6*H,rDisc:95*H,discDrop:+H,discChamfer:2.2*H,numbers:{h:44*H,aspect:.6,gap:.14,r:160*H,raise:.12*H,painted:!0,flipLeft:!1}}:{co:af(.16*c,4*H,9*H),rBand:s-40*H,fieldDrop:2.6*H,rHub:88*H,hubDrop:.6*H,rRing:32*H,ringDrop:1.1*H,discChamfer:.9*H,numbers:{h:46*H,aspect:.74,gap:.16,r:136*H,raise:1.8*H,painted:!1,flipLeft:!0}};let f=Object.freeze({key:a,family:`bumper`,style:r,coded:nf[i],darkPrint:i===5,weight:i,units:`kg`,material:ef[r],label:String(i),massKg:i,D:o,R:s,T:c,h:l,bore:rf.bore,rb:u,tubeWall:rf.tubeWall,rInsert:r===`color`?d.rDisc:d.rRing,...d,estimated:r===`black`||i===5,source:r===`color`?i===5?`ESTIMATED (5 kg at 450 mm)`:`SOURCE (published colour-coded bumper dimensions)`:`ESTIMATED`});return of.set(a,f),f}function lf(e){let t=[[e.h,e.rb,e.R-e.co]];for(let n=0;n<4;n++){let r=e.R-e.co+n/4*e.co,i=e.R-e.co+(n+1)/4*e.co,a=r-(e.R-e.co);t.push([e.h-e.co+Math.sqrt(Math.max(0,e.co*e.co-a*a)),r,i])}return t}var uf={high:{seg:144,insertSeg:72,arc:6,glyphSeg:4,numbers:!0},low:{seg:64,insertSeg:36,arc:3,glyphSeg:2,numbers:!0},far:{seg:32,insertSeg:18,arc:1,glyphSeg:1,numbers:!1}},U=.001,df=new Map,W=(e,t,n,r,i,a)=>Array.from({length:a+1},(o,s)=>{let c=r+(i-r)*(s/a);return[e+n*Math.cos(c),t+n*Math.sin(c)]});function ff(e,t=1e-9){let n=[];for(let r of e){let e=n[n.length-1];(!e||Math.hypot(r[0]-e[0],r[1]-e[1])>t)&&n.push(r)}for(;n.length>2&&Math.hypot(n[0][0]-n[n.length-1][0],n[0][1]-n[n.length-1][1])<t;)n.pop();return n}var pf=e=>ff([...e,...e.slice().reverse().map(([e,t])=>[e,-t])]);function mf(e,t=6){let{R:n,h:r,co:i}=e,a=Math.max(1,t),o=Math.max(1,Math.round(t/2));if(e.style===`color`){let t=r-e.lipDrop,s=r-e.colDrop,c=e.lipRound,l=e.colRound;return[[n,0],...W(n-i,r-i,i,0,Math.PI/2,a),...W(e.rLip+c*.4,r-c,c,Math.PI/2,Math.PI*.9,o),[e.rLip-.9*U,t+.15*U],[e.rLip-1.6*U,t],[e.rCol+l,t],[e.rCol+.3*U,t+.1*U],...W(e.rCol-.6*U,s-.6*U,.6*U,0,Math.PI/2,o),[e.rDisc+.5*U,s],[e.rDisc,s-.4*U],[e.rDisc,0]]}if(e.style===`change`){let t=r-e.lipDrop,s=r-e.colDrop,c=e.lipRound,l=e.boreRound;return[[n,0],...W(n-i,r-i,i,0,Math.PI/2,a),...W(e.rLip+c*.4,r-c,c,Math.PI/2,Math.PI*.9,o),[e.rLip-.7*U,t+.12*U],[e.rLip-1.3*U,t],[e.rCol+e.colRound,t],[e.rCol+.25*U,t+.1*U],...W(e.rCol-.6*U,s-.6*U,.6*U,0,Math.PI/2,o),...W(e.rb+l,s-l,l,Math.PI/2,Math.PI,a),[e.rb,0]]}let s=r-e.fieldDrop,c=r-e.hubDrop;return[[n,0],...W(n-i,r-i,i,0,Math.PI/2,a),...W(e.rBand+1.2*U,r-1.2*U,1.2*U,Math.PI/2,Math.PI*.8,o),[e.rBand-1.4*U,s+.5*U],...W(e.rBand-2.6*U,s+.9*U,.9*U,-Math.PI*.28,-Math.PI/2,o),...W(e.rHub+2.2*U,s+.8*U,.8*U,-Math.PI/2,-Math.PI*.72,o),[e.rHub+.5*U,c-.6*U],...W(e.rHub-.6*U,c-.9*U,.9*U,Math.PI*.15,Math.PI/2,o),[e.rRing+1*U,c],[e.rRing,c-.6*U],[e.rRing,0]]}function hf(e,t,n){let r=e.numbers;return pu(id(e.label,r.h,{aspect:r.aspect,gap:r.gap,seg:t.glyphSeg}).map(e=>{let t=new ln(e.outer.map(([e,t])=>new p(e,t)));for(let n of e.holes)t.holes.push(new ot(n.map(([e,t])=>new p(e,t))));let i=uu(t,{thickness:n,bevel:r.painted?0:Math.min(.35*U,n*.2),bevelSegments:2,curveSegments:4,creaseAngle:55});return i.translate(0,0,-n/2),i}),`label`)}function gf(e,t=`kg`,n=`bumper`,r=`high`){let i=cf(e,t,n),a=uf[r]?r:`high`,o=`${i.key}|${a}`;if(df.has(o))return df.get(o);let s=uf[a],c={spec:i,detail:a,parts:[`plate`]};c.plate=ou(fu(pf(mf(i,s.arc)),{segments:Math.max(24,Math.round(s.seg*Math.min(1,i.D/.4)/4)*4),closed:!0,creaseAngle:32}),`z`),c.plate.name=`bumper-${i.key}-${a}`,i.rInsert&&(c.insert=function(e,t){let n=e.rb,r=e.rInsert-.05*U,i=e.discChamfer,a=.4*U,o=e.h-(e.style===`color`?e.discDrop:e.ringDrop);return ou(fu(pf(e.style===`color`?[[r,0],[r,o-a],[r-a,o],[n+15*U,o],[n+14.2*U,o-.25*U],[n+i+1.2*U,o-.25*U],[n+i,o-.25*U-.6*U],[n+.6*U,o-i],[n,o-i-.6*U],[n,0]]:[[r,0],[r,o-a],[r-a,o],[n+i,o],[n,o-i],[n,0]]),{segments:t.insertSeg,closed:!0,creaseAngle:30}),`z`)}(i,s),c.insert.name=`bumper-insert-${i.key}-${a}`,c.parts.push(`insert`)),s.numbers&&(c.numbers=function(e,t){let n=e.numbers,r=e.h-(e.style===`black`?e.fieldDrop:e.lipDrop),i=n.painted?.25*U:.5*U,a=[];for(let o of[1,-1])for(let s of[-1,1]){let c=hf(e,t,n.raise+i);(s===-1?n.flipLeft:!n.flipLeft)&&c.rotateZ(Math.PI),c.translate(s*n.r,0,r+n.raise),o===-1&&c.rotateY(Math.PI),a.push(c)}return pu(a,`bumper-numbers`)}(i,s),c.parts.push(`numbers`));for(let e of c.parts)c[e].computeBoundingSphere(),c[e].computeBoundingBox();return c.tris=c.parts.reduce((e,t)=>e+c[t].index.count/3,0),df.set(o,c),c}var _f={black:`#151617`,grey:`#5f6266`,navy:`#1c2a47`,red:`#8e1c20`,blue:`#1d3f7a`,green:`#2f6b3a`},ep={type:`plateRubber`,color:`#e9e9e4`,roughness:.62},tp={color:{type:`plateRubber`,roughness:.6,params:{pebble:3200,slope:.022,chalk:.16}},black:{type:`rubber`,roughness:.88,params:{flecks:.025,fleckColor:`#5a5d61`}},change:{type:`plateRubber`,roughness:.64,params:{pebble:3600,slope:.02,chalk:.12}}};function np(e,t,n,r=0){return t===`plate`?ol(e,`plate`,{seed:r,params:tp[n].params}):t===`numbers`?ol(e,`numbers`,{seed:r}):ol(e,`insert`,{family:`turned`,seed:r,params:{axis:[0,0,1],origin:[0,0,0]}})}var rp=e=>[void 0,null,``,`auto`,`default`].includes(e),ip=(e,t)=>Object.entries(e??{}).find(([e])=>!e.startsWith(`_`)&&F(e)?.name===t)?.[1];function ap(e,t,n){if(!rp(t))return t===`coded`?`coded`:_f[t]??t;let r=n?F(n):null;if(r){let e=ip(pi.presetPlateColor,r.name);if(e!==void 0)return e===`coded`?`coded`:_f[e]??e}return e===`black`?_f.black:`coded`}function op(e,t){let n={};for(let r of rs){let i={};for(let[e,t]of Object.entries(ip(pi.presetFinish,r)??{}))i[e]=t&&typeof t==`object`?{...t}:t;let a=ap(e,t.plateColor,r);i.plate={color:a===`coded`?`#ffffff`:a},i.numbers?.plain&&(i.numbers={type:i.numbers.type,color:i.plate.color}),n[r]=i}return n}function sp(e,t){let n=new j;e.traverse(e=>{if(!e.isInstancedMesh||!e.instanceColor)return;let r=e.userData.bumperPart;if(r===`plate`||r===`numbers`){for(let i=0;i<e.count;i++){let a=e.userData.spec;r===`plate`?n.set(t===`coded`?a.coded:`#ffffff`):n.set(t===`coded`&&a.darkPrint?`#25272a`:`#ffffff`),e.setColorAt(i,n)}e.instanceColor.needsUpdate=!0}})}var cp=(e,t)=>typeof e==`object`&&e?{weight:e.weight,units:e.units??t.units??`kg`,material:e.material??t.material??`bumper`}:{weight:e,units:t.units??`kg`,material:t.material??`bumper`};function lp(e,t,n={}){n={...n};let r=tf(n.material??cp(e[0]??20,n).material);n.material=ef[r];let i=new he;i.name=`bumper-instances`;let a=new Map;e.forEach((e,r)=>{let i=cp(e,n),o=cf(i.weight,i.units,n.material);a.has(o.key)||a.set(o.key,{s:o,mats:[]}),a.get(o.key).mats.push(t[r])});let o=0,s=0,c=uf[n.detail]?n.detail:`high`;for(let{s:e,mats:t}of a.values()){let a=gf(e.weight,`kg`,e.material,c);for(let c of a.parts){let l=new P(a[c],void 0,t.length);l.name=`${c}-${e.key}-x${t.length}`,t.forEach((e,t)=>l.setMatrixAt(t,e)),(c===`plate`||c===`numbers`)&&t.forEach((e,t)=>l.setColorAt(t,new j(1,1,1))),l.instanceMatrix.needsUpdate=!0,l.computeBoundingSphere(),l.computeBoundingBox(),l.userData.bumperPart=c,l.userData.plateKey=e.key,l.userData.spec=e,np(l,c,r,n.seed??0),i.add(l),s++,o+=a[c].index.count/3*t.length}}i.userData.instancing={draws:s,instances:e.length,tris:o,keys:[...a.keys()],detail:c},i.userData.items=e.map(e=>cp(e,n)),i.userData.style=r;let l=function(e,t){let n=function(e,t){let n=tp[e],r=ap(e,t.plateColor,null),i={type:n.type,color:r===`coded`?`#ffffff`:r,roughness:n.roughness};return{plate:i,numbers:e!==`black`||r===`coded`?{...ep}:{type:n.type,color:i.color,roughness:n.roughness},insert:e===`black`?{type:`bareSteel`,color:`#c8cacc`}:{type:`zinc`,color:`#aeb5bb`,roughness:.42}}}(e,t);return{...pi,finishSlots:{...pi.finishSlots,plate:{...pi.finishSlots.plate,default:n.plate},numbers:{...pi.finishSlots.numbers,default:n.numbers},insert:{...pi.finishSlots.insert,default:n.insert}},presetFinish:op(e,t)}}(r,n);return i.userData.bumperFinishMeta=l,function(e,t,n){let r=e.userData.bumperFinishMeta;e.userData.onFinishPreset=r=>{e.userData.bumperPreset=r,sp(e,ap(t,n.plateColor,r))},e.userData.finishFollow=t=>n.finish!=null&&n.finish!==``?null:t?gl(e,t):_l(e),e.userData.setPlateColor=i=>{n.plateColor=i,r.presetFinish=op(t,n);let a=ap(t,i,e.userData.bumperPreset??null);sp(e,a);let o={plate:{color:a===`coded`?`#ffffff`:a}};return t===`black`&&a!==`coded`&&e.userData.finish?.numbers?.color===e.userData.finish?.plate?.color&&(o.numbers={color:o.plate.color}),gl(e,o)}}(i,r,n),hl(i,l,n.finish),sp(i,ap(r,n.plateColor,typeof n.finish==`string`&&F(n.finish)?n.finish:null)),i}[`color`,`black`,`change`].map(e=>Object.freeze({name:ef[e],owns:t=>t===ef[e]||e===`color`&&t===`bumper-color`,spec:(e,t,n)=>cf(e,t,n===`bumper-color`?`bumper`:n),instances:(t,n,r)=>lp(t,n,{...r,material:ef[e],numbers:void 0}),envelope:lf}));var up={id:`collars`,name:`Barbell Collars (spring clip, lever clamp, competition)`,category:`plates`,description:`Olympic 50 mm barbell collars in three types: a chrome spring clip (4.8 mm wire, ~3-turn coil, crossing loop + hook handles), a lever cam-lock clamp in a commercial style (nylon-resin body 89 x 95 mm, 50 mm along the bar, red elastomer liner, hinge barrel, cam lever with thumb tab and latch, pin heads) and a 2.5 kg competition collar (knurled band with a rubber face seal, octagonal head, blank printed ring, side spanner lever with a knurled grip). No brand text. Loads onto every Olympic sleeve through plate-loading.js (addCollar / loadPlates option collar): it clamps on the sleeve outside the last plate.`,dims_m:{width:.089,depth:.05,height:.095},materials:[`chrome steel wire`,`nylon resin + elastomer`,`machined steel + rubber`],options:{type:`leverClamp`,set:`off`,open:!1,detail:`high`},finishSlots:{wire:{label:`Spring wire`,types:[`chrome`,`zinc`,`blackZinc`,`bareSteel`,`ceramicCoat`,`brass`],default:{type:`chrome`,color:`#e4e6e8`}},body:{label:`Clamp body (nylon)`,types:[`uhmw`,`rubber`,`powderCoat`],default:{type:`uhmw`,color:`#151617`,roughness:.55}},liner:{label:`Clamp liner (elastomer)`,types:[`rubber`],default:{type:`rubber`,color:`#b3232a`}},latch:{label:`Latch tab`,types:[`uhmw`,`paint`,`powderCoat`],default:{type:`uhmw`,color:`#c8202a`}},hardware:{label:`Pins`,types:[`zinc`,`blackZinc`,`bareSteel`,`chrome`,`brass`],default:{type:`zinc`,color:`#c9d0d6`}},metal:{label:`Collar body (steel)`,types:[`bareSteel`,`chrome`,`zinc`,`blackZinc`,`ceramicCoat`,`powderCoat`,`brass`],default:{type:`bareSteel`,color:`#c2c4c6`}},ring:{label:`Face ring`,types:[`paint`,`powderCoat`,`ceramicCoat`,`bareSteel`],default:{type:`paint`,color:`#1c2a47`}},seal:{label:`Rubber seal`,types:[`rubber`],default:{type:`rubber`,color:`#161718`}}},presetFinish:{"Stealth Black":{wire:{type:`blackZinc`,color:`#2d2e31`},body:{type:`uhmw`,color:`#141414`},liner:{type:`rubber`,color:`#2a2b2d`},latch:{type:`uhmw`,color:`#1b1c1e`},hardware:{type:`blackZinc`,color:`#2d2e31`},metal:{type:`blackZinc`,color:`#2d2e31`},ring:{type:`paint`,color:`#17181a`},seal:{type:`rubber`,color:`#161718`}},"Platinum / Navy":{wire:{type:`ceramicCoat`,color:`#1b3a73`},body:{type:`uhmw`,color:`#1b3a73`},liner:{type:`rubber`,color:`#6c6f73`},latch:{type:`uhmw`,color:`#e8e8e4`},hardware:{type:`chrome`,color:`#e4e6e8`},metal:{type:`chrome`,color:`#e4e6e8`},ring:{type:`paint`,color:`#1b3a73`},seal:{type:`rubber`,color:`#161718`}},"Platinum / Black":{wire:{type:`zinc`,color:`#c9d0d6`,roughness:.4},body:{type:`powderCoat`,color:`#7d7c79`,metalness:.35},liner:{type:`rubber`,color:`#161718`},latch:{type:`uhmw`,color:`#141414`},hardware:{type:`blackZinc`,color:`#2d2e31`},metal:{type:`powderCoat`,color:`#7d7c79`,metalness:.35},ring:{type:`paint`,color:`#17181a`},seal:{type:`rubber`,color:`#161718`}},"Red / Black":{wire:{type:`ceramicCoat`,color:`#a8141b`},body:{type:`uhmw`,color:`#141414`},liner:{type:`rubber`,color:`#b3232a`},latch:{type:`uhmw`,color:`#c8202a`},hardware:{type:`blackZinc`,color:`#2d2e31`},metal:{type:`blackZinc`,color:`#2d2e31`},ring:{type:`paint`,color:`#a8141b`},seal:{type:`rubber`,color:`#161718`}},"White / Grey":{wire:{type:`ceramicCoat`,color:`#8f939a`},body:{type:`uhmw`,color:`#f2f0ea`},liner:{type:`rubber`,color:`#6c6f73`},latch:{type:`uhmw`,color:`#6c6f73`},hardware:{type:`zinc`,color:`#c9d0d6`},metal:{type:`ceramicCoat`,color:`#8f939a`},ring:{type:`paint`,color:`#6c6f73`},seal:{type:`rubber`,color:`#2a2b2d`}},"Raw Steel":{wire:{type:`bareSteel`,color:`#a9abad`},body:{type:`powderCoat`,color:`#3a3d41`},liner:{type:`rubber`,color:`#6b4a30`},latch:{type:`uhmw`,color:`#8f9195`},hardware:{type:`bareSteel`,color:`#a9abad`},metal:{type:`bareSteel`,color:`#a9abad`},ring:{type:`bareSteel`,color:`#8f9195`},seal:{type:`rubber`,color:`#161718`}},Competition:{wire:{type:`chrome`,color:`#e4e6e8`},body:{type:`uhmw`,color:`#141414`},liner:{type:`rubber`,color:`#b3232a`},latch:{type:`uhmw`,color:`#c8202a`},hardware:{type:`chrome`,color:`#e4e6e8`},metal:{type:`chrome`,color:`#e4e6e8`},ring:{type:`paint`,color:`#1d4f9c`},seal:{type:`rubber`,color:`#161718`}}},controls:[{key:`type`,label:`Type`,type:`select`,values:[`leverClamp`,`spring`,`competition`],labels:[`Lever clamp`,`Spring clip`,`Competition 2.5 kg`],default:`leverClamp`},{key:`set`,label:`Set`,type:`select`,values:[`off`,`pair`,`trio`,`bar`],labels:[`Single`,`Pair`,`All three types`,`On a loaded bar`],default:`off`},{key:`open`,label:`Lever open (clamp)`,type:`bool`,default:!1},{key:`detail`,label:`Detail`,type:`select`,values:[`high`,`low`,`far`],labels:[`High`,`Low`,`Far (bulk)`],default:`high`}],licence:`MIT`,views:{"ref-3q":{dir:[-.8,.35,1],margin:1.15},"face-on":{dir:[0,.05,1],margin:1.15},side:{dir:[1,.15,.05],margin:1.15},macro:{dir:[-.6,.6,1],margin:.75},"bar-collar":{target:[.9,.23,0],dir:[.75,.3,1],distance:.55}}},G=.001,dp={high:{seg:96,wireStep:1.2*G,wireRadial:12,knurl:!0},low:{seg:48,wireStep:2.5*G,wireRadial:8,knurl:!0},far:{seg:24,wireStep:5*G,wireRadial:5,knurl:!1}},fp=4.8*G,K={rc:.0274,turns:2.861,pitch:4.95*G,exitA:-65*Math.PI/180};K.width=fp+K.turns*K.pitch;var pp={spring:{type:`spring`,label:`Spring clip`,width:K.width,bore:2*(K.rc-fp/2),massKg:.05,bands:[[0,K.width,25*G,K.rc+fp/2],[0,K.width,K.rc+fp/2,105*G]],source:`ESTIMATED (spring collars; no published dimensions)`},leverClamp:{type:`leverClamp`,label:`Lever clamp (lever-clamp)`,width:50*G,bore:50.2*G,massKg:.227,bands:[[0,50*G,25.1*G,44.5*G],[0,50*G,44.5*G,62*G]],source:`SOURCE 95 x 89 x 50 mm, 1 lb / pair (published lever clamp); section ESTIMATED`},competition:{type:`competition`,label:`Competition collar 2.5 kg`,width:40*G,bore:50.2*G,massKg:2.5,bands:[[0,40*G,25.1*G,50*G],[0,46*G,50*G,73*G]],source:`SOURCE 50 mm bore, 40 mm wide, 2.5 kg (competition collar); body ~92 mm ESTIMATED`}};for(let e of Object.values(pp))Object.freeze(e);function mp(e=`spring`){let t=String(e).toLowerCase().replace(/[^a-z]/g,``),n=t.startsWith(`spring`)?`spring`:t.startsWith(`lever`)?`leverClamp`:t.startsWith(`comp`)?`competition`:null;return n?pp[n]:null}var hp=(e,t,n)=>new S(e,t,n);function gp(e,t,n=4){let r=new ln,i=e.length;for(let a=0;a<i;a++){let o=new p(...e[a]),s=new p(...e[(a-1+i)%i]),c=new p(...e[(a+1)%i]),l=Array.isArray(t)?t[a]:t,u=s.sub(o).normalize(),d=c.sub(o).normalize(),f=Math.acos(h.clamp(u.dot(d),-1,1)),m=l/Math.tan(f/2),g=o.clone().addScaledVector(u,m),_=o.clone().addScaledVector(u.clone().add(d).normalize(),l/Math.sin(f/2)),v=Math.atan2(g.y-_.y,g.x-_.x),y=o.clone().addScaledVector(d,m),b=Math.atan2(y.y-_.y,y.x-_.x)-v;for(;b>Math.PI;)b-=2*Math.PI;for(;b<-Math.PI;)b+=2*Math.PI;a===0?r.moveTo(g.x,g.y):r.lineTo(g.x,g.y);for(let e=1;e<=n;e++)r.lineTo(_.x+l*Math.cos(v+b*e/n),_.y+l*Math.sin(v+b*e/n))}return r.closePath(),r}function _p(e,t,n,r,i=48){let a=uu(e,{thickness:n-t,bevel:r,bevelSegments:3,curveSegments:i,creaseAngle:40});return a.translate(0,0,(t+n)/2),a}var em=(e,t,n={})=>ou(fu(e,{segments:t,closed:n.closed??!0,creaseAngle:n.crease??35}),`z`);function tm(e,t,n,r,i,a,o=0){let s=[[0,r]];if(o>0){for(let e=0;e<=3;e++)s.push([n-o+o*Math.sin(e/3*Math.PI/2),r+o-o*Math.cos(e/3*Math.PI/2)]);for(let e=0;e<=3;e++)s.push([n-o+o*Math.cos(e/3*Math.PI/2),i-o+o*Math.sin(e/3*Math.PI/2)])}else s.push([n,r],[n,i]);return s.push([0,i]),ou(fu(s,{segments:a,creaseAngle:50}),`z`).translate(e,t,0)}function nm(e,t,n,r,i,a,o=+G){return du({width:t-e,height:r-n,depth:a-i,radius:o,segments:3}).translate((e+t)/2,(n+r)/2,(i+a)/2)}var rm=class extends pe{constructor(e){super(),this.pts=e,this.cum=[0];for(let t=1;t<e.length;t++)this.cum.push(this.cum[t-1]+e[t].distanceTo(e[t-1]));this.len=this.cum[this.cum.length-1]}getPoint(e,t=new S){let n=h.clamp(e,0,1)*this.len,r=0,i=this.cum.length-1;for(;i-r>1;){let e=r+i>>1;this.cum[e]<=n?r=e:i=e}let a=(n-this.cum[r])/Math.max(1e-12,this.cum[i]-this.cum[r]);return t.copy(this.pts[r]).lerp(this.pts[i],a)}};function im(e,t=2){let n=e;for(let e=0;e<t;e++)n=n.map((e,t)=>t===0||t===n.length-1?e.clone():e.clone().multiplyScalar(.5).addScaledVector(n[t-1],.25).addScaledVector(n[t+1],.25));return n}var am={W:50*G,rLiner:25.1*G,rHole:28*G,outline:[[-28,-40],[28,-40],[44.5,-22],[44.5,22],[32,40],[-32,40],[-44.5,22],[-44.5,-22]].map(([e,t])=>[e*G,t*G]),knuckle:{x:26*G,y:42*G,r:7.5*G}},om={W:40*G,rBore:26.6*G,rBand:42.3*G,zHead:22.2*G,apothem:46*G,grip:{x:64*G,r:8.4*G,z0:2*G,z1:46*G}},sm=new Map;function cm(e=`spring`,t=`high`,n=!1){let r=mp(e)??pp.spring,i=dp[t]?t:`high`,a=`${r.type}|${i}|${n&&r.type===`leverClamp`?`open`:`shut`}`;if(sm.has(a))return sm.get(a);let o=dp[i],s=r.type===`spring`?function(e){let t=im(function(e){let{rc:t,turns:n,pitch:r,exitA:i}=K,a=fp/2,o=[],s=(t,n)=>{let r=Math.max(1,Math.ceil(t.distanceTo(n)/e));for(let e=1;e<=r;e++)o.push(t.clone().lerp(n,e/r))},c=(t,n,r,i)=>{let a=hp(-n.y,n.x,0).multiplyScalar(Math.sign(i)),s=t.clone().addScaledVector(a,r),c=Math.atan2(t.y-s.y,t.x-s.x),l=Math.max(4,Math.ceil(r*Math.abs(i)/e));for(let e=1;e<=l;e++){let n=c+i*e/l;o.push(hp(s.x+r*Math.cos(n),s.y+r*Math.sin(n),t.z))}let u=n.clone().applyAxisAngle(hp(0,0,1),i);return{p:o[o.length-1].clone(),d:u}},l=hp(t*Math.cos(i),t*Math.sin(i),a),u=hp(Math.sin(i),-Math.cos(i),0),d=[];{let e=o.length,t=l.clone().addScaledVector(u,66*G);o.push(l.clone()),s(l,t);let n=c(t,u,3.6*G,Math.PI*1.08),r=n.p.clone().addScaledVector(n.d,26*G).addScaledVector(hp(-u.y,u.x,0),3.2*G);s(n.p,r),d.push(...o.splice(e).reverse())}let f=[],p=2*Math.PI*n,m=Math.ceil(t*p/e);for(let e=0;e<=m;e++){let o=i+p*e/m;f.push(hp(t*Math.cos(o),t*Math.sin(o),a+r*n*(e/m)))}let h=i+p,g=hp(t*Math.cos(h),t*Math.sin(h),K.width-a),_=hp(-Math.sin(h),Math.cos(h),0),v=[];{let e=o.length,t=g.clone().addScaledVector(_,62*G);s(g,t);let n=c(t,_,3.2*G,-Math.PI);s(n.p,n.p.clone().addScaledVector(n.d,11*G)),v.push(...o.splice(e))}return[...d.slice(0,-1),...f,...v]}(e.wireStep)),n=new rm(t);return[{slot:`wire`,geo:pu([new hn(n,t.length-1,fp/2,e.wireRadial,!1),...[t[0],t[t.length-1]].map(t=>new fn(fp/2,e.wireRadial,Math.max(3,e.wireRadial>>1)).translate(t.x,t.y,t.z))],`spring-wire`)}]}(o):r.type===`leverClamp`?function(e,t){let{W:n,rHole:r,rLiner:i,knuckle:a}=am,o=e.seg,s=1.5*G,c=n-1.5*G,l=gp(am.outline,5*G,4);l.holes.push(cu(r));let u=[_p(l,s,c,1.6*G,o),tm(-a.x,a.y,a.r,3*G,n-3*G,Math.max(16,o/3),.8*G),tm(a.x,a.y,a.r,3*G,12*G,Math.max(16,o/3),.8*G),tm(a.x,a.y,a.r,n-12*G,n-3*G,Math.max(16,o/3),.8*G),nm(-20*G,18*G,38.5*G,41.5*G,6*G,n-6*G,1.2*G)],d=pu([tm(0,0,8.4*G,12.4*G,n-12.4*G,Math.max(16,o/3),.6*G),nm(-70*G,3*G,7.5*G,13.5*G,8*G,n-8*G,2*G),nm(-78*G,-64*G,8.5*G,12.5*G,4*G,n-4*G,1.6*G),nm(-60*G,-6*G,5.5*G,8*G,12*G,n-12*G,.8*G)],`leverClamp-lever`);d.rotateZ(-(t?110:0)*Math.PI/180),d.translate(a.x,a.y,0);let f=pu([...u,d],`leverClamp-body`),p=em([[i+1.1*G,.8*G],[r+.5*G,.8*G],[r+.5*G,n-.8*G],[i+1.1*G,n-.8*G],[i,n-2.6*G],[i,2.6*G]],o),m=nm(-50.5*G,-42.5*G,22*G,36*G,17*G,33*G,1.5*G),h=[],g=Math.max(10,o/6);for(let[e,t,r,i]of[[-a.x,a.y,3*G,n-3*G],[a.x,a.y,3*G,n-3*G],[-30*G,-26*G,s,c],[30*G,-26*G,s,c]])h.push(tm(e,t,2.8*G,i-.3*G,i+1.1*G,g,.6*G)),h.push(tm(e,t,2.8*G,r-1.1*G,r+.3*G,g,.6*G));return[{slot:`body`,geo:f},{slot:`liner`,geo:p,family:`turned`},{slot:`latch`,geo:m},{slot:`hardware`,geo:pu(h,`leverClamp-pins`),family:`turned`}]}(o,n):function(e){let{W:t,rBore:n,rBand:r,zHead:i,apothem:a,grip:o}=om,s=e.seg,c=.6*G,l=em([[n+c,1.2*G],[r-c,1.2*G],[r,.0018],[r,i+.6*G],[n,i+.6*G],[n,.0018]],s),u=a/Math.cos(Math.PI/8),d=gp(Array.from({length:8},(e,t)=>{let n=Math.PI/8+t/8*Math.PI*2;return[u*Math.cos(n),u*Math.sin(n)]}),7*G,3);d.holes.push(cu(n));let f=[_p(d,i,t-.2*G,1.6*G,s)],p=31*G,m=ou(fu([[0,a-2*G],[6.2*G,a-2*G],[6.2*G,o.x-2*G],[0,o.x-2*G]],{segments:20,creaseAngle:50}),`x`);m.translate(0,0,p),f.push(m),f.push(new fn(7.4*G,20,12).translate(o.x,0,p)),f.push(tm(o.x,0,o.r,o.z0,o.z1,24,2.6*G));let h=[{slot:`metal`,geo:l,family:`turned`},{slot:`metal`,geo:pu(f,`competition-head`)}];if(e.knurl){let e=(e,t,n)=>em([[e,t],[e,n]],s,{closed:!1});h.push({slot:`metal`,geo:e(r+.25*G,3*G,i-1.8*G),family:`knurl`,params:{radius:r+.25*G,axis:[0,0,1],origin:[0,0,0],pitch:.0016}});let t=e(o.r+.2*G,o.z0+4*G,o.z1-4*G);t.translate(o.x,0,0),h.push({slot:`metal`,geo:t,family:`knurl`,params:{radius:o.r+.2*G,axis:[0,0,1],origin:[o.x,0,0],pitch:.0012}})}h.push({slot:`ring`,geo:em([[30.5*G,t-.5*G],[38.5*G,t-.5*G],[38.5*G,t],[30.5*G,t]],s)});let g=em([[31*G,0],[39*G,0],[39*G,1.6*G],[31*G,1.6*G]],s),_=em([[25.1*G,3.5*G],[n+.3*G,3*G],[n+.3*G,t-3*G],[25.1*G,t-3.5*G]],s);return h.push({slot:`seal`,geo:pu([g,_],`competition-rubber`),family:`turned`}),h}(o);for(let e of s)e.geo.computeBoundingBox(),e.geo.computeBoundingSphere();let c={spec:r,detail:i,parts:s,tris:s.reduce((e,t)=>e+(t.geo.index?t.geo.index.count:t.geo.attributes.position.count)/3,0)};return sm.set(a,c),c}function lm(e=`spring`,t={}){let n=cm(e,t.detail,t.open),r=new he;return r.name=`collar-${n.spec.type}`,n.parts.forEach((e,t)=>{let i=new _(e.geo);i.name=`${n.spec.type}-${e.slot}-${t}`,ol(i,e.slot,{family:e.family,seed:t,params:e.params??(e.family===`turned`?{axis:[0,0,1],origin:[0,0,0]}:void 0)}),r.add(i)}),r.userData.collar={type:n.spec.type,spec:n.spec,detail:n.detail,tris:n.tris,draws:n.parts.length},t.own===!1?r:(r.userData.finishFollow=e=>t.finish!=null&&t.finish!==``?null:e?gl(r,e):_l(r),hl(r,up,t.finish))}var um=[{id:`three-quarter`,label:`3/4`},{id:`side`,label:`End-On`},{id:`front`,label:`Front`},{id:`top`,label:`Top`}],dm=[{id:`boutique`,label:`Boutique`},{id:`concrete`,label:`Concrete`},{id:`garage`,label:`Garage`},{id:`comp`,label:`Comp`}],fm=[{id:`bayer-8`,label:`Bayer 8`},{id:`bayer-4`,label:`Bayer 4`},{id:`clean`,label:`Clean 3D`},{id:`ink-1bit`,label:`1-Bit`}],pm={boutique:{id:`boutique`,label:`Boutique`,bg:`#f2eee6`,fog:`#ece7dc`,hemiSky:`#fffdf8`,hemiGround:`#32383e`,hemiInt:1.24,keyColor:`#fff8ec`,keyInt:2.35,rimColor:`#c4dced`,rimInt:1,rackLeft:`#c9624f`,rackRight:`#365fa8`,laneLine:`#d8b44a`,rail:`#2b3238`},concrete:{id:`concrete`,label:`Concrete`,bg:`#d7dad9`,fog:`#cfd2d1`,hemiSky:`#f4f7f8`,hemiGround:`#2f3337`,hemiInt:1.22,keyColor:`#f8fafc`,keyInt:2.25,rimColor:`#aebec9`,rimInt:.95,rackLeft:`#464d54`,rackRight:`#3c4248`,laneLine:`#c7ccd0`,rail:`#22262a`},garage:{id:`garage`,label:`Garage`,bg:`#2c3034`,fog:`#26292d`,hemiSky:`#d9c8ab`,hemiGround:`#1a1d20`,hemiInt:.85,keyColor:`#ffdfb0`,keyInt:2.65,rimColor:`#7ea1c4`,rimInt:.72,rackLeft:`#8f302c`,rackRight:`#24292e`,laneLine:`#8b8372`,rail:`#1c2024`},comp:{id:`comp`,label:`Comp`,bg:`#1c2d4a`,fog:`#182740`,hemiSky:`#edf3fc`,hemiGround:`#242d3a`,hemiInt:1.18,keyColor:`#fffcf2`,keyInt:2.45,rimColor:`#9ac1f0`,rimInt:1.05,rackLeft:`#b6312d`,rackRight:`#244682`,laneLine:`#e6c24c`,rail:`#1b222c`}};function mm(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var hm=class{container;renderer;scene;camera;dither;barbellGroup;collarMesh;plateMeshes=new Map;stampTextures=new Map;hubTex;sleeveRibTex;shaftKnurlTex;chalkPool=[];chalkGeo=new A(.015,.015,.015);chalkMat=new Y({color:`#f6f6f2`,transparent:!0,opacity:.8});tetherLine;targetGhost;barKg=20;currentSkin=`boutique`;currentCamera=`three-quarter`;currentStyle=`bayer-8`;envGroup=null;envTextures=[];hemiLight;keyLight;rimLight;shakeAmp=0;barWhipY=0;barWhipVel=0;baseCamPos=new S;baseCamLook=new S;dragPlane=new ct(new S(0,0,1),0);raycaster=new re;ndc=new p;constructor(e){this.container=e,this.renderer=new dt({antialias:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(1),this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=2,this.renderer.domElement.style.width=`100%`,this.renderer.domElement.style.height=`100%`,this.renderer.domElement.style.display=`block`,this.renderer.domElement.style.imageRendering=`pixelated`,e.appendChild(this.renderer.domElement),this.scene=new sn,this.scene.background=new j(`#f2efe8`),this.scene.fog=new x(`#ece8de`,4.2,9.5),this.camera=new st(32,1,.05,20),this.hemiLight=new b(`#fffdf8`,`#333b42`,1.24),this.scene.add(this.hemiLight),this.keyLight=new f(`#fff8eb`,2.35),this.keyLight.position.set(1.65,2.7,1.9),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(1024,1024),this.keyLight.shadow.camera.near=.5,this.keyLight.shadow.camera.far=8,this.keyLight.shadow.camera.left=-1.8,this.keyLight.shadow.camera.right=1.8,this.keyLight.shadow.camera.top=1.8,this.keyLight.shadow.camera.bottom=-1.8,this.keyLight.shadow.bias=-5e-4,this.scene.add(this.keyLight),this.rimLight=new f(`#c4dced`,1),this.rimLight.position.set(-1.7,1.4,-.8),this.scene.add(this.rimLight),this.hubTex=function(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,256,256);n.addColorStop(0,`#c6d0d8`),n.addColorStop(.26,`#f2f6f9`),n.addColorStop(.46,`#8d97a0`),n.addColorStop(.58,`#667079`),n.addColorStop(.76,`#dfe6ec`),n.addColorStop(1,`#a0aab4`),t.fillStyle=n,t.fillRect(0,0,256,256);for(let e=34;e<126;e+=5)t.strokeStyle=e%10==0?`rgba(255,255,255,0.24)`:`rgba(24,30,36,0.09)`,t.lineWidth=1.4,t.beginPath(),t.arc(128,128,e,0,Math.PI*2),t.stroke();t.strokeStyle=`#4e565e`,t.lineWidth=6,t.beginPath(),t.arc(128,128,122,0,Math.PI*2),t.stroke();for(let e=0;e<6;e+=1){let n=e/6*Math.PI*2+.2,r=128+Math.cos(n)*86,i=128+Math.sin(n)*86;t.fillStyle=`#383f45`,t.beginPath(),t.arc(r,i,10.5,0,Math.PI*2),t.fill(),t.fillStyle=`#bec7ce`,t.beginPath(),t.arc(r-1.5,i-1.5,6.4,0,Math.PI*2),t.fill(),t.fillStyle=`#464e55`,t.beginPath(),t.arc(r+.8,i+.8,3.3,0,Math.PI*2),t.fill()}let r=new it(e);return r.colorSpace=E,r}(),this.sleeveRibTex=function(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,128);n.addColorStop(0,`#626c75`),n.addColorStop(.16,`#f6f9fc`),n.addColorStop(.28,`#e3e9ee`),n.addColorStop(.46,`#909aa3`),n.addColorStop(.65,`#464f57`),n.addColorStop(.84,`#b8c3cb`),n.addColorStop(1,`#5a636c`),t.fillStyle=n,t.fillRect(0,0,128,128);for(let e=0;e<128;e+=6)t.fillStyle=`rgba(22, 28, 34, 0.24)`,t.fillRect(e,0,2,128),t.fillStyle=`rgba(255, 255, 255, 0.20)`,t.fillRect(e+2,0,1.5,128);let r=new it(e);return r.wrapS=w,r.wrapT=w,r.repeat.set(6,1),r.colorSpace=E,r}(),this.shaftKnurlTex=function(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,128);n.addColorStop(0,`#4c545b`),n.addColorStop(.2,`#dde4e9`),n.addColorStop(.48,`#8d969e`),n.addColorStop(.75,`#3b4248`),n.addColorStop(1,`#78828a`),t.fillStyle=n,t.fillRect(0,0,128,128),t.strokeStyle=`rgba(18, 22, 26, 0.56)`,t.lineWidth=2;for(let e=-128;e<256;e+=8)t.beginPath(),t.moveTo(e,0),t.lineTo(e+128,128),t.stroke(),t.beginPath(),t.moveTo(e+128,0),t.lineTo(e,128),t.stroke();let r=new it(e);return r.wrapS=w,r.wrapT=w,r.repeat.set(14,1),r.colorSpace=E,r}(),this.buildPlatformEnvironment(`boutique`),this.buildBarbell(20),this.collarMesh=lm(`competition`,{detail:`high`}),this.collarMesh.visible=!1,this.scene.add(this.collarMesh);let t=new ae().setFromPoints([new S,new S]),n=new ut({color:`#121518`,dashSize:.018,gapSize:.014,transparent:!0,opacity:.78});this.tetherLine=new te(t,n),this.tetherLine.visible=!1,this.scene.add(this.tetherLine),this.targetGhost=new _(new en(.036,.049,28),new Y({color:`#f2c12e`,side:2,transparent:!0,opacity:0})),this.targetGhost.rotation.y=Math.PI/2,this.scene.add(this.targetGhost),this.dither=new fi(this.renderer,this.scene,this.camera,{enabled:!0,mode:`color`,matrixSize:8,pixelSize:2,levels:7,contrast:1.05,brightness:.02,edgeBoost:.14,scanlines:0,invert:!1}),this.resize()}buildPlatformEnvironment(e){this.envGroup&&this.scene.remove(this.envGroup);for(let e of this.envTextures)e.dispose();this.envTextures=[];let t=pm[e];this.currentSkin=e,this.scene.background=new j(t.bg),this.scene.fog=new x(t.fog,4.2,9.8),this.hemiLight.color.set(t.hemiSky),this.hemiLight.groundColor.set(t.hemiGround),this.hemiLight.intensity=t.hemiInt,this.keyLight.color.set(t.keyColor),this.keyLight.intensity=t.keyInt,this.rimLight.color.set(t.rimColor),this.rimLight.intensity=t.rimInt;let n=new he,r=function(e){let t=document.createElement(`canvas`);t.width=512,t.height=512;let n=t.getContext(`2d`),r=mm(9001+e.charCodeAt(0)*31);if(e===`boutique`){let e=n.createLinearGradient(0,0,0,512);e.addColorStop(0,`#f4f0e8`),e.addColorStop(.66,`#ede9df`),e.addColorStop(1,`#ddd8cc`),n.fillStyle=e,n.fillRect(0,0,512,512),n.fillStyle=`#d0dfd7`,n.fillRect(0,408,512,104),n.fillStyle=`#335eb5`,n.fillRect(0,438,512,13),n.fillStyle=`#cf6652`,n.fillRect(0,457,512,10),n.fillStyle=`#d9b546`,n.fillRect(0,473,512,7)}else if(e===`concrete`){let e=n.createLinearGradient(0,0,0,512);e.addColorStop(0,`#dee1e0`),e.addColorStop(1,`#c2c7c7`),n.fillStyle=e,n.fillRect(0,0,512,512),n.strokeStyle=`rgba(72, 78, 84, 0.22)`,n.lineWidth=2;for(let e=128;e<512;e+=128)n.beginPath(),n.moveTo(e,0),n.lineTo(e,512),n.stroke();n.beginPath(),n.moveTo(0,286.72),n.lineTo(512,286.72),n.stroke(),n.fillStyle=`rgba(60, 66, 72, 0.28)`;for(let e=32;e<512;e+=128)for(let t of[174.08,368.64])n.beginPath(),n.arc(e,t,4,0,Math.PI*2),n.arc(e+64,t,4,0,Math.PI*2),n.fill();for(let e=0;e<400;e+=1)n.fillStyle=r()>.5?`rgba(255,255,255,0.06)`:`rgba(60,65,70,0.05)`,n.fillRect(r()*512,r()*512,14+r()*24,6+r()*14);n.fillStyle=`#4a5258`,n.fillRect(0,458,512,6)}else if(e===`garage`){n.fillStyle=`#2d3236`,n.fillRect(0,0,512,512);for(let e=0;e<16;e+=1){let t=e%2==0?0:-32;for(let i=t;i<576;i+=64){let t=Math.floor((r()-.5)*14);n.fillStyle=`rgb(${48+t}, ${52+t}, ${56+t})`,n.fillRect(i+2,e*32+2,60,28)}}n.fillStyle=`#8d362d`,n.fillRect(0,444,512,12),n.fillStyle=`#5c5850`,n.fillRect(0,462,512,4)}else{let e=n.createLinearGradient(0,0,0,512);e.addColorStop(0,`#1e3357`),e.addColorStop(.75,`#192a47`),e.addColorStop(1,`#14223a`),n.fillStyle=e,n.fillRect(0,0,512,512),n.fillStyle=`rgba(255,255,255,0.035)`;for(let e=0;e<512;e+=64)n.fillRect(e,0,28,512);n.fillStyle=`#edece6`,n.fillRect(0,414,512,98),n.fillStyle=`#c22926`,n.fillRect(0,414,512,14),n.fillStyle=`#e5be42`,n.fillRect(0,432,512,8)}let i=new it(t);return i.colorSpace=E,i}(e),i=function(e){let t=document.createElement(`canvas`);t.width=256,t.height=64;let n=t.getContext(`2d`);n.fillStyle=e===`garage`?`#121517`:`#182026`,n.fillRect(0,0,256,64);for(let t=0;t<2;t+=1){let r=t===1?-32:0;for(let i=r;i<280;i+=64){let r=58+(t*19+Math.abs(i))%18;n.fillStyle=e===`garage`?`rgb(${r-10}, ${r-10}, ${r-8})`:e===`comp`?`rgb(${r-12}, ${r-2}, ${r+18})`:`rgb(${r+4}, ${r+16}, ${r+22})`,n.fillRect(i+2,t*32+2,60,28),n.fillStyle=`rgba(220, 236, 240, 0.2)`,n.fillRect(i+2,t*32+2,60,4),n.fillStyle=`rgba(12, 18, 22, 0.34)`,n.fillRect(i+2,t*32+26,60,4)}}let r=new it(t);return r.wrapS=w,r.wrapT=_e,r.repeat.set(9,1),r.magFilter=nt,r.minFilter=d,r.colorSpace=E,r}(e),a=function(e){let t=document.createElement(`canvas`);t.width=256,t.height=256;let n=t.getContext(`2d`),r=mm(20261231+e.length*17);n.fillStyle=e===`comp`?`#212a38`:e===`garage`?`#1c1f22`:`#23272b`,n.fillRect(0,0,256,256);let i=e===`comp`?[`#242e3d`,`#1f2835`,`#222c3a`,`#263040`]:e===`garage`?[`#1e2124`,`#1a1d20`,`#1d2023`,`#202327`]:[`#252a2e`,`#202428`,`#22262a`,`#272c31`];for(let e=0;e<2;e+=1)for(let t=0;t<2;t+=1)n.fillStyle=i[e*2+t],n.fillRect(t*128+2,e*128+2,124,124);let a=[`#2e3338`,`#383e44`,`#464d54`,`#555d64`],o=e===`concrete`?[`#697178`,`#7d858c`,`#5a6269`]:e===`garage`?[`#524e48`,`#686259`,`#4c545b`]:e===`comp`?[`#394e73`,`#617087`,`#8c8364`]:[`#354f7a`,`#754642`,`#827347`,`#3a5948`,`#8d949b`],s=e===`garage`?1200:1550;for(let t=0;t<s;t+=1){let t=Math.floor(r()*256),i=Math.floor(r()*256),s=r()<.88?1.2:1.9;n.fillStyle=r()<(e===`boutique`?.19:.13)?o[Math.floor(r()*o.length)]:a[Math.floor(r()*a.length)],n.fillRect(t,i,s,s)}let c=e===`comp`?.14:.09;for(let e=0;e<4;e+=1){let e=r()*256,t=r()*256,i=18+r()*26,a=n.createRadialGradient(e,t,2,e,t,i);a.addColorStop(0,`rgba(232, 236, 240, ${c})`),a.addColorStop(1,`rgba(232, 236, 240, 0)`),n.fillStyle=a,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fill()}for(let e=0;e<=2;e+=1){let t=e*128;n.fillStyle=`#0f1215`,n.fillRect(0,Math.max(0,t-2),256,3.5),n.fillRect(Math.max(0,t-2),0,3.5,256),n.fillStyle=`rgba(255, 255, 255, 0.07)`,t<256&&(n.fillRect(0,t+2,256,1.2),n.fillRect(t+2,0,1.2,256))}let l=new it(t);return l.wrapS=w,l.wrapT=w,l.repeat.set(8,5),l.magFilter=nt,l.colorSpace=E,l}(e),o=function(e){let t=document.createElement(`canvas`);t.width=256,t.height=128;let n=t.getContext(`2d`),r=e===`concrete`?[`#cfc5b4`,`#c5baa7`,`#d8cfbe`,`#bbb09d`,`#cbc1b0`,`#c0b5a2`]:e===`garage`?[`#7a5c3c`,`#6e5234`,`#826342`,`#664b30`,`#745738`,`#6a4e32`]:e===`comp`?[`#ddb06e`,`#d3a461`,`#e4ba7a`,`#ca9a56`,`#d8a966`,`#cea05c`]:[`#d49e5c`,`#c88e4b`,`#dcab6d`,`#bf8541`,`#d09956`,`#c58b47`];for(let t=0;t<6;t+=1){let i=t*22;n.fillStyle=r[t%r.length],n.fillRect(0,i,256,21),n.fillStyle=e===`garage`?`rgba(255, 226, 180, 0.14)`:`rgba(255, 236, 198, 0.25)`,n.fillRect(0,i+2,256,3),n.fillStyle=e===`garage`?`rgba(20, 12, 6, 0.24)`:`rgba(84, 48, 16, 0.15)`;for(let e=0;e<4;e+=1)n.fillRect(0,i+7+e*4,256,1);n.fillStyle=e===`garage`?`#3d2c1b`:`#7b4f24`,n.fillRect(0,i+22-1,256,1)}let i=new it(t);return i.wrapS=w,i.wrapT=w,i.repeat.set(4,1.4),i.magFilter=nt,i.colorSpace=E,i}(e);this.envTextures.push(r,i,a,o);let s=new _(new lt(14,2.5),new Y({map:r}));s.position.set(.6,1.44,-1.25),n.add(s);let c=new _(new A(14,.24,.06),new ee({map:i}));c.position.set(.6,.12,-1.22),c.receiveShadow=!0,n.add(c);let l=new D({color:t.rackLeft,roughness:.56,metalness:.2}),u=new D({color:t.rackRight,roughness:.56,metalness:.2}),f=new D({color:`#2b3238`,roughness:.42,metalness:.55}),p=new _(new A(.085,2.2,.085),l);p.position.set(-.92,1.1,-.82),p.castShadow=!0,n.add(p);let m=new Y({color:`#15191d`});for(let e=.22;e<1.6;e+=.11){let t=new _(new O(.011,.011,.088,8),m);t.rotation.x=Math.PI/2,t.position.set(-.92,e,-.82),n.add(t)}let h=new _(new A(.11,.12,.14),f);h.position.set(-.92,.27,-.72),n.add(h);let g=new _(new A(.085,2.2,.085),u);g.position.set(2.15,1.1,-.98),n.add(g);let v=new _(new O(.022,.022,.22,12),f);v.rotation.z=Math.PI/2,v.position.set(2.04,.44,-.98),n.add(v);let y=new _(new lt(14,7),new D({map:a,roughness:.92,metalness:.02}));y.rotation.x=-Math.PI/2,y.position.set(.6,0,1.35),y.receiveShadow=!0,n.add(y);let b=new _(new A(1.55,.012,.96),new D({map:o,roughness:.6,metalness:.04}));b.position.set(-.08,.004,-.58),b.receiveShadow=!0,n.add(b);let S=new D({color:t.rail,roughness:.46,metalness:.48}),P=new _(new A(1.62,.016,.036),S);P.position.set(-.08,.006,-.09),P.receiveShadow=!0,n.add(P);let te=new _(new A(.038,.016,1),S);te.position.set(.71,.006,-.58),te.receiveShadow=!0,n.add(te);let ne=new _(new A(.11,.02,.11),S);ne.position.set(.675,.008,-.115),n.add(ne);let re=new Y({color:`#cfd8df`});for(let[e,t]of[[.65,-.095],[.695,-.135]]){let r=new _(new O(.008,.008,.024,6),re);r.position.set(e,.011,t),n.add(r)}let ie=new _(new lt(3.8,.024),new Y({color:t.laneLine}));ie.rotation.x=-Math.PI/2,ie.position.set(1.5,.003,-.09),n.add(ie),this.envGroup=n,this.scene.add(n)}buildBarbell(e){this.barKg=e,this.barbellGroup&&this.scene.remove(this.barbellGroup);let t=C(e),n=new he,r=N,i=new Y({map:this.shaftKnurlTex}),a=new Y({map:this.hubTex}),o=new Y({map:this.sleeveRibTex}),s=new Y({color:`#c98b3b`}),c=new Y({color:`#1b2025`}),l=new Y({map:function(e){let t=document.createElement(`canvas`);t.width=128,t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#aeb8c0`,n.fillRect(0,0,128,128),n.strokeStyle=`#3b434a`,n.lineWidth=8,n.beginPath(),n.arc(64,64,58,0,Math.PI*2),n.stroke(),n.fillStyle=e===20?`#1e5fe8`:`#eab308`,n.beginPath(),n.arc(64,64,48,0,Math.PI*2),n.fill(),n.strokeStyle=`#181d22`,n.lineWidth=5,n.beginPath(),n.arc(64,64,34,0,Math.PI*2),n.stroke(),n.fillStyle=`#dfe5ea`,n.beginPath(),n.arc(64,64,31,0,Math.PI*2),n.fill(),n.fillStyle=`#14171a`,n.font=`900 28px "Big Shoulders Display", system-ui, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(String(e),64,65);let r=new it(t);return r.colorSpace=E,r}(e)}),u=new _(new O(t.shaftRadius,t.shaftRadius,1.31,24),i);u.rotation.z=Math.PI/2,u.position.set(0,r,0),u.castShadow=!0,n.add(u);for(let e of[-.405,.405]){let i=new _(new O(t.shaftRadius+6e-4,t.shaftRadius+6e-4,.012,24),a);i.rotation.z=Math.PI/2,i.position.set(e,r,0),n.add(i)}for(let i of[1,-1]){let u=i*.655,d=new _(new O(.023,.023,.008,28),s);d.rotation.z=Math.PI/2,d.position.set(u-i*.004,r,0),n.add(d);let f=[new p(.014,-.016),new p(.036,-.016),new p(.042,-.011),new p(.042,.012),new p(.038,.016),new p(.025,.016)],m=new g(f,32);m.rotateZ(Math.PI/2);let h=new _(m,a);h.position.set(u+i*.014,r,0),h.castShadow=!0,n.add(h);let v=new _(new O(.0262,.0262,.005,28),c);v.rotation.z=Math.PI/2,v.position.set(i*(t.sleeveStart+.002),r,0),n.add(v);let y=new _(new O(t.sleeveRadius,t.sleeveRadius,t.sleeveLen,32),o);y.rotation.z=Math.PI/2,y.position.set(i*(t.sleeveStart+t.sleeveLen/2),r,0),y.castShadow=!0,y.receiveShadow=!0,n.add(y);let b=e===20?`#1e5fe8`:`#eab308`,x=new _(new O(t.sleeveRadius+9e-4,t.sleeveRadius+9e-4,.016,32),new Y({color:b}));x.rotation.z=Math.PI/2,x.position.set(i*(t.sleeveStart+.026),r,0),n.add(x);let S=i*t.sleeveEnd,P=new _(new mn(.0228,.0028,10,28),a);P.rotation.y=Math.PI/2,P.position.set(S,r,0),n.add(P);let ee=new _(new se(.023,28),l);ee.rotation.y=i===1?Math.PI/2:-Math.PI/2,ee.position.set(S+i*8e-4,r,0),n.add(ee)}this.barbellGroup=n,this.scene.add(this.barbellGroup)}createPlateVisual(e){let t=new he,n=pr[e],r=ei[e],i=ti[e],a=r.thickness/2;this.stampTextures.has(e)||this.stampTextures.set(e,function(e){let t=pr[e],n={25:`#e52d24`,20:`#1e5fe8`,15:`#f0b91e`,10:`#1fa356`,5:`#f3f2ec`,2.5:`#c61e2b`,1.25:`#b8c3cc`},r={25:`#9d1812`,20:`#123c9d`,15:`#b5840b`,10:`#126b37`,5:`#b6bcb8`,2.5:`#7c1018`,1.25:`#6d7882`},i=n[e],a=r[e],o=e===15||e===5||e===1.25?`#15181c`:`#f7f4ea`,s=document.createElement(`canvas`);s.width=256,s.height=256;let c=s.getContext(`2d`);c.clearRect(0,0,256,256),c.fillStyle=i,c.beginPath(),c.arc(128,128,126.72,0,Math.PI*2),c.fill(),c.strokeStyle=a,c.lineWidth=9,c.beginPath(),c.arc(128,128,122.368,0,Math.PI*2),c.stroke(),c.strokeStyle=`rgba(255,255,255,0.22)`,c.lineWidth=3,c.beginPath(),c.arc(128,128,112.64,0,Math.PI*2),c.stroke();let l=t.hubRatio*.5;c.strokeStyle=a,c.lineWidth=5,c.beginPath(),c.arc(128,128,256*l+3,0,Math.PI*2),c.stroke(),c.save(),c.globalCompositeOperation=`destination-out`,c.beginPath(),c.arc(128,128,256*l,0,Math.PI*2),c.fill(),c.restore(),c.fillStyle=o,c.textAlign=`center`,c.textBaseline=`middle`,c.font=t.label.length>=4?`900 50px "Big Shoulders Display", "DIN Alternate", system-ui, sans-serif`:`900 68px "Big Shoulders Display", "DIN Alternate", system-ui, sans-serif`;let u=256*(t.isBumper?.35:.33);c.fillText(t.label,128,128-u),c.save(),c.translate(128,128+u),c.rotate(Math.PI),c.fillText(t.label,0,0),c.restore(),(t.isBumper||e===5)&&(c.font=`900 32px "Big Shoulders Display", "DIN Alternate", system-ui, sans-serif`,c.save(),c.translate(128-u,128),c.rotate(-Math.PI/2),c.fillText(`KG`,0,0),c.restore(),c.save(),c.translate(128+u,128),c.rotate(Math.PI/2),c.fillText(`KG`,0,0),c.restore());let d=new it(s);return d.colorSpace=E,d.anisotropy=4,d}(e));let o=this.stampTextures.get(e);if(e>=2.5){let a=e>=5&&n.isBumper?`bumper`:`change`,o=lp([e],[new oe],{material:a,units:`kg`,detail:`high`,numbers:!1});o.rotation.y=Math.PI/2;let s=i/r.radius;o.scale.set(s,s,1),o.traverse(e=>{(e instanceof _||e instanceof P)&&(e.castShadow=!0,e.receiveShadow=!0)}),t.add(o)}else{let e=[new p(r.boreRadius-.009,-a),new p(i-.004,-a),new p(i,-a+.003),new p(i,a-.003),new p(i-.004,a),new p(r.boreRadius-.009,a)],n=new g(e,36);n.rotateZ(Math.PI/2);let o=new _(n,new D({color:`#b8c3cc`,roughness:.28,metalness:.72}));o.castShadow=!0,o.receiveShadow=!0,t.add(o)}let s=new en(.027,i*.985,44),c=new D({map:o,transparent:!0,roughness:n.isBumper?.56:.36,metalness:e===1.25?.42:.04,depthWrite:!0}),l=new _(s,c);l.rotation.y=Math.PI/2,l.position.x=a+.0032,t.add(l);let u=new _(s,c);if(u.rotation.y=-Math.PI/2,u.position.x=-a-.0032,t.add(u),n.isBumper){let e=new en(.027,i*n.hubRatio*1.01,40),r=new Y({map:this.hubTex,side:2}),o=new _(e,r);o.rotation.y=Math.PI/2,o.position.x=a+.0044,t.add(o);let s=new _(e,r);s.rotation.y=-Math.PI/2,s.position.x=-a-.0044,t.add(s)}let d=new _(new O(i+.0014,i+.0014,r.thickness*.94,44,1,!0),new D({color:{25:`#e52d24`,20:`#1e5fe8`,15:`#f0b91e`,10:`#1fa356`,5:`#f3f2ec`,2.5:`#c61e2b`,1.25:`#b8c3cc`}[e],roughness:.46,metalness:e===1.25?.55:.04,side:2}));return d.rotation.z=Math.PI/2,t.add(d),t.userData.plateKg=e,t}syncPhysics(e,t){this.barWhipVel+=(-160*this.barWhipY-14*this.barWhipVel)*t,this.barWhipY+=this.barWhipVel*t,this.barbellGroup.position.y=this.barWhipY,this.shakeAmp=Math.max(0,this.shakeAmp-t*.045);let n=(Math.random()-.5)*this.shakeAmp,r=(Math.random()-.5)*this.shakeAmp;if(this.camera.position.set(this.baseCamPos.x+n,this.baseCamPos.y+r,this.baseCamPos.z),this.opening&&!this.reducedMotion.matches){let e=performance.now()-this.openingStarted,t=Math.max(0,1-e/650)**3;this.camera.position.lerp(this.baseCamLook,t*.18)}this.camera.lookAt(this.baseCamLook),this.nudgeTimer=Math.max(0,this.nudgeTimer-t);let i=new Set;for(let t of e.plates){i.add(t.id);let e=this.plateMeshes.get(t.id);e||(e=this.createPlateVisual(t.kg),e.userData.plateId=t.id,this.scene.add(e),this.plateMeshes.set(t.id,e));let n=t.body.position,r=t.body.quaternion,a=0;if(this.nudgeId===t.id&&this.nudgeTimer>0&&!this.reducedMotion.matches){let e=this.nudgeTimer/.28;a=Math.sin(e*Math.PI*5)*e*.011}e.position.set(n.x+a,n.y+(t.onSleeve?this.barWhipY:0),n.z),e.quaternion.set(r.x,r.y,r.z,r.w)}for(let[e,t]of this.plateMeshes.entries())i.has(e)||(this.scene.remove(t),this.plateMeshes.delete(e));let a=e.getOutermostLoaded();e.collarLocked&&a?(this.collarMesh.visible=!0,this.collarMesh.position.set(a.body.position.x+a.thickness/2+.025,N+this.barWhipY,0),this.collarMesh.rotation.z=Math.PI/2):this.collarMesh.visible=!1;let o=C(e.barKg);if(this.targetGhost.position.set(o.sleeveEnd+.008,N+this.barWhipY,0),e.grab&&!this.opening){let t=e.plates.find(t=>t.id===e.grab.plateId);if(t){let n=this.tetherLine.geometry.attributes.position;n.setXYZ(0,e.grab.targetX,e.grab.targetY,e.grab.targetZ+.04),n.setXYZ(1,t.body.position.x,t.body.position.y,t.body.position.z+.04),n.needsUpdate=!0,this.tetherLine.computeLineDistances(),this.tetherLine.visible=!0;let r=Math.hypot(t.body.position.x-o.sleeveEnd,t.body.position.y-N),i=this.targetGhost.material;i.opacity=r<.36?Math.min(.92,(.36-r)*3.2):.1}}else this.tetherLine.visible=!1,this.targetGhost.material.opacity=0;for(let e=this.chalkPool.length-1;e>=0;--e){let n=this.chalkPool[e];if(n.life+=t,n.life>=n.maxLife){this.scene.remove(n.mesh),this.chalkPool.splice(e,1);continue}n.vy-=1.8*t,n.mesh.position.x+=n.vx*t,n.mesh.position.y+=n.vy*t,n.mesh.position.z+=n.vz*t;let r=1-n.life/n.maxLife;n.mesh.scale.setScalar(r*1.15)}}triggerImpactFx(e,t,n,r,i){let a=pr[i].mass,o=Math.min(1,r/3.2)*(.35+a*.65);this.shakeAmp=Math.max(this.shakeAmp,o*.015),t>.14&&(this.barWhipVel-=o*.42);let s=Math.min(10,Math.round(3+o*7));for(let r=0;r<s;r+=1){let r=new _(this.chalkGeo,this.chalkMat);r.position.set(e+(Math.random()-.5)*.04,t+(Math.random()-.5)*.08,n+.04),this.scene.add(r),this.chalkPool.push({mesh:r,vx:(Math.random()-.35)*.7,vy:.25+Math.random()*.55,vz:(Math.random()-.5)*.45,life:0,maxLife:.35+Math.random()*.35})}}setDitherEnabled(e){this.setArtStyle(e?`bayer-8`:`clean`)}setSkin(e){this.currentSkin!==e&&this.buildPlatformEnvironment(e)}getSkin(){return this.currentSkin}setCameraPreset(e){this.currentCamera=e,this.applyCameraFraming()}getCameraPreset(){return this.currentCamera}setArtStyle(e){this.currentStyle=e;let t=this.dither.settings;e===`clean`?t.enabled=!1:(e===`bayer-4`?(t.enabled=!0,t.mode=`color`,t.matrixSize=4,t.pixelSize=3,t.levels=4,t.contrast=1.14,t.brightness=.02,t.edgeBoost=.22):e===`ink-1bit`?(t.enabled=!0,this.dither.setPalette(`obra-dinn`),t.mode=`1bit`,t.matrixSize=8,t.pixelSize=2,t.contrast=1.12,t.brightness=.04,t.edgeBoost=.25):(t.enabled=!0,t.mode=`color`,t.matrixSize=8,t.pixelSize=2,t.levels=7,t.contrast=1.05,t.brightness=.02,t.edgeBoost=.14),t.scanlines=0,t.invert=!1),this.sizeDitherInput()}sizeDitherInput(){let e=this.dither,t=e.settings.pixelSize,{width:n,height:r}=this.renderer.domElement;e.rt.setSize(Math.ceil(n/t),Math.ceil(r/t))}getArtStyle(){return this.currentStyle}opening=!1;openingStarted=0;nudgeId=null;nudgeTimer=0;reducedMotion=matchMedia(`(prefers-reduced-motion: reduce)`);nudgePlate(e){this.nudgeId=e,this.nudgeTimer=.28}setOpening(e){this.opening=e,this.openingStarted=performance.now(),this.applyCameraFraming()}applyCameraFraming(){let e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight),n=e/t<.82;this.opening?(this.baseCamPos.set(2.09,.51,.98),this.baseCamLook.set(1.025,.27,0),this.camera.fov=h.radToDeg(2*Math.atan(Math.max(.36,.273*t/e)))):this.currentCamera===`side`?n?(this.baseCamPos.set(1.78,.36,.86),this.baseCamLook.set(.9,.25,0),this.camera.fov=40):(this.baseCamPos.set(1.78,.35,.56),this.baseCamLook.set(.9,.28,0),this.camera.fov=34):this.currentCamera===`front`?n?(this.baseCamPos.set(.76,.52,2.25),this.baseCamLook.set(.58,.25,-.04),this.camera.fov=44):(this.baseCamPos.set(.55,.46,1.72),this.baseCamLook.set(.48,.31,-.04),this.camera.fov=36):this.currentCamera===`top`?n?(this.baseCamPos.set(1.06,1.75,1.38),this.baseCamLook.set(.72,.14,-.04),this.camera.fov=42):(this.baseCamPos.set(1.04,1.56,.96),this.baseCamLook.set(.68,.2,-.04),this.camera.fov=36):n?(this.baseCamPos.set(1.68,.56,1.62),this.baseCamLook.set(.82,.23,-.04),this.camera.fov=41):(this.baseCamPos.set(1.66,.54,1.04),this.baseCamLook.set(.86,.3,-.04),this.camera.fov=33),this.camera.position.copy(this.baseCamPos),this.camera.lookAt(this.baseCamLook),this.camera.updateProjectionMatrix()}screenToBarPlane(e,t){let n=this.renderer.domElement.getBoundingClientRect();this.ndc.x=(e-n.left)/n.width*2-1,this.ndc.y=-((t-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.ndc,this.camera);let r=new S;return this.raycaster.ray.intersectPlane(this.dragPlane,r),r}openingBounds(e,t){let{width:n,height:r}=this.renderer.domElement,i=new S,a=ti[e.kg],o=t??e.body.position.x,s=t===void 0?e.body.position.y:N,c=t===void 0?e.body.position.z:0,l=n,u=0,d=r,f=0;for(let t of[-1,1])for(let p=0;p<32;p++){let m=p*Math.PI/16;i.set(o+t*e.thickness/2,s+a*Math.cos(m),c+a*Math.sin(m)).project(this.camera);let h=(1+i.x)*n/2,g=(1-i.y)*r/2;l=Math.min(l,h),u=Math.max(u,h),d=Math.min(d,g),f=Math.max(f,g)}return[(l+u)/2,(d+f)/2,(u-l)/2,(f-d)/2]}pickPlateId(e,t,n){let r=this.renderer.domElement.getBoundingClientRect();this.ndc.x=(e-r.left)/r.width*2-1,this.ndc.y=-((t-r.top)/r.height)*2+1,this.raycaster.setFromCamera(this.ndc,this.camera);let i=[];for(let e of n){let t=this.plateMeshes.get(e.id);t&&i.push(t)}let a=this.raycaster.intersectObjects(i,!0);for(let e of a){let t=e.object;for(;t;){if(typeof t.userData.plateId==`number`)return t.userData.plateId;t=t.parent}}return null}resize(){let e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight);this.renderer.setSize(e,t,!1),this.dither.setSize(e,t),this.sizeDitherInput(),this.camera.aspect=e/t,this.applyCameraFraming()}render(){this.dither.render()}getBarKg(){return this.barKg}getSleeveStartX(){return hr}dispose(){this.dither.dispose(),this.hubTex.dispose(),this.sleeveRibTex.dispose(),this.shaftKnurlTex.dispose();for(let e of this.envTextures)e.dispose();for(let e of this.stampTextures.values())e.dispose();this.renderer.dispose(),this.renderer.domElement.remove()}},gm=class{ctx;output;buffers=new Map;muted=!1;constructor(){try{this.muted=localStorage.getItem(`iron-load:muted`)===`1`}catch{}}unlock(){if(!this.ctx){let e=navigator;try{e.audioSession&&(e.audioSession.type=`playback`)}catch{}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t({latencyHint:`interactive`}),this.output=this.ctx.createGain(),this.output.gain.value=this.muted?0:.85,this.output.connect(this.ctx.destination)}this.ctx.state===`suspended`&&this.ctx.resume()}setMuted(e){this.muted=e,this.output&&(this.output.gain.value=e?0:.85);try{localStorage.setItem(`iron-load:muted`,e?`1`:`0`)}catch{}}play(e,t,n){let r=this.ctx;if(this.muted||!r||!this.output)return;let i=`${e}/${t}`,a=this.buffers.get(i);if(!a){let n=function(e,t,n){let r=e===`floor`,i=r||e===`grip`,a=e===`tick`||e===`grip`||e===`sleeve`,o=i?0:e===`plate`?.64-t*.52:.85,s=a?.052:r?.165:.128,c=new Float32Array(Math.ceil(s*n)),l=(r?126:186)-t*(r?69:98),u=127,d=0,f=0,p=0,m=1-Math.exp(-2*Math.PI*(i?340:1050-580*t)/n),h=1-Math.exp(-2*Math.PI*2800/n);for(let e=0;e<c.length;e++){let g=e/n;u=Math.imul(u,1664525)+0x3c6ef35f|0;let _=u/0x80000000;d+=m*(_-d),f+=h*(_-f);let v=2*Math.PI*g,y=(.48*Math.sin(v*l)+.27*Math.sin(v*l*1.79)+1.6*d)*Math.exp(-g*(a?160:r?34:52)),b=(f+.3*_)*Math.exp(-g*(i?210:320)),x=(.46*Math.sin(v*(1220-340*t))+.28*Math.sin(v*2371))*Math.exp(-g*(a?180:84+58*t)),S=(y*(a?.32:1)+b*(i?.15:.36+.82*o)+o*x)*Math.min(1,g*3e3,(s-g)*200);c[e]=S,p=Math.max(p,Math.abs(S))}for(let e=0;e<c.length;e++)c[e]*=.9/p;return c}(e,t,r.sampleRate);(a=r.createBuffer(1,n.length,r.sampleRate)).getChannelData(0).set(n),this.buffers.set(i,a)}let o=r.createBufferSource();o.buffer=a,o.playbackRate.value=.98+Math.random()*.04;let s=r.createGain();s.gain.value=n,o.connect(s).connect(this.output),o.start()}playImpact(e,t,n){let r=pr[e].mass,i=Math.min(1,t*Math.sqrt(r)/2.4);this.play(n,r,Math.sqrt(i)*(n===`sleeve`?.16:.86))}playGrab(e){this.play(`grip`,pr[e].mass,.12)}playRulerTick(){this.play(`tick`,.15,.06)}playBarSwitch(){this.play(`collar`,.72,.23)}playCollarLock(){this.play(`tick`,.58,.34)}},_m=[{id:`first-thread`,title:`First Thread`,hint:`Slide any plate onto the steel sleeve`,material:`enamel`,metal:`silver`,scoreRef:`9.3`,primary:`#1e5fe8`,accent:`#f3f2ec`,label:`LOAD`},{id:`heavy-red`,title:`Heavy Red`,hint:`Thread a 25 kg bumper plate`,material:`enamel`,metal:`gold`,scoreRef:`9.3`,primary:`#e52d24`,accent:`#f8fafc`,label:`25`},{id:`micro-master`,title:`Micro Steel`,hint:`Thread a 1.25 kg chrome change plate`,material:`bead`,scoreRef:`9.3`,primary:`#7c8b96`,accent:`#f0b91e`,label:`1.25`},{id:`club-100`,title:`Century Club`,hint:`Load 100 kg or more total on the bar`,material:`perler`,scoreRef:`9.2`,primary:`#1fa356`,accent:`#f3f2ec`,label:`100`},{id:`club-140`,title:`Three-Plate Pull`,hint:`Load 140 kg or more total on the bar`,material:`patch`,scoreRef:`9.1`,primary:`#e52d24`,accent:`#f0b91e`,label:`140`},{id:`floor-drop`,title:`Mat Drop`,hint:`Drop a plate onto the EPDM rubber tiles`,material:`acrylic`,scoreRef:`9.0`,primary:`#1e5fe8`,accent:`#f8fafc`,label:`THUD`},{id:`target-hit`,title:`Dialed In`,hint:`Hit any called target on the ruler`,material:`balloon`,scoreRef:`9.1`,primary:`#f0b91e`,accent:`#1e5fe8`,label:`LOCK`}];function eh(e){return`./badges/${e.id}.webp`}var th=class{unlocked=new Set;constructor(){try{let e=localStorage.getItem(`iron-load:badges`);if(e)for(let t of JSON.parse(e))this.unlocked.add(t)}catch{}}unlock(e){if(this.unlocked.has(e))return null;let t=_m.find(t=>t.id===e);if(!t)return null;this.unlocked.add(e);try{localStorage.setItem(`iron-load:badges`,JSON.stringify([...this.unlocked]))}catch{}return t}count(){return this.unlocked.size}};function nh(){return globalThis.__IRON_LOAD_HOST__}var rh=20,ih=document.getElementById(`stage`),ah=document.getElementById(`weight-flow`);ah.format={maximumFractionDigits:2},ah.update(60);var oh=document.getElementById(`target-chip`),sh=document.getElementById(`ruler-input`),ch=document.getElementById(`ruler-current`),lh=document.getElementById(`ruler-target`),uh=document.getElementById(`side-readout`),q=document.getElementById(`status-hint`),dh=document.getElementById(`btn-bar-20`),fh=document.getElementById(`btn-bar-15`),ph=document.getElementById(`btn-target`),mh=document.getElementById(`btn-collar`),hh=document.getElementById(`btn-badges`),gh=document.getElementById(`badge-preview-stack`),_h=document.getElementById(`badge-count`),eg=document.getElementById(`btn-cam`),tg=document.getElementById(`cam-label`),ng=document.getElementById(`btn-skin`),rg=document.getElementById(`skin-label`),ig=document.getElementById(`btn-style`),ag=document.getElementById(`style-label`),og=document.getElementById(`btn-sound`),sg=document.getElementById(`btn-strip`),cg=document.getElementById(`plate-rack`),lg=document.getElementById(`drag-badge`),ug=document.getElementById(`badge-toast`),dg=document.getElementById(`badge-toast-img`),fg=document.getElementById(`badge-toast-title`),pg=document.getElementById(`badge-toast-sub`),mg=document.getElementById(`badge-drawer`),hg=document.getElementById(`badge-grid`),gg=document.getElementById(`btn-close-badges`);!nh()&&!document.hidden&&await new Promise(e=>requestAnimationFrame(()=>setTimeout(e,0)));var J=new ai(20),T=new hm(ih),X=new gm,_g=new th;J.loadSeatedStack([20]);var e_=`three-quarter`,t_=`boutique`,n_=`bayer-8`,Z=null,r_=60,i_=60,a_,o_=!1,s_=[`heavy-red`,`club-100`,`target-hit`];function c_(){_h.textContent=`${_g.count()}/${_m.length}`,gh.innerHTML=``;for(let e of s_){let t=_m.find(t=>t.id===e);if(!t)continue;let n=document.createElement(`img`);n.src=eh(t),n.alt=``,_g.unlocked.has(e)||(n.className=`is-preview-locked`),gh.appendChild(n)}}function l_(e){e_=e,T.setCameraPreset(e),tg.textContent=um.find(t=>t.id===e)?.label??e}function u_(e){t_=e,T.setSkin(e),rg.textContent=dm.find(t=>t.id===e)?.label??e}function d_(e){n_=e,T.setArtStyle(e),ag.textContent=fm.find(t=>t.id===e)?.label??e}function f_(e){let t=_g.unlock(e);t&&function(e){dg.src=eh(e),fg.textContent=e.title,pg.textContent=`${e.material} badge · ${e.hint}`,ug.hidden=!1,window.clearTimeout(a_),a_=window.setTimeout(()=>{ug.hidden=!0},4e3),c_(),mg.hidden||p_()}(t)}function p_(){hg.innerHTML=``;for(let e of _m){let t=document.createElement(`div`),n=_g.unlocked.has(e.id);t.className=`badge-card${n?``:` is-locked`}`;let r=document.createElement(`img`);r.src=eh(e),r.alt=e.title;let i=document.createElement(`div`);i.className=`badge-card-title`,i.textContent=n?e.title:`${e.title}`;let a=document.createElement(`div`);a.className=`badge-card-meta`,a.textContent=n?`${e.material} · unlocked`:`locked · ${e.hint}`,t.append(r,i,a),hg.appendChild(t)}}function m_(e){let t=(e-rh)/200*100;return Math.max(0,Math.min(100,t))}function Q(){let e=J.getTotalLoadedKg(),t=J.getEachSideKgList();if(e!==r_&&(ah.update(e),r_=e),uh.textContent=`Each side: ${t.length===0?`Bar only`:t.map(e=>mr(e)).join(`, `)}`,ch.style.left=`${m_(e)}%`,Z!==null){lh.hidden=!1,lh.style.left=`${m_(Z)}%`,oh.hidden=!1;let t=Math.abs(e-Z)<.01;oh.textContent=t?`Locked ${mr(Z)} kg`:`Goal ${mr(Z)} kg`,oh.classList.toggle(`is-hit`,t),t&&!o_&&(J.collarLocked=!0,mh.classList.add(`is-active`),X.playCollarLock(),f_(`target-hit`),q.textContent=`Target locked — drag Target or Ruler for next call`),o_=t}else o_=!1,lh.hidden=!0,oh.hidden=!0,oh.classList.remove(`is-hit`);e>=100&&f_(`club-100`),e>=140&&f_(`club-140`)}function h_(e){J.barKg!==e&&(X.unlock(),J.setBarKg(e),T.buildBarbell(e),dh.classList.toggle(`is-active`,e===20),fh.classList.toggle(`is-active`,e===15),mh.classList.remove(`is-active`),X.playBarSwitch(),q.textContent=`${e} kg Olympic bar loaded`,Q())}var g_=null,__=0;function e1(e,t,n,r){J.collarLocked&&(J.collarLocked=!1,mh.classList.remove(`is-active`));let i=T.screenToBarPlane(t,n),a=Math.max(C(J.barKg).sleeveEnd+.14,Math.min(1.55,i.x)),o=Math.max(.24,Math.min(.85,i.y)),s=J.spawnPlate(e,a,o,0);J.startGrab(s.id,a,o,0),g_=r,__=0,ih.classList.add(`is-grabbing`),X.playGrab(e),q.textContent=e>=20?`Holding ${mr(e)} kg — feel the sag! Hoist high & align hole`:e<=2.5?`Holding ${mr(e)} kg — featherlight micro plate`:`Holding ${mr(e)} kg — line up bore with sleeve tip`,t1(e,t,n)}function t1(e,t,n){e===null?lg.hidden=!0:(lg.hidden=!1,lg.textContent=`${mr(e)} kg`,lg.style.left=`${t}px`,lg.style.top=`${n}px`)}function n1(e){g_!==null&&(e&&e.pointerId!==g_||(J.releaseGrab(),g_=null,ih.classList.remove(`is-grabbing`),t1(null,0,0)))}ih.addEventListener(`pointerdown`,e=>{if($.active)return;X.unlock();let t=T.pickPlateId(e.clientX,e.clientY,J.plates);if(t===null)return;let n=J.plates.find(e=>e.id===t);if(!n)return;if(J.collarLocked&&n.onSleeve){q.textContent=`Collar locked — unlock Collar first to pull plates off`;return}let r=T.screenToBarPlane(e.clientX,e.clientY);J.startGrab(n.id,r.x,r.y,0)&&(g_=e.pointerId,__=0,ih.setPointerCapture(e.pointerId),ih.classList.add(`is-grabbing`),X.playGrab(n.kg),t1(n.kg,e.clientX,e.clientY))}),window.addEventListener(`pointermove`,e=>{if(g_===null||e.pointerId!==g_||!J.grab)return;let t=T.screenToBarPlane(e.clientX,e.clientY),n=Math.max(C(J.barKg).sleeveStart+.02,Math.min(1.62,t.x)),r=Math.max(.14,Math.min(.95,t.y));J.updateGrabTarget(n,r,__);let i=J.plates.find(e=>e.id===J.grab.plateId);t1(i?i.kg:null,e.clientX,e.clientY)}),window.addEventListener(`pointerup`,n1),window.addEventListener(`pointercancel`,n1),window.addEventListener(`wheel`,e=>{!$.active&&J.grab&&(e.preventDefault(),J.adjustGrabTilt(e.deltaY*-.0018))},{passive:!1}),window.addEventListener(`keydown`,e=>{if(e.target instanceof HTMLInputElement||e.defaultPrevented)return;if($.active){if(e.target instanceof HTMLButtonElement&&[`Enter`,` `].includes(e.key))return;if([`Enter`,` `,`ArrowLeft`].includes(e.key)){e.preventDefault(),$.slam();return}if(!/^(?:[1-7bvpgcm]|Escape)$/i.test(e.key))return;$.skip()}let t=e.key.toLowerCase();if(t===`m`){og.click();return}if(t===`v`){eg.click();return}if(t===`g`){ng.click();return}if(t===`p`){ig.click();return}if(t===`c`){sg.click();return}if(t===`b`){h_(J.barKg===20?15:20);return}t===`q`&&J.grab&&J.adjustGrabTilt(.1),t===`e`&&J.grab&&J.adjustGrabTilt(-.1);let n=fr.find(e=>e.keyHint===t);if(n){X.unlock();let e=C(J.barKg);J.spawnPlate(n.kg,e.sleeveEnd+.16,N+.08,0),X.playGrab(n.kg),q.textContent=`Dropped ${n.label} kg plate near sleeve — drag to thread!`}}),sh.addEventListener(`input`,()=>{X.unlock();let e=Number(sh.value);Z=e,ph.classList.add(`is-active`),Math.abs(e-i_)>=2.5&&(X.playRulerTick(),i_=e),Q()}),dh.addEventListener(`click`,()=>h_(20)),fh.addEventListener(`click`,()=>h_(15)),ph.addEventListener(`click`,function(){X.unlock();let e=J.barKg+20,t=[60,70,80,87.5,95,100,112.5,120,132.5,140,155,165,180,192.5].filter(t=>t>=e&&t!==J.getTotalLoadedKg()),n=t[Math.floor(Math.random()*t.length)]??140;Z=n,sh.value=String(n),J.collarLocked=!1,mh.classList.remove(`is-active`),ph.classList.add(`is-active`),X.playRulerTick(),q.textContent=`Goal ${mr(n)} kg — heave plates onto the sleeve`,Q()}),mh.addEventListener(`click`,function(){X.unlock(),J.collarLocked=!J.collarLocked,mh.classList.toggle(`is-active`,J.collarLocked),X.playCollarLock(),q.textContent=J.collarLocked?`Collar locked on sleeve`:`Collar released`}),hh.addEventListener(`click`,()=>{let e=!mg.hidden;mg.hidden=e,e||p_()}),gg.addEventListener(`click`,()=>{mg.hidden=!0}),eg.addEventListener(`click`,()=>{let e=um[(um.findIndex(e=>e.id===e_)+1)%um.length];l_(e.id),q.textContent=`Camera: ${e.label}`}),ng.addEventListener(`click`,()=>{let e=dm[(dm.findIndex(e=>e.id===t_)+1)%dm.length];u_(e.id),q.textContent=`Gym skin: ${e.label}`}),ig.addEventListener(`click`,()=>{let e=fm[(fm.findIndex(e=>e.id===n_)+1)%fm.length];d_(e.id),q.textContent=`Art style: ${e.label}`}),og.addEventListener(`click`,()=>{X.unlock(),X.setMuted(!X.muted),og.textContent=X.muted?`Muted`:`Sound`,og.classList.toggle(`is-active`,!X.muted)}),sg.addEventListener(`click`,()=>{X.unlock(),J.clearAllPlates(),mh.classList.remove(`is-active`),X.playBarSwitch(),q.textContent=`Bar stripped — drag plates from the rack below`,Q()}),og.textContent=X.muted?`Muted`:`Sound`,og.classList.toggle(`is-active`,!X.muted),function(){cg.innerHTML=``;for(let e of fr){let t=document.createElement(`button`);t.type=`button`,t.className=`plate-btn`,t.setAttribute(`aria-label`,`Grab ${e.label} kg plate`),t.dataset.kg=String(e.kg);let n=Math.round(30+e.radiusRatio*26),r=document.createElement(`span`);r.className=`plate-disc`,r.style.setProperty(`--disc-size`,`${n}px`),r.style.setProperty(`--disc-color`,e.color),r.style.setProperty(`--disc-rim`,e.rimColor);let i=document.createElement(`span`);i.className=`plate-label`,i.textContent=e.label;let a=document.createElement(`span`);a.className=`plate-key`,a.textContent=e.keyHint,t.append(r,i,a),t.addEventListener(`pointerdown`,t=>{t.preventDefault(),t.stopPropagation(),X.unlock(),e1(e.kg,t.clientX,t.clientY,t.pointerId)}),cg.appendChild(t)}}(),c_(),Q(),window.addEventListener(`resize`,()=>T.resize());var r1=nh(),$=function(e,t,n,r,i){let a=document.getElementById(`opener`);a.onclick=a.onpointerdown=a.onpointerup=null;try{localStorage.getItem(`iron-load:skip-lift`)===`1`&&(r=!1)}catch{}a.hidden=!r;let o=document.getElementById(`skip-lift`),{sleeveStart:s,sleeveEnd:c}=C(20),l=N+Math.abs(ri)/ii(20),u=c+.14,d=r?e.spawnPlate(20,u,N,0):null,f=!!d,p=0,m=!1,h=!1,g=0,_=0,v=null,y=new AbortController,b={signal:y.signal};function x(n){if(f&&d){if(f=!1,y.abort(),v?.destroy(),v=null,n?(e.releaseGrab(),i()):e.removePlate(d.id),a.hidden=!0,!n)try{localStorage.setItem(`iron-load:skip-lift`,`1`)}catch{}t.setOpening(!1)}}function S(){f&&!h&&(n.unlock(),n.playGrab(20),m=!0,h=!0,_=performance.now(),p=0,e.updateGrabTarget(s,l,0),a.classList.add(`launched`))}function P(){x(h&&!!d?.onSleeve)}if(d){let n=lr(700),r=a.querySelector(`#slam`);v=dr(r,{dir:`left`}),t.setOpening(!0),e.startGrab(d.id,u,l),a.hidden=!1,o.addEventListener(`click`,P,b),a.addEventListener(`pointerdown`,n=>{if(!n.isPrimary||n.button!==0||o.contains(n.target)||h)return;let r=n.clientX,i=t.pickPlateId(n.clientX,n.clientY,e.plates);(i===null||i===d.id)&&(m=!0,a.classList.add(`engaged`));let s=n.target;s.setPointerCapture(n.pointerId);let c=t=>{if(t.pointerId!==n.pointerId||h)return;let i=r-t.clientX;if(!m&&Math.abs(i)>6&&(m=!0,a.classList.add(`engaged`)),!m)return;let o=Math.max(0,i/Math.min(100,innerWidth*.18));o>=1?S():e.updateGrabTarget(u-o*.085,l,0)};s.addEventListener(`pointermove`,c,b),s.addEventListener(`lostpointercapture`,()=>{s.removeEventListener(`pointermove`,c),h||(m=!1,a.classList.remove(`engaged`),e.updateGrabTarget(u,l,0))},{...b,once:!0})},b),a.addEventListener(`click`,i=>{if(h)return;let a=t.pickPlateId(i.clientX,i.clientY,e.plates);r.contains(i.target)||a===d.id?S():(a!==null&&t.nudgePlate(a),ur(null,r,n))},b),a.dataset.intent===`skip`?P():a.dataset.intent===`slide`&&S()}let ee=``,w=-1;return{get active(){return f},step:function(t){if(!f||!d||!h)return t;let n=performance.now(),r=Math.min(.15,(n-_)/1e3);return _=n,p+=r,g?performance.now()-g>=480&&x(!0):d.seated?(e.releaseGrab(),g=performance.now(),a.querySelector(`.call-weight`).textContent=`100 KG · CENTURY CLUB`,a.classList.add(`scored`)):p>1.2&&x(d.onSleeve),r},slam:S,skip:P,alignCue:function(){if(!f||h||!d)return;if(!m&&v){let t=v.preview();Math.abs(t-w)>.002&&(w=t,e.updateGrabTarget(u-t*.068,l,0))}else w=-1;let n=t.openingBounds(d,u).map(Math.round),r=n.join();r!==ee&&(ee=r,[`--cx`,`--cy`,`--rx`,`--ry`].forEach((e,t)=>a.style.setProperty(e,n[t]+`px`)))}}}(J,T,X,!r1&&!_g.unlocked.has(`first-thread`),()=>{q.textContent=`Drag another blue 20 onto the bar for 140 kg`}),i1=!0,a1=!1,o1=performance.now();function s1(e){let t=Math.min(.05,(e-o1)/1e3);if(o1=e,a1){T.render(),requestAnimationFrame(s1);return}let n=$.step(t);for(let e=n;e>0;e-=.05)J.step(Math.min(.05,e));r1?.onStep?.(t);for(let e of J.drainEvents())e.type===`impact`?(X.playImpact(e.kg,e.speed,e.target),e.speed>.65&&T.triggerImpactFx(e.x,e.y,e.z,e.speed,e.kg)):e.type===`threaded`?(f_(`first-thread`),e.kg===25&&f_(`heavy-red`),e.kg===1.25&&f_(`micro-master`),q.textContent=`${pr[e.kg].label} kg threaded — push inward to seat!`):e.type===`seated`?T.triggerImpactFx(e.x,e.y,e.z,Math.max(1.2,e.speed),e.kg):e.type===`floor-drop`&&f_(`floor-drop`);Q(),T.syncPhysics(J,t),T.render(),$.alignCue(),i1&&(i1=!1,document.getElementById(`opener`).classList.remove(`boot`)),requestAnimationFrame(s1)}requestAnimationFrame(s1),r1?.onAttach?.({startDemo:()=>{a1=!1,J.loadSeatedStack([25,25,10]),Q()},startHuman:()=>{a1=!1,X.unlock(),Q()},setPaused:e=>{a1=e},setMuted:e=>{X.setMuted(e),og.textContent=X.muted?`Muted`:`Sound`,og.classList.toggle(`is-active`,!X.muted)},unlockAudio:()=>X.unlock(),setBarKg:e=>h_(e),clearBar:()=>{J.clearAllPlates(),Q()},getState:()=>({phase:a1?`paused`:`playing`,score:Math.round(J.getTotalLoadedKg()),best:Math.round(J.getTotalLoadedKg()),over:!1,assetsReady:!0,audioMuted:X.muted,meta:{totalKg:J.getTotalLoadedKg(),targetKg:Z??J.getTotalLoadedKg(),barKg:J.barKg,platesOnBar:J.getLoadedPlates().length,mode:Z===null?`free`:`target`,streak:_g.count()}})}),r1?.onReady?.(),window.__IRON_LOAD__={skipOpening:$.skip,getState:()=>({opening:$.active,barKg:J.barKg,totalKg:J.getTotalLoadedKg(),plates:J.plates.map(e=>({id:e.id,kg:e.kg,onSleeve:e.onSleeve,x:Number(e.body.position.x.toFixed(3)),y:Number(e.body.position.y.toFixed(3))})),camera:e_,skin:t_,style:n_,ditherEnabled:n_!==`clean`,targetKg:Z,unlockedBadges:[..._g.unlocked]}),loadStack:e=>{$.skip(),J.loadSeatedStack(e),Q()},openBadges:()=>{$.skip(),mg.hidden=!1,p_()},setDither:e=>{d_(e?`bayer-8`:`clean`)},setCamera:e=>l_(e),setSkin:e=>u_(e),setStyle:e=>d_(e),spawnNearTip:e=>{$.skip();let t=C(J.barKg),n=J.spawnPlate(e,t.sleeveEnd+.14,N+.04,0);return J.startGrab(n.id,t.sleeveEnd+.14,N+.04,0),n.id},stageHeroShowcase:()=>{$.skip(),J.loadSeatedStack([25,20,15,10]);let e=C(J.barKg),t=J.spawnPlate(5,e.sleeveEnd+.16,N+.075,0);t.body.mass=0,t.body.updateMassProperties(),t.body.velocity.set(0,0,0),t.body.quaternion.setFromEuler(0,-.06,-.18),Q()}};