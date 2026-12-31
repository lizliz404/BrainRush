(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var c=String.raw,e=(()=>{try{document.createElement(`div`).animate({opacity:0},{easing:`linear(0, 1)`})}catch{return!1}return!0})(),t=typeof CSS<`u`&&CSS.supports&&CSS.supports(`line-height`,`mod(1,1)`),l=typeof matchMedia<`u`?matchMedia(`(prefers-reduced-motion: reduce)`):null,i=`--_number-flow-d-opacity`,a=`--_number-flow-d-width`,o=`--_number-flow-dx`,s=`--_number-flow-d`,n=(()=>{try{return CSS.registerProperty({name:i,syntax:`<number>`,inherits:!1,initialValue:`0`}),CSS.registerProperty({name:o,syntax:`<length>`,inherits:!0,initialValue:`0px`}),CSS.registerProperty({name:a,syntax:`<number>`,inherits:!1,initialValue:`0`}),CSS.registerProperty({name:s,syntax:`<number>`,inherits:!0,initialValue:`0`}),!0}catch{return!1}})(),r=`round(nearest, calc(var(--number-flow-mask-height, 0.25em) / 2), 1px)`,u=`calc(${r} * 2)`,d=`var(--number-flow-mask-width, 0.5em)`,f=`calc(${d} / var(--scale-x))`,p=`#000 0, transparent 71%`,m=c`:host{display:inline-block;direction:ltr;white-space:nowrap;isolation:isolate;line-height:1}.number,.number__inner{display:inline-block;transform-origin:left top}:host([data-will-change]) :is(.number,.number__inner,.section,.digit,.digit__num,.symbol){will-change:transform}.number{--scale-x:calc(1 + var(${a}) / var(--width));transform:translateX(var(${o})) scaleX(var(--scale-x));margin:0 calc(-1 * ${d});position:relative;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 ${f},#000 calc(100% - ${f}),transparent ),linear-gradient(to bottom,transparent 0,#000 ${u},#000 calc(100% - ${u}),transparent 100% ),radial-gradient(at bottom right,${p}),radial-gradient(at bottom left,${p}),radial-gradient(at top left,${p}),radial-gradient(at top right,${p});-webkit-mask-size:100% calc(100% - ${u} * 2),calc(100% - ${f} * 2) 100%,${f} ${u},${f} ${u},${f} ${u},${f} ${u};-webkit-mask-position:center,center,top left,top right,bottom right,bottom left;-webkit-mask-repeat:no-repeat}.number__inner{padding:${r} ${d};transform:scaleX(calc(1 / var(--scale-x))) translateX(calc(-1 * var(${o})))}:host > :not(.number){z-index:5}.section,.symbol{display:inline-block;position:relative;isolation:isolate}.section::after{content:'\200b';display:inline-block}.section--justify-left{transform-origin:center left}.section--justify-right{transform-origin:center right}.section > [inert],.symbol > [inert]{margin:0 !important;position:absolute !important;z-index:-1}.digit{display:inline-block;position:relative;--c:var(--current) + var(${s})}.digit__num,.number .section::after{padding:${r} 0}.digit__num{display:inline-block;--offset-raw:mod(var(--length) + var(--n) - mod(var(--c),var(--length)),var(--length));--offset:calc( var(--offset-raw) - var(--length) * round(down,var(--offset-raw) / (var(--length) / 2),1) );--y:clamp(-100%,var(--offset) * 100%,100%);transform:translateY(var(--y))}.digit__num[inert]{position:absolute;top:0;left:50%;transform:translateX(-50%) translateY(var(--y))}.digit:not(.is-spinning) .digit__num[inert]{display:none}.symbol__value{display:inline-block;mix-blend-mode:plus-lighter;white-space:pre}.section--justify-left .symbol > [inert]{left:0}.section--justify-right .symbol > [inert]{right:0}.animate-presence{opacity:calc(1 + var(${i}))}`,h=typeof HTMLElement<`u`?HTMLElement:class{},g=c`:host{display:inline-block;direction:ltr;white-space:nowrap;line-height:1}span{display:inline-block}:host([data-will-change]) span{will-change:transform}.number,.digit{padding:${r} 0}.symbol{white-space:pre}`,_=(e=``)=>c`:where(number-flow${e}){line-height:1}number-flow${e} > span{font-kerning:none;display:inline-block;padding:${u} 0}`,v=(e,t,n)=>{let r=document.createElement(e),[i,a]=Array.isArray(t)?[void 0,t]:[t,n];return i&&Object.assign(r,i),a?.forEach(e=>r.appendChild(e)),r},y=(e,t)=>{typeof HTMLElement<`u`&&typeof customElements<`u`&&!customElements.get(e)&&customElements.define(e,t)};function b(e,t,{reverse:n=!1}={}){let r=e.length;for(let i=n?r-1:0;n?i>=0:i<r;n?i--:i++)t(e[i],i)}var x=t&&e&&n,S=class extends h{constructor(){super(),this.created=!1,this.batched=!1,this._preUpdated=!1;let{animated:e,...t}=this.constructor.defaultProps;this._animated=this.computedAnimated=e,Object.assign(this,t)}get animated(){return this._animated}set animated(e){var t;this.animated!==e&&(this._animated=e,(t=this.shadowRoot)==null||t.getAnimations().forEach(e=>e.finish()))}set data(e){var t,n;if(e==null||e===this._data)return;let{pre:r,integer:i,fraction:a,post:o,value:s}=e;if(this.created){let c=this._data;this._data=e,this.computedTrend=typeof this.trend==`function`?this.trend(c.value,s):this.trend,this.computedAnimated=x&&this._animated&&(!this.respectMotionPreference||!((t=l)!=null&&t.matches))&&(e=>e.offsetWidth>0&&e.offsetHeight>0)(this)&&this.ownerDocument.visibilityState===`visible`,(n=this.plugins)==null||n.forEach(t=>t.onUpdate?.call(t,e,c,this)),this.batched||this.willUpdate(),this._pre.update(r),this._num.update({integer:i,fraction:a}),this._post.update(o),this.batched||this.didUpdate()}else{this._data=e,this.attachShadow({mode:`open`});try{this._internals??=this.attachInternals(),this._internals.role=`img`}catch{}let t=document.createElement(`style`);this.nonce&&(t.nonce=this.nonce),t.textContent=m,this.shadowRoot.appendChild(t),this._pre=new E(this,r,{justify:`right`,part:`left`}),this.shadowRoot.appendChild(this._pre.el),this._num=new C(this,i,a),this.shadowRoot.appendChild(this._num.el),this._post=new E(this,o,{justify:`left`,part:`right`}),this.shadowRoot.appendChild(this._post.el),this.created=!0}try{this._internals.ariaLabel=e.valueAsString}catch{}}willUpdate(){var e;this._preUpdated=x&&this._animated&&(!this.respectMotionPreference||!((e=l)!=null&&e.matches))&&this.ownerDocument.visibilityState===`visible`,this._preUpdated&&(this._pre.willUpdate(),this._num.willUpdate(),this._post.willUpdate())}didUpdate(){if(!this.computedAnimated||!this._preUpdated)return;this._abortAnimationsFinish?this._abortAnimationsFinish.abort():this.dispatchEvent(new Event(`animationsstart`)),this._pre.didUpdate(),this._num.didUpdate(),this._post.didUpdate();let e=new AbortController;Promise.all(this.shadowRoot.getAnimations().map(e=>e.finished)).then(()=>{e.signal.aborted||(this.dispatchEvent(new Event(`animationsfinish`)),this._abortAnimationsFinish=void 0)}),this._abortAnimationsFinish=e}};S.defaultProps={transformTiming:{duration:900,easing:`linear(0,.005,.019,.039,.066,.096,.129,.165,.202,.24,.278,.316,.354,.39,.426,.461,.494,.526,.557,.586,.614,.64,.665,.689,.711,.731,.751,.769,.786,.802,.817,.831,.844,.856,.867,.877,.887,.896,.904,.912,.919,.925,.931,.937,.942,.947,.951,.955,.959,.962,.965,.968,.971,.973,.976,.978,.98,.981,.983,.984,.986,.987,.988,.989,.99,.991,.992,.992,.993,.994,.994,.995,.995,.996,.996,.9963,.9967,.9969,.9972,.9975,.9977,.9979,.9981,.9982,.9984,.9985,.9987,.9988,.9989,1)`},spinTiming:void 0,opacityTiming:{duration:450,easing:`ease-out`},animated:!0,trend:(e,t)=>Math.sign(t-e),respectMotionPreference:!0,plugins:void 0,digits:void 0};var C=class{constructor(e,t,n,{className:r,...i}={}){this.flow=e,this._integer=new T(e,t,{justify:`right`,part:`integer`}),this._fraction=new T(e,n,{justify:`left`,part:`fraction`}),this._inner=v(`span`,{className:`number__inner`},[this._integer.el,this._fraction.el]),this.el=v(`span`,{...i,part:`number`,className:`number ${r??``}`},[this._inner])}willUpdate(){this._prevWidth=this.el.offsetWidth,this._prevLeft=this.el.getBoundingClientRect().left,this._integer.willUpdate(),this._fraction.willUpdate()}update({integer:e,fraction:t}){this._integer.update(e),this._fraction.update(t)}didUpdate(){let e=this.el.getBoundingClientRect();this._integer.didUpdate(),this._fraction.didUpdate();let t=this._prevLeft-e.left,n=this.el.offsetWidth,r=this._prevWidth-n;this.el.style.setProperty(`--width`,String(n)),this.el.animate({[o]:[`${t}px`,`0px`],[a]:[r,0]},{...this.flow.transformTiming,composite:`accumulate`})}},w=class{constructor(e,t,{justify:n,className:r,...i},a){this.flow=e,this.children=new Map,this.onCharRemove=e=>()=>{this.children.delete(e)},this.justify=n;let o=t.map(e=>this.addChar(e).el);this.el=v(`span`,{...i,className:`section section--justify-${n} ${r??``}`},a?a(o):o)}addChar(e,{startDigitsAtZero:t=!1,...n}={}){let r=e.type===`integer`||e.type===`fraction`?new k(this,e.type,t?0:e.value,e.pos,{...n,onRemove:this.onCharRemove(e.key)}):new A(this,e.type,e.value,{...n,onRemove:this.onCharRemove(e.key)});return this.children.set(e.key,r),r}unpop(e){e.el.removeAttribute(`inert`),e.el.style.top=``,e.el.style[this.justify]=``}pop(e){e.forEach(e=>{e.el.style.top=`${e.el.offsetTop}px`,e.el.style[this.justify]=`${((e,t)=>t===`left`?e.offsetLeft:((e.offsetParent instanceof HTMLElement?e.offsetParent:null)?.offsetWidth??0)-e.offsetWidth-e.offsetLeft)(e.el,this.justify)}px`}),e.forEach(e=>{e.el.setAttribute(`inert`,``),e.present=!1})}addNewAndUpdateExisting(e){let t=new Map,n=new Map,r=this.justify===`left`,i=r?`prepend`:`append`;if(b(e,e=>{let r;this.children.has(e.key)?(r=this.children.get(e.key),n.set(e,r),this.unpop(r),r.present=!0):(r=this.addChar(e,{startDigitsAtZero:!0,animateIn:!0}),t.set(e,r)),this.el[i](r.el)},{reverse:r}),this.flow.computedAnimated){let e=this.el.getBoundingClientRect();t.forEach(t=>{t.willUpdate(e)})}t.forEach((e,t)=>{e.update(t.value)}),n.forEach((e,t)=>{e.update(t.value)})}willUpdate(){let e=this.el.getBoundingClientRect();this._prevOffset=e[this.justify],this.children.forEach(t=>t.willUpdate(e))}didUpdate(){let e=this.el.getBoundingClientRect();this.children.forEach(t=>t.didUpdate(e));let t=e[this.justify],n=this._prevOffset-t;n&&this.children.size&&this.el.animate({transform:[`translateX(${n}px)`,`none`]},{...this.flow.transformTiming,composite:`accumulate`})}},T=class extends w{update(e){let t=new Map;this.children.forEach((n,r)=>{e.find(e=>e.key===r)||t.set(r,n),this.unpop(n)}),this.addNewAndUpdateExisting(e),t.forEach(e=>{e instanceof k&&e.update(0)}),this.pop(t)}},E=class extends w{update(e){let t=new Map;this.children.forEach((n,r)=>{e.find(e=>e.key===r)||t.set(r,n)}),this.pop(t),this.addNewAndUpdateExisting(e)}},D=class{constructor(e,t,{onRemove:n,animateIn:r=!1}={}){this.flow=e,this.el=t,this._present=!0,this._remove=()=>{var e;this.el.remove(),(e=this._onRemove)==null||e.call(this)},this.el.classList.add(`animate-presence`),this.flow.computedAnimated&&r&&this.el.animate({"--_number-flow-d-opacity":[-.9999,0]},{...this.flow.opacityTiming,composite:`accumulate`}),this._onRemove=n}get present(){return this._present}set present(e){if(this._present!==e){if(this._present=e,e?this.el.removeAttribute(`inert`):this.el.setAttribute(`inert`,``),!this.flow.computedAnimated){e||this._remove();return}this.el.style.setProperty(`--_number-flow-d-opacity`,e?`0`:`-.999`),this.el.animate({[i]:e?[-.9999,0]:[.999,0]},{...this.flow.opacityTiming,composite:`accumulate`}),e?this.flow.removeEventListener(`animationsfinish`,this._remove):this.flow.addEventListener(`animationsfinish`,this._remove,{once:!0})}}},O=class extends D{constructor(e,t,n,r){super(e.flow,n,r),this.section=e,this.value=t,this.el=n}},k=class extends O{constructor(e,t,n,r,i){let a=(e.flow.digits?.[r]?.max??9)+1,o=Array.from({length:a}).map((e,t)=>{let r=v(`span`,{className:`digit__num`},[document.createTextNode(String(t))]);return t!==n&&r.setAttribute(`inert`,``),r.style.setProperty(`--n`,String(t)),r}),s=v(`span`,{part:`digit ${t}-digit`,className:`digit`},o);s.style.setProperty(`--current`,String(n)),s.style.setProperty(`--length`,String(a)),super(e,n,s,i),this.pos=r,this._onAnimationsFinish=()=>{this.el.classList.remove(`is-spinning`)},this._numbers=o,this.length=a}willUpdate(e){let t=this.el.getBoundingClientRect();this._prevValue=this.value;let n=t[this.section.justify]-e[this.section.justify],r=t.width/2;this._prevCenter=this.section.justify===`left`?n+r:n-r}update(e){this.el.style.setProperty(`--current`,String(e)),this._numbers.forEach((t,n)=>n===e?t.removeAttribute(`inert`):t.setAttribute(`inert`,``)),this.value=e}didUpdate(e){let t=this.el.getBoundingClientRect(),n=t[this.section.justify]-e[this.section.justify],r=t.width/2,i=this.section.justify===`left`?n+r:n-r,a=this._prevCenter-i;a&&this.el.animate({transform:[`translateX(${a}px)`,`none`]},{...this.flow.transformTiming,composite:`accumulate`});let o=this.getDelta();o&&(this.el.classList.add(`is-spinning`),this.el.animate({"--_number-flow-d":[-o,0]},{...this.flow.spinTiming??this.flow.transformTiming,composite:`accumulate`}),this.flow.addEventListener(`animationsfinish`,this._onAnimationsFinish,{once:!0}))}getDelta(){if(this.flow.plugins)for(let e of this.flow.plugins){let t=e.getDelta?.call(e,this.value,this._prevValue,this);if(t!=null)return t}let e=this.value-this._prevValue,t=this.flow.computedTrend||Math.sign(e);return t<0&&this.value>this._prevValue?this.value-this.length-this._prevValue:t>0&&this.value<this._prevValue?this.length-this._prevValue+this.value:e}},A=class extends O{constructor(e,t,n,r){let i=v(`span`,{className:`symbol__value`,textContent:n});super(e,n,v(`span`,{part:`symbol ${t}`,className:`symbol`},[i]),r),this.type=t,this._children=new Map,this._onChildRemove=e=>()=>{this._children.delete(e)},this._children.set(n,new D(this.flow,i,{onRemove:this._onChildRemove(n)}))}willUpdate(e){if(this.type===`decimal`)return;let t=this.el.getBoundingClientRect();this._prevOffset=t[this.section.justify]-e[this.section.justify]}update(e){if(this.value!==e){let t=this._children.get(this.value);t&&(t.present=!1);let n=this._children.get(e);if(n)n.present=!0;else{let t=v(`span`,{className:`symbol__value`,textContent:e});this.el.appendChild(t),this._children.set(e,new D(this.flow,t,{animateIn:!0,onRemove:this._onChildRemove(e)}))}}this.value=e}didUpdate(e){if(this.type===`decimal`)return;let t=this.el.getBoundingClientRect()[this.section.justify]-e[this.section.justify],n=this._prevOffset-t;n&&this.el.animate({transform:[`translateX(${n}px)`,`none`]},{...this.flow.transformTiming,composite:`accumulate`})}};(e=>[g,_(e),m])();var j=`number-flow-connect`,M=`number-flow-update`;y(`number-flow`,class extends S{constructor(){super(...arguments),this.connected=!1}connectedCallback(){this.connected=!0,this.dispatchEvent(new Event(j,{bubbles:!0}))}disconnectedCallback(){this.connected=!1}get value(){return this._value}update(e){this._formatter&&this._prevFormat===this.format&&this._prevLocales===this.locales||(this._formatter=new Intl.NumberFormat(this.locales,this.format),this._prevFormat=this.format,this._prevLocales=this.locales),e!=null&&(this._value=e),this.dispatchEvent(new Event(M,{bubbles:!0})),this.data=function(e,t,n,r){let i=t.formatToParts(e);n&&i.unshift({type:`prefix`,value:n}),r&&i.push({type:`suffix`,value:r});let a=[],o=[],s=[],c=[],l={},u=e=>`${e}:${l[e]=(l[e]??-1)+1}`,d=``,f=!1,p=!1;for(let e of i){d+=e.value;let t=e.type===`minusSign`||e.type===`plusSign`?`sign`:e.type;t===`integer`?(f=!0,o.push(...e.value.split(``).map(e=>({type:t,value:parseInt(e)})))):t===`group`?o.push({type:t,value:e.value}):t===`decimal`?(p=!0,s.push({type:t,value:e.value,key:u(t)})):t===`fraction`?s.push(...e.value.split(``).map(e=>({type:t,value:parseInt(e),key:u(t),pos:-1-l[t]}))):(f||p?c:a).push({type:t,value:e.value,key:u(t)})}let m=[];for(let e=o.length-1;e>=0;e--){let t=o[e];m.unshift(t.type===`integer`?{...t,key:u(t.type),pos:l[t.type]}:{...t,key:u(t.type)})}return{pre:a,integer:m,fraction:s,post:c,valueAsString:d,value:typeof e==`string`?parseFloat(e):e}}(this._value,this._formatter,this.numberPrefix,this.numberSuffix)}});var N=[{id:25,kg:25,q:100,label:`25`,color:`#D92B2B`,rimColor:`#9E1A1A`,textColor:`#F4F4EE`,radiusRatio:1,thicknessRatio:1,hubRatio:.44,maxPerSide:6,mass:1,isBumper:!0,keyHint:`1`},{id:20,kg:20,q:80,label:`20`,color:`#1F63D8`,rimColor:`#123F91`,textColor:`#F4F4EE`,radiusRatio:1,thicknessRatio:.86,hubRatio:.44,maxPerSide:4,mass:.86,isBumper:!0,keyHint:`2`},{id:15,kg:15,q:60,label:`15`,color:`#E4B621`,rimColor:`#A67E0D`,textColor:`#1B1D1F`,radiusRatio:.89,thicknessRatio:.78,hubRatio:.45,maxPerSide:2,mass:.7,isBumper:!0,keyHint:`3`},{id:10,kg:10,q:40,label:`10`,color:`#229A4D`,rimColor:`#146632`,textColor:`#F4F4EE`,radiusRatio:.76,thicknessRatio:.68,hubRatio:.47,maxPerSide:2,mass:.52,isBumper:!0,keyHint:`4`},{id:5,kg:5,q:20,label:`5`,color:`#ECECE6`,rimColor:`#AEB2AC`,textColor:`#1A1E21`,radiusRatio:.56,thicknessRatio:.56,hubRatio:.37,maxPerSide:2,mass:.36,isBumper:!1,keyHint:`5`},{id:2.5,kg:2.5,q:10,label:`2.5`,color:`#C6252B`,rimColor:`#7E1418`,textColor:`#F5F2EC`,radiusRatio:.45,thicknessRatio:.46,hubRatio:.31,maxPerSide:2,mass:.24,isBumper:!1,keyHint:`6`},{id:1.25,kg:1.25,q:5,label:`1.25`,color:`#A8B2BA`,rimColor:`#69737B`,textColor:`#161A1D`,radiusRatio:.36,thicknessRatio:.36,hubRatio:.28,maxPerSide:2,mass:.14,isBumper:!1,keyHint:`7`}],P=N.reduce((e,t)=>(e[t.kg]=t,e),{});function F(e){let t=Math.round(e*100)/100;return Number.isInteger(t)?String(t):Math.round(t*10)===t*10?t.toFixed(1):t.toFixed(2)}var I=class e{constructor(e){e===void 0&&(e=[0,0,0,0,0,0,0,0,0]),this.elements=e}identity(){let e=this.elements;e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1}setZero(){let e=this.elements;e[0]=0,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=0,e[6]=0,e[7]=0,e[8]=0}setTrace(e){let t=this.elements;t[0]=e.x,t[4]=e.y,t[8]=e.z}getTrace(e){e===void 0&&(e=new L);let t=this.elements;return e.x=t[0],e.y=t[4],e.z=t[8],e}vmult(e,t){t===void 0&&(t=new L);let n=this.elements,r=e.x,i=e.y,a=e.z;return t.x=n[0]*r+n[1]*i+n[2]*a,t.y=n[3]*r+n[4]*i+n[5]*a,t.z=n[6]*r+n[7]*i+n[8]*a,t}smult(e){for(let t=0;t<this.elements.length;t++)this.elements[t]*=e}mmult(t,n){n===void 0&&(n=new e);let r=this.elements,i=t.elements,a=n.elements,o=r[0],s=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],p=r[7],m=r[8],h=i[0],g=i[1],_=i[2],v=i[3],y=i[4],b=i[5],x=i[6],S=i[7],C=i[8];return a[0]=o*h+s*v+c*x,a[1]=o*g+s*y+c*S,a[2]=o*_+s*b+c*C,a[3]=l*h+u*v+d*x,a[4]=l*g+u*y+d*S,a[5]=l*_+u*b+d*C,a[6]=f*h+p*v+m*x,a[7]=f*g+p*y+m*S,a[8]=f*_+p*b+m*C,n}scale(t,n){n===void 0&&(n=new e);let r=this.elements,i=n.elements;for(let e=0;e!==3;e++)i[3*e+0]=t.x*r[3*e+0],i[3*e+1]=t.y*r[3*e+1],i[3*e+2]=t.z*r[3*e+2];return n}solve(e,t){t===void 0&&(t=new L);let n=[],r,i;for(r=0;r<12;r++)n.push(0);for(r=0;r<3;r++)for(i=0;i<3;i++)n[r+4*i]=this.elements[r+3*i];n[3]=e.x,n[7]=e.y,n[11]=e.z;let a=3,o=a,s,c;do{if(r=o-a,n[r+4*r]===0){for(i=r+1;i<o;i++)if(n[r+4*i]!==0){s=4;do c=4-s,n[c+4*r]+=n[c+4*i];while(--s);break}}if(n[r+4*r]!==0)for(i=r+1;i<o;i++){let e=n[r+4*i]/n[r+4*r];s=4;do c=4-s,n[c+4*i]=c<=r?0:n[c+4*i]-n[c+4*r]*e;while(--s)}}while(--a);if(t.z=n[11]/n[10],t.y=(n[7]-n[6]*t.z)/n[5],t.x=(n[3]-n[2]*t.z-n[1]*t.y)/n[0],isNaN(t.x)||isNaN(t.y)||isNaN(t.z)||t.x===1/0||t.y===1/0||t.z===1/0)throw`Could not solve equation! Got x=[${t.toString()}], b=[${e.toString()}], A=[${this.toString()}]`;return t}e(e,t,n){if(n===void 0)return this.elements[t+3*e];this.elements[t+3*e]=n}copy(e){for(let t=0;t<e.elements.length;t++)this.elements[t]=e.elements[t];return this}toString(){let e=``;for(let t=0;t<9;t++)e+=this.elements[t]+`,`;return e}reverse(t){t===void 0&&(t=new e);let n=ee,r,i;for(r=0;r<3;r++)for(i=0;i<3;i++)n[r+6*i]=this.elements[r+3*i];n[3]=1,n[9]=0,n[15]=0,n[4]=0,n[10]=1,n[16]=0,n[5]=0,n[11]=0,n[17]=1;let a=3,o=a,s,c;do{if(r=o-a,n[r+6*r]===0){for(i=r+1;i<o;i++)if(n[r+6*i]!==0){s=6;do c=6-s,n[c+6*r]+=n[c+6*i];while(--s);break}}if(n[r+6*r]!==0)for(i=r+1;i<o;i++){let e=n[r+6*i]/n[r+6*r];s=6;do c=6-s,n[c+6*i]=c<=r?0:n[c+6*i]-n[c+6*r]*e;while(--s)}}while(--a);r=2;do{i=r-1;do{let e=n[r+6*i]/n[r+6*r];s=6;do c=6-s,n[c+6*i]=n[c+6*i]-n[c+6*r]*e;while(--s)}while(i--)}while(--r);r=2;do{let e=1/n[r+6*r];s=6;do c=6-s,n[c+6*r]=n[c+6*r]*e;while(--s)}while(r--);r=2;do{i=2;do{if(c=n[3+i+6*r],isNaN(c)||c===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,i,c)}while(i--)}while(r--);return t}setRotationFromQuaternion(e){let t=e.x,n=e.y,r=e.z,i=e.w,a=t+t,o=n+n,s=r+r,c=t*a,l=t*o,u=t*s,d=n*o,f=n*s,p=r*s,m=i*a,h=i*o,g=i*s,_=this.elements;return _[0]=1-(d+p),_[1]=l-g,_[2]=u+h,_[3]=l+g,_[4]=1-(c+p),_[5]=f-m,_[6]=u-h,_[7]=f+m,_[8]=1-(c+d),this}transpose(t){t===void 0&&(t=new e);let n=this.elements,r=t.elements,i;return r[0]=n[0],r[4]=n[4],r[8]=n[8],i=n[1],r[1]=n[3],r[3]=i,i=n[2],r[2]=n[6],r[6]=i,i=n[5],r[5]=n[7],r[7]=i,t}},ee=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],L=class e{constructor(e,t,n){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),this.x=e,this.y=t,this.z=n}cross(t,n){n===void 0&&(n=new e);let r=t.x,i=t.y,a=t.z,o=this.x,s=this.y,c=this.z;return n.x=s*a-c*i,n.y=c*r-o*a,n.z=o*i-s*r,n}set(e,t,n){return this.x=e,this.y=t,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,n){if(n)n.x=t.x+this.x,n.y=t.y+this.y,n.z=t.z+this.z;else return new e(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,n){if(n)n.x=this.x-t.x,n.y=this.y-t.y,n.z=this.z-t.z;else return new e(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new I([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let e=this.x,t=this.y,n=this.z,r=Math.sqrt(e*e+t*t+n*n);if(r>0){let e=1/r;this.x*=e,this.y*=e,this.z*=e}else this.x=0,this.y=0,this.z=0;return r}unit(t){t===void 0&&(t=new e);let n=this.x,r=this.y,i=this.z,a=Math.sqrt(n*n+r*r+i*i);return a>0?(a=1/a,t.x=n*a,t.y=r*a,t.z=i*a):(t.x=1,t.y=0,t.z=0),t}length(){let e=this.x,t=this.y,n=this.z;return Math.sqrt(e*e+t*t+n*n)}lengthSquared(){return this.dot(this)}distanceTo(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z;return Math.sqrt((i-t)*(i-t)+(a-n)*(a-n)+(o-r)*(o-r))}distanceSquared(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z;return(i-t)*(i-t)+(a-n)*(a-n)+(o-r)*(o-r)}scale(t,n){n===void 0&&(n=new e);let r=this.x,i=this.y,a=this.z;return n.x=t*r,n.y=t*i,n.z=t*a,n}vmul(t,n){return n===void 0&&(n=new e),n.x=t.x*this.x,n.y=t.y*this.y,n.z=t.z*this.z,n}addScaledVector(t,n,r){return r===void 0&&(r=new e),r.x=this.x+t*n.x,r.y=this.y+t*n.y,r.z=this.z+t*n.z,r}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new e),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(e,t){let n=this.length();if(n>0){let r=te,i=1/n;r.set(this.x*i,this.y*i,this.z*i);let a=ne;Math.abs(r.x)<.9?a.set(1,0,0):a.set(0,1,0),r.cross(a,e),r.cross(e,t)}else e.set(1,0,0),t.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}lerp(e,t,n){let r=this.x,i=this.y,a=this.z;n.x=r+(e.x-r)*t,n.y=i+(e.y-i)*t,n.z=a+(e.z-a)*t}almostEquals(e,t){return t===void 0&&(t=1e-6),!(Math.abs(this.x-e.x)>t||Math.abs(this.y-e.y)>t||Math.abs(this.z-e.z)>t)}almostZero(e){return e===void 0&&(e=1e-6),!(Math.abs(this.x)>e||Math.abs(this.y)>e||Math.abs(this.z)>e)}isAntiparallelTo(e,t){return this.negate(re),re.almostEquals(e,t)}clone(){return new e(this.x,this.y,this.z)}};L.ZERO=new L(0,0,0),L.UNIT_X=new L(1,0,0),L.UNIT_Y=new L(0,1,0),L.UNIT_Z=new L(0,0,1);var te=new L,ne=new L,re=new L,R=class e{constructor(e){e===void 0&&(e={}),this.lowerBound=new L,this.upperBound=new L,e.lowerBound&&this.lowerBound.copy(e.lowerBound),e.upperBound&&this.upperBound.copy(e.upperBound)}setFromPoints(e,t,n,r){let i=this.lowerBound,a=this.upperBound;i.copy(e[0]),n&&n.vmult(i,i),a.copy(i);for(let t=1;t<e.length;t++){let r=e[t];n&&(n.vmult(r,ie),r=ie),r.x>a.x&&(a.x=r.x),r.x<i.x&&(i.x=r.x),r.y>a.y&&(a.y=r.y),r.y<i.y&&(i.y=r.y),r.z>a.z&&(a.z=r.z),r.z<i.z&&(i.z=r.z)}return t&&(t.vadd(i,i),t.vadd(a,a)),r&&(i.x-=r,i.y-=r,i.z-=r,a.x+=r,a.y+=r,a.z+=r),this}copy(e){return this.lowerBound.copy(e.lowerBound),this.upperBound.copy(e.upperBound),this}clone(){return new e().copy(this)}extend(e){this.lowerBound.x=Math.min(this.lowerBound.x,e.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,e.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,e.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,e.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,e.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,e.upperBound.z)}overlaps(e){let t=this.lowerBound,n=this.upperBound,r=e.lowerBound,i=e.upperBound,a=r.x<=n.x&&n.x<=i.x||t.x<=i.x&&i.x<=n.x,o=r.y<=n.y&&n.y<=i.y||t.y<=i.y&&i.y<=n.y,s=r.z<=n.z&&n.z<=i.z||t.z<=i.z&&i.z<=n.z;return a&&o&&s}volume(){let e=this.lowerBound,t=this.upperBound;return(t.x-e.x)*(t.y-e.y)*(t.z-e.z)}contains(e){let t=this.lowerBound,n=this.upperBound,r=e.lowerBound,i=e.upperBound;return t.x<=r.x&&n.x>=i.x&&t.y<=r.y&&n.y>=i.y&&t.z<=r.z&&n.z>=i.z}getCorners(e,t,n,r,i,a,o,s){let c=this.lowerBound,l=this.upperBound;e.copy(c),t.set(l.x,c.y,c.z),n.set(l.x,l.y,c.z),r.set(c.x,l.y,l.z),i.set(l.x,c.y,l.z),a.set(c.x,l.y,c.z),o.set(c.x,c.y,l.z),s.copy(l)}toLocalFrame(e,t){let n=ae,r=n[0],i=n[1],a=n[2],o=n[3],s=n[4],c=n[5],l=n[6],u=n[7];this.getCorners(r,i,a,o,s,c,l,u);for(let t=0;t!==8;t++){let r=n[t];e.pointToLocal(r,r)}return t.setFromPoints(n)}toWorldFrame(e,t){let n=ae,r=n[0],i=n[1],a=n[2],o=n[3],s=n[4],c=n[5],l=n[6],u=n[7];this.getCorners(r,i,a,o,s,c,l,u);for(let t=0;t!==8;t++){let r=n[t];e.pointToWorld(r,r)}return t.setFromPoints(n)}overlapsRay(e){let{direction:t,from:n}=e,r=1/t.x,i=1/t.y,a=1/t.z,o=(this.lowerBound.x-n.x)*r,s=(this.upperBound.x-n.x)*r,c=(this.lowerBound.y-n.y)*i,l=(this.upperBound.y-n.y)*i,u=(this.lowerBound.z-n.z)*a,d=(this.upperBound.z-n.z)*a,f=Math.max(Math.max(Math.min(o,s),Math.min(c,l)),Math.min(u,d)),p=Math.min(Math.min(Math.max(o,s),Math.max(c,l)),Math.max(u,d));return!(p<0||f>p)}},ie=new L,ae=[new L,new L,new L,new L,new L,new L,new L,new L],oe=class{constructor(){this.matrix=[]}get(e,t){let{index:n}=e,{index:r}=t;if(r>n){let e=r;r=n,n=e}return this.matrix[(n*(n+1)>>1)+r-1]}set(e,t,n){let{index:r}=e,{index:i}=t;if(i>r){let e=i;i=r,r=e}this.matrix[(r*(r+1)>>1)+i-1]=+!!n}reset(){for(let e=0,t=this.matrix.length;e!==t;e++)this.matrix[e]=0}setNumObjects(e){this.matrix.length=e*(e-1)>>1}},se=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[e]===void 0&&(n[e]=[]),n[e].includes(t)||n[e].push(t),this}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[e]!==void 0&&n[e].includes(t))}hasAnyEventListener(e){return this._listeners!==void 0&&this._listeners[e]!==void 0}removeEventListener(e,t){if(this._listeners===void 0)return this;let n=this._listeners;if(n[e]===void 0)return this;let r=n[e].indexOf(t);return r!==-1&&n[e].splice(r,1),this}dispatchEvent(e){if(this._listeners===void 0)return this;let t=this._listeners[e.type];if(t!==void 0){e.target=this;for(let n=0,r=t.length;n<r;n++)t[n].call(this,e)}return this}},ce=class e{constructor(e,t,n,r){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),r===void 0&&(r=1),this.x=e,this.y=t,this.z=n,this.w=r}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(e,t){let n=Math.sin(t*.5);return this.x=e.x*n,this.y=e.y*n,this.z=e.z*n,this.w=Math.cos(t*.5),this}toAxisAngle(e){e===void 0&&(e=new L),this.normalize();let t=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(e.x=this.x,e.y=this.y,e.z=this.z):(e.x=this.x/n,e.y=this.y/n,e.z=this.z/n),[e,t]}setFromVectors(e,t){if(e.isAntiparallelTo(t)){let t=le,n=ue;e.tangents(t,n),this.setFromAxisAngle(t,Math.PI)}else{let n=e.cross(t);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(e.length()**2*t.length()**2)+e.dot(t),this.normalize()}return this}mult(t,n){n===void 0&&(n=new e);let r=this.x,i=this.y,a=this.z,o=this.w,s=t.x,c=t.y,l=t.z,u=t.w;return n.x=r*u+o*s+i*l-a*c,n.y=i*u+o*c+a*s-r*l,n.z=a*u+o*l+r*c-i*s,n.w=o*u-r*s-i*c-a*l,n}inverse(t){t===void 0&&(t=new e);let n=this.x,r=this.y,i=this.z,a=this.w;this.conjugate(t);let o=1/(n*n+r*r+i*i+a*a);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new e),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let e=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(e=1/e,this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}normalizeFast(){let e=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}vmult(e,t){t===void 0&&(t=new L);let n=e.x,r=e.y,i=e.z,a=this.x,o=this.y,s=this.z,c=this.w,l=c*n+o*i-s*r,u=c*r+s*n-a*i,d=c*i+a*r-o*n,f=-a*n-o*r-s*i;return t.x=l*c+f*-a+u*-s-d*-o,t.y=u*c+f*-o+d*-a-l*-s,t.z=d*c+f*-s+l*-o-u*-a,t}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w,this}toEuler(e,t){t===void 0&&(t=`YZX`);let n,r,i,a=this.x,o=this.y,s=this.z,c=this.w;switch(t){case`YZX`:let e=a*o+s*c;if(e>.499&&(n=2*Math.atan2(a,c),r=Math.PI/2,i=0),e<-.499&&(n=-2*Math.atan2(a,c),r=-Math.PI/2,i=0),n===void 0){let t=a*a,l=o*o,u=s*s;n=Math.atan2(2*o*c-2*a*s,1-2*l-2*u),r=Math.asin(2*e),i=Math.atan2(2*a*c-2*o*s,1-2*t-2*u)}break;default:throw Error(`Euler order ${t} not supported yet.`)}e.y=n,e.z=r,e.x=i}setFromEuler(e,t,n,r){r===void 0&&(r=`XYZ`);let i=Math.cos(e/2),a=Math.cos(t/2),o=Math.cos(n/2),s=Math.sin(e/2),c=Math.sin(t/2),l=Math.sin(n/2);return r===`XYZ`?(this.x=s*a*o+i*c*l,this.y=i*c*o-s*a*l,this.z=i*a*l+s*c*o,this.w=i*a*o-s*c*l):r===`YXZ`?(this.x=s*a*o+i*c*l,this.y=i*c*o-s*a*l,this.z=i*a*l-s*c*o,this.w=i*a*o+s*c*l):r===`ZXY`?(this.x=s*a*o-i*c*l,this.y=i*c*o+s*a*l,this.z=i*a*l+s*c*o,this.w=i*a*o-s*c*l):r===`ZYX`?(this.x=s*a*o-i*c*l,this.y=i*c*o+s*a*l,this.z=i*a*l-s*c*o,this.w=i*a*o+s*c*l):r===`YZX`?(this.x=s*a*o+i*c*l,this.y=i*c*o+s*a*l,this.z=i*a*l-s*c*o,this.w=i*a*o-s*c*l):r===`XZY`&&(this.x=s*a*o-i*c*l,this.y=i*c*o-s*a*l,this.z=i*a*l+s*c*o,this.w=i*a*o+s*c*l),this}clone(){return new e(this.x,this.y,this.z,this.w)}slerp(t,n,r){r===void 0&&(r=new e);let i=this.x,a=this.y,o=this.z,s=this.w,c=t.x,l=t.y,u=t.z,d=t.w,f,p,m,h,g;return(p=i*c+a*l+o*u+s*d)<0&&(p=-p,c=-c,l=-l,u=-u,d=-d),1-p>1e-6?(f=Math.acos(p),m=Math.sin(f),h=Math.sin((1-n)*f)/m,g=Math.sin(n*f)/m):(h=1-n,g=n),r.x=h*i+g*c,r.y=h*a+g*l,r.z=h*o+g*u,r.w=h*s+g*d,r}integrate(t,n,r,i){i===void 0&&(i=new e);let a=t.x*r.x,o=t.y*r.y,s=t.z*r.z,c=this.x,l=this.y,u=this.z,d=this.w,f=n*.5;return i.x+=f*(a*d+o*u-s*l),i.y+=f*(o*d+s*c-a*u),i.z+=f*(s*d+a*l-o*c),i.w+=f*(-a*c-o*l-s*u),i}},le=new L,ue=new L,de={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},z=class e{constructor(t){t===void 0&&(t={}),this.id=e.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=!t.collisionResponse||t.collisionResponse,this.collisionFilterGroup=t.collisionFilterGroup===void 0?1:t.collisionFilterGroup,this.collisionFilterMask=t.collisionFilterMask===void 0?-1:t.collisionFilterMask,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(e,t){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(e,t,n,r){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};z.idCounter=0,z.types=de;var fe=class e{constructor(e){e===void 0&&(e={}),this.position=new L,this.quaternion=new ce,e.position&&this.position.copy(e.position),e.quaternion&&this.quaternion.copy(e.quaternion)}pointToLocal(t,n){return e.pointToLocalFrame(this.position,this.quaternion,t,n)}pointToWorld(t,n){return e.pointToWorldFrame(this.position,this.quaternion,t,n)}vectorToWorldFrame(e,t){return t===void 0&&(t=new L),this.quaternion.vmult(e,t),t}static pointToLocalFrame(e,t,n,r){return r===void 0&&(r=new L),n.vsub(e,r),t.conjugate(pe),pe.vmult(r,r),r}static pointToWorldFrame(e,t,n,r){return r===void 0&&(r=new L),t.vmult(n,r),r.vadd(e,r),r}static vectorToWorldFrame(e,t,n){return n===void 0&&(n=new L),e.vmult(t,n),n}static vectorToLocalFrame(e,t,n,r){return r===void 0&&(r=new L),t.w*=-1,t.vmult(n,r),t.w*=-1,r}},pe=new ce,me=class e extends z{constructor(e){e===void 0&&(e={});let{vertices:t=[],faces:n=[],normals:r=[],axes:i,boundingSphereRadius:a}=e;super({type:z.types.CONVEXPOLYHEDRON}),this.vertices=t,this.faces=n,this.faceNormals=r,this.faceNormals.length===0&&this.computeNormals(),a?this.boundingSphereRadius=a:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=i?i.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let e=this.faces,t=this.vertices,n=this.uniqueEdges;n.length=0;let r=new L;for(let i=0;i!==e.length;i++){let a=e[i],o=a.length;for(let e=0;e!==o;e++){let i=(e+1)%o;t[a[e]].vsub(t[a[i]],r),r.normalize();let s=!1;for(let e=0;e!==n.length;e++)if(n[e].almostEquals(r)||n[e].almostEquals(r)){s=!0;break}s||n.push(r.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let e=0;e<this.faces.length;e++){for(let t=0;t<this.faces[e].length;t++)if(!this.vertices[this.faces[e][t]])throw Error(`Vertex ${this.faces[e][t]} not found!`);let t=this.faceNormals[e]||new L;this.getFaceNormal(e,t),t.negate(t),this.faceNormals[e]=t;let n=this.vertices[this.faces[e][0]];if(t.dot(n)<0){console.error(`.faceNormals[${e}] = Vec3(${t.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let t=0;t<this.faces[e].length;t++)console.warn(`.vertices[${this.faces[e][t]}] = Vec3(${this.vertices[this.faces[e][t]].toString()})`)}}}getFaceNormal(t,n){let r=this.faces[t],i=this.vertices[r[0]],a=this.vertices[r[1]],o=this.vertices[r[2]];e.computeNormal(i,a,o,n)}static computeNormal(e,t,n,r){let i=new L,a=new L;t.vsub(e,a),n.vsub(t,i),i.cross(a,r),r.isZero()||r.normalize()}clipAgainstHull(e,t,n,r,i,a,o,s,c){let l=new L,u=-1,d=-Number.MAX_VALUE;for(let e=0;e<n.faces.length;e++){l.copy(n.faceNormals[e]),i.vmult(l,l);let t=l.dot(a);t>d&&(d=t,u=e)}let f=[];for(let e=0;e<n.faces[u].length;e++){let t=n.vertices[n.faces[u][e]],a=new L;a.copy(t),i.vmult(a,a),r.vadd(a,a),f.push(a)}u>=0&&this.clipFaceAgainstHull(a,e,t,f,o,s,c)}findSeparatingAxis(e,t,n,r,i,a,o,s){let c=new L,l=new L,u=new L,d=new L,f=new L,p=new L,m=Number.MAX_VALUE,h=this;if(h.uniqueAxes)for(let o=0;o!==h.uniqueAxes.length;o++){n.vmult(h.uniqueAxes[o],c);let s=h.testSepAxis(c,e,t,n,r,i);if(s===!1)return!1;s<m&&(m=s,a.copy(c))}else{let s=o?o.length:h.faces.length;for(let l=0;l<s;l++){let s=o?o[l]:l;c.copy(h.faceNormals[s]),n.vmult(c,c);let u=h.testSepAxis(c,e,t,n,r,i);if(u===!1)return!1;u<m&&(m=u,a.copy(c))}}if(e.uniqueAxes)for(let o=0;o!==e.uniqueAxes.length;o++){i.vmult(e.uniqueAxes[o],l);let s=h.testSepAxis(l,e,t,n,r,i);if(s===!1)return!1;s<m&&(m=s,a.copy(l))}else{let o=s?s.length:e.faces.length;for(let c=0;c<o;c++){let o=s?s[c]:c;l.copy(e.faceNormals[o]),i.vmult(l,l);let u=h.testSepAxis(l,e,t,n,r,i);if(u===!1)return!1;u<m&&(m=u,a.copy(l))}}for(let o=0;o!==h.uniqueEdges.length;o++){n.vmult(h.uniqueEdges[o],d);for(let o=0;o!==e.uniqueEdges.length;o++)if(i.vmult(e.uniqueEdges[o],f),d.cross(f,p),!p.almostZero()){p.normalize();let o=h.testSepAxis(p,e,t,n,r,i);if(o===!1)return!1;o<m&&(m=o,a.copy(p))}}return r.vsub(t,u),u.dot(a)>0&&a.negate(a),!0}testSepAxis(t,n,r,i,a,o){let s=this;e.project(s,t,r,i,he),e.project(n,t,a,o,ge);let c=he[0],l=he[1],u=ge[0],d=ge[1];if(c<d||u<l)return!1;let f=c-d,p=u-l;return f<p?f:p}calculateLocalInertia(e,t){let n=new L,r=new L;this.computeLocalAABB(r,n);let i=n.x-r.x,a=n.y-r.y,o=n.z-r.z;t.x=1/12*e*(2*a*2*a+2*o*2*o),t.y=1/12*e*(2*i*2*i+2*o*2*o),t.z=1/12*e*(2*a*2*a+2*i*2*i)}getPlaneConstantOfFace(e){let t=this.faces[e],n=this.faceNormals[e],r=this.vertices[t[0]];return-n.dot(r)}clipFaceAgainstHull(e,t,n,r,i,a,o){let s=new L,c=new L,l=new L,u=new L,d=new L,f=new L,p=new L,m=new L,h=this,g=[],_=-1,v=Number.MAX_VALUE;for(let t=0;t<h.faces.length;t++){s.copy(h.faceNormals[t]),n.vmult(s,s);let r=s.dot(e);r<v&&(v=r,_=t)}if(_<0)return;let y=h.faces[_];y.connectedFaces=[];for(let e=0;e<h.faces.length;e++)for(let t=0;t<h.faces[e].length;t++)y.indexOf(h.faces[e][t])!==-1&&e!==_&&y.connectedFaces.indexOf(e)===-1&&y.connectedFaces.push(e);let b=y.length;for(let e=0;e<b;e++){let i=h.vertices[y[e]],a=h.vertices[y[(e+1)%b]];i.vsub(a,c),l.copy(c),n.vmult(l,l),t.vadd(l,l),u.copy(this.faceNormals[_]),n.vmult(u,u),t.vadd(u,u),l.cross(u,d),d.negate(d),f.copy(i),n.vmult(f,f),t.vadd(f,f);let o=y.connectedFaces[e];p.copy(this.faceNormals[o]);let s=this.getPlaneConstantOfFace(o);m.copy(p),n.vmult(m,m);let v=s-m.dot(t);for(this.clipFaceAgainstPlane(r,g,m,v);r.length;)r.shift();for(;g.length;)r.push(g.shift())}p.copy(this.faceNormals[_]);let x=this.getPlaneConstantOfFace(_);m.copy(p),n.vmult(m,m);let S=x-m.dot(t);for(let e=0;e<r.length;e++){let t=m.dot(r[e])+S;if(t<=i&&(console.log(`clamped: depth=${t} to minDist=${i}`),t=i),t<=a){let n=r[e];if(t<=1e-6){let e={point:n,normal:m,depth:t};o.push(e)}}}}clipFaceAgainstPlane(e,t,n,r){let i,a,o=e.length;if(o<2)return t;let s=e[e.length-1],c=e[0];i=n.dot(s)+r;for(let l=0;l<o;l++){if(c=e[l],a=n.dot(c)+r,i<0){if(a<0){let e=new L;e.copy(c),t.push(e)}else{let e=new L;s.lerp(c,i/(i-a),e),t.push(e)}}else if(a<0){let e=new L;s.lerp(c,i/(i-a),e),t.push(e),t.push(c)}s=c,i=a}return t}computeWorldVertices(e,t){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new L);let n=this.vertices,r=this.worldVertices;for(let i=0;i!==this.vertices.length;i++)t.vmult(n[i],r[i]),e.vadd(r[i],r[i]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(e,t){let n=this.vertices;e.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),t.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let r=0;r<this.vertices.length;r++){let i=n[r];i.x<e.x?e.x=i.x:i.x>t.x&&(t.x=i.x),i.y<e.y?e.y=i.y:i.y>t.y&&(t.y=i.y),i.z<e.z?e.z=i.z:i.z>t.z&&(t.z=i.z)}}computeWorldFaceNormals(e){let t=this.faceNormals.length;for(;this.worldFaceNormals.length<t;)this.worldFaceNormals.push(new L);let n=this.faceNormals,r=this.worldFaceNormals;for(let i=0;i!==t;i++)e.vmult(n[i],r[i]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let e=0,t=this.vertices;for(let n=0;n!==t.length;n++){let r=t[n].lengthSquared();r>e&&(e=r)}this.boundingSphereRadius=Math.sqrt(e)}calculateWorldAABB(e,t,n,r){let i=this.vertices,a,o,s,c,l,u,d=new L;for(let n=0;n<i.length;n++)d.copy(i[n]),t.vmult(d,d),e.vadd(d,d),(a===void 0||d.x<a)&&(a=d.x),(c===void 0||d.x>c)&&(c=d.x),(o===void 0||d.y<o)&&(o=d.y),(l===void 0||d.y>l)&&(l=d.y),(s===void 0||d.z<s)&&(s=d.z),(u===void 0||d.z>u)&&(u=d.z);n.set(a,o,s),r.set(c,l,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(e){e===void 0&&(e=new L);let t=this.vertices;for(let n=0;n<t.length;n++)e.vadd(t[n],e);return e.scale(1/t.length,e),e}transformAllPoints(e,t){let n=this.vertices.length,r=this.vertices;if(t){for(let e=0;e<n;e++){let n=r[e];t.vmult(n,n)}for(let e=0;e<this.faceNormals.length;e++){let n=this.faceNormals[e];t.vmult(n,n)}}if(e)for(let t=0;t<n;t++){let n=r[t];n.vadd(e,n)}}pointIsInside(e){let t=this.vertices,n=this.faces,r=this.faceNormals,i=new L;this.getAveragePointLocal(i);for(let a=0;a<this.faces.length;a++){let o=r[a],s=t[n[a][0]],c=new L;e.vsub(s,c);let l=o.dot(c),u=new L;i.vsub(s,u);let d=o.dot(u);if(l<0&&d>0||l>0&&d<0)return!1}return-1}static project(e,t,n,r,i){let a=e.vertices.length,o=_e,s=0,c=0,l=B,u=e.vertices;l.setZero(),fe.vectorToLocalFrame(n,r,t,o),fe.pointToLocalFrame(n,r,l,l);let d=l.dot(o);c=s=u[0].dot(o);for(let e=1;e<a;e++){let t=u[e].dot(o);t>s&&(s=t),t<c&&(c=t)}if(c-=d,s-=d,c>s){let e=c;c=s,s=e}i[0]=s,i[1]=c}},he=[],ge=[];new L;var _e=new L,B=new L,ve=class e extends z{constructor(e){super({type:z.types.BOX}),this.halfExtents=e,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let e=this.halfExtents.x,t=this.halfExtents.y,n=this.halfExtents.z,r=L,i=new me({vertices:[new r(-e,-t,-n),new r(e,-t,-n),new r(e,t,-n),new r(-e,t,-n),new r(-e,-t,n),new r(e,-t,n),new r(e,t,n),new r(-e,t,n)],faces:[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],axes:[new r(0,0,1),new r(0,1,0),new r(1,0,0)]});this.convexPolyhedronRepresentation=i,i.material=this.material}calculateLocalInertia(t,n){return n===void 0&&(n=new L),e.calculateInertia(this.halfExtents,t,n),n}static calculateInertia(e,t,n){n.x=1/12*t*(2*e.y*2*e.y+2*e.z*2*e.z),n.y=1/12*t*(2*e.x*2*e.x+2*e.z*2*e.z),n.z=1/12*t*(2*e.y*2*e.y+2*e.x*2*e.x)}getSideNormals(e,t){let n=this.halfExtents;if(e[0].set(n.x,0,0),e[1].set(0,n.y,0),e[2].set(0,0,n.z),e[3].set(-n.x,0,0),e[4].set(0,-n.y,0),e[5].set(0,0,-n.z),t!==void 0)for(let n=0;n!==e.length;n++)t.vmult(e[n],e[n]);return e}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(e,t,n){let r=this.halfExtents,i=[[r.x,r.y,r.z],[-r.x,r.y,r.z],[-r.x,-r.y,r.z],[-r.x,-r.y,-r.z],[r.x,-r.y,-r.z],[r.x,r.y,-r.z],[-r.x,r.y,-r.z],[r.x,-r.y,r.z]];for(let r=0;r<i.length;r++)ye.set(i[r][0],i[r][1],i[r][2]),t.vmult(ye,ye),e.vadd(ye,ye),n(ye.x,ye.y,ye.z)}calculateWorldAABB(e,t,n,r){let i=this.halfExtents;be[0].set(i.x,i.y,i.z),be[1].set(-i.x,i.y,i.z),be[2].set(-i.x,-i.y,i.z),be[3].set(-i.x,-i.y,-i.z),be[4].set(i.x,-i.y,-i.z),be[5].set(i.x,i.y,-i.z),be[6].set(-i.x,i.y,-i.z),be[7].set(i.x,-i.y,i.z);let a=be[0];t.vmult(a,a),e.vadd(a,a),r.copy(a),n.copy(a);for(let i=1;i<8;i++){let a=be[i];t.vmult(a,a),e.vadd(a,a);let o=a.x,s=a.y,c=a.z;o>r.x&&(r.x=o),s>r.y&&(r.y=s),c>r.z&&(r.z=c),o<n.x&&(n.x=o),s<n.y&&(n.y=s),c<n.z&&(n.z=c)}}},ye=new L,be=[new L,new L,new L,new L,new L,new L,new L,new L],V=class e extends se{constructor(t){t===void 0&&(t={}),super(),this.id=e.idCounter++,this.index=-1,this.world=null,this.vlambda=new L,this.collisionFilterGroup=typeof t.collisionFilterGroup==`number`?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask==`number`?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse!=`boolean`||t.collisionResponse,this.position=new L,this.previousPosition=new L,this.interpolatedPosition=new L,this.initPosition=new L,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new L,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new L,this.force=new L;let n=typeof t.mass==`number`?t.mass:0;this.mass=n,this.invMass=n>0?1/n:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping==`number`?t.linearDamping:.01,this.type=n<=0?e.STATIC:e.DYNAMIC,typeof t.type==typeof e.STATIC&&(this.type=t.type),this.allowSleep=t.allowSleep===void 0||t.allowSleep,this.sleepState=e.AWAKE,this.sleepSpeedLimit=t.sleepSpeedLimit===void 0?.1:t.sleepSpeedLimit,this.sleepTimeLimit=t.sleepTimeLimit===void 0?1:t.sleepTimeLimit,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new L,this.quaternion=new ce,this.initQuaternion=new ce,this.previousQuaternion=new ce,this.interpolatedQuaternion=new ce,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new L,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new L,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new L,this.invInertia=new L,this.invInertiaWorld=new I,this.invMassSolve=0,this.invInertiaSolve=new L,this.invInertiaWorldSolve=new I,this.fixedRotation=t.fixedRotation!==void 0&&t.fixedRotation,this.angularDamping=t.angularDamping===void 0?.01:t.angularDamping,this.linearFactor=new L(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new L(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new R,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new L,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=e.AWAKE,this.wakeUpAfterNarrowphase=!1,t===e.SLEEPING&&this.dispatchEvent(e.wakeupEvent)}sleep(){this.sleepState=e.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let n=this.sleepState,r=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;n===e.AWAKE&&r<i?(this.sleepState=e.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(e.sleepyEvent)):n===e.SLEEPY&&r>i?this.wakeUp():n===e.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(e.sleepEvent))}}updateSolveMassProperties(){this.sleepState===e.SLEEPING||this.type===e.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(e,t){return t===void 0&&(t=new L),e.vsub(this.position,t),this.quaternion.conjugate().vmult(t,t),t}vectorToLocalFrame(e,t){return t===void 0&&(t=new L),this.quaternion.conjugate().vmult(e,t),t}pointToWorldFrame(e,t){return t===void 0&&(t=new L),this.quaternion.vmult(e,t),t.vadd(this.position,t),t}vectorToWorldFrame(e,t){return t===void 0&&(t=new L),this.quaternion.vmult(e,t),t}addShape(e,t,n){let r=new L,i=new ce;return t&&r.copy(t),n&&i.copy(n),this.shapes.push(e),this.shapeOffsets.push(r),this.shapeOrientations.push(i),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=this,this}removeShape(e){let t=this.shapes.indexOf(e);return t===-1?console.warn(`Shape does not belong to the body`):(this.shapes.splice(t,1),this.shapeOffsets.splice(t,1),this.shapeOrientations.splice(t,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=null),this}updateBoundingRadius(){let e=this.shapes,t=this.shapeOffsets,n=e.length,r=0;for(let i=0;i!==n;i++){let n=e[i];n.updateBoundingSphereRadius();let a=t[i].length(),o=n.boundingSphereRadius;a+o>r&&(r=a+o)}this.boundingRadius=r}updateAABB(){let e=this.shapes,t=this.shapeOffsets,n=this.shapeOrientations,r=e.length,i=xe,a=Se,o=this.quaternion,s=this.aabb,c=Ce;for(let l=0;l!==r;l++){let r=e[l];o.vmult(t[l],i),i.vadd(this.position,i),o.mult(n[l],a),r.calculateWorldAABB(i,a,c.lowerBound,c.upperBound),l===0?s.copy(c):s.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(e){let t=this.invInertia;if(t.x!==t.y||t.y!==t.z||e){let e=we,n=Te;e.setRotationFromQuaternion(this.quaternion),e.transpose(n),e.scale(t,e),e.mmult(n,this.invInertiaWorld)}}applyForce(t,n){if(n===void 0&&(n=new L),this.type!==e.DYNAMIC)return;this.sleepState===e.SLEEPING&&this.wakeUp();let r=Ee;n.cross(t,r),this.force.vadd(t,this.force),this.torque.vadd(r,this.torque)}applyLocalForce(t,n){if(n===void 0&&(n=new L),this.type!==e.DYNAMIC)return;let r=et,i=tt;this.vectorToWorldFrame(t,r),this.vectorToWorldFrame(n,i),this.applyForce(r,i)}applyTorque(t){this.type===e.DYNAMIC&&(this.sleepState===e.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,n){if(n===void 0&&(n=new L),this.type!==e.DYNAMIC)return;this.sleepState===e.SLEEPING&&this.wakeUp();let r=n,i=nt;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let a=rt;r.cross(t,a),this.invInertiaWorld.vmult(a,a),this.angularVelocity.vadd(a,this.angularVelocity)}applyLocalImpulse(t,n){if(n===void 0&&(n=new L),this.type!==e.DYNAMIC)return;let r=it,i=at;this.vectorToWorldFrame(t,r),this.vectorToWorldFrame(n,i),this.applyImpulse(r,i)}updateMassProperties(){let e=ot;this.invMass=this.mass>0?1/this.mass:0;let t=this.inertia,n=this.fixedRotation;this.updateAABB(),e.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),ve.calculateInertia(e,this.mass,t),this.invInertia.set(t.x>0&&!n?1/t.x:0,t.y>0&&!n?1/t.y:0,t.z>0&&!n?1/t.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(e,t){let n=new L;return e.vsub(this.position,n),this.angularVelocity.cross(n,t),this.velocity.vadd(t,t),t}integrate(t,n,r){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),this.type!==e.DYNAMIC&&this.type!==e.KINEMATIC||this.sleepState===e.SLEEPING)return;let i=this.velocity,a=this.angularVelocity,o=this.position,s=this.force,c=this.torque,l=this.quaternion,u=this.invMass,d=this.invInertiaWorld,f=this.linearFactor,p=u*t;i.x+=s.x*p*f.x,i.y+=s.y*p*f.y,i.z+=s.z*p*f.z;let m=d.elements,h=this.angularFactor,g=c.x*h.x,_=c.y*h.y,v=c.z*h.z;a.x+=t*(m[0]*g+m[1]*_+m[2]*v),a.y+=t*(m[3]*g+m[4]*_+m[5]*v),a.z+=t*(m[6]*g+m[7]*_+m[8]*v),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,l.integrate(this.angularVelocity,t,this.angularFactor,l),n&&(r?l.normalizeFast():l.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};V.idCounter=0,V.COLLIDE_EVENT_NAME=`collide`,V.DYNAMIC=1,V.STATIC=2,V.KINEMATIC=4,V.AWAKE=0,V.SLEEPY=1,V.SLEEPING=2,V.wakeupEvent={type:`wakeup`},V.sleepyEvent={type:`sleepy`},V.sleepEvent={type:`sleep`};var xe=new L,Se=new ce,Ce=new R,we=new I,Te=new I;new I;var Ee=new L,et=new L,tt=new L,nt=new L,rt=new L,it=new L,at=new L,ot=new L,st=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(e,t,n){throw Error(`collisionPairs not implemented for this BroadPhase class!`)}needBroadphaseCollision(e,t){return(e.collisionFilterGroup&t.collisionFilterMask)!==0&&(t.collisionFilterGroup&e.collisionFilterMask)!==0&&((e.type&V.STATIC)===0&&e.sleepState!==V.SLEEPING||(t.type&V.STATIC)===0&&t.sleepState!==V.SLEEPING)}intersectionTest(e,t,n,r){this.useBoundingBoxes?this.doBoundingBoxBroadphase(e,t,n,r):this.doBoundingSphereBroadphase(e,t,n,r)}doBoundingSphereBroadphase(e,t,n,r){let i=ct;t.position.vsub(e.position,i);let a=(e.boundingRadius+t.boundingRadius)**2;i.lengthSquared()<a&&(n.push(e),r.push(t))}doBoundingBoxBroadphase(e,t,n,r){e.aabbNeedsUpdate&&e.updateAABB(),t.aabbNeedsUpdate&&t.updateAABB(),e.aabb.overlaps(t.aabb)&&(n.push(e),r.push(t))}makePairsUnique(e,t){let n=lt,r=ut,i=dt,a=e.length;for(let n=0;n!==a;n++)r[n]=e[n],i[n]=t[n];e.length=0,t.length=0;for(let e=0;e!==a;e++){let t=r[e].id,a=i[e].id,o=t<a?`${t},${a}`:`${a},${t}`;n[o]=e,n.keys.push(o)}for(let a=0;a!==n.keys.length;a++){let a=n.keys.pop(),o=n[a];e.push(r[o]),t.push(i[o]),delete n[a]}}setWorld(e){}static boundingSphereCheck(e,t){let n=new L;e.position.vsub(t.position,n);let r=e.shapes[0],i=t.shapes[0];return(r.boundingSphereRadius+i.boundingSphereRadius)**2>n.lengthSquared()}aabbQuery(e,t,n){return console.warn(`.aabbQuery is not implemented in this Broadphase subclass.`),[]}},ct=new L;new L,new ce,new L;var lt={keys:[]},ut=[],dt=[];new L,new L,new L;var ft=class extends st{constructor(){super()}collisionPairs(e,t,n){let r=e.bodies,i=r.length,a,o;for(let e=0;e!==i;e++)for(let i=0;i!==e;i++)a=r[e],o=r[i],this.needBroadphaseCollision(a,o)&&this.intersectionTest(a,o,t,n)}aabbQuery(e,t,n){n===void 0&&(n=[]);for(let r=0;r<e.bodies.length;r++){let i=e.bodies[r];i.aabbNeedsUpdate&&i.updateAABB(),i.aabb.overlaps(t)&&n.push(i)}return n}},pt=class{constructor(){this.rayFromWorld=new L,this.rayToWorld=new L,this.hitNormalWorld=new L,this.hitPointWorld=new L,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(e,t,n,r,i,a,o){this.rayFromWorld.copy(e),this.rayToWorld.copy(t),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(r),this.shape=i,this.body=a,this.distance=o}},mt=z.types.SPHERE,ht=z.types.PLANE,gt=z.types.BOX,_t=z.types.CYLINDER,vt=z.types.CONVEXPOLYHEDRON,yt=z.types.HEIGHTFIELD,bt=z.types.TRIMESH,xt=class e{get[mt](){return this._intersectSphere}get[ht](){return this._intersectPlane}get[gt](){return this._intersectBox}get[_t](){return this._intersectConvex}get[vt](){return this._intersectConvex}get[yt](){return this._intersectHeightfield}get[bt](){return this._intersectTrimesh}constructor(t,n){t===void 0&&(t=new L),n===void 0&&(n=new L),this.from=t.clone(),this.to=n.clone(),this.direction=new L,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=e.ANY,this.result=new pt,this.hasHit=!1,this.callback=e=>{}}intersectWorld(t,n){return this.mode=n.mode||e.ANY,this.result=n.result||new pt,this.skipBackfaces=!!n.skipBackfaces,this.collisionFilterMask=n.collisionFilterMask===void 0?-1:n.collisionFilterMask,this.collisionFilterGroup=n.collisionFilterGroup===void 0?-1:n.collisionFilterGroup,this.checkCollisionResponse=n.checkCollisionResponse===void 0||n.checkCollisionResponse,n.from&&this.from.copy(n.from),n.to&&this.to.copy(n.to),this.callback=n.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(St),Ct.length=0,t.broadphase.aabbQuery(t,St,Ct),this.intersectBodies(Ct),this.hasHit}intersectBody(e,t){t&&(this.result=t,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!e.collisionResponse||(this.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&this.collisionFilterMask)===0)return;let r=Et,i=en;for(let t=0,a=e.shapes.length;t<a;t++){let a=e.shapes[t];if((!n||a.collisionResponse)&&(e.quaternion.mult(e.shapeOrientations[t],i),e.quaternion.vmult(e.shapeOffsets[t],r),r.vadd(e.position,r),this.intersectShape(a,i,r,e),this.result.shouldStop))break}}intersectBodies(e,t){t&&(this.result=t,this.updateDirection());for(let t=0,n=e.length;!this.result.shouldStop&&t<n;t++)this.intersectBody(e[t])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(e,t,n,r){if(function(e,t,n){n.vsub(e,Sn);let r=Sn.dot(t);return t.scale(r,Cn),Cn.vadd(e,Cn),n.distanceTo(Cn)}(this.from,this.direction,n)>e.boundingSphereRadius)return;let i=this[e.type];i&&i.call(this,e,t,n,r,e)}_intersectBox(e,t,n,r,i){return this._intersectConvex(e.convexPolyhedronRepresentation,t,n,r,i)}_intersectPlane(e,t,n,r,i){let a=this.from,o=this.to,s=this.direction,c=new L(0,0,1);t.vmult(c,c);let l=new L;a.vsub(n,l);let u=l.dot(c);if(o.vsub(n,l),u*l.dot(c)>0||a.distanceTo(o)<u)return;let d=c.dot(s);if(Math.abs(d)<this.precision)return;let f=new L,p=new L,m=new L;a.vsub(n,f);let h=-c.dot(f)/d;s.scale(h,p),a.vadd(p,m),this.reportIntersection(c,m,i,r,-1)}getAABB(e){let{lowerBound:t,upperBound:n}=e,r=this.to,i=this.from;t.x=Math.min(r.x,i.x),t.y=Math.min(r.y,i.y),t.z=Math.min(r.z,i.z),n.x=Math.max(r.x,i.x),n.y=Math.max(r.y,i.y),n.z=Math.max(r.z,i.z)}_intersectHeightfield(e,t,n,r,i){e.data,e.elementSize;let a=cn;a.from.copy(this.from),a.to.copy(this.to),fe.pointToLocalFrame(n,t,a.from,a.from),fe.pointToLocalFrame(n,t,a.to,a.to),a.updateDirection();let o=ln,s,c,l,u;s=c=0,l=u=e.data.length-1;let d=new R;a.getAABB(d),e.getIndexOfPosition(d.lowerBound.x,d.lowerBound.y,o,!0),s=Math.max(s,o[0]),c=Math.max(c,o[1]),e.getIndexOfPosition(d.upperBound.x,d.upperBound.y,o,!0),l=Math.min(l,o[0]+1),u=Math.min(u,o[1]+1);for(let o=s;o<l;o++)for(let s=c;s<u;s++){if(this.result.shouldStop)return;if(e.getAabbAtIndex(o,s,d),d.overlapsRay(a)){if(e.getConvexTrianglePillar(o,s,!1),fe.pointToWorldFrame(n,t,e.pillarOffset,sn),this._intersectConvex(e.pillarConvex,t,sn,r,i,on),this.result.shouldStop)return;e.getConvexTrianglePillar(o,s,!0),fe.pointToWorldFrame(n,t,e.pillarOffset,sn),this._intersectConvex(e.pillarConvex,t,sn,r,i,on)}}}_intersectSphere(e,t,n,r,i){let a=this.from,o=this.to,s=e.radius,c=(o.x-a.x)**2+(o.y-a.y)**2+(o.z-a.z)**2,l=2*((o.x-a.x)*(a.x-n.x)+(o.y-a.y)*(a.y-n.y)+(o.z-a.z)*(a.z-n.z)),u=(a.x-n.x)**2+(a.y-n.y)**2+(a.z-n.z)**2-s**2,d=l**2-4*c*u,f=un,p=dn;if(!(d<0)){if(d===0)a.lerp(o,d,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,i,r,-1);else{let e=(-l-Math.sqrt(d))/(2*c),t=(-l+Math.sqrt(d))/(2*c);if(e>=0&&e<=1&&(a.lerp(o,e,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,i,r,-1)),this.result.shouldStop)return;t>=0&&t<=1&&(a.lerp(o,t,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,i,r,-1))}}}_intersectConvex(t,n,r,i,a,o){let s=fn,c=pn,l=o&&o.faceList||null,u=t.faces,d=t.vertices,f=t.faceNormals,p=this.direction,m=this.from,h=this.to,g=m.distanceTo(h),_=l?l.length:u.length,v=this.result;for(let t=0;!v.shouldStop&&t<_;t++){let o=l?l[t]:t,h=u[o],_=f[o];c.copy(d[h[0]]),n.vmult(c,c),c.vadd(r,c),c.vsub(m,c),n.vmult(_,s);let y=p.dot(s);if(Math.abs(y)<this.precision)continue;let b=s.dot(c)/y;if(!(b<0)){p.scale(b,tn),tn.vadd(m,tn),nn.copy(d[h[0]]),n.vmult(nn,nn),r.vadd(nn,nn);for(let t=1;!v.shouldStop&&t<h.length-1;t++){rn.copy(d[h[t]]),an.copy(d[h[t+1]]),n.vmult(rn,rn),n.vmult(an,an),r.vadd(rn,rn),r.vadd(an,an);let c=tn.distanceTo(m);!(e.pointInTriangle(tn,nn,rn,an)||e.pointInTriangle(tn,rn,nn,an))||c>g||this.reportIntersection(s,tn,a,i,o)}}}}_intersectTrimesh(t,n,r,i,a,o){let s=mn,c=bn,l=xn,u=pn,d=hn,f=gn,p=_n,m=yn,h=vn,g=t.indices;t.vertices;let _=this.from,v=this.to,y=this.direction;l.position.copy(r),l.quaternion.copy(n),fe.vectorToLocalFrame(r,n,y,d),fe.pointToLocalFrame(r,n,_,f),fe.pointToLocalFrame(r,n,v,p),p.x*=t.scale.x,p.y*=t.scale.y,p.z*=t.scale.z,f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,p.vsub(f,d),d.normalize();let b=f.distanceSquared(p);t.tree.rayQuery(this,l,c);for(let o=0,l=c.length;!this.result.shouldStop&&o!==l;o++){let l=c[o];t.getNormal(l,s),t.getVertex(g[l*3],nn),nn.vsub(f,u);let p=d.dot(s),_=s.dot(u)/p;if(_<0)continue;d.scale(_,tn),tn.vadd(f,tn),t.getVertex(g[l*3+1],rn),t.getVertex(g[l*3+2],an);let v=tn.distanceSquared(f);!(e.pointInTriangle(tn,rn,nn,an)||e.pointInTriangle(tn,nn,rn,an))||v>b||(fe.vectorToWorldFrame(n,s,h),fe.pointToWorldFrame(r,n,tn,m),this.reportIntersection(h,m,a,i,l))}c.length=0}reportIntersection(t,n,r,i,a){let o=this.from,s=this.to,c=o.distanceTo(n),l=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(l.hitFaceIndex=a===void 0?-1:a,this.mode){case e.ALL:this.hasHit=!0,l.set(o,s,t,n,r,i,c),l.hasHit=!0,this.callback(l);break;case e.CLOSEST:(c<l.distance||!l.hasHit)&&(this.hasHit=!0,l.hasHit=!0,l.set(o,s,t,n,r,i,c));break;case e.ANY:this.hasHit=!0,l.hasHit=!0,l.set(o,s,t,n,r,i,c),l.shouldStop=!0}}static pointInTriangle(e,t,n,r){r.vsub(t,Sn),n.vsub(t,wt),e.vsub(t,Tt);let i=Sn.dot(Sn),a=Sn.dot(wt),o=Sn.dot(Tt),s=wt.dot(wt),c=wt.dot(Tt),l,u;return(l=s*o-a*c)>=0&&(u=i*c-a*o)>=0&&l+u<i*s-a*a}};xt.CLOSEST=1,xt.ANY=2,xt.ALL=4;var St=new R,Ct=[],wt=new L,Tt=new L,Et=new L,en=new ce,tn=new L,nn=new L,rn=new L,an=new L;new L,new pt;var on={faceList:[0]},sn=new L,cn=new xt,ln=[],un=new L,dn=new L,fn=new L;new L,new L;var pn=new L,mn=new L,hn=new L,gn=new L,_n=new L,vn=new L,yn=new L;new R;var bn=[],xn=new fe,Sn=new L,Cn=new L,wn=class{static defaults(e,t){e===void 0&&(e={});for(let n in t)n in e||(e[n]=t[n]);return e}},Tn=class{constructor(){this.spatial=new L,this.rotational=new L}multiplyElement(e){return e.spatial.dot(this.spatial)+e.rotational.dot(this.rotational)}multiplyVectors(e,t){return e.dot(this.spatial)+t.dot(this.rotational)}},En=class e{constructor(t,n,r,i){r===void 0&&(r=-1e6),i===void 0&&(i=1e6),this.id=e.idCounter++,this.minForce=r,this.maxForce=i,this.bi=t,this.bj=n,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Tn,this.jacobianElementB=new Tn,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(e,t,n){this.a=4/(n*(1+4*t)),this.b=4*t/(1+4*t),this.eps=4/(n*n*e*(1+4*t))}computeB(e,t,n){let r=this.computeGW(),i=this.computeGq(),a=this.computeGiMf();return-i*e-r*t-a*n}computeGq(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,r=this.bj,i=n.position,a=r.position;return e.spatial.dot(i)+t.spatial.dot(a)}computeGW(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,r=this.bj,i=n.velocity,a=r.velocity,o=n.angularVelocity,s=r.angularVelocity;return e.multiplyVectors(i,o)+t.multiplyVectors(a,s)}computeGWlambda(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,r=this.bj,i=n.vlambda,a=r.vlambda,o=n.wlambda,s=r.wlambda;return e.multiplyVectors(i,o)+t.multiplyVectors(a,s)}computeGiMf(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,r=this.bj,i=n.force,a=n.torque,o=r.force,s=r.torque,c=n.invMassSolve,l=r.invMassSolve;return i.scale(c,er),o.scale(l,tr),n.invInertiaWorldSolve.vmult(a,nr),r.invInertiaWorldSolve.vmult(s,rr),e.multiplyVectors(er,nr)+t.multiplyVectors(tr,rr)}computeGiMGt(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,r=this.bj,i=n.invMassSolve,a=r.invMassSolve,o=n.invInertiaWorldSolve,s=r.invInertiaWorldSolve,c=i+a;return o.vmult(e.rotational,ir),c+=ir.dot(e.rotational),s.vmult(t.rotational,ir),c+=ir.dot(t.rotational)}addToWlambda(e){let t=this.jacobianElementA,n=this.jacobianElementB,r=this.bi,i=this.bj,a=ar;r.vlambda.addScaledVector(r.invMassSolve*e,t.spatial,r.vlambda),i.vlambda.addScaledVector(i.invMassSolve*e,n.spatial,i.vlambda),r.invInertiaWorldSolve.vmult(t.rotational,a),r.wlambda.addScaledVector(e,a,r.wlambda),i.invInertiaWorldSolve.vmult(n.rotational,a),i.wlambda.addScaledVector(e,a,i.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};En.idCounter=0;var er=new L,tr=new L,nr=new L,rr=new L,ir=new L,ar=new L,or=class extends En{constructor(e,t,n){n===void 0&&(n=1e6),super(e,t,0,n),this.restitution=0,this.ri=new L,this.rj=new L,this.ni=new L}computeB(e){let t=this.a,n=this.b,r=this.bi,i=this.bj,a=this.ri,o=this.rj,s=sr,c=cr,l=r.velocity,u=r.angularVelocity;r.force,r.torque;let d=i.velocity,f=i.angularVelocity;i.force,i.torque;let p=lr,m=this.jacobianElementA,h=this.jacobianElementB,g=this.ni;a.cross(g,s),o.cross(g,c),g.negate(m.spatial),s.negate(m.rotational),h.spatial.copy(g),h.rotational.copy(c),p.copy(i.position),p.vadd(o,p),p.vsub(r.position,p),p.vsub(a,p);let _=g.dot(p),v=this.restitution+1,y=v*d.dot(g)-v*l.dot(g)+f.dot(c)-u.dot(s),b=this.computeGiMf();return-_*t-y*n-e*b}getImpactVelocityAlongNormal(){let e=ur,t=dr,n=fr,r=pr,i=mr;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,r),this.bi.getVelocityAtWorldPoint(n,e),this.bj.getVelocityAtWorldPoint(r,t),e.vsub(t,i),this.ni.dot(i)}},sr=new L,cr=new L,lr=new L,ur=new L,dr=new L,fr=new L,pr=new L,mr=new L;new L,new L,new L,new L,new L,new L,new L,new L,new L,new L;var hr=class extends En{constructor(e,t,n){super(e,t,-n,n),this.ri=new L,this.rj=new L,this.t=new L}computeB(e){this.a;let t=this.b;this.bi,this.bj;let n=this.ri,r=this.rj,i=gr,a=_r,o=this.t;n.cross(o,i),r.cross(o,a);let s=this.jacobianElementA,c=this.jacobianElementB;o.negate(s.spatial),i.negate(s.rotational),c.spatial.copy(o),c.rotational.copy(a);let l=this.computeGW(),u=this.computeGiMf();return-l*t-e*u}},gr=new L,_r=new L,vr=class e{constructor(t,n,r){r=wn.defaults(r,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=e.idCounter++,this.materials=[t,n],this.friction=r.friction,this.restitution=r.restitution,this.contactEquationStiffness=r.contactEquationStiffness,this.contactEquationRelaxation=r.contactEquationRelaxation,this.frictionEquationStiffness=r.frictionEquationStiffness,this.frictionEquationRelaxation=r.frictionEquationRelaxation}};vr.idCounter=0;var yr=class e{constructor(t){t===void 0&&(t={});let n=``;typeof t==`string`&&(n=t,t={}),this.name=n,this.id=e.idCounter++,this.friction=t.friction===void 0?-1:t.friction,this.restitution=t.restitution===void 0?-1:t.restitution}};yr.idCounter=0,new L,new L,new L,new L,new L,new L,new L,new L,new L,new L,new L,new L,new L,new L,new L,new L,new L,new L,new L,new xt,new L,new L,new L,new L(1,0,0),new L(0,1,0),new L(0,0,1),new L,new L,new L,new L,new L,new L,new L,new L,new L,new L,new L,new L,new L,new L,new L,new L,new L,new L,new L,new L;var br=class extends me{constructor(e,t,n,r){if(e===void 0&&(e=1),t===void 0&&(t=1),n===void 0&&(n=1),r===void 0&&(r=8),e<0)throw Error(`The cylinder radiusTop cannot be negative.`);if(t<0)throw Error(`The cylinder radiusBottom cannot be negative.`);let i=r,a=[],o=[],s=[],c=[],l=[],u=Math.cos,d=Math.sin;a.push(new L(-t*d(0),-n*.5,t*u(0))),c.push(0),a.push(new L(-e*d(0),n*.5,e*u(0))),l.push(1);for(let r=0;r<i;r++){let f=2*Math.PI/i*(r+1),p=2*Math.PI/i*(r+.5);r<i-1?(a.push(new L(-t*d(f),-n*.5,t*u(f))),c.push(2*r+2),a.push(new L(-e*d(f),n*.5,e*u(f))),l.push(2*r+3),s.push([2*r,2*r+1,2*r+3,2*r+2])):s.push([2*r,2*r+1,1,0]),(i%2==1||r<i/2)&&o.push(new L(-d(p),0,u(p)))}s.push(c),o.push(new L(0,1,0));let f=[];for(let e=0;e<l.length;e++)f.push(l[l.length-e-1]);s.push(f),super({vertices:a,faces:s,axes:o}),this.type=z.types.CYLINDER,this.radiusTop=e,this.radiusBottom=t,this.height=n,this.numSegments=r}},xr=class extends z{constructor(){super({type:z.types.PLANE}),this.worldNormal=new L,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(e){let t=this.worldNormal;t.set(0,0,1),e.vmult(t,t),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(e,t){return t===void 0&&(t=new L),t}volume(){return Number.MAX_VALUE}calculateWorldAABB(e,t,n,r){Sr.set(0,0,1),t.vmult(Sr,Sr);let i=Number.MAX_VALUE;n.set(-i,-i,-i),r.set(i,i,i),Sr.x===1?r.x=e.x:Sr.x===-1&&(n.x=e.x),Sr.y===1?r.y=e.y:Sr.y===-1&&(n.y=e.y),Sr.z===1?r.z=e.z:Sr.z===-1&&(n.z=e.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},Sr=new L;new L,new L,new L,new L,new L,new L,new L,new L,new L,new L,new R,new L,new R,new L,new L,new L,new L,new L,new L,new L,new R,new L,new fe,new R;var Cr=class{constructor(){this.equations=[]}solve(e,t){return 0}addEquation(e){e.enabled&&!e.bi.isTrigger&&!e.bj.isTrigger&&this.equations.push(e)}removeEquation(e){let t=this.equations,n=t.indexOf(e);n!==-1&&t.splice(n,1)}removeAllEquations(){this.equations.length=0}},wr=class extends Cr{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(e,t){let n=0,r=this.iterations,i=this.tolerance*this.tolerance,a=this.equations,o=a.length,s=t.bodies,c=s.length,l,u,d,f,p,m;if(o!==0)for(let e=0;e!==c;e++)s[e].updateSolveMassProperties();let h=Er,g=ei,_=Tr;h.length=o,g.length=o,_.length=o;for(let t=0;t!==o;t++){let n=a[t];_[t]=0,g[t]=n.computeB(e),h[t]=1/n.computeC()}if(o!==0){for(let e=0;e!==c;e++){let t=s[e],n=t.vlambda,r=t.wlambda;n.set(0,0,0),r.set(0,0,0)}for(n=0;n!==r;n++){f=0;for(let e=0;e!==o;e++){let t=a[e];l=g[e],u=h[e],m=_[e],p=t.computeGWlambda(),d=u*(l-p-t.eps*m),m+d<t.minForce?d=t.minForce-m:m+d>t.maxForce&&(d=t.maxForce-m),_[e]+=d,f+=d>0?d:-d,t.addToWlambda(d)}if(f*f<i)break}for(let e=0;e!==c;e++){let t=s[e],n=t.velocity,r=t.angularVelocity;t.vlambda.vmul(t.linearFactor,t.vlambda),n.vadd(t.vlambda,n),t.wlambda.vmul(t.angularFactor,t.wlambda),r.vadd(t.wlambda,r)}let t=a.length,v=1/e;for(;t--;)a[t].multiplier=_[t]*v}return n}},Tr=[],Er=[],ei=[];V.STATIC;var ti=class{constructor(){this.objects=[],this.type=Object}release(){let e=arguments.length;for(let t=0;t!==e;t++)this.objects.push(t<0||arguments.length<=t?void 0:arguments[t]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw Error(`constructObject() not implemented in this Pool subclass yet!`)}resize(e){let t=this.objects;for(;t.length>e;)t.pop();for(;t.length<e;)t.push(this.constructObject());return this}},ni=class extends ti{constructor(){super(...arguments),this.type=L}constructObject(){return new L}},ri={sphereSphere:z.types.SPHERE,spherePlane:z.types.SPHERE|z.types.PLANE,boxBox:z.types.BOX|z.types.BOX,sphereBox:z.types.SPHERE|z.types.BOX,planeBox:z.types.PLANE|z.types.BOX,convexConvex:z.types.CONVEXPOLYHEDRON,sphereConvex:z.types.SPHERE|z.types.CONVEXPOLYHEDRON,planeConvex:z.types.PLANE|z.types.CONVEXPOLYHEDRON,boxConvex:z.types.BOX|z.types.CONVEXPOLYHEDRON,sphereHeightfield:z.types.SPHERE|z.types.HEIGHTFIELD,boxHeightfield:z.types.BOX|z.types.HEIGHTFIELD,convexHeightfield:z.types.CONVEXPOLYHEDRON|z.types.HEIGHTFIELD,sphereParticle:z.types.PARTICLE|z.types.SPHERE,planeParticle:z.types.PLANE|z.types.PARTICLE,boxParticle:z.types.BOX|z.types.PARTICLE,convexParticle:z.types.PARTICLE|z.types.CONVEXPOLYHEDRON,cylinderCylinder:z.types.CYLINDER,sphereCylinder:z.types.SPHERE|z.types.CYLINDER,planeCylinder:z.types.PLANE|z.types.CYLINDER,boxCylinder:z.types.BOX|z.types.CYLINDER,convexCylinder:z.types.CONVEXPOLYHEDRON|z.types.CYLINDER,heightfieldCylinder:z.types.HEIGHTFIELD|z.types.CYLINDER,particleCylinder:z.types.PARTICLE|z.types.CYLINDER,sphereTrimesh:z.types.SPHERE|z.types.TRIMESH,planeTrimesh:z.types.PLANE|z.types.TRIMESH},ii=class{get[ri.sphereSphere](){return this.sphereSphere}get[ri.spherePlane](){return this.spherePlane}get[ri.boxBox](){return this.boxBox}get[ri.sphereBox](){return this.sphereBox}get[ri.planeBox](){return this.planeBox}get[ri.convexConvex](){return this.convexConvex}get[ri.sphereConvex](){return this.sphereConvex}get[ri.planeConvex](){return this.planeConvex}get[ri.boxConvex](){return this.boxConvex}get[ri.sphereHeightfield](){return this.sphereHeightfield}get[ri.boxHeightfield](){return this.boxHeightfield}get[ri.convexHeightfield](){return this.convexHeightfield}get[ri.sphereParticle](){return this.sphereParticle}get[ri.planeParticle](){return this.planeParticle}get[ri.boxParticle](){return this.boxParticle}get[ri.convexParticle](){return this.convexParticle}get[ri.cylinderCylinder](){return this.convexConvex}get[ri.sphereCylinder](){return this.sphereConvex}get[ri.planeCylinder](){return this.planeConvex}get[ri.boxCylinder](){return this.boxConvex}get[ri.convexCylinder](){return this.convexConvex}get[ri.heightfieldCylinder](){return this.heightfieldCylinder}get[ri.particleCylinder](){return this.particleCylinder}get[ri.sphereTrimesh](){return this.sphereTrimesh}get[ri.planeTrimesh](){return this.planeTrimesh}constructor(e){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new ni,this.world=e,this.currentContactMaterial=e.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(e,t,n,r,i,a){let o;this.contactPointPool.length?(o=this.contactPointPool.pop(),o.bi=e,o.bj=t):o=new or(e,t),o.enabled=e.collisionResponse&&t.collisionResponse&&n.collisionResponse&&r.collisionResponse;let s=this.currentContactMaterial;o.restitution=s.restitution,o.setSpookParams(s.contactEquationStiffness,s.contactEquationRelaxation,this.world.dt);let c=n.material||e.material,l=r.material||t.material;return c&&l&&c.restitution>=0&&l.restitution>=0&&(o.restitution=c.restitution*l.restitution),o.si=i||n,o.sj=a||r,o}createFrictionEquationsFromContact(e,t){let n=e.bi,r=e.bj,i=e.si,a=e.sj,o=this.world,s=this.currentContactMaterial,c=s.friction,l=i.material||n.material,u=a.material||r.material;if(l&&u&&l.friction>=0&&u.friction>=0&&(c=l.friction*u.friction),c>0){let i=c*(o.frictionGravity||o.gravity).length(),a=n.invMass+r.invMass;a>0&&(a=1/a);let l=this.frictionEquationPool,u=l.length?l.pop():new hr(n,r,i*a),d=l.length?l.pop():new hr(n,r,i*a);return u.bi=d.bi=n,u.bj=d.bj=r,u.minForce=d.minForce=-i*a,u.maxForce=d.maxForce=i*a,u.ri.copy(e.ri),u.rj.copy(e.rj),d.ri.copy(e.ri),d.rj.copy(e.rj),e.ni.tangents(u.t,d.t),u.setSpookParams(s.frictionEquationStiffness,s.frictionEquationRelaxation,o.dt),d.setSpookParams(s.frictionEquationStiffness,s.frictionEquationRelaxation,o.dt),u.enabled=d.enabled=e.enabled,t.push(u,d),!0}return!1}createFrictionFromAverage(e){let t=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(t,this.frictionResult)||e===1)return;let n=this.frictionResult[this.frictionResult.length-2],r=this.frictionResult[this.frictionResult.length-1];ai.setZero(),oi.setZero(),si.setZero();let i=t.bi;t.bj;for(let n=0;n!==e;n++)(t=this.result[this.result.length-1-n]).bi===i?(ai.vsub(t.ni,ai),oi.vadd(t.rj,oi),si.vadd(t.ri,si)):(ai.vadd(t.ni,ai),oi.vadd(t.ri,oi),si.vadd(t.rj,si));let a=1/e;oi.scale(a,n.ri),si.scale(a,n.rj),r.ri.copy(n.ri),r.rj.copy(n.rj),ai.normalize(),ai.tangents(n.t,r.t)}getContacts(e,t,n,r,i,a,o){this.contactPointPool=i,this.frictionEquationPool=o,this.result=r,this.frictionResult=a;let s=ui,c=di,l=ci,u=li;for(let r=0,i=e.length;r!==i;r++){let i=e[r],a=t[r],o=null;i.material&&a.material&&(o=n.getContactMaterial(i.material,a.material)||null);let d=i.type&V.KINEMATIC&&a.type&V.STATIC||i.type&V.STATIC&&a.type&V.KINEMATIC||i.type&V.KINEMATIC&&a.type&V.KINEMATIC;for(let e=0;e<i.shapes.length;e++){i.quaternion.mult(i.shapeOrientations[e],s),i.quaternion.vmult(i.shapeOffsets[e],l),l.vadd(i.position,l);let t=i.shapes[e];for(let e=0;e<a.shapes.length;e++){a.quaternion.mult(a.shapeOrientations[e],c),a.quaternion.vmult(a.shapeOffsets[e],u),u.vadd(a.position,u);let r=a.shapes[e];if(!(t.collisionFilterMask&r.collisionFilterGroup&&r.collisionFilterMask&t.collisionFilterGroup)||l.distanceTo(u)>t.boundingSphereRadius+r.boundingSphereRadius)continue;let f=null;t.material&&r.material&&(f=n.getContactMaterial(t.material,r.material)||null),this.currentContactMaterial=f||o||n.defaultContactMaterial;let p=t.type|r.type,m=this[p];m&&(t.type<r.type?m.call(this,t,r,l,u,s,c,i,a,t,r,d):m.call(this,r,t,u,l,c,s,a,i,t,r,d))&&d&&(n.shapeOverlapKeeper.set(t.id,r.id),n.bodyOverlapKeeper.set(i.id,a.id))}}}}sphereSphere(e,t,n,r,i,a,o,s,c,l,u){if(u)return n.distanceSquared(r)<(e.radius+t.radius)**2;let d=this.createContactEquation(o,s,e,t,c,l);r.vsub(n,d.ni),d.ni.normalize(),d.ri.copy(d.ni),d.rj.copy(d.ni),d.ri.scale(e.radius,d.ri),d.rj.scale(-t.radius,d.rj),d.ri.vadd(n,d.ri),d.ri.vsub(o.position,d.ri),d.rj.vadd(r,d.rj),d.rj.vsub(s.position,d.rj),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}spherePlane(e,t,n,r,i,a,o,s,c,l,u){let d=this.createContactEquation(o,s,e,t,c,l);if(d.ni.set(0,0,1),a.vmult(d.ni,d.ni),d.ni.negate(d.ni),d.ni.normalize(),d.ni.scale(e.radius,d.ri),n.vsub(r,ra),d.ni.scale(d.ni.dot(ra),ia),ra.vsub(ia,d.rj),-ra.dot(d.ni)<=e.radius){if(u)return!0;let e=d.ri,t=d.rj;e.vadd(n,e),e.vsub(o.position,e),t.vadd(r,t),t.vsub(s.position,t),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}boxBox(e,t,n,r,i,a,o,s,c,l,u){return e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t.convexPolyhedronRepresentation,n,r,i,a,o,s,e,t,u)}sphereBox(e,t,n,r,i,a,o,s,c,l,u){let d=this.v3pool,f=pa;n.vsub(r,la),t.getSideNormals(f,a);let p=e.radius,m=!1,h=ha,g=ga,_=_a,v=null,y=0,b=0,x=0,S=null;for(let e=0,t=f.length;e!==t&&m===!1;e++){let t=ua;t.copy(f[e]);let n=t.length();t.normalize();let r=la.dot(t);if(r<n+p&&r>0){let i=da,a=fa;i.copy(f[(e+1)%3]),a.copy(f[(e+2)%3]);let o=i.length(),s=a.length();i.normalize(),a.normalize();let c=la.dot(i),l=la.dot(a);if(c<o&&c>-o&&l<s&&l>-s){let e=Math.abs(r-n-p);if((S===null||e<S)&&(S=e,b=c,x=l,v=n,h.copy(t),g.copy(i),_.copy(a),y++,u))return!0}}}if(y){m=!0;let i=this.createContactEquation(o,s,e,t,c,l);h.scale(-p,i.ri),i.ni.copy(h),i.ni.negate(i.ni),h.scale(v,h),g.scale(b,g),h.vadd(g,h),_.scale(x,_),h.vadd(_,i.rj),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.vadd(r,i.rj),i.rj.vsub(s.position,i.rj),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}let C=d.get(),w=ma;for(let i=0;i!==2&&!m;i++)for(let a=0;a!==2&&!m;a++)for(let d=0;d!==2&&!m;d++)if(C.set(0,0,0),i?C.vadd(f[0],C):C.vsub(f[0],C),a?C.vadd(f[1],C):C.vsub(f[1],C),d?C.vadd(f[2],C):C.vsub(f[2],C),r.vadd(C,w),w.vsub(n,w),w.lengthSquared()<p*p){if(u)return!0;m=!0;let i=this.createContactEquation(o,s,e,t,c,l);i.ri.copy(w),i.ri.normalize(),i.ni.copy(i.ri),i.ri.scale(p,i.ri),i.rj.copy(C),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.vadd(r,i.rj),i.rj.vsub(s.position,i.rj),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}d.release(C),C=null;let T=d.get(),E=d.get(),D=d.get(),O=d.get(),k=d.get(),A=f.length;for(let i=0;i!==A&&!m;i++)for(let a=0;a!==A&&!m;a++)if(i%3!=a%3){f[a].cross(f[i],T),T.normalize(),f[i].vadd(f[a],E),D.copy(n),D.vsub(E,D),D.vsub(r,D);let d=D.dot(T);T.scale(d,O);let h=0;for(;h===i%3||h===a%3;)h++;k.copy(n),k.vsub(O,k),k.vsub(E,k),k.vsub(r,k);let g=Math.abs(d),_=k.length();if(g<f[h].length()&&_<p){if(u)return!0;m=!0;let i=this.createContactEquation(o,s,e,t,c,l);E.vadd(O,i.rj),i.rj.copy(i.rj),k.negate(i.ni),i.ni.normalize(),i.ri.copy(i.rj),i.ri.vadd(r,i.ri),i.ri.vsub(n,i.ri),i.ri.normalize(),i.ri.scale(p,i.ri),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.vadd(r,i.rj),i.rj.vsub(s.position,i.rj),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}}d.release(T,E,D,O,k)}planeBox(e,t,n,r,i,a,o,s,c,l,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,t.convexPolyhedronRepresentation.id=t.id,this.planeConvex(e,t.convexPolyhedronRepresentation,n,r,i,a,o,s,e,t,u)}convexConvex(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=ao;if(!(n.distanceTo(r)>e.boundingSphereRadius+t.boundingSphereRadius)&&e.findSeparatingAxis(t,n,i,r,a,p,d,f)){let d=[],f=oo;e.clipAgainstHull(n,i,t,r,a,p,-100,100,d);let m=0;for(let i=0;i!==d.length;i++){if(u)return!0;let a=this.createContactEquation(o,s,e,t,c,l),h=a.ri,g=a.rj;p.negate(a.ni),d[i].normal.negate(f),f.scale(d[i].depth,f),d[i].point.vadd(f,h),g.copy(d[i].point),h.vsub(n,h),g.vsub(r,g),h.vadd(n,h),h.vsub(o.position,h),g.vadd(r,g),g.vsub(s.position,g),this.result.push(a),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(a,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}}sphereConvex(e,t,n,r,i,a,o,s,c,l,u){let d=this.v3pool;n.vsub(r,va);let f=t.faceNormals,p=t.faces,m=t.vertices,h=e.radius,g=!1;for(let i=0;i!==m.length;i++){let d=m[i],f=Sa;a.vmult(d,f),r.vadd(f,f);let p=xa;if(f.vsub(n,p),p.lengthSquared()<h*h){if(u)return!0;g=!0;let i=this.createContactEquation(o,s,e,t,c,l);i.ri.copy(p),i.ri.normalize(),i.ni.copy(i.ri),i.ri.scale(h,i.ri),f.vsub(r,i.rj),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.vadd(r,i.rj),i.rj.vsub(s.position,i.rj),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult);return}}for(let i=0,_=p.length;i!==_&&g===!1;i++){let _=f[i],v=p[i],y=Ca;a.vmult(_,y);let b=wa;a.vmult(m[v[0]],b),b.vadd(r,b);let x=Ta;y.scale(-h,x),n.vadd(x,x);let S=Ea;x.vsub(b,S);let C=S.dot(y),w=eo;if(n.vsub(b,w),C<0&&w.dot(y)>0){let i=[];for(let e=0,t=v.length;e!==t;e++){let t=d.get();a.vmult(m[v[e]],t),r.vadd(t,t),i.push(t)}if(ca(i,y,n)){if(u)return!0;g=!0;let a=this.createContactEquation(o,s,e,t,c,l);y.scale(-h,a.ri),y.negate(a.ni);let f=d.get();y.scale(-C,f);let p=d.get();y.scale(-h,p),n.vsub(r,a.rj),a.rj.vadd(p,a.rj),a.rj.vadd(f,a.rj),a.rj.vadd(r,a.rj),a.rj.vsub(s.position,a.rj),a.ri.vadd(n,a.ri),a.ri.vsub(o.position,a.ri),d.release(f),d.release(p),this.result.push(a),this.createFrictionEquationsFromContact(a,this.frictionResult);for(let e=0,t=i.length;e!==t;e++)d.release(i[e]);return}for(let f=0;f!==v.length;f++){let p=d.get(),g=d.get();a.vmult(m[v[(f+1)%v.length]],p),a.vmult(m[v[(f+2)%v.length]],g),r.vadd(p,p),r.vadd(g,g);let _=ya;g.vsub(p,_);let y=ba;_.unit(y);let b=d.get(),x=d.get();n.vsub(p,x);let S=x.dot(y);y.scale(S,b),b.vadd(p,b);let C=d.get();if(b.vsub(n,C),S>0&&S*S<_.lengthSquared()&&C.lengthSquared()<h*h){if(u)return!0;let a=this.createContactEquation(o,s,e,t,c,l);b.vsub(r,a.rj),b.vsub(n,a.ni),a.ni.normalize(),a.ni.scale(h,a.ri),a.rj.vadd(r,a.rj),a.rj.vsub(s.position,a.rj),a.ri.vadd(n,a.ri),a.ri.vsub(o.position,a.ri),this.result.push(a),this.createFrictionEquationsFromContact(a,this.frictionResult);for(let e=0,t=i.length;e!==t;e++)d.release(i[e]);d.release(p),d.release(g),d.release(b),d.release(C),d.release(x);return}d.release(p),d.release(g),d.release(b),d.release(C),d.release(x)}for(let e=0,t=i.length;e!==t;e++)d.release(i[e])}}}planeConvex(e,t,n,r,i,a,o,s,c,l,u){let d=to,f=no;f.set(0,0,1),i.vmult(f,f);let p=0,m=ro;for(let i=0;i!==t.vertices.length;i++)if(d.copy(t.vertices[i]),a.vmult(d,d),r.vadd(d,d),d.vsub(n,m),f.dot(m)<=0){if(u)return!0;let i=this.createContactEquation(o,s,e,t,c,l),a=io;f.scale(f.dot(m),a),d.vsub(a,a),a.vsub(n,i.ri),i.ni.copy(f),d.vsub(r,i.rj),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.vadd(r,i.rj),i.rj.vsub(s.position,i.rj),this.result.push(i),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(i,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}boxConvex(e,t,n,r,i,a,o,s,c,l,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t,n,r,i,a,o,s,e,t,u)}sphereHeightfield(e,t,n,r,i,a,o,s,c,l,u){let d=t.data,f=e.radius,p=t.elementSize,m=xo,h=bo;fe.pointToLocalFrame(r,a,n,h);let g=Math.floor((h.x-f)/p)-1,_=Math.ceil((h.x+f)/p)+1,v=Math.floor((h.y-f)/p)-1,y=Math.ceil((h.y+f)/p)+1;if(_<0||y<0||g>d.length||v>d[0].length)return;g<0&&(g=0),_<0&&(_=0),v<0&&(v=0),y<0&&(y=0),g>=d.length&&(g=d.length-1),_>=d.length&&(_=d.length-1),y>=d[0].length&&(y=d[0].length-1),v>=d[0].length&&(v=d[0].length-1);let b=[];t.getRectMinMax(g,v,_,y,b);let x=b[0],S=b[1];if(h.z-f>S||h.z+f<x)return;let C=this.result;for(let c=g;c<_;c++)for(let l=v;l<y;l++){let d=C.length,f=!1;if(t.getConvexTrianglePillar(c,l,!1),fe.pointToWorldFrame(r,a,t.pillarOffset,m),n.distanceTo(m)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(f=this.sphereConvex(e,t.pillarConvex,n,m,i,a,o,s,e,t,u)),u&&f||(t.getConvexTrianglePillar(c,l,!0),fe.pointToWorldFrame(r,a,t.pillarOffset,m),n.distanceTo(m)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(f=this.sphereConvex(e,t.pillarConvex,n,m,i,a,o,s,e,t,u)),u&&f))return!0;if(C.length-d>2)return}}boxHeightfield(e,t,n,r,i,a,o,s,c,l,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexHeightfield(e.convexPolyhedronRepresentation,t,n,r,i,a,o,s,e,t,u)}convexHeightfield(e,t,n,r,i,a,o,s,c,l,u){let d=t.data,f=t.elementSize,p=e.boundingSphereRadius,m=vo,h=yo,g=_o;fe.pointToLocalFrame(r,a,n,g);let _=Math.floor((g.x-p)/f)-1,v=Math.ceil((g.x+p)/f)+1,y=Math.floor((g.y-p)/f)-1,b=Math.ceil((g.y+p)/f)+1;if(v<0||b<0||_>d.length||y>d[0].length)return;_<0&&(_=0),v<0&&(v=0),y<0&&(y=0),b<0&&(b=0),_>=d.length&&(_=d.length-1),v>=d.length&&(v=d.length-1),b>=d[0].length&&(b=d[0].length-1),y>=d[0].length&&(y=d[0].length-1);let x=[];t.getRectMinMax(_,y,v,b,x);let S=x[0],C=x[1];if(!(g.z-p>C||g.z+p<S))for(let c=_;c<v;c++)for(let l=y;l<b;l++){let d=!1;if(t.getConvexTrianglePillar(c,l,!1),fe.pointToWorldFrame(r,a,t.pillarOffset,m),n.distanceTo(m)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(d=this.convexConvex(e,t.pillarConvex,n,m,i,a,o,s,null,null,u,h,null)),u&&d||(t.getConvexTrianglePillar(c,l,!0),fe.pointToWorldFrame(r,a,t.pillarOffset,m),n.distanceTo(m)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(d=this.convexConvex(e,t.pillarConvex,n,m,i,a,o,s,null,null,u,h,null)),u&&d))return!0}}sphereParticle(e,t,n,r,i,a,o,s,c,l,u){let d=uo;if(d.set(0,0,1),r.vsub(n,d),d.lengthSquared()<=e.radius*e.radius){if(u)return!0;let n=this.createContactEquation(s,o,t,e,c,l);d.normalize(),n.rj.copy(d),n.rj.scale(e.radius,n.rj),n.ni.copy(d),n.ni.negate(n.ni),n.ri.set(0,0,0),this.result.push(n),this.createFrictionEquationsFromContact(n,this.frictionResult)}}planeParticle(e,t,n,r,i,a,o,s,c,l,u){let d=so;d.set(0,0,1),o.quaternion.vmult(d,d);let f=co;if(r.vsub(o.position,f),d.dot(f)<=0){if(u)return!0;let n=this.createContactEquation(s,o,t,e,c,l);n.ni.copy(d),n.ni.negate(n.ni),n.ri.set(0,0,0);let i=lo;d.scale(d.dot(r),i),r.vsub(i,i),n.rj.copy(i),this.result.push(n),this.createFrictionEquationsFromContact(n,this.frictionResult)}}boxParticle(e,t,n,r,i,a,o,s,c,l,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexParticle(e.convexPolyhedronRepresentation,t,n,r,i,a,o,s,e,t,u)}convexParticle(e,t,n,r,i,a,o,s,c,l,u){let d=-1,f=mo,p=go,m=null,h=po;if(h.copy(r),h.vsub(n,h),i.conjugate(fo),fo.vmult(h,h),e.pointIsInside(h)){e.worldVerticesNeedsUpdate&&e.computeWorldVertices(n,i),e.worldFaceNormalsNeedsUpdate&&e.computeWorldFaceNormals(i);for(let t=0,n=e.faces.length;t!==n;t++){let n=[e.worldVertices[e.faces[t][0]]],i=e.worldFaceNormals[t];r.vsub(n[0],ho);let a=-i.dot(ho);if(m===null||Math.abs(a)<Math.abs(m)){if(u)return!0;m=a,d=t,f.copy(i)}}if(d!==-1){let i=this.createContactEquation(s,o,t,e,c,l);f.scale(m,p),p.vadd(r,p),p.vsub(n,p),i.rj.copy(p),f.negate(i.ni),i.ri.set(0,0,0);let a=i.ri,u=i.rj;a.vadd(r,a),a.vsub(s.position,a),u.vadd(n,u),u.vsub(o.position,u),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}else console.warn(`Point found inside convex, but did not find penetrating face!`)}}heightfieldCylinder(e,t,n,r,i,a,o,s,c,l,u){return this.convexHeightfield(t,e,r,n,a,i,s,o,c,l,u)}particleCylinder(e,t,n,r,i,a,o,s,c,l,u){return this.convexParticle(t,e,r,n,a,i,s,o,c,l,u)}sphereTrimesh(e,t,n,r,i,a,o,s,c,l,u){let d=yi,f=bi,p=xi,m=Si,h=Ci,g=wi,_=ta,v=vi,y=gi,b=na;fe.pointToLocalFrame(r,a,n,h);let x=e.radius;_.lowerBound.set(h.x-x,h.y-x,h.z-x),_.upperBound.set(h.x+x,h.y+x,h.z+x),t.getTrianglesInAABB(_,b);let S=_i,C=e.radius*e.radius;for(let i=0;i<b.length;i++)for(let d=0;d<3;d++)if(t.getVertex(t.indices[b[i]*3+d],S),S.vsub(h,y),y.lengthSquared()<=C){if(v.copy(S),fe.pointToWorldFrame(r,a,v,S),S.vsub(n,y),u)return!0;let i=this.createContactEquation(o,s,e,t,c,l);i.ni.copy(y),i.ni.normalize(),i.ri.copy(i.ni),i.ri.scale(e.radius,i.ri),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.copy(S),i.rj.vsub(s.position,i.rj),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}for(let i=0;i<b.length;i++)for(let _=0;_<3;_++){t.getVertex(t.indices[b[i]*3+_],d),t.getVertex(t.indices[b[i]*3+(_+1)%3],f),f.vsub(d,p),h.vsub(f,g);let v=g.dot(p);h.vsub(d,g);let y=g.dot(p);if(y>0&&v<0&&(h.vsub(d,g),m.copy(p),m.normalize(),y=g.dot(m),m.scale(y,g),g.vadd(d,g),g.distanceTo(h)<e.radius)){if(u)return!0;let i=this.createContactEquation(o,s,e,t,c,l);g.vsub(h,i.ni),i.ni.normalize(),i.ni.scale(e.radius,i.ri),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),fe.pointToWorldFrame(r,a,g,g),g.vsub(s.position,i.rj),fe.vectorToWorldFrame(a,i.ni,i.ni),fe.vectorToWorldFrame(a,i.ri,i.ri),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}}let w=Ti,T=Ei,E=ea,D=hi;for(let i=0,d=b.length;i!==d;i++){t.getTriangleVertices(b[i],w,T,E),t.getNormal(b[i],D),h.vsub(w,g);let d=g.dot(D);if(D.scale(d,g),h.vsub(g,g),d=g.distanceTo(h),xt.pointInTriangle(g,w,T,E)&&d<e.radius){if(u)return!0;let i=this.createContactEquation(o,s,e,t,c,l);g.vsub(h,i.ni),i.ni.normalize(),i.ni.scale(e.radius,i.ri),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),fe.pointToWorldFrame(r,a,g,g),g.vsub(s.position,i.rj),fe.vectorToWorldFrame(a,i.ni,i.ni),fe.vectorToWorldFrame(a,i.ri,i.ri),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}}b.length=0}planeTrimesh(e,t,n,r,i,a,o,s,c,l,u){let d=new L,f=fi;f.set(0,0,1),i.vmult(f,f);for(let i=0;i<t.vertices.length/3;i++){t.getVertex(i,d);let p=new L;p.copy(d),fe.pointToWorldFrame(r,a,p,d);let m=pi;if(d.vsub(n,m),f.dot(m)<=0){if(u)return!0;let n=this.createContactEquation(o,s,e,t,c,l);n.ni.copy(f);let r=mi;f.scale(m.dot(f),r),d.vsub(r,r),n.ri.copy(r),n.ri.vsub(o.position,n.ri),n.rj.copy(d),n.rj.vsub(s.position,n.rj),this.result.push(n),this.createFrictionEquationsFromContact(n,this.frictionResult)}}}},ai=new L,oi=new L,si=new L,ci=new L,li=new L,ui=new ce,di=new ce,fi=new L,pi=new L,mi=new L,hi=new L,gi=new L;new L;var _i=new L,vi=new L,yi=new L,bi=new L,xi=new L,Si=new L,Ci=new L,wi=new L,Ti=new L,Ei=new L,ea=new L,ta=new R,na=[],ra=new L,ia=new L,aa=new L,oa=new L,sa=new L;function ca(e,t,n){let r=null,i=e.length;for(let a=0;a!==i;a++){let o=e[a],s=aa;e[(a+1)%i].vsub(o,s);let c=oa;s.cross(t,c);let l=sa;n.vsub(o,l);let u=c.dot(l);if(r===null||u>0&&r===!0||u<=0&&r===!1)r===null&&(r=u>0);else return!1}return!0}var la=new L,ua=new L,da=new L,fa=new L,pa=[new L,new L,new L,new L,new L,new L],ma=new L,ha=new L,ga=new L,_a=new L,va=new L,ya=new L,ba=new L,xa=new L,Sa=new L,Ca=new L,wa=new L,Ta=new L,Ea=new L,eo=new L;new L,new L;var to=new L,no=new L,ro=new L,io=new L,ao=new L,oo=new L,so=new L,co=new L,lo=new L,uo=new L,fo=new ce,po=new L;new L;var mo=new L,ho=new L,go=new L,_o=new L,vo=new L,yo=[0],bo=new L,xo=new L,So=class{constructor(){this.current=[],this.previous=[]}getKey(e,t){if(t<e){let n=t;t=e,e=n}return e<<16|t}set(e,t){let n=this.getKey(e,t),r=this.current,i=0;for(;n>r[i];)i++;if(n!==r[i]){for(let e=r.length-1;e>=i;e--)r[e+1]=r[e];r[i]=n}}tick(){let e=this.current;this.current=this.previous,this.previous=e,this.current.length=0}getDiff(e,t){let n=this.current,r=this.previous,i=n.length,a=r.length,o=0;for(let t=0;t<i;t++){let i=n[t];for(;i>r[o];)o++;i===r[o]||Co(e,i)}o=0;for(let e=0;e<a;e++){let i=r[e];for(;i>n[o];)o++;n[o]===i||Co(t,i)}}};function Co(e,t){e.push((t&0xffff0000)>>16,t&65535)}var wo=(e,t)=>e<t?`${e}-${t}`:`${t}-${e}`,To=class{constructor(){this.data={keys:[]}}get(e,t){let n=wo(e,t);return this.data[n]}set(e,t,n){let r=wo(e,t);this.get(e,t)||this.data.keys.push(r),this.data[r]=n}delete(e,t){let n=wo(e,t),r=this.data.keys.indexOf(n);r!==-1&&this.data.keys.splice(r,1),delete this.data[n]}reset(){let e=this.data,t=e.keys;for(;t.length>0;){let n=t.pop();delete e[n]}}},Eo=class extends se{constructor(e){e===void 0&&(e={}),super(),this.dt=-1,this.allowSleep=!!e.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=e.quatNormalizeSkip===void 0?0:e.quatNormalizeSkip,this.quatNormalizeFast=e.quatNormalizeFast!==void 0&&e.quatNormalizeFast,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new L,e.gravity&&this.gravity.copy(e.gravity),e.frictionGravity&&(this.frictionGravity=new L,this.frictionGravity.copy(e.frictionGravity)),this.broadphase=e.broadphase===void 0?new ft:e.broadphase,this.bodies=[],this.hasActiveBodies=!1,this.solver=e.solver===void 0?new wr:e.solver,this.constraints=[],this.narrowphase=new ii(this),this.collisionMatrix=new oe,this.collisionMatrixPrevious=new oe,this.bodyOverlapKeeper=new So,this.shapeOverlapKeeper=new So,this.contactmaterials=[],this.contactMaterialTable=new To,this.defaultMaterial=new yr(`default`),this.defaultContactMaterial=new vr(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:`addBody`,body:null},this.removeBodyEvent={type:`removeBody`,body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(e,t){return this.contactMaterialTable.get(e.id,t.id)}collisionMatrixTick(){let e=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=e,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(e){this.constraints.push(e)}removeConstraint(e){let t=this.constraints.indexOf(e);t!==-1&&this.constraints.splice(t,1)}rayTest(e,t,n){n instanceof pt?this.raycastClosest(e,t,{skipBackfaces:!0},n):this.raycastAll(e,t,{skipBackfaces:!0},n)}raycastAll(e,t,n,r){return n===void 0&&(n={}),n.mode=xt.ALL,n.from=e,n.to=t,n.callback=r,es.intersectWorld(this,n)}raycastAny(e,t,n,r){return n===void 0&&(n={}),n.mode=xt.ANY,n.from=e,n.to=t,n.result=r,es.intersectWorld(this,n)}raycastClosest(e,t,n,r){return n===void 0&&(n={}),n.mode=xt.CLOSEST,n.from=e,n.to=t,n.result=r,es.intersectWorld(this,n)}addBody(e){this.bodies.includes(e)||(e.index=this.bodies.length,this.bodies.push(e),e.world=this,e.initPosition.copy(e.position),e.initVelocity.copy(e.velocity),e.timeLastSleepy=this.time,e instanceof V&&(e.initAngularVelocity.copy(e.angularVelocity),e.initQuaternion.copy(e.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=e,this.idToBodyMap[e.id]=e,this.dispatchEvent(this.addBodyEvent))}removeBody(e){e.world=null;let t=this.bodies.length-1,n=this.bodies,r=n.indexOf(e);if(r!==-1){n.splice(r,1);for(let e=0;e!==n.length;e++)n[e].index=e;this.collisionMatrix.setNumObjects(t),this.removeBodyEvent.body=e,delete this.idToBodyMap[e.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(e){return this.idToBodyMap[e]}getShapeById(e){let t=this.bodies;for(let n=0;n<t.length;n++){let r=t[n].shapes;for(let t=0;t<r.length;t++){let n=r[t];if(n.id===e)return n}}return null}addContactMaterial(e){this.contactmaterials.push(e),this.contactMaterialTable.set(e.materials[0].id,e.materials[1].id,e)}removeContactMaterial(e){let t=this.contactmaterials.indexOf(e);t!==-1&&(this.contactmaterials.splice(t,1),this.contactMaterialTable.delete(e.materials[0].id,e.materials[1].id))}fixedStep(e,t){e===void 0&&(e=1/60),t===void 0&&(t=10);let n=ts.now()/1e3;if(!this.lastCallTime)this.step(e,void 0,t);else{let r=n-this.lastCallTime;this.step(e,r,t)}this.lastCallTime=n}step(e,t,n){if(n===void 0&&(n=10),t===void 0)this.internalStep(e),this.time+=e;else{this.accumulator+=t;let r=ts.now(),i=0;for(;this.accumulator>=e&&i<n&&(this.internalStep(e),this.accumulator-=e,i++,!(ts.now()-r>e*1e3)););this.accumulator%=e;let a=this.accumulator/e;for(let e=0;e!==this.bodies.length;e++){let t=this.bodies[e];t.previousPosition.lerp(t.position,a,t.interpolatedPosition),t.previousQuaternion.slerp(t.quaternion,a,t.interpolatedQuaternion),t.previousQuaternion.normalize()}this.time+=t}}internalStep(e){this.dt=e;let t=this.contacts,n=ss,r=cs,i=this.bodies.length,a=this.bodies,o=this.solver,s=this.gravity,c=this.doProfiling,l=this.profile,u=V.DYNAMIC,d=-1/0,f=this.constraints,p=os;s.length();let m=s.x,h=s.y,g=s.z,_=0;for(c&&(d=ts.now()),_=0;_!==i;_++){let e=a[_];if(e.type===u){let t=e.force,n=e.mass;t.x+=n*m,t.y+=n*h,t.z+=n*g}}for(let e=0,t=this.subsystems.length;e!==t;e++)this.subsystems[e].update();c&&(d=ts.now()),n.length=0,r.length=0,this.broadphase.collisionPairs(this,n,r),c&&(l.broadphase=ts.now()-d);let v=f.length;for(_=0;_!==v;_++){let e=f[_];if(!e.collideConnected)for(let t=n.length-1;t>=0;--t)(e.bodyA===n[t]&&e.bodyB===r[t]||e.bodyB===n[t]&&e.bodyA===r[t])&&(n.splice(t,1),r.splice(t,1))}this.collisionMatrixTick(),c&&(d=ts.now());let y=as,b=t.length;for(_=0;_!==b;_++)y.push(t[_]);t.length=0;let x=this.frictionEquations.length;for(_=0;_!==x;_++)p.push(this.frictionEquations[_]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,r,this,t,y,this.frictionEquations,p),c&&(l.narrowphase=ts.now()-d),c&&(d=ts.now()),_=0;_<this.frictionEquations.length;_++)o.addEquation(this.frictionEquations[_]);let S=t.length;for(let e=0;e!==S;e++){let n=t[e],r=n.bi,i=n.bj,a=n.si,s=n.sj,c;c=r.material&&i.material&&this.getContactMaterial(r.material,i.material)||this.defaultContactMaterial,c.friction,r.material&&i.material&&(r.material.friction>=0&&i.material.friction>=0&&r.material.friction*i.material.friction,r.material.restitution>=0&&i.material.restitution>=0&&(n.restitution=r.material.restitution*i.material.restitution)),o.addEquation(n),r.allowSleep&&r.type===V.DYNAMIC&&r.sleepState===V.SLEEPING&&i.sleepState===V.AWAKE&&i.type!==V.STATIC&&i.velocity.lengthSquared()+i.angularVelocity.lengthSquared()>=i.sleepSpeedLimit**2*2&&(r.wakeUpAfterNarrowphase=!0),i.allowSleep&&i.type===V.DYNAMIC&&i.sleepState===V.SLEEPING&&r.sleepState===V.AWAKE&&r.type!==V.STATIC&&r.velocity.lengthSquared()+r.angularVelocity.lengthSquared()>=r.sleepSpeedLimit**2*2&&(i.wakeUpAfterNarrowphase=!0),this.collisionMatrix.set(r,i,!0),this.collisionMatrixPrevious.get(r,i)||(is.body=i,is.contact=n,r.dispatchEvent(is),is.body=r,i.dispatchEvent(is)),this.bodyOverlapKeeper.set(r.id,i.id),this.shapeOverlapKeeper.set(a.id,s.id)}for(this.emitContactEvents(),c&&(l.makeContactConstraints=ts.now()-d,d=ts.now()),_=0;_!==i;_++){let e=a[_];e.wakeUpAfterNarrowphase&&=(e.wakeUp(),!1)}for(v=f.length,_=0;_!==v;_++){let e=f[_];e.update();for(let t=0,n=e.equations.length;t!==n;t++){let n=e.equations[t];o.addEquation(n)}}o.solve(e,this),c&&(l.solve=ts.now()-d),o.removeAllEquations();let C=Math.pow;for(_=0;_!==i;_++){let t=a[_];if(t.type&u){let n=C(1-t.linearDamping,e),r=t.velocity;r.scale(n,r);let i=t.angularVelocity;if(i){let n=C(1-t.angularDamping,e);i.scale(n,i)}}}this.dispatchEvent(rs),c&&(d=ts.now());let w=this.stepnumber%(this.quatNormalizeSkip+1)===0,T=this.quatNormalizeFast;for(_=0;_!==i;_++)a[_].integrate(e,w,T);this.clearForces(),this.broadphase.dirty=!0,c&&(l.integrate=ts.now()-d),this.stepnumber+=1,this.dispatchEvent(ns);let E=!0;if(this.allowSleep)for(E=!1,_=0;_!==i;_++){let e=a[_];e.sleepTick(this.time),e.sleepState!==V.SLEEPING&&(E=!0)}this.hasActiveBodies=E}emitContactEvents(){let e=this.hasAnyEventListener(`beginContact`),t=this.hasAnyEventListener(`endContact`);if((e||t)&&this.bodyOverlapKeeper.getDiff(ls,us),e){for(let e=0,t=ls.length;e<t;e+=2)ds.bodyA=this.getBodyById(ls[e]),ds.bodyB=this.getBodyById(ls[e+1]),this.dispatchEvent(ds);ds.bodyA=ds.bodyB=null}if(t){for(let e=0,t=us.length;e<t;e+=2)fs.bodyA=this.getBodyById(us[e]),fs.bodyB=this.getBodyById(us[e+1]),this.dispatchEvent(fs);fs.bodyA=fs.bodyB=null}ls.length=us.length=0;let n=this.hasAnyEventListener(`beginShapeContact`),r=this.hasAnyEventListener(`endShapeContact`);if((n||r)&&this.shapeOverlapKeeper.getDiff(ls,us),n){for(let e=0,t=ls.length;e<t;e+=2){let t=this.getShapeById(ls[e]),n=this.getShapeById(ls[e+1]);ps.shapeA=t,ps.shapeB=n,t&&(ps.bodyA=t.body),n&&(ps.bodyB=n.body),this.dispatchEvent(ps)}ps.bodyA=ps.bodyB=ps.shapeA=ps.shapeB=null}if(r){for(let e=0,t=us.length;e<t;e+=2){let t=this.getShapeById(us[e]),n=this.getShapeById(us[e+1]);ms.shapeA=t,ms.shapeB=n,t&&(ms.bodyA=t.body),n&&(ms.bodyB=n.body),this.dispatchEvent(ms)}ms.bodyA=ms.bodyB=ms.shapeA=ms.shapeB=null}}clearForces(){let e=this.bodies,t=e.length;for(let n=0;n!==t;n++){let t=e[n];t.force,t.torque,t.force.set(0,0,0),t.torque.set(0,0,0)}}};new R;var es=new xt,ts=globalThis.performance||{};if(!ts.now){let e=Date.now();ts.timing&&ts.timing.navigationStart&&(e=ts.timing.navigationStart),ts.now=()=>Date.now()-e}new L;var ns={type:`postStep`},rs={type:`preStep`},is={type:V.COLLIDE_EVENT_NAME,body:null,contact:null},as=[],os=[],ss=[],cs=[],ls=[],us=[],ds={type:`beginContact`,bodyA:null,bodyB:null},fs={type:`endContact`,bodyA:null,bodyB:null},ps={type:`beginShapeContact`,bodyA:null,bodyB:null,shapeA:null,shapeB:null},ms={type:`endShapeContact`,bodyA:null,bodyB:null,shapeA:null,shapeB:null},hs=.258,gs=.685,_s=.025,vs=.015;function ys(e){let t=e===20?.415:.32;return{overall:e===20?2.2:2.01,sleeveStart:gs,sleeveLen:t,sleeveEnd:gs+t,sleeveRadius:_s,collarRadius:.034,shaftRadius:e===20?.014:.0125,axisY:hs}}var bs={25:{radius:.225,thickness:.0635,boreRadius:.035},20:{radius:.225,thickness:.0538,boreRadius:.035},15:{radius:.225,thickness:.0445,boreRadius:.035},10:{radius:.225,thickness:.0318,boreRadius:.035},5:{radius:.115,thickness:.026,boreRadius:.035},2.5:{radius:.105,thickness:.019,boreRadius:.035},1.25:{radius:.095,thickness:.016,boreRadius:.035}},xs={25:.225,20:.225,15:.202,10:.175,5:.115,2.5:.105,1.25:.092},Ss=1/180,Cs=-9.81,ws=class{world;plates=[];barKg;sleeveBody;collarBody;floorBody;barMat;plateMat;floorMat;grab=null;collarLocked=!1;simTime=0;accumulator=0;nextId=1;events=[];bodyToPlate=new Map;constructor(e=20){this.barKg=e,this.world=new Eo,this.world.gravity.set(0,Cs,0),this.world.broadphase=new ft,this.world.allowSleep=!1,this.world.solver.iterations=14,this.world.solver.tolerance=5e-4,this.barMat=new yr(`steel`),this.plateMat=new yr(`iron`),this.floorMat=new yr(`rubber`),this.world.addContactMaterial(new vr(this.plateMat,this.barMat,{friction:.11,restitution:.22})),this.world.addContactMaterial(new vr(this.plateMat,this.plateMat,{friction:.34,restitution:.14})),this.world.addContactMaterial(new vr(this.plateMat,this.floorMat,{friction:.62,restitution:.32})),this.floorBody=new V({mass:0,material:this.floorMat}),this.floorBody.addShape(new xr),this.floorBody.quaternion.setFromEuler(-Math.PI/2,0,0),this.world.addBody(this.floorBody),this.rebuildBarColliders()}rebuildBarColliders(){this.sleeveBody&&this.world.removeBody(this.sleeveBody),this.collarBody&&this.world.removeBody(this.collarBody);let e=ys(this.barKg),t=e.sleeveRadius-.003,n=new br(t,t,e.sleeveLen,16),r=new ce().setFromEuler(0,0,-Math.PI/2);this.sleeveBody=new V({mass:0,material:this.barMat,position:new L(e.sleeveStart+e.sleeveLen/2,e.axisY,0)}),this.sleeveBody.addShape(n,new L(0,0,0),r),this.world.addBody(this.sleeveBody);let i=new br(.088,.088,vs*2,16);this.collarBody=new V({mass:0,material:this.barMat,position:new L(e.sleeveStart-vs,e.axisY,0)}),this.collarBody.addShape(i,new L(0,0,0),r),this.world.addBody(this.collarBody)}setBarKg(e){if(this.barKg===e)return;this.barKg=e,this.collarLocked=!1,this.rebuildBarColliders();let t=ys(e);for(let e of this.plates)e.onSleeve&&e.body.position.x>t.sleeveEnd&&(e.onSleeve=!1,e.seated=!1,e.body.velocity.x=1.2)}spawnPlate(e,t,n,r=0,i){let a=bs[e],o=xs[e],s=a.thickness/2,c=a.boreRadius,l=Math.max(.03,o-c),u=c+l*.5,d=Math.PI*u/12*.94,f=new V({mass:e,material:this.plateMat,position:new L(t,Math.max(o+.002,n),r),linearDamping:.14,angularDamping:.32});for(let e=0;e<12;e+=1){let t=e/12*Math.PI*2,n=new ve(new L(s,l*.5,d)),r=new L(0,Math.cos(t)*u,Math.sin(t)*u),i=new ce().setFromAxisAngle(new L(1,0,0),t);f.addShape(n,r,i)}let p={id:this.nextId++,kg:e,mass:P[e].kg,radius:o,thickness:a.thickness,boreRadius:c,body:f,onSleeve:!!i?.onSleeve,seated:!!i?.seated,hadFloorDrop:!1,spinAngle:i?.spinAngle??0,lastImpactAt:-10,createdAt:this.simTime};return f.addEventListener(`collide`,e=>{let t=Math.abs(e.contact.getImpactVelocityAlongNormal());if(t<.35||this.simTime-p.lastImpactAt<.055)return;p.lastImpactAt=this.simTime;let n=`floor`;e.body===this.sleeveBody?n=`sleeve`:e.body===this.collarBody?n=`collar`:this.bodyToPlate.has(e.body.id)&&(n=`plate`);let r=f.position;this.events.push({type:`impact`,plateId:p.id,kg:p.kg,speed:t,target:n,x:r.x,y:r.y,z:r.z}),n===`floor`&&!p.hadFloorDrop&&t>.7&&(p.hadFloorDrop=!0,this.events.push({type:`floor-drop`,plateId:p.id,kg:p.kg,speed:t})),(n===`collar`||n===`plate`)&&p.onSleeve&&!p.seated&&t>.25&&(p.seated=!0,this.events.push({type:`seated`,plateId:p.id,kg:p.kg,speed:t,x:r.x,y:r.y,z:r.z}))}),this.bodyToPlate.set(f.id,p),this.plates.push(p),this.world.addBody(f),p}loadSeatedStack(e){this.clearAllPlates();let t=gs,n=[];for(let r of e){let e=bs[r].thickness,i=t+e/2+.001,a=this.spawnPlate(r,i,hs,0,{onSleeve:!0,seated:!0});a.body.velocity.set(0,0,0),a.body.angularVelocity.set(0,0,0),n.push(a),t+=e+.0015}return n}clearAllPlates(){this.grab=null,this.collarLocked=!1;for(let e of this.plates)this.world.removeBody(e.body),this.bodyToPlate.delete(e.body.id);this.plates.length=0}removePlate(e){let t=this.plates.findIndex(t=>t.id===e);if(t===-1)return!1;let[n]=this.plates.splice(t,1);return this.grab?.plateId===e&&(this.grab=null),this.world.removeBody(n.body),this.bodyToPlate.delete(n.body.id),!0}startGrab(e,t,n,r=0){let i=this.plates.find(t=>t.id===e);return!i||this.collarLocked&&i.onSleeve?!1:(this.grab={plateId:e,targetX:t,targetY:n,targetZ:r,targetTilt:0,grabLocalY:i.radius*.42},!0)}updateGrabTarget(e,t,n=0){this.grab&&(this.grab.targetX=e,this.grab.targetY=t,this.grab.targetZ=n)}adjustGrabTilt(e){this.grab&&(this.grab.targetTilt=Math.max(-.55,Math.min(.55,this.grab.targetTilt+e)))}releaseGrab(){this.grab=null}getLoadedPlates(){return this.plates.filter(e=>e.onSleeve).sort((e,t)=>e.body.position.x-t.body.position.x)}getOutermostLoaded(){let e=this.getLoadedPlates();return e.length>0?e[e.length-1]:null}getTotalLoadedKg(){let e=0;for(let t of this.getLoadedPlates())e+=P[t.kg].q;return this.barKg+2*e/4}getEachSideKgList(){return this.getLoadedPlates().map(e=>e.kg)}drainEvents(){if(this.events.length===0)return[];let e=this.events;return this.events=[],e}step(e){let t=Math.max(0,Math.min(.05,e));for(this.accumulator+=t;this.accumulator>=Ss;)this.substep(Ss),this.accumulator-=Ss}substep(e=Ss){let t=ys(this.barKg),n=this.grab?this.plates.find(e=>e.id===this.grab.plateId):void 0;if(n&&this.grab){let e=n.mass,t=this.grab,r=e*function(e){return 380-Math.max(0,Math.min(1,(e-1.25)/23.75))**.72*304}(e),i=2*Math.sqrt(r*e)*(e>=15?.68:.84),a=t.targetX,o=Math.max(n.radius+.015,t.targetY),s=t.targetZ,c=a-n.body.position.x,l=o-n.body.position.y,u=s-n.body.position.z,d=r*c-i*n.body.velocity.x,f=r*l-i*n.body.velocity.y,p=r*u*1.4-i*n.body.velocity.z*1.1,m=e*95;n.body.force.x+=Math.max(-m,Math.min(m,d)),n.body.force.y+=Math.max(-m,Math.min(m,f)),n.body.force.z+=Math.max(-m,Math.min(m,p));let h=Math.max(.004,.35*e*n.radius*n.radius),g=Math.max(-.34,Math.min(.34,-c*(e>=15?1.45:.42))),_=n.body.quaternion.vmult(new L(1,0,0)),v=t.targetTilt+g,y=new L(Math.cos(v),Math.sin(v),0),b=_.cross(y),x=h*(e>=15?55:95),S=2*Math.sqrt(x*h)*(e>=15?.72:.88);n.body.torque.x+=-n.body.angularVelocity.x*S*.35,n.body.torque.y+=b.y*x-n.body.angularVelocity.y*S,n.body.torque.z+=b.z*x-n.body.angularVelocity.z*S}for(let r of this.plates){r.body.position.z<-.55?(r.body.position.z=-.55,r.body.velocity.z=Math.abs(r.body.velocity.z)*.3):r.body.position.z>.65&&(r.body.position.z=.65,r.body.velocity.z=-Math.abs(r.body.velocity.z)*.3),r.body.position.x<-.2?(r.body.position.x=-.2,r.body.velocity.x=Math.abs(r.body.velocity.x)*.2):r.body.position.x>1.75&&(r.body.position.x=1.75,r.body.velocity.x=-Math.abs(r.body.velocity.x)*.2);let i=r.body.position.x-t.sleeveEnd,a=r.body.position.y-t.axisY,o=r.body.position.z,s=Math.hypot(a,o);if(r.body.position.x>t.sleeveStart-.02&&r.body.position.x<t.sleeveEnd-.008&&s<.036){r.onSleeve||(r.onSleeve=!0,r.seated=!1,this.events.push({type:`threaded`,plateId:r.id,kg:r.kg})),r.body.velocity.z*=.85,r.body.position.z*=.88,n&&n.id===r.id||r.seated||(r.body.velocity.x=Math.min(r.body.velocity.x-4.8*e,-.35),r.body.velocity.x<-1.8&&(r.body.velocity.x=-1.8));let t=Math.max(.004,.35*r.mass*r.radius*r.radius),i=t*80,a=2*Math.sqrt(i*t)*.9,o=r.body.quaternion.vmult(new L(1,0,0)).cross(new L(1,0,0));r.body.torque.y+=o.y*i-r.body.angularVelocity.y*a,r.body.torque.z+=o.z*i-r.body.angularVelocity.z*a}else(i>.018||s>.068)&&r.onSleeve&&(r.onSleeve=!1,r.seated=!1,this.events.push({type:`unthreaded`,plateId:r.id,kg:r.kg}));this.collarLocked&&r.onSleeve&&(r.body.velocity.set(0,0,0),r.body.angularVelocity.set(0,0,0)),r.spinAngle+=r.body.angularVelocity.x*e}this.world.step(e),this.simTime+=e;for(let e of this.plates){let n=e.body.velocity.length();if(n>6.5&&e.body.velocity.scale(6.5/n,e.body.velocity),e.onSleeve){let n=t.sleeveStart+e.thickness/2;e.body.position.x<n&&(e.body.position.x=n,e.body.velocity.x<0&&(e.body.velocity.x=0))}}}},Ts=1e3,Es=1001,ec=1002,tc=1003,nc=1004,rc=1005,ic=1006,ac=1007,oc=1008,sc=1009,cc=1010,lc=1011,uc=1012,dc=1013,fc=1014,pc=1015,mc=1016,hc=1017,gc=1018,_c=1020,vc=35902,yc=35899,bc=1021,xc=1022,Sc=1023,Cc=1026,wc=1027,Tc=1028,Ec=1029,el=1030,tl=1031,nl=1033,rl=33776,il=33777,al=33778,ol=33779,sl=35840,cl=35841,ll=35842,ul=35843,dl=36196,fl=37492,pl=37496,ml=37488,hl=37489,gl=37490,_l=37491,vl=37808,yl=37809,bl=37810,xl=37811,Sl=37812,Cl=37813,wl=37814,Tl=37815,El=37816,eu=37817,tu=37818,nu=37819,ru=37820,iu=37821,au=36492,ou=36494,su=36495,cu=36283,lu=36284,uu=36285,du=36286,fu=2300,pu=2301,mu=2302,hu=2303,gu=2400,_u=2401,vu=2402,yu=3200,bu=`srgb`,xu=`srgb-linear`,Su=`linear`,Cu=`srgb`,wu=7680,Tu=35044,Eu=2e3;function ed(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var td={};function nd(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function rd(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=rd(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=rd(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function id(...e){let t=e.join(` `);t in td||(td[t]=!0,H(...e))}var ad={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},od=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},sd=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),cd=1234567,ld=Math.PI/180,ud=180/Math.PI;function dd(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(sd[e&255]+sd[e>>8&255]+sd[e>>16&255]+sd[e>>24&255]+`-`+sd[t&255]+sd[t>>8&255]+`-`+sd[t>>16&15|64]+sd[t>>24&255]+`-`+sd[n&63|128]+sd[n>>8&255]+`-`+sd[n>>16&255]+sd[n>>24&255]+sd[r&255]+sd[r>>8&255]+sd[r>>16&255]+sd[r>>24&255]).toLowerCase()}function fd(e,t,n){return Math.max(t,Math.min(n,e))}function pd(e,t){return(e%t+t)%t}function md(e,t,n){return(1-n)*e+n*t}function hd(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function gd(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var _d={DEG2RAD:ld,RAD2DEG:ud,generateUUID:dd,clamp:fd,euclideanModulo:pd,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:md,damp:function(e,t,n,r){return md(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(pd(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(cd=e);let t=cd+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ld},radToDeg:function(e){return e*ud},isPowerOfTwo:function(e){return!(e&e-1)&&e!==0},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:function(e){return 2**Math.floor(Math.log(e)/Math.LN2)},setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:H(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:gd,denormalize:hd},W=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=fd(this.x,e.x,t.x),this.y=fd(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=fd(this.x,e,t),this.y=fd(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fd(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fd(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vd=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fd(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=fd(this.x,e.x,t.x),this.y=fd(this.y,e.y,t.y),this.z=fd(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=fd(this.x,e,t),this.y=fd(this.y,e,t),this.z=fd(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fd(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yd.copy(this).projectOnVector(e),this.sub(yd)}reflect(e){return this.sub(yd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fd(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yd=new G,bd=new vd,xd=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return id(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Sd.makeScale(e,t)),this}rotate(e){return id(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Sd.makeRotation(-e)),this}translate(e,t){return id(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Sd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sd=new xd,Cd=new xd().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wd=new xd().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Td=function(){let e={enabled:!0,workingColorSpace:xu,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ed(e.r),e.g=Ed(e.g),e.b=Ed(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ef(e.r),e.g=ef(e.g),e.b=ef(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Su:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return id(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return id(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[xu]:{primaries:t,whitePoint:r,transfer:Su,toXYZ:Cd,fromXYZ:wd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:bu},outputColorSpaceConfig:{drawingBufferColorSpace:bu}},[bu]:{primaries:t,whitePoint:r,transfer:Cu,toXYZ:Cd,fromXYZ:wd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:bu}}}),e}();function Ed(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ef(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var tf,nf=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tf===void 0&&(tf=ed(`canvas`)),tf.width=e.width,tf.height=e.height;let t=tf.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=tf}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ed(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ed(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ed(t[e]/255)*255):t[e]=Ed(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},rf=0,af=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=dd(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(of(r[t].image)):e.push(of(r[t]))}else e=of(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function of(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?nf.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var sf=0,cf=new G,lf=class e extends od{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Es,i=Es,a=ic,o=oc,s=Sc,c=sc,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=dd(),this.name=``,this.source=new af(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xd,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(cf).x}get height(){return this.source.getSize(cf).y}get depth(){return this.source.getSize(cf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ts:e.x-=Math.floor(e.x);break;case Es:e.x=e.x<0?0:1;break;case ec:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ts:e.y-=Math.floor(e.y);break;case Es:e.y=e.y<0?0:1;break;case ec:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};lf.DEFAULT_IMAGE=null,lf.DEFAULT_MAPPING=300,lf.DEFAULT_ANISOTROPY=1;var uf=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=fd(this.x,e.x,t.x),this.y=fd(this.y,e.y,t.y),this.z=fd(this.z,e.z,t.z),this.w=fd(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=fd(this.x,e,t),this.y=fd(this.y,e,t),this.z=fd(this.z,e,t),this.w=fd(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fd(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},df=class extends od{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ic,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new uf(0,0,e,t),this.scissorTest=!1,this.viewport=new uf(0,0,e,t),this.textures=[];let r=new lf({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ic,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new af(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ff=class extends df{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pf=class extends lf{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tc,this.minFilter=tc,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},mf=class extends lf{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tc,this.minFilter=tc,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hf=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/gf.setFromMatrixColumn(e,0).length(),i=1/gf.setFromMatrixColumn(e,1).length(),a=1/gf.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vf,e,yf)}lookAt(e,t,n){let r=this.elements;return Sf.subVectors(e,t),Sf.lengthSq()===0&&(Sf.z=1),Sf.normalize(),bf.crossVectors(n,Sf),bf.lengthSq()===0&&(Math.abs(n.z)===1?Sf.x+=1e-4:Sf.z+=1e-4,Sf.normalize(),bf.crossVectors(n,Sf)),bf.normalize(),xf.crossVectors(Sf,bf),r[0]=bf.x,r[4]=xf.x,r[8]=Sf.x,r[1]=bf.y,r[5]=xf.y,r[9]=Sf.y,r[2]=bf.z,r[6]=xf.z,r[10]=Sf.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=gf.set(r[0],r[1],r[2]).length(),o=gf.set(r[4],r[5],r[6]).length(),s=gf.set(r[8],r[9],r[10]).length();i<0&&(a=-a),_f.copy(this);let c=1/a,l=1/o,u=1/s;return _f.elements[0]*=c,_f.elements[1]*=c,_f.elements[2]*=c,_f.elements[4]*=l,_f.elements[5]*=l,_f.elements[6]*=l,_f.elements[8]*=u,_f.elements[9]*=u,_f.elements[10]*=u,t.setFromRotationMatrix(_f),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Eu,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Eu,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gf=new G,_f=new hf,vf=new G(0,0,0),yf=new G(1,1,1),bf=new G,xf=new G,Sf=new G,Cf=new hf,wf=new vd,Tf=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(fd(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-fd(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(fd(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-fd(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(fd(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-fd(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wf.setFromEuler(this),this.setFromQuaternion(wf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tf.DEFAULT_ORDER=`XYZ`;var Ef=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ep=0,tp=new G,np=new vd,rp=new hf,ip=new G,ap=new G,op=new G,sp=new vd,cp=new G(1,0,0),lp=new G(0,1,0),up=new G(0,0,1),dp={type:`added`},fp={type:`removed`},pp={type:`childadded`,child:null},mp={type:`childremoved`,child:null},hp=class e extends od{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=dd(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new Tf,r=new vd,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new hf},normalMatrix:{value:new xd}}),this.matrix=new hf,this.matrixWorld=new hf,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ef,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return np.setFromAxisAngle(e,t),this.quaternion.multiply(np),this}rotateOnWorldAxis(e,t){return np.setFromAxisAngle(e,t),this.quaternion.premultiply(np),this}rotateX(e){return this.rotateOnAxis(cp,e)}rotateY(e){return this.rotateOnAxis(lp,e)}rotateZ(e){return this.rotateOnAxis(up,e)}translateOnAxis(e,t){return tp.copy(e).applyQuaternion(this.quaternion),this.position.add(tp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cp,e)}translateY(e){return this.translateOnAxis(lp,e)}translateZ(e){return this.translateOnAxis(up,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rp.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ip.copy(e):ip.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ap.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rp.lookAt(ap,ip,this.up):rp.lookAt(ip,ap,this.up),this.quaternion.setFromRotationMatrix(rp),r&&(rp.extractRotation(r.matrixWorld),np.setFromRotationMatrix(rp),this.quaternion.premultiply(np.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?U(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dp),pp.child=e,this.dispatchEvent(pp),pp.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fp),mp.child=e,this.dispatchEvent(mp),mp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rp.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rp.multiply(e.parent.matrixWorld)),e.applyMatrix4(rp),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dp),pp.child=e,this.dispatchEvent(pp),pp.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ap,e,op),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ap,sp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};hp.DEFAULT_UP=new G(0,1,0),hp.DEFAULT_MATRIX_AUTO_UPDATE=!0,hp.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gp=class extends hp{constructor(){super(),this.isGroup=!0,this.type=`Group`}},_p={type:`move`},vp=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gp,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gp,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gp,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_p)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gp;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yp={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},bp={h:0,s:0,l:0},xp={h:0,s:0,l:0};function Sp(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bu){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Td.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Td.workingColorSpace){return this.r=e,this.g=t,this.b=n,Td.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Td.workingColorSpace){if(e=pd(e,1),t=fd(t,0,1),n=fd(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Sp(i,r,e+1/3),this.g=Sp(i,r,e),this.b=Sp(i,r,e-1/3)}return Td.colorSpaceToWorking(this,r),this}setStyle(e,t=bu){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bu){let n=yp[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ed(e.r),this.g=Ed(e.g),this.b=Ed(e.b),this}copyLinearToSRGB(e){return this.r=ef(e.r),this.g=ef(e.g),this.b=ef(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bu){return Td.workingToColorSpace(Cp.copy(this),e),Math.round(fd(Cp.r*255,0,255))*65536+Math.round(fd(Cp.g*255,0,255))*256+Math.round(fd(Cp.b*255,0,255))}getHexString(e=bu){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Td.workingColorSpace){Td.workingToColorSpace(Cp.copy(this),t);let n=Cp.r,r=Cp.g,i=Cp.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Td.workingColorSpace){return Td.workingToColorSpace(Cp.copy(this),t),e.r=Cp.r,e.g=Cp.g,e.b=Cp.b,e}getStyle(e=bu){Td.workingToColorSpace(Cp.copy(this),e);let t=Cp.r,n=Cp.g,r=Cp.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(bp),this.setHSL(bp.h+e,bp.s+t,bp.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bp),e.getHSL(xp);let n=md(bp.h,xp.h,t),r=md(bp.s,xp.s,t),i=md(bp.l,xp.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cp=new K;K.NAMES=yp;var wp=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new K(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Tp=class extends hp{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tf,this.environmentIntensity=1,this.environmentRotation=new Tf,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ep=new G,em=new G,tm=new G,nm=new G,rm=new G,im=new G,am=new G,om=new G,sm=new G,cm=new G,lm=new uf,um=new uf,dm=new uf,fm=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ep.subVectors(e,t),r.cross(Ep);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ep.subVectors(r,t),em.subVectors(n,t),tm.subVectors(e,t);let a=Ep.dot(Ep),o=Ep.dot(em),s=Ep.dot(tm),c=em.dot(em),l=em.dot(tm),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,nm)!==null&&nm.x>=0&&nm.y>=0&&nm.x+nm.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,nm)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,nm.x),s.addScaledVector(a,nm.y),s.addScaledVector(o,nm.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return lm.setScalar(0),um.setScalar(0),dm.setScalar(0),lm.fromBufferAttribute(e,t),um.fromBufferAttribute(e,n),dm.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(lm,i.x),a.addScaledVector(um,i.y),a.addScaledVector(dm,i.z),a}static isFrontFacing(e,t,n,r){return Ep.subVectors(n,t),em.subVectors(e,t),Ep.cross(em).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ep.subVectors(this.c,this.b),em.subVectors(this.a,this.b),Ep.cross(em).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;rm.subVectors(r,n),im.subVectors(i,n),om.subVectors(e,n);let s=rm.dot(om),c=im.dot(om);if(s<=0&&c<=0)return t.copy(n);sm.subVectors(e,r);let l=rm.dot(sm),u=im.dot(sm);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(rm,a);cm.subVectors(e,i);let f=rm.dot(cm),p=im.dot(cm);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(im,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return am.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(am,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(rm,a).addScaledVector(im,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pm=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hm.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hm.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,hm):hm.fromBufferAttribute(r,t),hm.applyMatrix4(e.matrixWorld),this.expandByPoint(hm);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),gm.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),gm.copy(e.boundingBox)),gm.applyMatrix4(e.matrixWorld),this.union(gm)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hm),hm.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cm),wm.subVectors(this.max,Cm),_m.subVectors(e.a,Cm),vm.subVectors(e.b,Cm),ym.subVectors(e.c,Cm),bm.subVectors(vm,_m),xm.subVectors(ym,vm),Sm.subVectors(_m,ym);let t=[0,-bm.z,bm.y,0,-xm.z,xm.y,0,-Sm.z,Sm.y,bm.z,0,-bm.x,xm.z,0,-xm.x,Sm.z,0,-Sm.x,-bm.y,bm.x,0,-xm.y,xm.x,0,-Sm.y,Sm.x,0];return!eh(t,_m,vm,ym,wm)||(t=[1,0,0,0,1,0,0,0,1],!eh(t,_m,vm,ym,wm))?!1:(Tm.crossVectors(bm,xm),t=[Tm.x,Tm.y,Tm.z],eh(t,_m,vm,ym,wm))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hm).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hm).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(mm[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mm[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mm[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mm[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mm[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mm[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mm[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mm[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mm)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mm=[new G,new G,new G,new G,new G,new G,new G,new G],hm=new G,gm=new pm,_m=new G,vm=new G,ym=new G,bm=new G,xm=new G,Sm=new G,Cm=new G,wm=new G,Tm=new G,Em=new G;function eh(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Em.fromArray(e,a);let o=i.x*Math.abs(Em.x)+i.y*Math.abs(Em.y)+i.z*Math.abs(Em.z),s=t.dot(Em),c=n.dot(Em),l=r.dot(Em);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var th=new G,nh=new W,rh=0,ih=class extends od{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rh++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Tu,this.updateRanges=[],this.gpuType=pc,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nh.fromBufferAttribute(this,t),nh.applyMatrix3(e),this.setXY(t,nh.x,nh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)th.fromBufferAttribute(this,t),th.applyMatrix3(e),this.setXYZ(t,th.x,th.y,th.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)th.fromBufferAttribute(this,t),th.applyMatrix4(e),this.setXYZ(t,th.x,th.y,th.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)th.fromBufferAttribute(this,t),th.applyNormalMatrix(e),this.setXYZ(t,th.x,th.y,th.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)th.fromBufferAttribute(this,t),th.transformDirection(e),this.setXYZ(t,th.x,th.y,th.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hd(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gd(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hd(t,this.array)),t}setX(e,t){return this.normalized&&(t=gd(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hd(t,this.array)),t}setY(e,t){return this.normalized&&(t=gd(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hd(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gd(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hd(t,this.array)),t}setW(e,t){return this.normalized&&(t=gd(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gd(t,this.array),n=gd(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=gd(t,this.array),n=gd(n,this.array),r=gd(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=gd(t,this.array),n=gd(n,this.array),r=gd(r,this.array),i=gd(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:`dispose`})}},ah=class extends ih{constructor(e,t,n){super(new Uint16Array(e),t,n)}},oh=class extends ih{constructor(e,t,n){super(new Uint32Array(e),t,n)}},sh=class extends ih{constructor(e,t,n){super(new Float32Array(e),t,n)}},ch=new pm,lh=new G,uh=new G,dh=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ch.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lh.subVectors(e,this.center);let t=lh.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(lh,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lh.copy(e.center).add(uh)),this.expandByPoint(lh.copy(e.center).sub(uh)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fh=0,ph=new hf,mh=new hp,hh=new G,gh=new pm,_h=new pm,vh=new G,yh=class e extends od{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fh++}),this.uuid=dd(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?oh:ah)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new xd().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ph.makeRotationFromQuaternion(e),this.applyMatrix4(ph),this}rotateX(e){return ph.makeRotationX(e),this.applyMatrix4(ph),this}rotateY(e){return ph.makeRotationY(e),this.applyMatrix4(ph),this}rotateZ(e){return ph.makeRotationZ(e),this.applyMatrix4(ph),this}translate(e,t,n){return ph.makeTranslation(e,t,n),this.applyMatrix4(ph),this}scale(e,t,n){return ph.makeScale(e,t,n),this.applyMatrix4(ph),this}lookAt(e){return mh.lookAt(e),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hh).negate(),this.translate(hh.x,hh.y,hh.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new sh(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pm);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];gh.setFromBufferAttribute(n),this.morphTargetsRelative?(vh.addVectors(this.boundingBox.min,gh.min),this.boundingBox.expandByPoint(vh),vh.addVectors(this.boundingBox.max,gh.max),this.boundingBox.expandByPoint(vh)):(this.boundingBox.expandByPoint(gh.min),this.boundingBox.expandByPoint(gh.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dh);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(gh.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_h.setFromBufferAttribute(n),this.morphTargetsRelative?(vh.addVectors(gh.min,_h.min),gh.expandByPoint(vh),vh.addVectors(gh.max,_h.max),gh.expandByPoint(vh)):(gh.expandByPoint(_h.min),gh.expandByPoint(_h.max))}gh.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)vh.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(vh));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)vh.fromBufferAttribute(a,t),o&&(hh.fromBufferAttribute(e,t),vh.add(hh)),r=Math.max(r,n.distanceToSquared(vh))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ih(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let c=new G,l=new G,u=new G,d=new W,f=new W,p=new W,m=new G,h=new G;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new G,y=new G,b=new G,x=new G;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ih(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vh.fromBufferAttribute(e,t),vh.normalize(),e.setXYZ(t,vh.x,vh.y,vh.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ih(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},bh=0,xh=class extends od{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=dd(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wu,this.stencilZFail=wu,this.stencilZPass=wu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Sh=new G,Ch=new G,wh=new G,Th=new G,Eh=new G,eg=new G,tg=new G,ng=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sh)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Sh.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sh.copy(this.origin).addScaledVector(this.direction,t),Sh.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ch.copy(e).add(t).multiplyScalar(.5),wh.copy(t).sub(e).normalize(),Th.copy(this.origin).sub(Ch);let i=e.distanceTo(t)*.5,a=-this.direction.dot(wh),o=Th.dot(this.direction),s=-Th.dot(wh),c=Th.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ch).addScaledVector(wh,d),f}intersectSphere(e,t){Sh.subVectors(e.center,this.origin);let n=Sh.dot(this.direction),r=Sh.dot(Sh)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Sh)!==null}intersectTriangle(e,t,n,r,i){Eh.subVectors(t,e),eg.subVectors(n,e),tg.crossVectors(Eh,eg);let a=this.direction.dot(tg),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Th.subVectors(this.origin,e);let s=o*this.direction.dot(eg.crossVectors(Th,eg));if(s<0)return null;let c=o*this.direction.dot(Eh.cross(Th));if(c<0||s+c>a)return null;let l=-o*Th.dot(tg);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rg=class extends xh{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tf,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ig=new hf,ag=new ng,og=new dh,sg=new G,cg=new G,lg=new G,ug=new G,dg=new G,fg=new G,pg=new G,mg=new G,q=class extends hp{constructor(e=new yh,t=new rg){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){fg.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(dg.fromBufferAttribute(s,e),a?fg.addScaledVector(dg,r):fg.addScaledVector(dg.sub(t),r))}t.add(fg)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),og.copy(n.boundingSphere),og.applyMatrix4(i),ag.copy(e.ray).recast(e.near),og.containsPoint(ag.origin)===!1&&(ag.intersectSphere(og,sg)===null||ag.origin.distanceToSquared(sg)>(e.far-e.near)**2)||(ig.copy(i).invert(),ag.copy(e.ray).applyMatrix4(ig),(n.boundingBox===null||ag.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ag)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=hg(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=hg(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=hg(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=hg(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function hg(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,cg),e.getVertexPosition(c,lg),e.getVertexPosition(l,ug);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;mg.copy(s),mg.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(mg);return c<n.near||c>n.far?null:{distance:c,point:mg.clone(),object:e}}(e,t,n,r,cg,lg,ug,pg);if(u){let e=new G;fm.getBarycoord(pg,cg,lg,ug,e),i&&(u.uv=fm.getInterpolatedAttribute(i,s,c,l,e,new W)),a&&(u.uv1=fm.getInterpolatedAttribute(a,s,c,l,e,new W)),o&&(u.normal=fm.getInterpolatedAttribute(o,s,c,l,e,new G),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new G,materialIndex:0};fm.getNormal(cg,lg,ug,t.normal),u.face=t,u.barycoord=e}return u}var gg=class extends lf{constructor(e=null,t=1,n=1,r,i,a,o,s,c=tc,l=tc,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_g=class extends ih{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vg=new hf,yg=new hf,bg=[],xg=new pm,Sg=new hf,Cg=new q,wg=new dh,Tg=class extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _g(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Sg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pm),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vg),xg.copy(e.boundingBox).applyMatrix4(vg),this.boundingBox.union(xg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dh),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vg),wg.copy(e.boundingSphere).applyMatrix4(vg),this.boundingSphere.union(wg)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Cg.geometry=this.geometry,Cg.material=this.material,Cg.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wg.copy(this.boundingSphere),wg.applyMatrix4(n),e.ray.intersectsSphere(wg)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,vg),yg.multiplyMatrices(n,vg),Cg.matrixWorld=yg,Cg.raycast(e,bg);for(let e=0,n=bg.length;e<n;e++){let n=bg[e];n.instanceId=i,n.object=this,t.push(n)}bg.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _g(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new gg(new Float32Array(r*this.count),r,this.count,Tc,pc));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Eg=new G,e_=new G,t_=new xd,n_=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Eg.subVectors(n,t).cross(e_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Eg),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||t_.getNormalMatrix(e),r=this.coplanarPoint(Eg).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},r_=new dh,i_=new W(.5,.5),a_=new G,o_=class{constructor(e=new n_,t=new n_,n=new n_,r=new n_,i=new n_,a=new n_){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Eu,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),r_.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),r_.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(r_)}intersectsSprite(e){return r_.center.set(0,0,0),r_.radius=.7071067811865476+i_.distanceTo(e.center),r_.applyMatrix4(e.matrixWorld),this.intersectsSphere(r_)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(a_.x=r.normal.x>0?e.max.x:e.min.x,a_.y=r.normal.y>0?e.max.y:e.min.y,a_.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(a_)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},s_=class extends xh{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},c_=new G,l_=new G,u_=new hf,d_=new ng,f_=new dh,p_=new G,m_=new G,h_=class extends hp{constructor(e=new yh,t=new s_){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)c_.fromBufferAttribute(t,e-1),l_.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=c_.distanceTo(l_);e.setAttribute(`lineDistance`,new sh(n,1))}else H(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),f_.copy(n.boundingSphere),f_.applyMatrix4(r),f_.radius+=i,e.ray.intersectsSphere(f_)===!1)return;u_.copy(r).invert(),d_.copy(e.ray).applyMatrix4(u_);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=g_(this,e,d_,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=g_(this,e,d_,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=g_(this,e,d_,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=g_(this,e,d_,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function g_(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(c_.fromBufferAttribute(s,i),l_.fromBufferAttribute(s,a),n.distanceSqToSegment(c_,l_,p_,m_)>r)return;p_.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(p_);if(!(c<t.near||c>t.far))return{distance:c,point:m_.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var __=class extends lf{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},v_=class extends lf{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},y_=class extends lf{constructor(e,t,n=fc,r,i,a,o=tc,s=tc,c,l=Cc,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new af(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},b_=class extends y_{constructor(e,t=fc,n=301,r,i,a=tc,o=tc,s,c=Cc){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},x_=class extends lf{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},S_=class e extends yh{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new sh(c,3)),this.setAttribute(`normal`,new sh(l,3)),this.setAttribute(`uv`,new sh(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},C_=class e extends yh{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new sh(a,3)),this.setAttribute(`normal`,new sh(o,3)),this.setAttribute(`uv`,new sh(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},w_=class e extends yh{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new sh(u,3)),this.setAttribute(`normal`,new sh(d,3)),this.setAttribute(`uv`,new sh(f,2));function _(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},T_=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){H(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new W:new G);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new hf;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(fd(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(fd(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},E_=class extends T_{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new W){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},e1=class extends E_{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function t1(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var n1=new G,r1=new G,i1=new t1,a1=new t1,o1=new t1,s1=class extends T_{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(r1.subVectors(n[0],n[1]).add(n[0]),s=r1);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(n1.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=n1),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),i1.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),a1.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),o1.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(i1.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),a1.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),o1.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(i1.calc(o),a1.calc(o),o1.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function c1(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function l1(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function u1(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var d1=class extends T_{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(u1(e,n.x,r.x,i.x,a.x),u1(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},f1=class extends T_{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(u1(e,n.x,r.x,i.x,a.x),u1(e,n.y,r.y,i.y,a.y),u1(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},p1=class extends T_{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},m1=class extends T_{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},h1=class extends T_{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2;return t.set(l1(e,n.x,r.x,i.x),l1(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},g1=class extends T_{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2;return t.set(l1(e,n.x,r.x,i.x),l1(e,n.y,r.y,i.y),l1(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_1=class extends T_{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(c1(a,o.x,s.x,c.x,l.x),c1(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}},v1=Object.freeze({__proto__:null,ArcCurve:e1,CatmullRomCurve3:s1,CubicBezierCurve:d1,CubicBezierCurve3:f1,EllipseCurve:E_,LineCurve:p1,LineCurve3:m1,QuadraticBezierCurve:h1,QuadraticBezierCurve3:g1,SplineCurve:_1}),y1=class extends T_{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new v1[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new v1[n.type]().fromJSON(n))}return this}},b1=class extends y1{constructor(e){super(),this.type=`Path`,this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new p1(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new h1(this.currentPoint.clone(),new W(e,t),new W(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new d1(this.currentPoint.clone(),new W(e,t),new W(n,r),new W(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new _1([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new E_(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},x1=class extends b1{constructor(e){super(e),this.uuid=dd(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new b1().fromJSON(n))}return this}};function S1(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=C1(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=C1(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(s0(o))}i.sort(r0);for(let e=0;e<i.length;e++)n=i0(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return T1(a,o,n,s,c,l,0),o}function C1(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=v0(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=v0(i/r|0,e[i],e[i+1],a);return a&&f0(a,a.next)&&(y0(a),a=a.next),a}function w1(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(f0(n,n.next)||d0(n.prev,n,n.next)===0)){if(y0(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function T1(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=o0(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?e0(e,r,i,a):E1(e))t.push(c.i,e.i,l.i),y0(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=t0(w1(e),t),T1(e,t,n,r,i,a,2)):o===2&&n0(e,t,n,r,i,a):T1(w1(e),t,n,r,i,a,1);break}}}function E1(e){let t=e.prev,n=e.next;if(d0(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&l0(r,o,i,s,a,c,p.x,p.y)&&d0(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function e0(e,t,n,r){let i=e.prev,a=e.next;if(d0(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=o0(f,p,t,n,r),_=o0(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&l0(o,l,s,u,c,d,v.x,v.y)&&d0(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&l0(o,l,s,u,c,d,y.x,y.y)&&d0(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&l0(o,l,s,u,c,d,v.x,v.y)&&d0(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&l0(o,l,s,u,c,d,y.x,y.y)&&d0(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function t0(e,t){let n=e;do{let r=n.prev,i=n.next.next;!f0(r,i)&&p0(r,n,n.next,i)&&g0(r,i)&&g0(i,r)&&(t.push(r.i,n.i,i.i),y0(n),y0(n.next),n=e=i),n=n.next}while(n!==e);return w1(n)}function n0(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&u0(o,e)){let s=_0(o,e);o=w1(o,o.next),s=w1(s,s.next),T1(o,t,n,r,i,a,0),T1(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function r0(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function i0(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(f0(e,n))return n;do{if(f0(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&c0(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);g0(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&a0(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=_0(n,e);return w1(r,r.next),w1(n,n.next)}function a0(e,t){return d0(e.prev,e,t.prev)<0&&d0(t.next,e,e.next)<0}function o0(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function s0(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function c0(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function l0(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&c0(e,t,n,r,i,a,o,s)}function u0(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&p0(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(g0(e,t)&&g0(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(d0(e.prev,e,t.prev)||d0(e,t.prev,t))||f0(e,t)&&d0(e.prev,e,e.next)>0&&d0(t.prev,t,t.next)>0)}function d0(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function f0(e,t){return e.x===t.x&&e.y===t.y}function p0(e,t,n,r){let i=h0(d0(e,t,n)),a=h0(d0(e,t,r)),o=h0(d0(n,r,e)),s=h0(d0(n,r,t));return!!(i!==a&&o!==s||i===0&&m0(e,n,t)||a===0&&m0(e,r,t)||o===0&&m0(n,e,r)||s===0&&m0(n,t,r))}function m0(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function h0(e){return e>0?1:e<0?-1:0}function g0(e,t){return d0(e.prev,e,e.next)<0?d0(e,t,e.next)>=0&&d0(e,e.prev,t)>=0:d0(e,t,e.prev)<0||d0(e,e.next,t)<0}function _0(e,t){let n=b0(e.i,e.x,e.y),r=b0(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function v0(e,t,n,r){let i=b0(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function y0(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function b0(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var x0=class{static triangulate(e,t,n=2){return S1(e,t,n)}},S0=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];C0(e),w0(n,e);let a=e.length;t.forEach(C0);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,w0(n,t[e]);let o=x0.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function C0(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function w0(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var T0=class e extends yh{constructor(e=[new W(0,-.5),new W(.5,0),new W(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=fd(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new G,d=new W,f=new G,p=new G,m=new G,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new sh(a,3)),this.setAttribute(`uv`,new sh(o,2)),this.setAttribute(`normal`,new sh(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},E0=class e extends yh{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new sh(p,3)),this.setAttribute(`normal`,new sh(m,3)),this.setAttribute(`uv`,new sh(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ev=class e extends yh{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new G,p=new W;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new sh(s,3)),this.setAttribute(`normal`,new sh(c,3)),this.setAttribute(`uv`,new sh(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},tv=class e extends yh{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new sh(p,3)),this.setAttribute(`normal`,new sh(m,3)),this.setAttribute(`uv`,new sh(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},nv=class e extends yh{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new G,f=new G,p=new G;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new sh(c,3)),this.setAttribute(`normal`,new sh(l,3)),this.setAttribute(`uv`,new sh(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},rv=class e extends yh{constructor(e=new g1(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,s=new G,c=new W,l=new G,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new sh(u,3)),this.setAttribute(`normal`,new sh(d,3)),this.setAttribute(`uv`,new sh(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new v1[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function iv(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ov(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ov(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function av(e){let t={};for(let n=0;n<e.length;n++){let r=iv(e[n]);for(let e in r)t[e]=r[e]}return t}function ov(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function sv(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Td.workingColorSpace}var cv={clone:iv,merge:av},lv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dv=class extends xh{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lv,this.fragmentShader=uv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=iv(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new uf().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new xd().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new hf().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fv=class extends dv{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},pv=class extends xh{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tf,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mv=class extends pv{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fd(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new K(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new K(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new K(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},hv=class extends xh{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tf,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gv=class extends xh{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_v=class extends xh{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},vv=class extends s_{constructor(e){super(),this.isLineDashedMaterial=!0,this.type=`LineDashedMaterial`,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function yv(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var bv=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},xv=class extends bv{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gu,endingEnd:gu}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case _u:i=e,o=2*t-n;break;case vu:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case _u:a=e,s=2*n-t;break;case vu:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Sv=class extends bv{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Cv=class extends bv{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},wv=class extends bv{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=(n-t)/(r-t),S,C,w,T,E;for(let e=0;e<8;e++){S=x*x,C=S*x,w=1-x,T=w*w,E=T*w;let e=E*t+3*T*x*g+3*w*S*y+C*r-n;if(Math.abs(e)<1e-10)break;let i=3*T*(g-t)+6*w*x*(y-g)+3*S*(r-y);if(Math.abs(i)<1e-10)break;x-=e/i,x=Math.max(0,Math.min(1,x))}i[p]=E*o+3*T*x*_+3*w*S*b+C*m}return i}},Tv=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=yv(t,this.TimeBufferType),this.values=yv(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yv(e.times,Array),values:yv(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wv(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fu:t=this.InterpolantFactoryMethodDiscrete;break;case pu:t=this.InterpolantFactoryMethodLinear;break;case mu:t=this.InterpolantFactoryMethodSmooth;break;case hu:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fu;case this.InterpolantFactoryMethodLinear:return pu;case this.InterpolantFactoryMethodSmooth:return mu;case this.InterpolantFactoryMethodBezier:return hu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===mu,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Tv.prototype.ValueTypeName=``,Tv.prototype.TimeBufferType=Float32Array,Tv.prototype.ValueBufferType=Float32Array,Tv.prototype.DefaultInterpolation=pu;var Ev=class extends Tv{constructor(e,t,n){super(e,t,n)}};Ev.prototype.ValueTypeName=`bool`,Ev.prototype.ValueBufferType=Array,Ev.prototype.DefaultInterpolation=fu,Ev.prototype.InterpolantFactoryMethodLinear=void 0,Ev.prototype.InterpolantFactoryMethodSmooth=void 0;var ey=class extends Tv{constructor(e,t,n,r){super(e,t,n,r)}};ey.prototype.ValueTypeName=`color`;var ty=class extends Tv{constructor(e,t,n,r){super(e,t,n,r)}};ty.prototype.ValueTypeName=`number`;var ny=class extends bv{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)vd.slerpFlat(i,0,a,c-o,a,c,s);return i}},ry=class extends Tv{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ny(this.times,this.values,this.getValueSize(),e)}};ry.prototype.ValueTypeName=`quaternion`,ry.prototype.InterpolantFactoryMethodSmooth=void 0;var iy=class extends Tv{constructor(e,t,n){super(e,t,n)}};iy.prototype.ValueTypeName=`string`,iy.prototype.ValueBufferType=Array,iy.prototype.DefaultInterpolation=fu,iy.prototype.InterpolantFactoryMethodLinear=void 0,iy.prototype.InterpolantFactoryMethodSmooth=void 0;var ay=class extends Tv{constructor(e,t,n,r){super(e,t,n,r)}};ay.prototype.ValueTypeName=`vector`;var oy=class extends hp{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}dispose(){this.dispatchEvent({type:`dispose`})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},sy=class extends oy{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(hp.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},cy=new hf,ly=new G,uy=new G,dy=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=sc,this.map=null,this.mapPass=null,this.matrix=new hf,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new o_,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new uf(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ly.setFromMatrixPosition(e.matrixWorld),t.position.copy(ly),uy.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uy),t.updateMatrixWorld(),cy.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cy,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===2001||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cy)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fy=new G,py=new vd,my=new G,hy=class extends hp{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new hf,this.projectionMatrix=new hf,this.projectionMatrixInverse=new hf,this.coordinateSystem=Eu,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fy,py,my),my.x===1&&my.y===1&&my.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fy,py,my.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(fy,py,my),my.x===1&&my.y===1&&my.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fy,py,my.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gy=new G,_y=new W,vy=new W,yy=class extends hy{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ud*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ld*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ud*2*Math.atan(Math.tan(ld*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gy.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gy.x,gy.y).multiplyScalar(-e/gy.z),gy.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gy.x,gy.y).multiplyScalar(-e/gy.z)}getViewSize(e,t){return this.getViewBounds(e,_y,vy),t.subVectors(vy,_y)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ld*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},by=class extends dy{constructor(){super(new yy(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ud*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},xy=class extends oy{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(hp.DEFAULT_UP),this.updateMatrix(),this.target=new hp,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new by}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Sy=class extends hy{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cy=class extends dy{constructor(){super(new Sy(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wy=class extends oy{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(hp.DEFAULT_UP),this.updateMatrix(),this.target=new hp,this.shadow=new Cy}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ty=-90,Ey=1,e2=class extends hp{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new yy(Ty,Ey,e,t);r.layers=this.layers,this.add(r);let i=new yy(Ty,Ey,e,t);i.layers=this.layers,this.add(i);let a=new yy(Ty,Ey,e,t);a.layers=this.layers,this.add(a);let o=new yy(Ty,Ey,e,t);o.layers=this.layers,this.add(o);let s=new yy(Ty,Ey,e,t);s.layers=this.layers,this.add(s);let c=new yy(Ty,Ey,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},t2=class extends yy{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},n2=RegExp(`[\\[\\]\\.:\\/]`,`g`),r2=`[^\\[\\]\\.:\\/]`,i2=`((?:WC+[\\/:])*)`.replace(`WC`,r2),a2=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,r2),o2=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,r2),s2=RegExp(`^`+i2+`([^\\[\\]:\\/]+)?`+a2+o2+`$`),c2=[`material`,`materials`,`bones`,`map`],l2=class{constructor(e,t,n){let r=n||u2.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},u2=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(n2,``)}static parseTrackName(e){let t=s2.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);c2.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};u2.Composite=l2,u2.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},u2.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},u2.prototype.GetterByBindingType=[u2.prototype._getValue_direct,u2.prototype._getValue_array,u2.prototype._getValue_arrayElement,u2.prototype._getValue_toArray],u2.prototype.SetterByBindingTypeAndVersioning=[[u2.prototype._setValue_direct,u2.prototype._setValue_direct_setNeedsUpdate,u2.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[u2.prototype._setValue_array,u2.prototype._setValue_array_setNeedsUpdate,u2.prototype._setValue_array_setMatrixWorldNeedsUpdate],[u2.prototype._setValue_arrayElement,u2.prototype._setValue_arrayElement_setNeedsUpdate,u2.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[u2.prototype._setValue_fromArray,u2.prototype._setValue_fromArray_setNeedsUpdate,u2.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d2=new hf,f2=class{constructor(e,t,n=0,r=1/0){this.ray=new ng(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ef,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):U(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return d2.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(d2),this}intersectObject(e,t=!0,n=[]){return m2(e,this,n,t),n.sort(p2),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)m2(e[r],this,n,t);return n.sort(p2),n}};function p2(e,t){return e.distance-t.distance}function m2(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)m2(r[e],t,n,!0)}}function h2(e,t,n,r){let i=function(e){switch(e){case sc:case cc:return{byteLength:1,components:1};case uc:case lc:case mc:return{byteLength:2,components:1};case hc:case gc:return{byteLength:2,components:4};case fc:case dc:case pc:return{byteLength:4,components:1};case vc:case yc:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case bc:return e*t;case Tc:case Ec:return e*t/i.components*i.byteLength;case el:case tl:return e*t*2/i.components*i.byteLength;case xc:return e*t*3/i.components*i.byteLength;case Sc:case nl:return e*t*4/i.components*i.byteLength;case rl:case il:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case al:case ol:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case cl:case ul:return Math.max(e,16)*Math.max(t,8)/4;case sl:case ll:return Math.max(e,8)*Math.max(t,8)/2;case dl:case fl:case ml:case hl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pl:case gl:case _l:case vl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case bl:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case wl:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case eu:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case tu:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case nu:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ru:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case iu:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case au:case ou:case su:return Math.ceil(e/4)*Math.ceil(t/4)*16;case cu:case lu:return Math.ceil(e/4)*Math.ceil(t/4)*8;case uu:case du:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`185`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`185`);function g2(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function _2(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var v2={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},J={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new xd},alphaMap:{value:null},alphaMapTransform:{value:new xd},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xd}},envmap:{envMap:{value:null},envMapRotation:{value:new xd},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xd}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xd}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xd},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xd},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xd},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xd}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xd}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xd}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new G},probesMax:{value:new G},probesResolution:{value:new G}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xd},alphaTest:{value:0},uvTransform:{value:new xd}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xd},alphaMap:{value:null},alphaMapTransform:{value:new xd},alphaTest:{value:0}}},y2={basic:{uniforms:av([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:v2.meshbasic_vert,fragmentShader:v2.meshbasic_frag},lambert:{uniforms:av([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:v2.meshlambert_vert,fragmentShader:v2.meshlambert_frag},phong:{uniforms:av([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:v2.meshphong_vert,fragmentShader:v2.meshphong_frag},standard:{uniforms:av([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:v2.meshphysical_vert,fragmentShader:v2.meshphysical_frag},toon:{uniforms:av([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new K(0)}}]),vertexShader:v2.meshtoon_vert,fragmentShader:v2.meshtoon_frag},matcap:{uniforms:av([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:v2.meshmatcap_vert,fragmentShader:v2.meshmatcap_frag},points:{uniforms:av([J.points,J.fog]),vertexShader:v2.points_vert,fragmentShader:v2.points_frag},dashed:{uniforms:av([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:v2.linedashed_vert,fragmentShader:v2.linedashed_frag},depth:{uniforms:av([J.common,J.displacementmap]),vertexShader:v2.depth_vert,fragmentShader:v2.depth_frag},normal:{uniforms:av([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:v2.meshnormal_vert,fragmentShader:v2.meshnormal_frag},sprite:{uniforms:av([J.sprite,J.fog]),vertexShader:v2.sprite_vert,fragmentShader:v2.sprite_frag},background:{uniforms:{uvTransform:{value:new xd},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:v2.background_vert,fragmentShader:v2.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xd}},vertexShader:v2.backgroundCube_vert,fragmentShader:v2.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:v2.cube_vert,fragmentShader:v2.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:v2.equirect_vert,fragmentShader:v2.equirect_frag},distance:{uniforms:av([J.common,J.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:v2.distance_vert,fragmentShader:v2.distance_frag},shadow:{uniforms:av([J.lights,J.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:v2.shadow_vert,fragmentShader:v2.shadow_frag}};y2.physical={uniforms:av([y2.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xd},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xd},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xd},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xd},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xd},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xd},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xd},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xd},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xd},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xd},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xd},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xd}}]),vertexShader:v2.meshphysical_vert,fragmentShader:v2.meshphysical_frag};var b2={r:0,b:0,g:0},x2=new hf,S2=new xd;S2.set(-1,0,0,0,1,0,0,0,1);function C2(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(b2,sv(e)),n.buffers.color.setClear(b2.r,b2.g,b2.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new q(new S_(1,1,1),new dv({name:`BackgroundCubeMaterial`,uniforms:iv(y2.backgroundCube.uniforms),vertexShader:y2.backgroundCube.vertexShader,fragmentShader:y2.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(x2.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(S2),l.material.toneMapped=Td.getTransfer(i.colorSpace)!==Cu,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new q(new E0(2,2),new dv({name:`BackgroundMaterial`,uniforms:iv(y2.background.uniforms),vertexShader:y2.background.vertexShader,fragmentShader:y2.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Td.getTransfer(i.colorSpace)!==Cu,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function w2(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function T2(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function E2(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&l===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function e4(e){let t=this,n=null,r=0,i=!1,a=!1,o=new n_,s=new xd,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var t4=4,n4=[.125,.215,.35,.446,.526,.582],r4=20,i4=256,a4=new Sy,o4=new K,s4=null,c4=0,l4=0,u4=!1,d4=new G,f4=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=d4}=i;s4=this._renderer.getRenderTarget(),c4=this._renderer.getActiveCubeFace(),l4=this._renderer.getActiveMipmapLevel(),u4=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=g4(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=h4(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(s4,c4,l4),this._renderer.xr.enabled=u4,e.scissorTest=!1,m4(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),s4=this._renderer.getRenderTarget(),c4=this._renderer.getActiveCubeFace(),l4=this._renderer.getActiveMipmapLevel(),u4=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ic,minFilter:ic,generateMipmaps:!1,type:mc,format:Sc,colorSpace:xu,depthBuffer:!1},r=p4(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=p4(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=function(e){let t=[],n=[],r=[],i=e,a=e-t4+1+n4.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-t4?s=n4[o-e+t4-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new yh;h.setAttribute(`position`,new ih(f,3)),h.setAttribute(`uv`,new ih(p,2)),h.setAttribute(`faceIndex`,new ih(m,1)),r.push(new q(h,null)),i>t4&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}(r)),this._blurMaterial=function(e,t,n){let r=new Float32Array(r4),i=new G(0,1,0);return new dv({name:`SphericalGaussianBlur`,defines:{n:r4,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:_4(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t),this._ggxMaterial=function(e,t,n){return new dv({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:i4,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:_4(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new q(new yh,e);this._renderer.compile(t,a4)}_sceneToCubeUV(e,t,n,r,i){let a=new yy(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(o4),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new q(new S_,new rg({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(o4),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;m4(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=g4()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=h4());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;m4(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,a4)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-t4?n-d+t4:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,m4(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,a4),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,m4(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,a4)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&U(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):r4;m>r4&&H(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${r4}`);let h=[],g=0;for(let e=0;e<r4;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];m4(t,3*v*(r>_-t4?r-_+t4:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,a4)}};function p4(e,t,n){let r=new ff(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function m4(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function h4(){return new dv({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:_4(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function g4(){return new dv({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_4(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function _4(){return`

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
	`}var v4=class extends ff{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new __(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new S_(5,5,5),i=new dv({name:`CubemapFromEquirect`,uniforms:iv(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ic),new e2(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function y4(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new f4(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new f4(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new v4(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function b4(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&id(`WebGLRenderer: `+e+` extension not supported.`),t}}}function x4(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?oh:ah)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function S4(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function C4(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}}}function w4(e,t,n){let r=new WeakMap,i=new uf;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new pf(h,p,m,u);g.type=pc,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new W(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function T4(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var E4={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function e3(e,t,n,r,i,a){let o=new ff(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,depthTexture:i?new y_(t,n):void 0}),s=new ff(t,n,{type:mc,depthBuffer:!1,stencilBuffer:!1}),c=new yh;c.setAttribute(`position`,new sh([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute(`uv`,new sh([0,2,0,0,2,0],2));let l=new fv({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new q(c,l),d=new Sy(-1,1,1,-1,0,1),f=null,p=null,m=!1,h,g=null,_=[],v=!1;this.setSize=function(e,t){o.setSize(e,t),s.setSize(e,t);for(let n=0;n<_.length;n++){let r=_[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){_=e,v=_.length>0&&_[0].isRenderPass===!0;let t=o.width,n=o.height;for(let e=0;e<_.length;e++){let r=_[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(m||e.toneMapping===0&&_.length===0)return!1;if(g=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return v===!1&&e.setRenderTarget(o),h=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return v},this.end=function(e,t){e.toneMapping=h,m=!0;let n=o,r=s;for(let i=0;i<_.length;i++){let a=_[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(f!==e.outputColorSpace||p!==e.toneMapping){f=e.outputColorSpace,p=e.toneMapping,l.defines={},Td.getTransfer(f)===`srgb`&&(l.defines.SRGB_TRANSFER=``);let t=E4[p];t&&(l.defines[t]=``),l.needsUpdate=!0}l.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(g),e.render(u,d),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),s.dispose(),c.dispose(),l.dispose()}}var t3=new lf,n3=new y_(1,1),r3=new pf,i3=new mf,a3=new __,o3=[],s3=[],c3=new Float32Array(16),l3=new Float32Array(9),u3=new Float32Array(4);function d3(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=o3[i];if(a===void 0&&(a=new Float32Array(i),o3[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function f3(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function p3(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function m3(e,t){let n=s3[t];n===void 0&&(n=new Int32Array(t),s3[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function h3(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function g3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(f3(n,t))return;e.uniform2fv(this.addr,t),p3(n,t)}}function _3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(f3(n,t))return;e.uniform3fv(this.addr,t),p3(n,t)}}function v3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(f3(n,t))return;e.uniform4fv(this.addr,t),p3(n,t)}}function y3(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(f3(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),p3(n,t)}else{if(f3(n,r))return;u3.set(r),e.uniformMatrix2fv(this.addr,!1,u3),p3(n,r)}}function b3(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(f3(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),p3(n,t)}else{if(f3(n,r))return;l3.set(r),e.uniformMatrix3fv(this.addr,!1,l3),p3(n,r)}}function x3(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(f3(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),p3(n,t)}else{if(f3(n,r))return;c3.set(r),e.uniformMatrix4fv(this.addr,!1,c3),p3(n,r)}}function S3(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function C3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(f3(n,t))return;e.uniform2iv(this.addr,t),p3(n,t)}}function w3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(f3(n,t))return;e.uniform3iv(this.addr,t),p3(n,t)}}function T3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(f3(n,t))return;e.uniform4iv(this.addr,t),p3(n,t)}}function E3(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function e6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(f3(n,t))return;e.uniform2uiv(this.addr,t),p3(n,t)}}function t6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(f3(n,t))return;e.uniform3uiv(this.addr,t),p3(n,t)}}function n6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(f3(n,t))return;e.uniform4uiv(this.addr,t),p3(n,t)}}function r6(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(n3.compareFunction=n.isReversedDepthBuffer()?518:515,a=n3):a=t3,n.setTexture2D(t||a,i)}function i6(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||i3,i)}function a6(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||a3,i)}function o6(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||r3,i)}function s6(e,t){e.uniform1fv(this.addr,t)}function c6(e,t){let n=d3(t,this.size,2);e.uniform2fv(this.addr,n)}function l6(e,t){let n=d3(t,this.size,3);e.uniform3fv(this.addr,n)}function u6(e,t){let n=d3(t,this.size,4);e.uniform4fv(this.addr,n)}function d6(e,t){let n=d3(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function f6(e,t){let n=d3(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function p6(e,t){let n=d3(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function m6(e,t){e.uniform1iv(this.addr,t)}function h6(e,t){e.uniform2iv(this.addr,t)}function g6(e,t){e.uniform3iv(this.addr,t)}function _6(e,t){e.uniform4iv(this.addr,t)}function v6(e,t){e.uniform1uiv(this.addr,t)}function y6(e,t){e.uniform2uiv(this.addr,t)}function b6(e,t){e.uniform3uiv(this.addr,t)}function x6(e,t){e.uniform4uiv(this.addr,t)}function S6(e,t,n){let r=this.cache,i=t.length,a=m3(n,i),o;f3(r,a)||(e.uniform1iv(this.addr,a),p3(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?n3:t3;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function C6(e,t,n){let r=this.cache,i=t.length,a=m3(n,i);f3(r,a)||(e.uniform1iv(this.addr,a),p3(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||i3,a[e])}function w6(e,t,n){let r=this.cache,i=t.length,a=m3(n,i);f3(r,a)||(e.uniform1iv(this.addr,a),p3(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||a3,a[e])}function T6(e,t,n){let r=this.cache,i=t.length,a=m3(n,i);f3(r,a)||(e.uniform1iv(this.addr,a),p3(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||r3,a[e])}var E6=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return h3;case 35664:return g3;case 35665:return _3;case 35666:return v3;case 35674:return y3;case 35675:return b3;case 35676:return x3;case 5124:case 35670:return S3;case 35667:case 35671:return C3;case 35668:case 35672:return w3;case 35669:case 35673:return T3;case 5125:return E3;case 36294:return e6;case 36295:return t6;case 36296:return n6;case 35678:case 36198:case 36298:case 36306:case 35682:return r6;case 35679:case 36299:case 36307:return i6;case 35680:case 36300:case 36308:case 36293:return a6;case 36289:case 36303:case 36311:case 36292:return o6}}(t.type)}},eb=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return s6;case 35664:return c6;case 35665:return l6;case 35666:return u6;case 35674:return d6;case 35675:return f6;case 35676:return p6;case 5124:case 35670:return m6;case 35667:case 35671:return h6;case 35668:case 35672:return g6;case 35669:case 35673:return _6;case 5125:return v6;case 36294:return y6;case 36295:return b6;case 36296:return x6;case 35678:case 36198:case 36298:case 36306:case 35682:return S6;case 35679:case 36299:case 36307:return C6;case 35680:case 36300:case 36308:case 36293:return w6;case 36289:case 36303:case 36311:case 36292:return T6}}(t.type)}},tb=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},nb=/(\w+)(\])?(\[|\.)?/g;function rb(e,t){e.seq.push(t),e.map[t.id]=t}function ib(e,t,n){let r=e.name,i=r.length;for(nb.lastIndex=0;;){let a=nb.exec(r),o=nb.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){rb(n,l===void 0?new E6(s,e,t):new eb(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new tb(s),rb(n,e)),n=e}}}var ab=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ib(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ob(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var sb=37297,cb=0,lb=new xd;function ub(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var db={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},fb=new G;function pb(e){return e!==``}function mb(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hb(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gb=/^[ \t]*#include +<([\w\d./]+)>/gm;function _b(e){return e.replace(gb,yb)}var vb=new Map;function yb(e,t){let n=v2[t];if(n===void 0){let e=vb.get(t);if(e!==void 0)n=v2[e],H(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return _b(n)}var bb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xb(e){return e.replace(bb,Sb)}function Sb(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Cb(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var wb={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},Tb={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`},Eb={302:`ENVMAP_MODE_REFRACTION`},e8={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function t8(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return wb[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMap===!1?`ENVMAP_TYPE_CUBE`:Tb[n.envMapMode]||`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:Eb[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:e8[n.combine]||`ENVMAP_BLENDING_NONE`,f=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),p=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(pb).join(`
`),m=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(pb).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(pb).join(`
`)).length>0&&(_+=`
`)):(g=[Cb(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(pb).join(`
`),_=[Cb(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:v2.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=db[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,v2.colorspace_pars_fragment,function(e,t){let n=function(e){Td._getMatrix(lb,Td.workingColorSpace,e);let t=`mat3( ${lb.elements.map(e=>e.toFixed(4))} )`;switch(Td.getTransfer(e)){case Su:return[t,`LinearTransferOETF`];case Cu:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Td.getLuminanceCoefficients(fb),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${fb.x.toFixed(4)}, ${fb.y.toFixed(4)}, ${fb.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(pb).join(`
`)),o=_b(o),o=mb(o,n),o=hb(o,n),s=_b(s),s=mb(s,n),s=hb(s,n),o=xb(o),s=xb(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=ob(i,i.VERTEX_SHADER,y),S=ob(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=ub(i,x,`vertex`),n=ub(i,S,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new ab(i,h),T=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,sb)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=cb++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var n8=0,r8=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new i8(e),t.set(e,n)),n}},i8=class{constructor(e){this.id=n8++,this.code=e,this.usedTimes=0}};function a8(e,t,n,r,i,a){let o=new Ef,s=new r8,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,h,g){var _;let v=u.fog,y=h.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,j;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),w){let e=y2[w];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,j=t.id}let M=e.getRenderTarget(),N=e.state.buffers.depth.getReversed(),P=h.isInstancedMesh===!0,F=h.isBatchedMesh===!0,I=!!i.map,ee=!!i.matcap,L=!!S,te=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,R=!!i.normalMap,ie=!!i.displacementMap,ae=!!i.emissiveMap,oe=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.dispersion>0,de=i.iridescence>0,z=i.sheen>0,fe=i.transmission>0,pe=ce&&!!i.anisotropyMap,me=le&&!!i.clearcoatMap,he=le&&!!i.clearcoatNormalMap,ge=le&&!!i.clearcoatRoughnessMap,_e=de&&!!i.iridescenceMap,B=de&&!!i.iridescenceThicknessMap,ve=z&&!!i.sheenColorMap,ye=z&&!!i.sheenRoughnessMap,be=!!i.specularMap,V=!!i.specularColorMap,xe=!!i.specularIntensityMap,Se=fe&&!!i.transmissionMap,Ce=fe&&!!i.thicknessMap,we=!!i.gradientMap,Te=!!i.alphaMap,Ee=i.alphaTest>0,et=!!i.alphaHash,tt=!!i.extensions,nt=0;i.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(nt=e.toneMapping);let rt={shaderID:w,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:F,batchingColor:F&&h._colorsTexture!==null,instancing:P,instancingColor:P&&h.instanceColor!==null,instancingMorph:P&&h.morphTexture!==null,outputColorSpace:M===null?e.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Td.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:I,matcap:ee,envMap:L,envMapMode:L&&S.mapping,envMapCubeUVHeight:C,aoMap:te,lightMap:ne,bumpMap:re,normalMap:R,displacementMap:ie,emissiveMap:ae,normalMapObjectSpace:R&&i.normalMapType===1,normalMapTangentSpace:R&&i.normalMapType===0,packedNormalMap:R&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:oe,roughnessMap:se,anisotropy:ce,anisotropyMap:pe,clearcoat:le,clearcoatMap:me,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,dispersion:ue,iridescence:de,iridescenceMap:_e,iridescenceThicknessMap:B,sheen:z,sheenColorMap:ve,sheenRoughnessMap:ye,specularMap:be,specularColorMap:V,specularIntensityMap:xe,transmission:fe,transmissionMap:Se,thicknessMap:Ce,gradientMap:we,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ee,alphaHash:et,combine:i.combine,mapUv:I&&m(i.map.channel),aoMapUv:te&&m(i.aoMap.channel),lightMapUv:ne&&m(i.lightMap.channel),bumpMapUv:re&&m(i.bumpMap.channel),normalMapUv:R&&m(i.normalMap.channel),displacementMapUv:ie&&m(i.displacementMap.channel),emissiveMapUv:ae&&m(i.emissiveMap.channel),metalnessMapUv:oe&&m(i.metalnessMap.channel),roughnessMapUv:se&&m(i.roughnessMap.channel),anisotropyMapUv:pe&&m(i.anisotropyMap.channel),clearcoatMapUv:me&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:he&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:B&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:ye&&m(i.sheenRoughnessMap.channel),specularMapUv:be&&m(i.specularMap.channel),specularColorMapUv:V&&m(i.specularColorMap.channel),specularIntensityMapUv:xe&&m(i.specularIntensityMap.channel),transmissionMapUv:Se&&m(i.transmissionMap.channel),thicknessMapUv:Ce&&m(i.thicknessMap.channel),alphaMapUv:Te&&m(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(R||ce),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!y.attributes.uv&&(I||Te),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&R===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:N,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:nt,decodeVideoTexture:I&&i.map.isVideoTexture===!0&&Td.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ae&&i.emissiveMap.isVideoTexture===!0&&Td.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:tt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(tt&&i.extensions.multiDraw===!0||F)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return rt.vertexUv1s=c.has(1),rt.vertexUv2s=c.has(2),rt.vertexUv3s=c.has(3),c.clear(),rt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=y2[t];n=cv.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new t8(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function o8(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function s8(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function c8(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function l8(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t,a){n.length>1&&n.sort(e||s8),r.length>1&&r.sort(t||c8),i.length>1&&i.sort(t||c8),a&&(n.reverse(),r.reverse(),i.reverse())}}}function u8(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new l8,e.set(t,[i])):n>=r.length?(i=new l8,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function d8(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new G,color:new K};break;case`SpotLight`:n={position:new G,direction:new G,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}var f8=0;function p8(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function m8(e){let t=new d8,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new hf,o=new hf;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(p8);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=f8++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function h8(e){let t=new m8(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)},pushLightProbeGrid:function(e){i.push(e)}}}function g8(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new h8(e),t.set(n,[a])):r>=i.length?(a=new h8(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _8=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v8=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,y8=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],b8=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],x8=new hf,S8=new G,C8=new G;function w8(e,t,n){let r=new o_,i=new W,a=new W,o=new uf,s=new gv,c=new _v,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new dv({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:_8,fragmentShader:v8}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new yh;m.setAttribute(`position`,new ih(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new q(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){H(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ff(i.x,i.y,{format:el,type:mc,minFilter:ic,magFilter:ic,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new y_(i.x,i.y,pc),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Cc,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=tc,d.map.depthTexture.magFilter=tc}else l.isPointLight?(d.map=new v4(i.x),d.map.depthTexture=new b_(i.x,fc)):(d.map=new ff(i.x,i.y),d.map.depthTexture=new y_(i.x,i.y,fc)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Cc,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=ic,d.map.depthTexture.magFilter=ic):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=tc,d.map.depthTexture.magFilter=tc);d.camera.updateProjectionMatrix()}let g=d.map.isWebGLCubeRenderTarget?6:1;for(let t=0;t<g;t++){if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),S8.setFromMatrixPosition(l.matrixWorld),e.position.copy(S8),C8.copy(e.position),C8.add(y8[t]),e.up.copy(b8[t]),e.lookAt(C8),e.updateMatrixWorld(),n.makeTranslation(-S8.x,-S8.y,-S8.z),x8.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(x8,e.coordinateSystem,e.reversedDepth)}else d.updateMatrices(l);r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new ff(i.x,i.y,{format:el,type:mc})),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function T8(e,t){let n=new function(){let t=!1,n=new uf,r=null,i=new uf(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?re(e.DEPTH_TEST):R(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ad[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?re(e.STENCIL_TEST):R(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),ee=new uf().fromArray(F),L=new uf().fromArray(I);function te(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ne={};ne[e.TEXTURE_2D]=te(e.TEXTURE_2D,e.TEXTURE_2D,1),ne[e.TEXTURE_CUBE_MAP]=te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[e.TEXTURE_2D_ARRAY]=te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ne[e.TEXTURE_3D]=te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),re(e.DEPTH_TEST),r.setFunc(3),se(!1),ce(1),re(e.CULL_FACE),oe(0);function re(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function R(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ie={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ie[103]=e.MIN,ie[104]=e.MAX;let ae={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function oe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(R(e.BLEND),p=!1);else if(p===!1&&(re(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ie[n],ie[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ae[r],ae[i],ae[o],ae[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function se(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ce(t){t===0?R(e.CULL_FACE):(re(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function le(t,n,i){t?(re(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n),e.polygonOffset(n,i))):R(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:re,disable:R,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:oe,setMaterial:function(t,a){t.side===2?R(e.CULL_FACE):re(e.CULL_FACE);let o=t.side===1;a&&(o=!o),se(o),t.blending===1&&t.transparent===!1?oe(0):oe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),le(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):R(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:se,setCullFace:ce,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:le,setScissorTest:function(t){t?re(e.SCISSOR_TEST):R(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ne[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},scissor:function(t){ee.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ee.copy(t))},viewport:function(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function E8(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new W,u=new WeakMap,d=new Set,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function h(e,t){return m?new OffscreenCanvas(e,t):ed(`canvas`)}function g(e,t,n){let r=1,i=ae(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=h(n,a));let o=t?h(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function _(e){return e.generateMipmaps}function v(t){e.generateMipmap(t)}function y(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Su:Td.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function x(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function S(e,t){return _(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&T(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(t),t.isVideoTexture&&u.delete(t),t.isHTMLTexture&&d.delete(t)}function w(t){let n=t.target;n.removeEventListener(`dispose`,w),function(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}(n)}function T(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let E=0;function D(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{P(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let O={[Ts]:e.REPEAT,[Es]:e.CLAMP_TO_EDGE,[ec]:e.MIRRORED_REPEAT},k={[tc]:e.NEAREST,[nc]:e.NEAREST_MIPMAP_NEAREST,[rc]:e.NEAREST_MIPMAP_LINEAR,[ic]:e.LINEAR,[ac]:e.LINEAR_MIPMAP_NEAREST,[oc]:e.LINEAR_MIPMAP_LINEAR},A={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function j(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&H(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,O[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,O[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,O[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,k[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,k[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,A[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function M(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,C));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&T(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function N(e,t,n){return Math.floor(Math.floor(e/n)/t)}function P(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=M(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Td.getPrimaries(Td.workingColorSpace),r=o.colorSpace===``?null:Td.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=g(o.image,!1,i.maxTextureSize);t=ie(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=b(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);j(c,o);let h,y=o.mipmaps,C=o.isVideoTexture!==!0,w=f.__version===void 0||l===!0,T=u.dataReady,E=S(o,t);if(o.isDepthTexture)m=x(o.format===wc,o.type),w&&(C?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(y.length>0){C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else C?(w&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=N(n.start,r.width,4),c=N(t.start,r.width,4);n.start<=i+1&&a===c&&N(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){C&&w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,y[0].width,y[0].height,t.depth);for(let i=0,a=y.length;i<a;i++)if(h=y[i],o.format!==1023){if(r!==null){if(C){if(T){if(o.layerUpdates.size>0){let t=h2(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else C?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data)}else{C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],o.format===1023?C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):C?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(C){if(w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=h2(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)C?(w&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(w){if(C)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(C&&w){let t=ae(y[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(C){if(w){let r=ae(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);_(o)&&v(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function F(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=b(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),R(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,re(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function I(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=x(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;R(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,re(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,re(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=b(o.internalFormat,c,l,o.normalized,o.colorSpace);R(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,re(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,re(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ee(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,l.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,C)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),j(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else D(i.depthTexture,0);let u=l.__webglTexture,d=re(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)R(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)R(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function L(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ee(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?ee(i.__webglFramebuffer[0],t,0):ee(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),I(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),I(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let te=[],ne=[];function re(e){return Math.min(i.maxSamples,e.samples)}function R(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ie(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Td.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function ae(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=E;return e>=i.maxTextures&&H(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),E+=1,e},this.resetTextureUnits=function(){E=0},this.getTextureUnits=function(){return E},this.setTextureUnits=function(e){E=e},this.setTexture2D=D,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?P(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?P(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,o){let s=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=M(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Td.getPrimaries(Td.workingColorSpace),r=o.colorSpace===``?null:Td.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=g(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ie(o,m[e]);let h=m[0],y=a.convert(o.format,o.colorSpace),x=a.convert(o.type),C=b(o.internalFormat,y,x,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=S(o,h),O;if(j(e.TEXTURE_CUBE_MAP,o),f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,y,x,i.data):y===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=ae(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,y,x,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,y,x,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,y,x,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,y,x,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,y,x,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,y,x,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,y,x,i.image[t])}}}_(o)&&v(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&F(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&L(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,w);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&R(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=b(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=re(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),I(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),j(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)F(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(i)&&v(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),j(c,a),F(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),_(a)&&v(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),j(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else F(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);_(i)&&v(r),n.unbindTexture()}t.depthBuffer&&L(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(_(a)){let t=y(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),v(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(R(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(te.length=0,ne.length=0,te.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(te.push(l),ne.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ne)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,te))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=L,this.setupFrameBufferTexture=F,this.useMultisampledRTT=R,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function ex(e,t){return{convert:function(n,r=``){let i,a=Td.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nx=`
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

}`,rx=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new x_(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dv({vertexShader:tx,fragmentShader:nx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new E0(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ix=class extends od{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new rx,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new W,C=null,w=new yy;w.viewport=new uf;let T=new yy;T.viewport=new uf;let E=[w,T],D=new t2,O=null,k=null;function A(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function j(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,j),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}O=null,k=null,h.reset();for(let e in g)delete g[e];e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:`sessionend`})}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new vp,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new vp,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new vp,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,j),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?wc:Cc,a=_.stencil?_c:fc);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ff(d.textureWidth,d.textureHeight,{format:Sc,type:sc,depthTexture:new y_(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ff(f.framebufferWidth,f.framebufferHeight,{format:Sc,type:sc,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let N=new G,P=new G;function F(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),D.near=T.near=w.near=t,D.far=T.far=w.far=n,(O!==D.near||k!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,k=D.far),D.layers.mask=e.layers.mask|6,w.layers.mask=D.layers.mask&-5,T.layers.mask=D.layers.mask&-3;let i=e.parent,a=D.cameras;F(D,i);for(let e=0;e<a.length;e++)F(a[e],i);a.length===2?function(e,t,n){N.setFromMatrixPosition(t.matrixWorld),P.setFromMatrixPosition(n.matrixWorld);let r=N.distanceTo(P),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(D,w,T):D.projectionMatrix.copy(w.projectionMatrix),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ud*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,D,i)},this.getCamera=function(){return D},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(D)},this.getCameraTexture=function(e){return g[e]};let I=null,ee=new g2;ee.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==D.cameras.length&&(D.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=E[n];o===void 0&&(o=new yy,o.layers.enable(n),o.viewport=new uf,E[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(D.matrix.copy(o.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),i===!0&&D.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new x_,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},ax=new hf,ox=new xd;ox.set(-1,0,0,0,1,0,0,0,1);function sx(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ax.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ox),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,sv(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function cx(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=u(i);l(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else l(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function l(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function u(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t}function d(t){let n=t.target;n.removeEventListener(`dispose`,d);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,l){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=u(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return U(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,d));let p=l.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)c(t[n],e,n,a);else c(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var lx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ux=null,dx=class{constructor(e={}){let{canvas:t=function(){let e=ed(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=sc}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([nl,tl,Ec]),g=new Set([sc,fc,uc,_c,hc,gc]),_=new Uint32Array(4),v=new Int32Array(4),y=new G,b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=bu;let j=0,M=0,N=null,P=-1,F=null,I=new uf,ee=new uf,L=null,te=new K(0),ne=0,re=t.width,R=t.height,ie=1,ae=null,oe=null,se=new uf(0,0,re,R),ce=new uf(0,0,re,R),le=!1,ue=new o_,de=!1,z=!1,fe=new hf,pe=new G,me=new uf,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function _e(){return N===null?ie:1}let B=n;function ve(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r185`),t.addEventListener(`webglcontextlost`,gt,!1),t.addEventListener(`webglcontextrestored`,_t,!1),t.addEventListener(`webglcontextcreationerror`,vt,!1),B===null){let t=`webgl2`;if((B=ve(t,e))===null)throw ve(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}}catch(e){throw U(`WebGLRenderer: `+e.message),e}let ye,be,V,xe,Se,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt;function mt(){ye=new b4(B),ye.init(),dt=new ex(B,ye),be=new E2(B,ye,e,dt),V=new T8(B,ye),be.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),O=B.createFramebuffer(),k=B.createFramebuffer(),A=B.createFramebuffer(),xe=new C4(B),Se=new o8,Ce=new E8(B,ye,V,Se,be,dt,xe),we=new y4(T),Te=new _2(B),ft=new w2(B,Te),Ee=new x4(B,Te,xe,ft),et=new T4(B,Ee,Te,ft,xe),ct=new w4(B,be,Ce),at=new e4(Se),tt=new a8(T,we,ye,be,ft,at),nt=new sx(T,Se),rt=new u8,it=new g8(ye),st=new C2(T,we,V,et,p,s),ot=new w8(T,et,be),pt=new cx(B,xe,be,V),lt=new T2(B,ye,xe),ut=new S4(B,ye,xe),xe.programs=tt.programs,T.capabilities=be,T.extensions=ye,T.properties=Se,T.renderLists=rt,T.shadowMap=ot,T.state=V,T.info=xe}mt(),m!==1009&&(w=new e3(m,t.width,t.height,o,r,i));let ht=new ix(T,B);function gt(e){e.preventDefault(),nd(`WebGLRenderer: Context Lost.`),E=!0}function _t(){nd(`WebGLRenderer: Context Restored.`),E=!1;let e=xe.autoReset,t=ot.enabled,n=ot.autoUpdate,r=ot.needsUpdate,i=ot.type;mt(),xe.autoReset=e,ot.enabled=t,ot.autoUpdate=n,ot.needsUpdate=r,ot.type=i}function vt(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function yt(e){let t=e.target;t.removeEventListener(`dispose`,yt),function(e){(function(e){let t=Se.get(e).programs;t!==void 0&&(t.forEach(function(e){tt.releaseProgram(e)}),e.isShaderMaterial&&tt.releaseShaderCache(e))})(e),Se.remove(e)}(t)}function bt(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,rn(e,t,n),e.side=0,e.needsUpdate=!0,rn(e,t,n),e.side=2):rn(e,t,n)}this.xr=ht,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(e){e!==void 0&&(ie=e,this.setSize(re,R,!1))},this.getSize=function(e){return e.set(re,R)},this.setSize=function(e,n,r=!0){ht.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(re=e,R=n,t.width=Math.floor(e*ie),t.height=Math.floor(n*ie),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(re*ie,R*ie).floor()},this.setDrawingBufferSize=function(e,n,r){re=e,R=n,ie=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(se)},this.setViewport=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),V.viewport(I.copy(se).multiplyScalar(ie).round())},this.getScissor=function(e){return e.copy(ce)},this.setScissor=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),V.scissor(ee.copy(ce).multiplyScalar(ie).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(e){V.setScissorTest(le=e)},this.setOpaqueSort=function(e){ae=e},this.setTransparentSort=function(e){oe=e},this.getClearColor=function(e){return e.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=st.getClearColor(),r=st.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,B.clearBufferuiv(B.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,B.clearBufferiv(B.COLOR,0,v))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,gt,!1),t.removeEventListener(`webglcontextrestored`,_t,!1),t.removeEventListener(`webglcontextcreationerror`,vt,!1),st.dispose(),rt.dispose(),it.dispose(),Se.dispose(),we.dispose(),et.dispose(),ft.dispose(),pt.dispose(),tt.dispose(),ht.dispose(),ht.removeEventListener(`sessionstart`,St),ht.removeEventListener(`sessionend`,Ct),wt.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=he);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=he),Ce.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Td.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=we.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Se.get(r),b=x.state.lights;if(de===!0&&(z===!0||e!==F)){let t=e===F&&r.id===P;at.setState(r,e,t)}let S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version?S=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==at.numPlanes||v.numIntersection!==at.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=x.state.lightProbeGridArray.length>0&&(S=!0):S=!0:S=!0:S=!0:(S=!0,v.__version=r.version);let C=v.currentProgram;S===!0&&(C=rn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,C,v));let w=!1,E=!1,O=!1,k=C.getUniforms(),A=v.uniforms;if(V.useProgram(C.program)&&(O=E=w=!0),r.id!==P&&(P=r.id,E=!0),v.needsLights){let e=function(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];y.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(y))return n}return null}(x.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,E=!0)}if(w||F!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(B,`projectionMatrix`,e.projectionMatrix),k.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(B,pe.setFromMatrixPosition(e.matrixWorld)),be.logarithmicDepthBuffer&&k.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,O=E=!0)}if(v.needsLights&&(b.state.directionalShadowMap.length>0&&k.setValue(B,`directionalShadowMap`,b.state.directionalShadowMap,Ce),b.state.spotShadowMap.length>0&&k.setValue(B,`spotShadowMap`,b.state.spotShadowMap,Ce),b.state.pointShadowMap.length>0&&k.setValue(B,`pointShadowMap`,b.state.pointShadowMap,Ce)),i.isSkinnedMesh){k.setOptional(B,i,`bindMatrix`),k.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(B,`boneTexture`,e.boneTexture,Ce))}i.isBatchedMesh&&(k.setOptional(B,i,`batchingTexture`),k.setValue(B,`batchingTexture`,i._matricesTexture,Ce),k.setOptional(B,i,`batchingIdTexture`),k.setValue(B,`batchingIdTexture`,i._indirectTexture,Ce),k.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(B,`batchingColorTexture`,i._colorsTexture,Ce));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&ct.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(ux===null&&(ux=new gg(lx,16,16,el,mc),ux.name=`DFG_LUT`,ux.minFilter=ic,ux.magFilter=ic,ux.wrapS=Es,ux.wrapT=Es,ux.generateMipmaps=!1,ux.needsUpdate=!0),ux)),E){if(k.setValue(B,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,O),a&&r.fog===!0&&nt.refreshFogUniforms(A,a),nt.refreshMaterialUniforms(A,r,ie,R,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;A.probesSH.value=e.texture,A.probesMin.value.copy(e.boundingBox.min),A.probesMax.value.copy(e.boundingBox.max),A.probesResolution.value.copy(e.resolution)}ab.upload(B,an(v),A,Ce)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ab.upload(B,an(v),A,Ce),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(B,`center`,i.center),k.setValue(B,`modelViewMatrix`,i.modelViewMatrix),k.setValue(B,`normalMatrix`,i.normalMatrix),k.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];pt.update(n,C),pt.bind(n,C)}}return C}(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Ee.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ft.setup(i,r,s,n,c);let h,g=lt;if(c!==null&&(h=Te.get(c),(g=ut).setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*_e()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*_e()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(ye.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Te.get(c).bytesPerElement:1,o=Se.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),x=it.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];bt(a,n,e),r.add(a)}else bt(t,n,e),r.add(t)}}),x=C.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){Se.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ye.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let xt=null;function St(){wt.stop()}function Ct(){wt.start()}let wt=new g2;function Tt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)x.pushLightProbeGrid(e);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||ue.intersectsSprite(e)){r&&me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(fe);let t=et.update(e),i=e.material;i.visible&&b.push(e,t,i,n,me.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||ue.intersectsObject(e))){let t=et.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),me.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),me.copy(e.boundingSphere.center)),me.applyMatrix4(e.matrixWorld).applyMatrix4(fe)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&b.push(e,t,s,n,me.z,o)}}else i.visible&&b.push(e,t,i,n,me.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Tt(i[e],t,n,r)}function Et(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),de===!0&&at.setGlobalState(T.clippingPlanes,n),r&&V.viewport(I.copy(r)),i.length>0&&tn(i,t,n),a.length>0&&tn(a,t,n),o.length>0&&tn(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function en(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ye.has(`EXT_color_buffer_half_float`)||ye.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ff(1,1,{generateMipmaps:!0,type:e?mc:sc,minFilter:oc,samples:Math.max(4,be.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Td.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(te),(ne=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ge&&st.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),de===!0&&at.setGlobalState(T.clippingPlanes,r),tn(e,n,r),Ce.updateMultisampleRenderTarget(a),Ce.updateRenderTargetMipmap(a),ye.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,nn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ce.updateMultisampleRenderTarget(a),Ce.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(te,ne),d!==void 0&&(r.viewport=d),T.toneMapping=u}function tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&nn(o,t,n,s,l,c)}}function nn(e,t,n,r,i,a){e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function rn(e,t,n){t.isScene!==!0&&(t=he);let r=Se.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=tt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=tt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=we.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,yt),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return on(e,s),d}else s.uniforms=tt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=tt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=at.uniform),on(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=x.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function an(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ab.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function on(e,t){let n=Se.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}wt.setAnimationLoop(function(e){xt&&xt(e)}),typeof self<`u`&&wt.setContext(self),this.setAnimationLoop=function(e){xt=e,ht.setAnimationLoop(e),e===null?wt.stop():wt.start()},ht.addEventListener(`sessionstart`,St),ht.addEventListener(`sessionend`,Ct),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=ht.enabled===!0&&ht.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(t),t=ht.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=it.get(e,C.length),x.init(t),x.state.textureUnits=Ce.getTextureUnits(),C.push(x),fe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ue.setFromProjectionMatrix(fe,Eu,t.reversedDepth),z=this.localClippingEnabled,de=at.init(this.clippingPlanes,z),b=rt.get(e,S.length),b.init(),S.push(b),ht.enabled===!0&&ht.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Tt(e,t,-1/0,T.sortObjects)}Tt(e,t,0,T.sortObjects),b.finish(),T.sortObjects===!0&&b.sort(ae,oe,t.reversedDepth),(ge=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1)&&st.addToRenderList(b,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),de===!0&&at.beginShadows();let i=x.state.shadowsArray;if(ot.render(i,e,t),de===!0&&at.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)en(n,r,e,i[t]);ge&&st.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Et(b,e,n,n.viewport)}}else r.length>0&&en(n,r,e,t),ge&&st.render(e),Et(b,e,t)}N!==null&&M===0&&(Ce.updateMultisampleRenderTarget(N),Ce.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ft.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],Ce.setTextureUnits(x.state.textureUnits),de===!0&&at.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=Se.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Se.get(e.texture).__webglTexture=t,Se.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Se.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=Se.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),ee.copy(e.scissor),L=e.scissorTest,V.viewport(I),V.scissor(ee),V.setScissorTest(L),P=-1;return}if(o.__webglFramebuffer===void 0)Ce.setupRenderTarget(e);else if(o.__hasExternalTextures)Ce.rebindTextures(e,Se.get(e.texture).__webglTexture,Se.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Se.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ce.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Se.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ce.useMultisampledRTT(e)===!1?Se.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),ee.copy(e.scissor),L=e.scissorTest}else I.copy(se).multiplyScalar(ie).floor(),ee.copy(ce).multiplyScalar(ie).floor(),L=le;if(n!==0&&(r=O),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(I),V.scissor(ee),V.setScissorTest(L),i){let r=Se.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=Se.get(e.textures[r]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=Se.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}P=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Se.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){V.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s),!be.textureFormatReadable(c)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!be.textureTypeReadable(l)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,dt.convert(c),dt.convert(l),a)}finally{let e=N===null?null:Se.get(N).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Se.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s),!be.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!be.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,d),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,dt.convert(l),dt.convert(u),0);let f=N===null?null:Se.get(N).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,f);let p=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(B,p,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,d),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.deleteBuffer(d),B.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ce.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=dt.convert(t.format),_=dt.convert(t.type),v;t.isData3DTexture?(Ce.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ce.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(Ce.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Se.get(e),r=Se.get(t),h=Se.get(n.__renderTarget),g=Se.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Se.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Se.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,o,s,f,p,o,s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Se.has(e)){let n=Se.get(e),r=Se.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,k),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,o,s,f,p,o,s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){Se.get(e).__webglFramebuffer===void 0&&Ce.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ce.setTextureCube(e,0):e.isData3DTexture?Ce.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ce.setTexture2DArray(e,0):Ce.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,V.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Eu}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Td._getDrawingBufferColorSpace(e),t.unpackColorSpace=Td._getUnpackColorSpace()}},fx=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,px=`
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
`,mx={"obra-dinn":{mode:`1bit`,matrixSize:8,pixelSize:2,contrast:1.18,brightness:.02,edgeBoost:.35,scanlines:0,colors:[`#24201b`,`#5d5548`,`#a39985`,`#e5dec9`]},"mac-1bit":{mode:`1bit`,matrixSize:8,pixelSize:2,contrast:1.24,brightness:0,edgeBoost:.3,scanlines:0,colors:[`#121316`,`#565960`,`#a6a9b0`,`#f3f2ec`]},gameboy:{mode:`ramp4`,matrixSize:4,pixelSize:3,contrast:1.14,brightness:.03,edgeBoost:.2,scanlines:0,colors:[`#0f380f`,`#306230`,`#8bac0f`,`#9bbc0f`]},"amber-crt":{mode:`1bit`,matrixSize:8,pixelSize:2,contrast:1.2,brightness:.04,edgeBoost:.3,scanlines:.42,colors:[`#170c02`,`#5c2f06`,`#b86814`,`#ffb638`]},"color-4":{mode:`color`,matrixSize:4,pixelSize:3,levels:4,contrast:1.12,brightness:.02,edgeBoost:.12,scanlines:0,colors:[`#18141c`,`#524860`,`#a094a8`,`#f0e8d8`]}},hx=Object.keys(mx),gx={enabled:!0,palette:`obra-dinn`,mode:`1bit`,matrixSize:8,pixelSize:2,levels:4,contrast:1.18,brightness:.02,edgeBoost:.35,scanlines:0,invert:!1,colors:[`#24201b`,`#5d5548`,`#a39985`,`#e5dec9`]};function _x(e){return e===`ramp4`?1:e===`color`?2:0}var vx=class{constructor(e,t,n,r={}){this.renderer=e,this.scene=t,this.camera=n,this.settings={...gx},this._appliedPalette=null,r.palette&&mx[r.palette]?this.setPalette(r.palette):this.setPalette(this.settings.palette),Object.assign(this.settings,r);let i=e.getDrawingBufferSize(new W),a=Math.max(1,i.x),o=Math.max(1,i.y);this.rt=new ff(a,o,{type:mc,minFilter:ic,magFilter:ic}),this.material=new dv({vertexShader:fx,fragmentShader:px,depthTest:!1,depthWrite:!1,uniforms:{tInput:{value:this.rt.texture},uResolution:{value:new W(a,o)},uPixelSize:{value:this.settings.pixelSize},uMatrixSize:{value:this.settings.matrixSize},uMode:{value:_x(this.settings.mode)},uLevels:{value:this.settings.levels},uContrast:{value:this.settings.contrast},uBrightness:{value:this.settings.brightness},uEdgeBoost:{value:this.settings.edgeBoost},uScanlines:{value:this.settings.scanlines},uInvert:{value:+!!this.settings.invert},uColor0:{value:new K},uColor1:{value:new K},uColor2:{value:new K},uColor3:{value:new K}}});let s=new yh;s.setAttribute(`position`,new sh([-1,-1,0,3,-1,0,-1,3,0],3)),s.setAttribute(`uv`,new sh([0,0,2,0,0,2],2)),this.quad=new q(s,this.material),this.quad.frustumCulled=!1,this.quadCamera=new Sy}setPalette(e){let t=mx[e];t&&(this.settings.palette=e,this.settings.mode=t.mode,this.settings.matrixSize=t.matrixSize,this.settings.pixelSize=t.pixelSize,typeof t.levels==`number`&&(this.settings.levels=t.levels),this.settings.contrast=t.contrast,this.settings.brightness=t.brightness,this.settings.edgeBoost=t.edgeBoost,this.settings.scanlines=t.scanlines,this.settings.colors=[...t.colors],this._appliedPalette=e)}cyclePalette(){let e=hx[(hx.indexOf(this.settings.palette)+1)%hx.length];return this.setPalette(e),e}setSize(e,t){let n=this.renderer.getPixelRatio(),r=Math.max(1,Math.round(e*n)),i=Math.max(1,Math.round(t*n));this.rt.setSize(r,i),this.material.uniforms.uResolution.value.set(r,i)}render(){let e=this.settings;if(e.palette!==this._appliedPalette&&mx[e.palette]&&this.setPalette(e.palette),!e.enabled){this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera);return}this.renderer.setRenderTarget(this.rt),this.renderer.render(this.scene,this.camera);let t=this.material.uniforms;t.tInput.value=this.rt.texture,t.uPixelSize.value=e.pixelSize,t.uMatrixSize.value=e.matrixSize,t.uMode.value=_x(e.mode),t.uLevels.value=e.levels,t.uContrast.value=e.contrast,t.uBrightness.value=e.brightness,t.uEdgeBoost.value=e.edgeBoost,t.uScanlines.value=e.scanlines,t.uInvert.value=+!!e.invert;let n=e.colors;t.uColor0.value.setStyle(n[0],xu),t.uColor1.value.setStyle(n[1]??n[0],xu),t.uColor2.value.setStyle(n[2]??n[3],xu),t.uColor3.value.setStyle(n[3]??n[1],xu),this.renderer.setRenderTarget(null),this.renderer.render(this.quad,this.quadCamera)}dispose(){this.rt.dispose(),this.material.dispose(),this.quad.geometry.dispose()}},yx={id:`bumper-plates`,name:`Bumper Plates (5-25 kg, 450 mm)`,category:`plates`,description:`Olympic bumper plates, kg set 5 / 10 / 15 / 20 / 25 kg, all 450 mm (IWF), 50.4 mm bore. Colour style: solid coloured virgin rubber, raised 20 mm lip band at the rim, recessed matte face, raised collar ring round a 190 mm zinc-plated steel disc with a bore tube, printed white weight numerals left and right of the hub; thicknesses 31.8 / 44.5 / 53.8 / 63.5 mm (official), 5 kg estimated. Black training style: crumb rubber with flecks, wide raised outer band, recessed field, raised 176 mm hub boss, small steel bore ring, raised moulded numerals; thicker (estimated). No brand text. Instanced with LODs (high / low / far); loads onto every Olympic sleeve and horn through src/assets/_shared/plate-loading.js (material 'bumper' / 'bumper-black').`,dims_m:{width:.45,depth:.0538,height:.45},materials:[`plate rubber (coloured virgin rubber) / crumb rubber with flecks`,`turned zinc-plated steel disc / bore ring`,`white paint numerals`],options:{weight:20,style:`color`,set:`off`,plateColor:`auto`,detail:`high`},finishSlots:{plate:{label:`Plate (rubber)`,types:[`plateRubber`,`rubber`,`plateUrethane`,`powderCoat`],default:{type:`plateRubber`,color:`#ffffff`}},numbers:{label:`Numbers`,types:[`plateRubber`,`paint`,`rubber`,`powderCoat`],default:{type:`plateRubber`,color:`#e9e9e4`,roughness:.62}},insert:{label:`Steel disc / ring`,types:[`zinc`,`chrome`,`bareSteel`,`blackZinc`,`brass`],default:{type:`zinc`,color:`#c9d0d6`},presetFrom:`metal`}},presetPlateColor:{_note:`plate colour per house preset: 'coded' = IWF colour by weight (per-instance tint), a PLATE_COLORS name or '#hex'`,"Stealth Black":`#121314`,"Platinum / Navy":`navy`,"Platinum / Black":`black`,"Red / Black":`black`,"White / Grey":`grey`,"Raw Steel":`#2c2b29`,Competition:`coded`},presetFinish:{"Stealth Black":{numbers:{type:`plateRubber`,color:`#3a3c3f`,roughness:.62},insert:{type:`blackZinc`,color:`#2d2e31`,roughness:.62}},"Platinum / Navy":{numbers:{type:`plateRubber`,color:`#e9e9e4`,roughness:.62},insert:{type:`chrome`,color:`#e4e6e8`,roughness:.32}},"Platinum / Black":{numbers:{type:`plateRubber`,color:`#e9e9e4`,roughness:.62},insert:{type:`zinc`,color:`#c9d0d6`,roughness:.45}},"Red / Black":{numbers:{type:`plateRubber`,color:`#b3232a`,roughness:.62},insert:{type:`blackZinc`,color:`#2d2e31`,roughness:.62}},"White / Grey":{numbers:{type:`plateRubber`,color:`#f2f2ee`,roughness:.62},insert:{type:`chrome`,color:`#e4e6e8`,roughness:.32}},"Raw Steel":{numbers:{type:`plateRubber`,color:`#2c2b29`},insert:{type:`bareSteel`,color:`#a9abad`,roughness:.5}},Competition:{numbers:{type:`plateRubber`,color:`#f4f4f0`,roughness:.62},insert:{type:`chrome`,color:`#e4e6e8`,roughness:.28}}},controls:[{key:`weight`,label:`Weight`,type:`steps`,unit:`kg`,values:[5,10,15,20,25],default:20},{key:`style`,label:`Style`,type:`select`,values:[`color`,`black`],labels:[`Colour`,`Black training`],default:`color`},{key:`set`,label:`Set`,type:`select`,values:[`off`,`lineup`,`stack`,`bar`,`bar-max`],labels:[`Single`,`Line-up`,`Stack`,`On a bar`,`Bar max load`],default:`off`},{key:`plateColor`,label:`Plate colour`,type:`select`,values:[`auto`,`coded`,`black`,`grey`,`navy`],labels:[`Auto`,`Colour-coded`,`Black`,`Grey`,`Navy`],default:`auto`,live:`setPlateColor`},{key:`detail`,label:`Detail`,type:`select`,values:[`high`,`low`,`far`],labels:[`High`,`Low`,`Far (bulk)`],default:`high`}],licence:`MIT`,views:{"ref-3q":{dir:[-.42,.12,1],margin:1.08},"face-on":{dir:[0,0,1],margin:1.08},edge:{dir:[1,.08,.02],margin:1.1},"macro-hub":{target:[-.06,.26,.02],dir:[-.4,.35,1],distance:.42},"macro-rim":{target:[-.13,.4,0],dir:[-.55,.5,.75],distance:.36}}},bx=`
varying vec3 vGymObjPos;
varying vec3 vGymObjNormal;
varying vec3 vGymWorldPos;
`,xx=`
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
`,Sx=`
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

`,Cx=`#include <clearcoat_normal_fragment_maps>`,wx=new WeakMap;function Tx(e,t){let n=t.uniforms||{},r={...e.defines||{},...t.defines||{}};e.defines=r,e.onBeforeCompile=r=>{Object.assign(r.uniforms,n),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
${bx}
${t.vertexPars||``}`).replace(`#include <project_vertex>`,`#include <project_vertex>
${xx}
${t.vertexMain||``}`);let i=r.fragmentShader.replace(`#include <common>`,`#include <common>
${Sx}
${t.fragmentPars||``}`);if(!i.includes(Cx))throw Error(`extendMaterial(${t.name}): material type ${e.type} has no surface anchor; use MeshStandardMaterial or MeshPhysicalMaterial`);i=i.replace(Cx,`${Cx}
	{
		#ifdef FLAT_SHADED
			vec3 gymGeomN = normal;
		#else
			vec3 gymGeomN = normalize( vNormal ) * faceDirection;
		#endif
		${t.fragmentSurface||``}
		roughnessFactor = clamp( gymSpecularAA( normal, roughnessFactor ), 0.03, 1.0 );
	}
`);for(let[e,n]of Object.entries(t.fragmentReplace||{}))i=i.replace(e,n);r.fragmentShader=i};let i=`gym:${t.name}:${JSON.stringify(r)}`;return e.customProgramCacheKey=()=>i,e.gymUniforms=n,e.gymShaderName=t.name,e.needsUpdate=!0,t.fallback&&wx.set(e,t.fallback),e}function Ex(e){return wx.get(e)||e}var e5=`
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
`,t5=`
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
`,n5=(e,t)=>e===void 0?t.clone():e.isVector3?e.clone():new G().fromArray(e),r5=(e,t)=>new K(e===void 0?t:e);function i5(e){let t=e.type===`physical`?mv:pv,n=new t({...e.base,...e.fallbackBase||{},name:`${e.name} (fallback)`}),r=new t({...e.base,name:e.name}),i=e.features||{},a={},o=e.seed??0,s={uGymSeed:{value:new G(o*13.17,o*7.31,o*3.77)}};if(i.roughVar&&(a.GYM_ROUGH_VAR=``,s.uRoughVar={value:new W(i.roughVar.amount??.08,i.roughVar.scale??6)}),i.tintVar&&(a.GYM_TINT_VAR=``,s.uTintVar={value:new W(i.tintVar.amount??.06,i.tintVar.scale??4)}),i.micro&&(a.GYM_MICRO=``,s.uMicro={value:new G(i.micro.scale??600,i.micro.strength??.03,i.micro.roughBoost??.03)}),i.wear){a.GYM_WEAR=``,s.uWear={value:i.wear.amount??.25},s.uWearColor={value:r5(i.wear.color,7040626)},s.uWearParams={value:new uf(i.wear.roughness??.35,i.wear.metalness??1,i.wear.scale??90,0)};let e=i.wear.curvature||[45,150];s.uWearCurv={value:new W(e[0],e[1])}}if(i.knurl){a.GYM_KNURL=``;let e=i.knurl,t=e.radius??.0125,n=e.pitch??.0016,r=Math.max(3,Math.round(2*Math.PI*t/n)),o=2*Math.PI*t/r,c=e.bands||[[-1e3,1e3]],l=c[0]||[0,0],u=c[1]||[0,0];s.uKnurlAxis={value:n5(e.axis,new G(1,0,0)).normalize()},s.uKnurlOrigin={value:n5(e.origin,new G)},s.uKnurl={value:new uf(t,o,e.pitchAlong??n,e.depth??45e-5)},s.uKnurlBands={value:new uf(l[0],l[1],u[0],u[1])},s.uKnurlLook={value:new G(e.flat??.8,e.roughness??.42,e.cavity??.45)}}return i.lines&&(a.GYM_LINES=``,s.uLineDir={value:n5(i.lines.dir,new G(0,1,0)).normalize()},s.uLines={value:new W(2*Math.PI/(i.lines.spacing??4e-4),i.lines.strength??.02)}),i.flecks&&(a.GYM_FLECKS=``,i.flecks.planar&&(a.GYM_FLECKS_PLANAR=``),s.uFleck={value:new uf(i.flecks.scale??250,i.flecks.density??.25,i.flecks.size??.35,0)},s.uFleckColor={value:r5(i.flecks.color,5922144)}),i.tiles&&(a.GYM_TILES=``,s.uTiles={value:new uf(i.tiles.size??1,i.tiles.seam??.0015,i.tiles.bevel??.004,i.tiles.variation??.12)}),Tx(r,{name:`gym-surface`,uniforms:s,defines:a,fragmentPars:e5,fragmentSurface:t5,fallback:n})}function a5(e={}){let t=e.roughness??.4,n=e.sheen??.32,r=new K(e.color??1776670),i=.2126*r.r+.7152*r.g+.0722*r.b,a=e.blackFloor??.012;return i<a&&i>0?r.multiplyScalar(a/i):i===0&&a>0&&r.setScalar(a),i5({name:`powder-coat`,type:`physical`,seed:e.seed,base:{color:r,roughness:t,metalness:0,clearcoat:n,clearcoatRoughness:e.clearcoatRoughness??Math.min(1,t*.65)},fallbackBase:{roughness:Math.min(1,t+.03)},features:{micro:{scale:e.peelScale??1300,strength:.0055*(e.peel??1),roughBoost:.03},roughVar:{amount:.06,scale:4},tintVar:{amount:.02,scale:3},wear:{amount:e.wear??.2,color:9080208,roughness:.3,metalness:1,curvature:[50,160],scale:70}}})}function o5(e={}){let t=e.roughness??.26;return i5({name:`painted-steel`,type:`physical`,seed:e.seed,base:{color:e.color??0xc8102e,roughness:t,metalness:0,clearcoat:.5,clearcoatRoughness:.12},fallbackBase:{roughness:t+.02},features:{micro:{scale:45,strength:.004,roughBoost:0},roughVar:{amount:.07,scale:8},tintVar:{amount:.03,scale:2.5},wear:{amount:e.wear??.25,color:e.chipColor??3816511,roughness:.55,metalness:.4,curvature:[45,150],scale:110}}})}function s5(e={}){let t=e.roughness??.06;return i5({name:`chrome`,seed:e.seed,base:{color:e.color??0xe4e6e8,roughness:t,metalness:1},features:{roughVar:{amount:.035*(e.smudge??1),scale:9},micro:{scale:140,strength:.004,roughBoost:0}}})}function c5(e={}){let t=e.roughness??.28,n=!!e.yellow;return i5({name:n?`zinc-yellow`:`zinc`,type:n?`physical`:`standard`,seed:e.seed,base:n?{color:e.color??0xd9c27a,roughness:t,metalness:1,iridescence:.35,iridescenceIOR:1.6,iridescenceThicknessMinimum:250,iridescenceThicknessMaximum:500}:{color:e.color??0xc9d0d6,roughness:t,metalness:1},features:{roughVar:{amount:.09,scale:14},tintVar:{amount:.05,scale:18},micro:{scale:260,strength:.01,roughBoost:.02}}})}var l5=`
uniform vec3 uTnAxis;
uniform vec3 uTnOrigin;
uniform vec4 uTn;     // streak freq (1/m across the marks), streak roughness, smudge roughness, smudge scale (1/m)
uniform vec2 uTnFeed; // feed-mark ripple: freq (1/m), slope
uniform vec3 uTnSeed;
`,u5=`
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
`,d5={chrome:{color:0xd3d5d7,roughness:.075,streak:.045,smudge:.03,feed:.0025},satinChrome:{color:0xcfd1d3,roughness:.15,streak:.07,smudge:.04,feed:.004},zinc:{color:0xc3cad0,roughness:.26,streak:.07,smudge:.08,feed:.004},blackOxide:{color:2763565,roughness:.36,streak:.06,smudge:.06,feed:.004},bronze:{color:0xb5814c,roughness:.3,streak:.08,smudge:.06,feed:.006},steel:{color:0xb2b4b6,roughness:.2,streak:.08,smudge:.05,feed:.005}};function f5(e={}){let t=d5[e.finish??`chrome`],n=e.roughness??t.roughness,r=e.color??t.color,i=`turned-${e.finish??`chrome`}`,a=new pv({name:i,color:r,roughness:n,metalness:1}),o=new pv({name:`${i} (fallback)`,color:r,roughness:n+t.streak*.3,metalness:1}),s=e.seed??0;return Tx(a,{name:`turned-metal`,uniforms:{uTnAxis:{value:new G().fromArray(e.axis??[1,0,0]).normalize()},uTnOrigin:{value:new G().fromArray(e.origin??[0,0,0])},uTn:{value:new uf(1/(e.streakSpacing??35e-5),t.streak,t.smudge,11)},uTnFeed:{value:new W(2*Math.PI/25e-5,t.feed)},uTnSeed:{value:new G(s*3.17,s*1.31,s*2.07)}},fragmentPars:l5,fragmentSurface:u5,fallback:o})}function p5(e={}){let t=e.roughness??.82,n={micro:{scale:900,strength:.06,roughBoost:.04},roughVar:{amount:.06,scale:7},tintVar:{amount:.08,scale:5}};return e.flecks&&(n.flecks={scale:260,density:e.flecks,size:.3,color:e.fleckColor??6974832}),i5({name:`rubber`,seed:e.seed,base:{color:e.color??1447704,roughness:t,metalness:0},fallbackBase:{roughness:Math.min(1,t+.04)},features:n})}function m5(e={}){let t=e.roughness??.5;return i5({name:`uhmw`,type:`physical`,seed:e.seed,base:{color:e.color??1315860,roughness:t,metalness:0,sheen:.4,sheenRoughness:.6,sheenColor:4473924,specularIntensity:.8},fallbackBase:{sheen:0},features:{lines:{dir:e.lineDir??[0,1,0],spacing:6e-4,strength:.012},roughVar:{amount:.06,scale:10},micro:{scale:500,strength:.012,roughBoost:.02}}})}function h5(e={}){let t={bright:{color:0xb9bcc0,roughness:.32,knurlRough:.45},black:{color:2763565,roughness:.38,knurlRough:.5},chrome:{color:0xdfe1e3,roughness:.12,knurlRough:.22}}[e.finish??`bright`],n=e.pitch??.0016/(e.density??1);return i5({name:`knurl`,seed:e.seed,base:{color:t.color,roughness:t.roughness,metalness:1},fallbackBase:{roughness:(t.roughness+t.knurlRough)*.5+.05,color:t.color},features:{knurl:{radius:e.radius??.0125,pitch:n,pitchAlong:n,depth:.32*n,axis:e.axis??[1,0,0],origin:e.origin??[0,0,0],bands:e.bands,flat:e.sharpness??.8,roughness:t.knurlRough,cavity:.5},roughVar:{amount:.04,scale:12}}})}var g5=`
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
`,_5=`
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
`,v5={hardChrome:{color:0xcdd0d2,roughness:.22,knurlRough:.24,farRough:.46,metalness:1,cavity:.5},blackZinc:{color:2960945,roughness:.3,knurlRough:.34,farRough:.46,metalness:1,cavity:.45},bareSteel:{color:0xa9abad,roughness:.26,knurlRough:.3,farRough:.44,metalness:1,cavity:.6},ceramicCoat:{color:3625070,roughness:.48,knurlRough:.5,farRough:.56,metalness:0,cavity:.45}};function y5(e={}){let t=v5[e.finish??`hardChrome`]??v5.hardChrome,n=e.color??t.color,r=e.knurl!==!1,i=e.radius??.014,a=e.pitch??.0012,o=Math.max(3,Math.round(2*Math.PI*i/a)),s=2*Math.PI*i/o,c=e.depth??.33*a,l=e.roughness??t.roughness,u=`barbell-shaft-${r?`knurl`:`smooth`}-${e.finish??`hardChrome`}`,d={name:u,color:n,roughness:l,metalness:t.metalness},f=new pv(d),p=new pv({...d,name:`${u} (fallback)`,color:r?new K(n).multiplyScalar(1-t.cavity*.42):n,roughness:r?t.farRough:l+.02}),m=e.seed??0,h=new G().fromArray(e.axis??[1,0,0]).normalize(),g=new G().fromArray(e.origin??[0,0,0]),_={uTnAxis:{value:h},uTnOrigin:{value:g},uTn:{value:new uf(2500,t.metalness?.05:.02,.03,9)},uTnFeed:{value:new W(2*Math.PI/25e-5,t.metalness?.003:0)},uTnSeed:{value:new G(m*3.17,m*1.31,m*2.07)}},v=l5,y=u5,b={};if(r){let n=(e.segments??[[-1e3,1e3]]).slice(0,8),r=[...n.flat()];for(;r.length<16;)r.push(0);Object.assign(_,{uBkAxis:{value:h},uBkOrigin:{value:g},uBk:{value:new uf(i,s,a,c)},uBkLook:{value:new uf(e.flat??.85,t.knurlRough,t.cavity,t.farRough)},uBkSegs:{value:[0,4,8,12].map(e=>new uf(r[e],r[e+1],r[e+2],r[e+3]))},uBkSegN:{value:n.length},uBkSeed:{value:new G(m*31.7,m*17.3,e.wear??.14)}}),v=g5,y=_5,b.GYM_BARBELL_KNURL=``}return f.userData.knurl=r?{radius:i,pitch:a,pitchAround:s,teeth:o,depth:c}:null,Tx(f,{name:r?`barbell-knurl`:`barbell-smooth`,uniforms:_,defines:b,fragmentPars:v,fragmentSurface:y,fallback:p})}function b5(e={}){return i5({name:`gym-floor`,seed:e.seed,base:{color:e.color??1842463,roughness:.82,metalness:0},features:{tiles:{size:e.tileSize??1,seam:.0012,bevel:.003,variation:e.variation??.05},flecks:{planar:!0,scale:520,density:e.flecks??.3,size:.3,color:e.fleckColor??4079940},micro:{scale:800,strength:.04,roughBoost:.04},roughVar:{amount:.06,scale:1.3},tintVar:{amount:.035,scale:.8}}})}var x5=`
attribute vec3 gymSeam;
varying vec3 vUphSeam;
`,S5=`
	vUphSeam = gymSeam;
`,C5=`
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
`,w5=`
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
`;function T5(e={}){let t=new K(e.color??1454175),n=_d.clamp(e.sheen??.5,0,1),r=e.roughness??.46,i=e.grain??1,a=e.seed??0,o=t.clone().lerp(new K(0xffffff),.2),s={color:t,roughness:r,metalness:0,clearcoat:.55*n,clearcoatRoughness:_d.lerp(.42,.2,n),sheen:.35*n,sheenRoughness:.55,sheenColor:o,specularIntensity:.9},c=new mv({...s,roughness:Math.min(1,r+.06),clearcoatRoughness:Math.min(1,s.clearcoatRoughness+.06),name:`upholstery (fallback)`}),l=new mv({...s,name:`upholstery`}),u=e.stitch===!1?null:e.stitch||{},d=u&&u.offsets||[-.006],f=u&&u.color!=null?new K(u.color):new K(0xffffff),p={};return u&&(p.UPH_STITCH=``),Tx(l,{name:`upholstery`,uniforms:{uUphSeed:{value:new G(a*13.17+.37,a*7.31+.11,a*3.77+.73)},uUphGrain:{value:new uf(e.grainScale??850,5e-5*i,.22,e.crease??.35)},uUphWear:{value:new uf(e.wear??.25,40,140,1)},uUphStitch:{value:new uf(u?.pitch??.0045,u?.width??.0011,1,Math.min(4,d.length))},uUphRows:{value:new uf(d[0]??0,d[1]??0,d[2]??0,d[3]??0)},uUphThread:{value:f},uUphThreadMix:{value:u&&u.color!=null?1:0}},defines:p,vertexPars:x5,vertexMain:S5,fragmentPars:C5,fragmentSurface:w5,fallback:c})}function E5(e={}){let t=new K(e.color??7237746),n=_d.clamp(e.fuzz??.6,0,1),r=_d.clamp(e.speckle??.55,0,1),i=t.clone().lerp(new K(0xd8d8d6),.55),a={micro:{scale:e.gritScale??1600,strength:.16*(e.grit??1),roughBoost:.02},roughVar:{amount:.05+.08*(e.wear??.2),scale:6},tintVar:{amount:.06+.12*(e.wear??.2),scale:4.5}};return r>0&&(a.flecks={scale:900,density:.5*r,size:.38,color:i}),i5({name:`grip-tape`,type:`physical`,seed:e.seed,base:{color:t,roughness:.9,metalness:0,sheen:n,sheenRoughness:.75,sheenColor:t.clone().lerp(new K(0xffffff),.4),specularIntensity:.6},fallbackBase:{roughness:.94},features:a})}var e7=`
attribute vec2 cableST;
attribute vec3 cableT;
varying vec2 vCableST;
varying vec3 vCableT;
`,t7=`
	vCableST = cableST;
	vCableT = cableT;
`,n7=`
varying vec2 vCableST;
varying vec3 vCableT;
uniform vec4 uCable;   // strand height (m), lay length (m), wire strength, radius (m)
uniform vec3 uCableLook; // steel core (0/1), coat normal share, cavity darkening
uniform float uCableSeed;
`,r7=`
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
`;function i7(e={}){let t=e.core===`steel`,n=new K(e.color??1710877),r=e.roughness??(t?.3:.34),i=e.coat??1,a=e.coatRoughness??.09,o=t?.75:0,s=new mv({name:`cable`,color:n,roughness:r,metalness:o,clearcoat:i,clearcoatRoughness:a,specularIntensity:.8}),c=new mv({name:`cable (fallback)`,color:n.clone(),roughness:Math.min(1,r+.04),metalness:o,clearcoat:i,clearcoatRoughness:a,specularIntensity:.8}),l=e.seed??0;return Tx(s,{name:`cable`,uniforms:{uCable:{value:new uf(e.strands??28e-5,e.lay??.034,e.wires??.4,e.radius??.003)},uCableLook:{value:new G(+!!t,t?.5:.3,t?.35:.25)},uCableSeed:{value:l*1.7}},vertexPars:e7,vertexMain:t7,fragmentPars:n7,fragmentSurface:r7,fallback:c})}var a7=1776670,o7=1784435,s7={type:`powderCoat`,color:8223865,metalness:.35},c7=[{name:`Stealth Black`,slots:{frame:{type:`powderCoat`,color:a7},upholstery:{type:`vinyl`,color:1513498},metal:{type:`blackZinc`,color:2960945},hardware:{type:`blackZinc`,color:2960945},rubber:{type:`rubber`,color:1447704},plastic:{type:`uhmw`,color:1315860},grip:{type:`gripTape`,color:3816253},accent:{type:`powderCoat`,color:a7},shaft:{type:`blackZinc`,color:2960945}}},{name:`Platinum / Navy`,slots:{frame:{...s7},upholstery:{type:`vinyl`,color:o7},metal:{type:`chrome`,color:0xe4e6e8},hardware:{type:`zinc`,color:0xc9d0d6},rubber:{type:`rubber`,color:1447704},plastic:{type:`uhmw`,color:o7},grip:{type:`gripTape`,color:7237746},accent:{type:`paint`,color:o7},shaft:{type:`chrome`,color:0xcdd0d2}}},{name:`Platinum / Black`,slots:{frame:{...s7},upholstery:{type:`vinyl`,color:1513498},metal:{type:`chrome`,color:0xe4e6e8},hardware:{type:`blackZinc`,color:2960945},rubber:{type:`rubber`,color:1447704},plastic:{type:`uhmw`,color:1315860},grip:{type:`gripTape`,color:3816253},accent:{type:`paint`,color:1513498},shaft:{type:`chrome`,color:0xcdd0d2}}},{name:`Red / Black`,slots:{frame:{type:`powderCoat`,color:0xa8141b},upholstery:{type:`vinyl`,color:1513498},metal:{type:`chrome`,color:0xe4e6e8},hardware:{type:`blackZinc`,color:2960945},rubber:{type:`rubber`,color:1447704},plastic:{type:`uhmw`,color:1315860},grip:{type:`gripTape`,color:3816253},accent:{type:`powderCoat`,color:a7},shaft:{type:`blackZinc`,color:2960945}}},{name:`White / Grey`,slots:{frame:{type:`powderCoat`,color:0xe8e8e4},upholstery:{type:`vinyl`,color:7106419},metal:{type:`chrome`,color:0xe4e6e8},hardware:{type:`zinc`,color:0xc9d0d6},rubber:{type:`rubber`,color:2763565},plastic:{type:`uhmw`,color:0xf2f0ea},grip:{type:`gripTape`,color:9277587},accent:{type:`powderCoat`,color:7106419},shaft:{type:`chrome`,color:0xcdd0d2}}},{name:`Raw Steel`,slots:{frame:{type:`bareSteel`,color:0xa9abad},upholstery:{type:`vinyl`,color:7031344},metal:{type:`bareSteel`,color:0xa9abad},hardware:{type:`zinc`,color:0xc9d0d6},rubber:{type:`rubber`,color:1447704},plastic:{type:`uhmw`,color:1315860},grip:{type:`gripTape`,color:3816253},accent:{type:`bareSteel`,color:9408917},shaft:{type:`bareSteel`,color:0xa9abad}}},{name:`Competition`,slots:{frame:{type:`paint`,color:1920924},upholstery:{type:`vinyl`,color:0xa8141b},metal:{type:`chrome`,color:0xe4e6e8},hardware:{type:`chrome`,color:0xe4e6e8},rubber:{type:`rubber`,color:1447704},plastic:{type:`uhmw`,color:1315860},grip:{type:`gripTape`,color:3816253},accent:{type:`paint`,color:0xc8102e},shaft:{type:`chrome`,color:0xcdd0d2}}}],l7=c7.map(e=>e.name),u7=e=>String(e).toLowerCase().replace(/[^a-z0-9]+/g,``);function d7(e){let t=u7(e);return c7.find(e=>u7(e.name)===t)??null}function f7(e,t){let n=e?.presetFinish,r=typeof t==`string`?d7(t):t;if(!n||typeof n!=`object`||!r)return{};for(let[e,t]of Object.entries(n))if(u7(e)===u7(r.name)&&t&&typeof t==`object`)return t;return{}}function p7(e,t,n=()=>void 0){let r=typeof e==`string`?d7(e):e;if(!r)return{};let i={};for(let[e,t]of Object.entries(r.slots))i[e]={...t};for(let[e,a]of Object.entries(t?.finishSlots??{})){if(!a||a.presetFrom==null)continue;let t=[].concat(a.presetFrom).find(e=>r.slots[e]!==void 0);if(t===void 0)continue;let o=r.slots[t],s=n(e);i[e]=!s||s.includes(o.type)?{...o}:{color:o.color}}for(let[e,n]of Object.entries(f7(t,r)))n===null?delete i[e]:i[e]=typeof n==`object`?{...n}:n;return i}function m7(e,t){let n=function(e){let t=[];for(let[n,r]of Object.entries(e?.finishSlots??{})){if(!r||!r.presetLock)continue;let i=(e.defaultFinish&&typeof e.defaultFinish==`object`?e.defaultFinish[n]:void 0)??r.default;i!=null&&t.push({slot:n,presets:Array.isArray(r.presetLock)?r.presetLock:null,value:i})}return t}(t),r;if(!n.length||e==null||e===``)return e;if(typeof e==`string`){let t=e.trim();if(!t.startsWith(`{`))r={preset:t};else try{r=JSON.parse(t)}catch{return e}}else if(typeof e==`object`)r={...e};else return e;if(!r||r.preset==null)return e;let i=d7(r.preset);if(!i)return e;let a=p7(i,t),o=f7(t,i),s=!1;for(let e of n)e.presets&&!e.presets.some(e=>u7(e)===u7(i.name))||r[e.slot]!==void 0||!(e.slot in a)||e.slot in o||(r[e.slot]=typeof e.value==`object`?{...e.value}:e.value,s=!0);return s?r:e}var h7=`
uniform vec3 uGymSeed;
uniform float uWear;
uniform vec4 uPlate; // pebble cells per metre, pebble slope, chalk amount, tone drift
`,g7=`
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
`,_7={rubber:{roughness:.68,pebble:2400,slope:.06,chalk:.42,wear:.35,drift:.05,sheen:.12,clearcoat:0},urethane:{roughness:.48,pebble:3400,slope:.025,chalk:.3,wear:.2,drift:.03,sheen:.08,clearcoat:.3}};function v7(e={}){let t=_7[e.kind===`urethane`?`urethane`:`rubber`],n=new K(e.color??1381911),r=e.roughness??t.roughness,i=n.clone().lerp(new K(0xffffff),.18),a={color:n,roughness:r,metalness:0,sheen:t.sheen,sheenRoughness:.6,sheenColor:i,clearcoat:t.clearcoat,clearcoatRoughness:.4},o=new mv({...a,roughness:Math.min(1,r+.05),name:`plate-${e.kind??`rubber`} (fallback)`}),s=new mv({...a,name:`plate-${e.kind??`rubber`}`}),c=e.seed??0;return Tx(s,{name:`plate-surface`,uniforms:{uGymSeed:{value:new G(c*13.17,c*7.31,c*3.77)},uWear:{value:e.wear??t.wear},uPlate:{value:new uf(e.pebble??t.pebble,e.slope??t.slope,e.chalk??t.chalk,t.drift)}},fragmentPars:h7,fragmentSurface:g7,fallback:o})}var y7=`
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
`,b7=`
uniform vec3 uGymSeed;
uniform float uWear;
uniform vec4 uWood;   // board width (m), seam half-width (m), ring contrast, piece tone variation
uniform vec4 uStance; // stance centre x, z, radius x, radius z (where lifters stand: chalk, dull lacquer)
float gymCoatK = 1.0;
${y7}
`,x7=`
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
`;function S7(e={}){let t=new K(e.color??0xb47c42),n=e.roughness??.56,r=e.lacquer??.3,i={color:t,roughness:n,metalness:0,clearcoat:r,clearcoatRoughness:.4},a=new mv({...i,roughness:Math.min(1,n+.06),clearcoat:r*.7,name:`platform-wood (fallback)`}),o=new mv({...i,name:`platform-wood`}),s=e.seed??0,c=e.stance??[0,.05,.42,.32];return Tx(o,{name:`platform-wood`,uniforms:{uGymSeed:{value:new G(s*13.17,s*7.31,s*3.77)},uWear:{value:e.wear??.35},uWood:{value:new uf(e.boardWidth??.08255,18e-5,e.grain??.16,e.toneVar??.2)},uStance:{value:new uf(...c)}},fragmentPars:b7,fragmentSurface:x7,fragmentReplace:{"#include <lights_physical_fragment>":`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
	material.clearcoat *= clamp( gymCoatK, 0.0, 1.0 );
#endif`},fallback:a})}var C7=`
uniform vec3 uGymSeed;
uniform float uWear;
uniform vec4 uRub;   // granule cells per metre, EPDM fleck density, scuff zone inner |x|, outer |x|
uniform vec4 uDrop;  // scuff band half-depth in z, wood half-length, unused, unused
float gymSheenK = 1.0;
${y7}
`,w7=`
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
`;function T7(e={}){let t=new K(e.color??1447704),n=e.roughness??.9,r={color:t,roughness:n,metalness:0,sheen:e.sheen??.2,sheenRoughness:.7,sheenColor:t.clone().lerp(new K(0xffffff),.12)},i=new mv({...r,roughness:Math.min(1,n+.04),name:`platform-rubber (fallback)`}),a=new mv({...r,name:`platform-rubber`}),o=e.seed??0,s=e.dropZone??[.62,.95,.42];return Tx(a,{name:`platform-rubber`,uniforms:{uGymSeed:{value:new G(o*13.17,o*7.31,o*3.77)},uWear:{value:e.wear??.35},uRub:{value:new uf(e.granules??400,e.flecks??.025,s[0],s[1])},uDrop:{value:new uf(s[2],e.woodHalf??.55,0,0)}},fragmentPars:C7,fragmentSurface:w7,fragmentReplace:{"#include <lights_physical_fragment>":`#include <lights_physical_fragment>
#ifdef USE_SHEEN
	material.sheenColor *= clamp( gymSheenK, 0.0, 1.0 );
#endif`},fallback:i})}var E7={lightBirch:0xdcc29a,maple:0xb47c42,oak:0x9e7444,walnut:9069120,darkStain:6176551},e9=e=>`#${new K(e).getHexString()}`,t9=new K(0xffffff),n9=e=>typeof e==`function`,r9=.012;function i9(e,t=r9){let n=.2126*e.r+.7152*e.g+.0722*e.b;return n<t&&n>0?e.multiplyScalar(t/n):n===0&&e.setScalar(t),e}var a9=(e,t,n=0)=>new mv({color:e,roughness:t,metalness:n});function o9(e){return e.metalness=0,Ex(e).metalness=0,e}var s9={chrome:`chrome`,zinc:`zinc`,blackZinc:`blackOxide`,bareSteel:`steel`,brass:`bronze`,ceramicCoat:`blackOxide`},c9={chrome:`chrome`,zinc:`bright`,blackZinc:`black`,bareSteel:`bright`,brass:`bright`,ceramicCoat:`black`},l9={chrome:`hardChrome`,blackZinc:`blackZinc`,bareSteel:`bareSteel`,ceramicCoat:`ceramicCoat`};function u9(e,t,n,r){let i=new K(n.color).getHex(),a=e===`ceramicCoat`;if(t===`turned`&&n9(f5)){let t=f5({...n.params,finish:s9[e],color:i,seed:n.seed});return a?o9(t):t}if(t===`shaft`&&n9(y5))return y5({...n.params,finish:l9[e]??`bareSteel`,color:i,seed:n.seed});if(t===`knurl`&&n9(h5)){let t=h5({...n.params,finish:c9[e],seed:n.seed});return a?o9(t):t}return r()}var d9={powderCoat:{label:`Powder coat`,kind:`coating`,color:1776670,lift:!0,swatches:[1776670,3816769,8223865,0xe8e8e4,0xa8141b,0xc4471c,1784435,2050613],make:(e,t)=>a5({...t.params,color:t.color,seed:t.seed})},paint:{label:`Gloss paint`,kind:`coating`,color:0xc8102e,swatches:[0xc8102e,1920924,0xe0b020,0xe8e8e4,1513498,3112271],make:(e,t)=>o5({...t.params,color:t.color,seed:t.seed})},ceramicCoat:{label:`Ceramic coat`,kind:`coating`,color:3625070,lift:!0,swatches:[3625070,4016698,9075292,2829099,0xa8141b,9409434],make:(e,t)=>u9(`ceramicCoat`,e,t,()=>a5({peel:.25,sheen:.12,roughness:.5,wear:.1,...t.params,color:t.color,seed:t.seed}))},chrome:{label:`Chrome`,kind:`metal`,color:0xe4e6e8,swatches:[0xe4e6e8,0xb8bcc0,7304055,3816511,0xd6b25e],make:(e,t)=>u9(`chrome`,e,t,()=>s5({...t.params,color:t.color,seed:t.seed}))},zinc:{label:`Zinc`,kind:`metal`,color:0xc9d0d6,swatches:[0xc9d0d6,0xd9c27a],make:(e,t)=>u9(`zinc`,e,t,()=>c5({...t.params,color:t.color,seed:t.seed}))},blackZinc:{label:`Black zinc`,kind:`metal`,color:2960945,swatches:[2960945,3882304,1710877],make:(e,t)=>u9(`blackZinc`,e,t,()=>c5({roughness:.3,...t.params,color:t.color,seed:t.seed}))},bareSteel:{label:`Bare steel`,kind:`metal`,color:0xa9abad,swatches:[0xa9abad,9408917,0xc2c4c6],make:(e,t)=>u9(`bareSteel`,e,t,()=>c5({roughness:.26,...t.params,color:t.color,seed:t.seed}))},brass:{label:`Brass`,kind:`metal`,color:0xc9a15a,swatches:[0xc9a15a,0xb5814c,0xd8b36a],make:(e,t)=>u9(`brass`,e,t,()=>s5({roughness:.18,...t.params,color:t.color,seed:t.seed}))},vinyl:{label:`Vinyl`,kind:`coating`,color:1513498,sheenMix:.35,swatches:[1513498,3816769,7106419,1784435,0xa8141b,1920924,0xb08a5a,0xe8e8e4],make:(e,t)=>n9(T5)?T5({...t.params,color:t.color,seed:t.seed}):a9(t.color,.5)},rubber:{label:`Rubber`,kind:`coating`,color:1447704,swatches:[1447704,2763565,9182236,1916794],make:(e,t)=>p5({...t.params,color:t.color,seed:t.seed})},uhmw:{label:`UHMW`,kind:`coating`,color:1315860,swatches:[1315860,0xf2f0ea,3829413,0xa8141b],make:(e,t)=>m5({...t.params,color:t.color,seed:t.seed})},gripTape:{label:`Grip tape`,kind:`coating`,color:7237746,sheenMix:.4,swatches:[7237746,3816253,9277587,0xa8141b],make:(e,t)=>n9(E5)?E5({...t.params,color:t.color,seed:t.seed}):a9(t.color,.92)},cable:{label:`Coated cable`,kind:`coating`,color:1710877,swatches:[1710877,3816769,9277846,0xc9ccd0,0xa8141b,1920924],make:(e,t)=>n9(i7)?i7({...t.params,color:t.color,seed:t.seed}):a9(t.color,.35)},plateRubber:{label:`Plate rubber`,kind:`coating`,color:1381911,sheenMix:.18,swatches:[1381911,2829616,4935250,9182236,1916794,3107642],make:(e,t)=>v7({...t.params,kind:`rubber`,color:t.color,seed:t.seed})},plateUrethane:{label:`Plate urethane`,kind:`coating`,color:1250326,sheenMix:.18,swatches:[1250326,2829616,4935250,0xa2262a,2051994,3107642,0xc9a227,0xd9d9d4],make:(e,t)=>v7({...t.params,kind:`urethane`,color:t.color,seed:t.seed})},wood:{label:`Lacquered wood`,kind:`coating`,color:E7.maple,swatches:Object.values(E7),make:(e,t)=>S7({...t.params,color:t.color,seed:t.seed})},dropRubber:{label:`Drop-zone rubber`,kind:`coating`,color:1447704,sheenMix:.12,swatches:[1447704,2303015,3026995,3811878],make:(e,t)=>T7({...t.params,color:t.color,seed:t.seed})}},f9=[`chrome`,`zinc`,`blackZinc`,`bareSteel`,`brass`],p9={frame:{label:`Frame`,types:[`powderCoat`,`paint`,`ceramicCoat`,`bareSteel`,`zinc`,`chrome`],default:{type:`powderCoat`,color:1776670}},upholstery:{label:`Upholstery`,types:[`vinyl`],default:{type:`vinyl`,color:1513498}},metal:{label:`Metal`,types:[...f9,`ceramicCoat`],default:{type:`chrome`,color:0xe4e6e8}},hardware:{label:`Hardware`,types:[`zinc`,`blackZinc`,`bareSteel`,`chrome`,`brass`],default:{type:`zinc`,color:0xc9d0d6}},rubber:{label:`Rubber`,types:[`rubber`],default:{type:`rubber`,color:1447704}},plastic:{label:`Plastic`,types:[`uhmw`,`rubber`],default:{type:`uhmw`,color:1315860}},grip:{label:`Grip`,types:[`gripTape`],default:{type:`gripTape`,color:7237746}},accent:{label:`Accent`,types:[`paint`,`powderCoat`,...f9,`ceramicCoat`,`vinyl`],default:{type:`paint`,color:0xc8102e}}};function m9(e){let t={slots:{}};if(e==null||e===``)return t;if(typeof e==`string`){let n=e.trim();if(!n.startsWith(`{`))return t.preset=n,t;try{e=JSON.parse(n)}catch(e){return console.warn(`[finish] could not parse finish JSON:`,e.message),t}}if(typeof e!=`object`)return t;for(let[n,r]of Object.entries(e))n===`preset`?t.preset=r:n===`slots`&&r&&typeof r==`object`?Object.assign(t.slots,r):t.slots[n]=r;return t}var h9=/^(#[0-9a-f]{3}|#?[0-9a-f]{6})$/i;function g9(e,t,n,r){let i=function(e){if(e==null)return{};if(typeof e==`number`||e.isColor)return{color:e9(e)};if(typeof e==`string`)return d9[e]?{type:e}:h9.test(e)?{color:e9(e.startsWith(`#`)?e:`#${e}`)}:K.NAMES[e.toLowerCase()]===void 0?(console.warn(`[finish] unrecognised slot value "${e}"`),{}):{color:e9(e.toLowerCase())};let t={};return e.type!==void 0&&(t.type=e.type),e.color!==void 0&&(t.color=e9(e.color)),e.roughness!==void 0&&(t.roughness=e.roughness),e.wear!==void 0&&(t.wear=e.wear),e.metalness!==void 0&&(t.metalness=e.metalness),t}(r),a={...n};if(i.type!==void 0&&i.type!==n.type){if(!d9[i.type])console.warn(`[finish] unknown type "${i.type}" for slot "${e}"`);else if(!t.types.includes(i.type))console.warn(`[finish] slot "${e}" does not allow type "${i.type}" (allowed: ${t.types.join(`, `)})`);else{let e=i.color===void 0&&d9[n.type].kind===`coating`&&d9[i.type].kind===`coating`;a.type=i.type,i.color===void 0&&!e&&(a.color=e9(d9[i.type].color)),delete a.roughness,delete a.metalness}}return i.color!==void 0&&(a.color=i.color),i.roughness!==void 0&&(i.roughness===null?delete a.roughness:a.roughness=i.roughness),i.wear!==void 0&&(i.wear===null?delete a.wear:a.wear=i.wear),i.metalness!==void 0&&(i.metalness===null?delete a.metalness:a.metalness=i.metalness),a}function _9(e,t,n){let r=n?.type&&t.types.includes(n.type)?n.type:t.types[0],i={type:r,color:e9(n?.color??d9[r].color)};return n?.roughness!=null&&(i.roughness=n.roughness),n?.wear!=null&&(i.wear=n.wear),n?.metalness!=null&&(i.metalness=n.metalness),i}function v9(e,t,n,r,i=!1,a=null){let o=m9(r),s=n;if(o.preset!==void 0){s={...t};let n=d7(o.preset);if(!n)console.warn(`[finish] unknown preset "${o.preset}" (have: ${l7.join(`, `)})`);else{let r=f7(a,n);for(let[o,c]of Object.entries(p7(n,a,t=>e[t]?.types))){if(!e[o]){o in r&&!i&&console.warn(`[finish] presetFinish "${n.name}": unknown slot "${o}"`);continue}let a={...t[o]};c&&typeof c==`object`&&c.color!==void 0&&c.metalness===void 0&&delete a.metalness,s[o]=g9(o,e[o],a,c)}}}else s={...s};for(let[t,n]of Object.entries(o.slots))e[t]?s[t]=g9(t,e[t],s[t],n):i||console.warn(`[finish] unknown slot "${t}" (have: ${Object.keys(e).join(`, `)})`);return s}var y9=e=>({rough:e.roughness??.5,cc:e.clearcoatRoughness??0,metal:e.metalness??0}),b9=class{constructor(e,t){this.type=e,this.mat=t,this.fb=Ex(t),this.baseM=y9(t),this.baseF=y9(this.fb),this.baseWear=t.gymUniforms?.uWear?.value??t.gymUniforms?.uUphWear?.value?.x??null;let n=(e,t)=>t>1e-6?e/t:1;this.tint=new K(n(this.fb.color.r,t.color.r),n(this.fb.color.g,t.color.g),n(this.fb.color.b,t.color.b))}apply(e){let t=d9[e.type],n=new K(e.color);t.lift&&i9(n);for(let e of new Set([this.mat,this.fb]))e.color.copy(n),t.sheenMix!==void 0&&e.sheenColor&&e.sheenColor.copy(n).lerp(t9,t.sheenMix);this.fb!==this.mat&&this.fb.color.copy(n).multiply(this.tint),this._rough(this.mat,this.baseM,e.roughness,0),this.fb!==this.mat&&this._rough(this.fb,this.baseF,e.roughness,this.baseF.rough-this.baseM.rough);for(let[t,n]of[[this.mat,this.baseM],[this.fb,this.baseF]])t.metalness!==void 0&&(t.metalness=e.metalness===void 0?n.metal:_d.clamp(e.metalness,0,1));let r=e.wear??this.baseWear;r!=null&&function(e,t){let n=e.gymUniforms;n&&(n.uWear&&(n.uWear.value=t),n.uUphWear&&(n.uUphWear.value.x=t))}(this.mat,r)}_rough(e,t,n,r){let i=n===void 0?t.rough:_d.clamp(n+r,0,1);e.roughness!==void 0&&(e.roughness=i,t.cc>0&&t.rough>0&&e.clearcoat>0&&(e.clearcoatRoughness=Math.min(1,t.cc*i/t.rough)))}dispose(){this.mat.dispose(),this.fb!==this.mat&&this.fb.dispose()}},x9=new WeakMap;function S9(e){let t=x9.get(e);if(!t)throw Error(`finish: this group was never initialised - call initFinish(root, meta, options.finish) at the end of build()`);return t}function C9(e,t,n={}){return e.userData.finishSlot=t,n.family&&(e.userData.finishFamily=n.family),n.seed!==void 0&&(e.userData.finishSeed=n.seed),n.params&&(e.userData.finishParams=n.params),e}function w9(e,t){e.__gymCustomMaterial?(e.__gymCustomMaterial=t,e.material=Ex(t)):e.material=t}function T9(e,t,n){let r=new Set;for(let i of e.meshes.get(t)){let a=i.userData,o=a.finishFamily??`default`,s=a.finishSeed??0,c=a.finishParams??{},l=[t,n.type,o,s,JSON.stringify(c)].join(`|`),u=e.entries.get(l);if(!u){let t=d9[n.type];u=new b9(n.type,t.make(o,{color:d9[n.type].color,seed:s,params:c})),e.entries.set(l,u)}u.apply(n),r.add(u),w9(i,u.mat)}e.live.set(t,r)}var E9=(e,t)=>e.type===t.type&&e.color===t.color&&e.roughness===t.roughness&&e.wear===t.wear&&e.metalness===t.metalness;function eS(e,t,n){for(let e of t.meshes.keys()){let r=t.current[e],i=n[e];if(!(r&&E9(r,i))){if(!r||r.type!==i.type)T9(t,e,i);else for(let n of t.live.get(e))n.apply(i)}}t.current=n,e.userData.finish=lS(e);for(let n of nS(e))rS(n,t.preset)}var tS=new WeakMap;function nS(e){let t=[],n=e=>{for(let r of e.children)x9.has(r)?t.push(r):n(r)};return n(e),t}function rS(e,t){let n=e.userData.finishFollow;typeof n==`function`&&(tS.get(e)??null)!==t&&(tS.set(e,t),n(t))}function iS(e,t){let n=e.userData.onFinishPreset;if(!(typeof n!=`function`||t.inHook)){t.inHook=!0;try{n(t.preset)}finally{t.inHook=!1}}}function aS(e,t,n){x9.has(e)&&function(e){let t=x9.get(e);if(t){for(let e of t.entries.values())e.dispose();x9.delete(e)}}(e);let r=function(e){let t={},n=e?.finishSlots??{},r=[...Object.keys(p9),...Object.keys(n).filter(e=>!p9[e])];for(let e of r){let r=p9[e],i=n[e]??{},a=(i.types??r?.types??[]).filter(t=>d9[t]?!0:(console.warn(`[finish] slot "${e}": unknown type "${t}" in meta`),!1));if(!a.length)continue;let o={name:e,label:i.label??r?.label??e,types:a};o.default=_9(e,o,{...r?.default??{},...i.default??{}}),t[e]=o}return t}(t),i=new Map,a=[],o=[],s=t=>{if(!(t!==e&&x9.has(t))){if(t.isMesh){let e=t.userData.finishSlot;e?r[e]?(i.has(e)||i.set(e,[]),i.get(e).push(t)):a.push({mesh:t.name||t.uuid,slot:e}):o.push(t.name||t.uuid)}for(let e of t.children)s(e)}};s(e),o.length&&console.warn(`[finish] ${t?.id??e.name}: ${o.length} untagged mesh(es): ${o.slice(0,6).join(`, `)}${o.length>6?`, ...`:``}`);for(let n of a)console.warn(`[finish] ${t?.id??e.name}: mesh "${n.mesh}" uses undeclared slot "${n.slot}"`);let c=new Map(Object.keys(r).filter(e=>i.has(e)).map(e=>[e,i.get(e)])),l=Object.fromEntries(Object.entries(r).map(([e,t])=>[e,t.default])),u=v9(r,l,l,t?.defaultFinish,!0,t),d={meta:t,slots:r,meshes:c,defaults:u,current:{},entries:new Map,live:new Map,unknown:a,untagged:o,preset:function(e){let t=null;if(typeof e==`string`){let n=e.trim();if(!n)return null;if(!n.startsWith(`{`))t=n;else try{t=JSON.parse(n)?.preset??null}catch{return null}}else e&&typeof e==`object`&&(t=e.preset??null);return t==null?null:d7(t)?.name??null}(n),inHook:!1};return x9.set(e,d),eS(e,d,v9(r,u,u,m7(n,t),!1,t)),m9(n).preset!==void 0&&iS(e,d),e}function oS(e,t){let n=S9(e),r=m9(t).preset;return r!==void 0&&d7(r)&&(n.preset=d7(r).name),eS(e,n,v9(n.slots,n.defaults,n.current,m7(t,n.meta),!1,n.meta)),r!==void 0&&d7(r)&&iS(e,n),lS(e)}function sS(e){let t=S9(e);return t.preset=null,eS(e,t,{...t.defaults}),iS(e,t),lS(e)}var cS=e=>({...e});function lS(e){let t=S9(e),n=Object.fromEntries([...t.meshes.keys()].map(e=>[e,cS(t.current[e])]));return Object.defineProperty(n,"preset",{value:t.preset,enumerable:!1}),n}var uS=new G,dS=new G,fS=new G,pS=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.idx=[]}get count(){return this.pos.length/3}vertex(e,t,n=0,r=0){let i=e.isVector3?e.x:e[0],a=e.isVector3?e.y:e[1],o=e.isVector3?e.z:e[2],s=t.isVector3?t.x:t[0],c=t.isVector3?t.y:t[1],l=t.isVector3?t.z:t[2],u=Math.hypot(s,c,l)||1;return s/=u,c/=u,l/=u,this.pos.push(i,a,o),this.nor.push(s,c,l),this.uv.push(n,r),this.count-1}_p(e,t){return t.set(this.pos[e*3],this.pos[e*3+1],this.pos[e*3+2])}tri(e,t,n){if(e===t||t===n||e===n)return;this._p(e,uS),this._p(t,dS),this._p(n,fS),dS.sub(uS),fS.sub(uS);let r=dS.cross(fS);if(r.lengthSq()<1e-24)return;let i=this.nor[e*3]+this.nor[t*3]+this.nor[n*3],a=this.nor[e*3+1]+this.nor[t*3+1]+this.nor[n*3+1],o=this.nor[e*3+2]+this.nor[t*3+2]+this.nor[n*3+2];r.x*i+r.y*a+r.z*o>=0?this.idx.push(e,t,n):this.idx.push(e,n,t)}quad(e,t,n,r){this.tri(e,t,n),this.tri(e,n,r)}strip(e,t,n=!1){let r=e.length,i=n?r:r-1;for(let n=0;n<i;n++){let i=(n+1)%r;this.quad(e[n],e[i],t[i],t[n])}}merge(e,t){let n=this.count,r=t?new xd().getNormalMatrix(t):null,i=new G;for(let n=0;n<e.pos.length;n+=3)i.set(e.pos[n],e.pos[n+1],e.pos[n+2]),t&&i.applyMatrix4(t),this.pos.push(i.x,i.y,i.z),i.set(e.nor[n],e.nor[n+1],e.nor[n+2]),r&&i.applyMatrix3(r).normalize(),this.nor.push(i.x,i.y,i.z);this.uv.push(...e.uv);for(let t of e.idx)this.idx.push(t+n);return this}build(e){let t=new yh;t.setAttribute(`position`,new sh(this.pos,3)),t.setAttribute(`normal`,new sh(this.nor,3)),t.setAttribute(`uv`,new sh(this.uv,2));let n=this.count;return t.setIndex(n>65535?new oh(this.idx,1):new ah(this.idx,1)),t.computeBoundingBox(),t.computeBoundingSphere(),e&&(t.name=e),t}};function mS(e,t=`y`){return t===`x`?e.rotateZ(-Math.PI/2):t===`z`&&e.rotateX(Math.PI/2),e}function hS(e,t,n=0,r=8){let i=new x1,a=-e/2,o=-t/2;return(n=Math.min(n,e/2,t/2))<=0?(i.moveTo(a,o),i.lineTo(a+e,o),i.lineTo(a+e,o+t),i.lineTo(a,o+t),i.closePath()):(i.moveTo(a+n,o),i.lineTo(a+e-n,o),i.absarc(a+e-n,o+n,n,-Math.PI/2,0,!1),i.lineTo(a+e,o+t-n),i.absarc(a+e-n,o+t-n,n,0,Math.PI/2,!1),i.lineTo(a+n,o+t),i.absarc(a+n,o+t-n,n,Math.PI/2,Math.PI,!1),i.lineTo(a,o+n),i.absarc(a+n,o+n,n,Math.PI,Math.PI*1.5,!1),i.userData={segments:r}),i}function gS(e,t=0,n=0,r=b1){let i=new r;return i.absarc(t,n,e,0,Math.PI*2,!1),i}function _S(e){let t=[];for(let n of e){let e=t[t.length-1];(!e||e.distanceToSquared(n)>1e-14)&&t.push(n.clone())}for(;t.length>2&&t[0].distanceToSquared(t[t.length-1])<1e-14;)t.pop();return t}function vS(e,t={}){let n=t.thickness??.01,r=Math.max(0,Math.min(t.bevel??.001,n*.499)),i=r>0?Math.max(1,t.bevelSegments??3):0,a=Math.cos(_d.degToRad(t.creaseAngle??35)),o=e.extractPoints(t.curveSegments??e.userData?.segments??24),s=_S(o.shape);S0.isClockWise(s)&&s.reverse();let c=o.holes.map(e=>{let t=_S(e);return S0.isClockWise(t)||t.reverse(),t}),l=new pS,u=[s,...c],d=[],f=n/2;if(i===0)d.push({d:0,z:f,nr:1,nz:0},{d:0,z:-f,nr:1,nz:0});else{for(let e=0;e<=i;e++){let t=e/i*Math.PI/2;d.push({d:r*(1-Math.sin(t)),z:f-r+r*Math.cos(t),nr:Math.sin(t),nz:Math.cos(t)})}for(let e=0;e<=i;e++){let t=Math.PI/2+e/i*Math.PI/2;d.push({d:r*(1-Math.sin(t)),z:-f+r+r*Math.cos(t),nr:Math.sin(t),nz:Math.cos(t)})}}let p=[];for(let e of u){let t=e.length,n=[],i=[0];for(let r=0;r<t;r++){let a=e[r],o=e[(r+1)%t],s=new W().subVectors(o,a).normalize();n.push(new W(s.y,-s.x)),r>0&&i.push(i[r-1]+e[r].distanceTo(e[r-1]))}let o=e.map((e,r)=>{let i=n[(r-1+t)%t],o=n[r],s=new W().addVectors(i,o);s.lengthSq()<1e-12&&s.copy(o),s.normalize();let c=1/Math.max(s.dot(o),.3),l=i.dot(o)<a;return{p:e,m:s,miter:c,split:l,nPrev:l?i:s,nNext:l?o:s}});p.push(o.map(e=>e.p.clone().addScaledVector(e.m,-e.miter*r)));let s=d.map(e=>o.map((t,n)=>{let r=t.p.clone().addScaledVector(t.m,-t.miter*e.d),a=t=>l.vertex([r.x,r.y,e.z],[t.x*e.nr,t.y*e.nr,e.nz],i[n],e.z),o=a(t.nPrev);return[o,t.split?a(t.nNext):o]}));for(let e=0;e<d.length-1;e++)if(d[e].z!==d[e+1].z||d[e].d!==d[e+1].d)for(let n=0;n<t;n++){let r=(n+1)%t;l.quad(s[e][n][1],s[e][r][0],s[e+1][r][0],s[e+1][n][1])}}let[m,...h]=p,g=S0.triangulateShape(m,h),_=[...m,...h.flat()];for(let[e,t]of[[f,1],[-f,-1]]){let n=_.map(n=>l.vertex([n.x,n.y,e],[0,0,t],n.x,n.y));for(let[e,t,r]of g)l.tri(n[e],n[t],n[r])}return l.build(`plate`)}function yS(e={}){let t=e.width??.1,n=e.height??.1,r=e.depth??.1,i=Math.min(e.radius??.002,t/2*.999,n/2*.999,r/2*.499),a=e.segments??4;return vS(hS(t,n,i,a),{thickness:r,bevel:i*.97,bevelSegments:a,curveSegments:a,creaseAngle:80})}function bS(e,t={}){let n=t.segments??48,r=Math.cos(_d.degToRad(t.creaseAngle??30)),i=!!t.closed,a=t.flip?-1:1,o=t.phiStart??0,s=t.phiLength??Math.PI*2,c=Math.abs(s-Math.PI*2)<1e-6,l=e.length,u=i?l:l-1,d=[],f=[];for(let t=0;t<u;t++){let n=e[t],r=e[(t+1)%l],i=r[0]-n[0],o=r[1]-n[1],s=Math.hypot(i,o)||1;d.push([o/s*a,-i/s*a]),f.push(s)}let p=e.map((e,t)=>{let n=i?d[(t-1+l)%l]:d[t-1],a=d[t];if(!n)return{p:e,a,b:a};if(!a)return{p:e,a:n,b:n};if(n[0]*a[0]+n[1]*a[1]<r)return{p:e,a:n,b:a};let o=[n[0]+a[0],n[1]+a[1]];return{p:e,a:o,b:o}}),m=new pS,h=c?n:n+1,g=0;for(let e=0;e<u;e++){let t=p[e],r=p[(e+1)%l],i=[],a=[];for(let c=0;c<h;c++){let l=o+c/n*s,u=Math.cos(l),d=Math.sin(l),p=c/n,h=(e,t,n)=>m.vertex([e[0]*u,e[1],e[0]*d],[t[0]*u,t[1],t[0]*d],p,n);i.push(h(t.p,t.b,g)),a.push(h(r.p,r.a,g+f[e]))}m.strip(i,a,c),g+=f[e]}return m.build(`revolve`)}function xS(e,t){let n=new pS;for(let t of e){let e={pos:t.attributes.position.array,nor:t.attributes.normal.array,uv:t.attributes.uv?t.attributes.uv.array:new Float32Array(t.attributes.position.count*2),idx:t.index.array};n.merge(e),t.dispose()}return n.build(t)}var SS=.56,CS=(e,t,n,r,i,a=12)=>{let o=Math.max(2,Math.ceil(Math.abs(i-r)/a));return Array.from({length:o+1},(a,s)=>{let c=_d.degToRad(r+(i-r)*(s/o));return[e+n*Math.cos(c),t+n*Math.sin(c)]})},wS=(...e)=>e.flat(),TS=SS/2,ES=[[[.46,.935],[.3,.82],[.17,.66],[.1,.5]],CS(TS,.28,.215,165,255),CS(TS,.28,.215,80,-75)];wS(CS(TS,.715,.215,100,180),CS(TS,.285,.215,180,260)),wS(CS(TS,.715,.215,80,0),CS(TS,.285,.215,0,-80)),wS(CS(TS,.715,.215,160,-15),[[.13,.22]]),CS(TS,.72,.2,160,-25),CS(TS,.28,.215,25,-160),CS(.27,.31,.225,125,-155),CS(TS,.75,.15,100,260),CS(TS,.75,.15,80,-80),CS(TS,.27,.17,100,260),CS(TS,.27,.17,80,-80),ES.map(e=>e.map(([e,t])=>[SS-e,1-t]));var eC=.215,tC=.215,nC=(e,t,n,r)=>[[e,t],[n,t],[n,r],[e,r]],rC=e=>e.slice().reverse(),iC=e=>e.map(([e,t])=>[1-e,1-t]),aC={0:{outer:nC(0,0,1,1),holes:[rC(nC(eC,tC,.785,.785))]},1:{outer:[[.42,0],[.6672499999999999,0],[.6672499999999999,1],[.47,1],[.14,.8],[.14,.6],[.42,.76]],holes:[]},2:{outer:[[0,0],[1,0],[1,tC],[eC,tC],[eC,.5-tC/2],[1,.5-tC/2],[1,1],[0,1],[0,.785],[.785,.785],[.785,.6075],[0,.6075]],holes:[]},3:{outer:[[0,0],[1,0],[1,1],[0,1],[0,.785],[.785,.785],[.785,.6075],[.2,.6075],[.2,.5-tC/2],[.785,.5-tC/2],[.785,tC],[0,tC]],holes:[]},4:{outer:[[1-eC*1.1,0],[1,0],[1,1],[.58,1],[0,.44],[0,.2],[1-eC*1.1,.2]],holes:[rC([[.27,.41500000000000004],[1-eC*1.1,.41500000000000004],[1-eC*1.1,.79]])]},5:{outer:[[0,0],[1,0],[1,.6075],[eC,.6075],[eC,.785],[1,.785],[1,1],[0,1],[0,.5-tC/2],[.785,.5-tC/2],[.785,tC],[0,tC]],holes:[]},6:{outer:[[0,0],[1,0],[1,.6075],[eC,.6075],[eC,.785],[1,.785],[1,1],[0,1]],holes:[rC(nC(eC,tC,.785,.5-tC/2))]},7:{outer:[[1-eC*1.1,0],[1,0],[1,1],[0,1],[0,.785],[1-eC*1.1,.785]],holes:[]},8:{outer:nC(0,0,1,1),holes:[rC(nC(eC,tC,.785,.5-tC/2)),rC(nC(eC,.6075,.785,.785))]}};aC[9]={outer:iC(aC[6].outer),holes:aC[6].holes.map(iC)};function oC(e,t,n,r=4){let i=e.length,a=0;for(let t=0;t<i;t++){let n=e[t],r=e[(t+1)%i];a+=n[0]*r[1]-r[0]*n[1]}let o=a>0?1:-1,s=[];for(let a=0;a<i;a++){let c=e[a],l=e[(a-1+i)%i],u=e[(a+1)%i],d=c[0]-l[0],f=c[1]-l[1],p=u[0]-c[0],m=u[1]-c[1],h=Math.hypot(d,f),g=Math.hypot(p,m),_=(d*m-f*p)*o,v=(d*p+f*m)/(h*g),y=Math.acos(Math.min(1,Math.max(-1,v))),b=_>0?t:n;if(b<=0||y<.001){s.push(c);continue}let x=b*Math.tan(y/2);x=Math.min(x,.45*h,.45*g);let S=[c[0]-d/h*x,c[1]-f/h*x],C=[c[0]+p/g*x,c[1]+m/g*x];for(let e=0;e<=r;e++){let t=e/r,n=1-t;s.push([n*n*S[0]+2*n*t*c[0]+t*t*C[0],n*n*S[1]+2*n*t*c[1]+t*t*C[1]])}}return s}function sC(e,t,n={}){let r=n.aspect??1.3,i=(n.gap??.2)*t,a=(n.dot??.32)*t,o=String(e).split(``),s=o.map(e=>e===`.`?a:r*t),c=s.reduce((e,t)=>e+t,0)+i*(o.length-1),l=.17*t,u=.035*t,d=.06*t,f=n.seg??4,p=(n.cx??0)-c/2,m=[];return o.forEach((e,n)=>{let r=s[n],o=e=>e.map(([e,n])=>[p+e*r,(n-.5)*t]);e===`.`?m.push({outer:oC(o(nC(0,0,1,a/t*1)),.06*t,0,f),holes:[]}):aC[e]&&m.push({outer:oC(o(aC[e].outer),l,u,f),holes:aC[e].holes.map(e=>oC(o(e),d,d,f))}),p+=r+i}),m}var cC=.001,lC=.45359237,uC={.5:{D:135,T:12.5},1:{D:160,T:15},1.5:{D:175,T:18},2:{D:190,T:19},2.5:{D:210,T:19},5:{D:230,T:26}},dC=[.5,1,1.5,2,2.5,5],fC={.5:`#e4e4df`,1:`#2c9a3c`,1.5:`#e2b318`,2:`#1b4290`,2.5:`#a51f27`,5:`#e4e4df`},pC=50.4*cC,mC=(e,t,n)=>Math.min(n,Math.max(t,e)),hC=new Map;function gC(e,t=`kg`){let n=Number(e);return Number.isFinite(n)?(t===`lb`&&(n*=lC),dC.reduce((e,t)=>Math.abs(t-n)<Math.abs(e-n)?t:e,dC[0])):2.5}var _C=(e,t,n)=>{let r=String(e).split(``);return r.reduce((e,n)=>e+(n===`.`?.32:t),0)+n*(r.length-1)};function vC(e,t=`kg`){let n=gC(e,t),r=`change-kg${n}`;if(hC.has(r))return hC.get(r);let i=uC[n],a=i.D*cC,o=a/2,s=i.T*cC,c=s/2,l=pC/2,u=o-mC(.06*a,8*cC,12*cC),d=Math.max(.0342,(72*cC+(a-160*cC)*.1)/2),f=String(n),p=u-d-4*cC,m=Math.min(mC(.088*a,11*cC,20*cC),p/_C(f,.6,.14)),h=Object.freeze({key:r,family:`change`,style:`change`,weight:n,units:`kg`,material:`change`,label:f,massKg:n,D:a,R:o,T:s,h:c,bore:pC,rb:l,tubeWall:0,rInsert:null,co:mC(.22*s,2.5*cC,4.5*cC),rLip:u,lipDrop:1.5*cC,lipRound:.8*cC,rCol:d,colDrop:.25*cC,colRound:+cC,boreRound:1.4*cC,coded:fC[n],darkPrint:n===.5||n===5,numbers:{h:m,aspect:.6,gap:.14,r:(d+u)/2,raise:.12*cC,painted:!0,flipLeft:!1},estimated:!1,source:`SOURCE (published IWF change plate sizes) D + T; section ESTIMATED`});return hC.set(r,h),h}var yC=.001,bC=.45359237,xC={color:{5:16,10:31.8,15:44.5,20:53.8,25:63.5},black:{5:24,10:44,15:60,20:74,25:88}},SC=[5,10,15,20,25],CC={color:`bumper`,black:`bumper-black`,change:`change`},wC=e=>e===`bumper-black`||e===`black`?`black`:e===`change`?`change`:`color`,TC={5:`#e4e4df`,10:`#2c9a3c`,15:`#e2b318`,20:`#1b4290`,25:`#a51f27`},EC={D:450*yC,bore:50.4*yC,tubeWall:2*yC},ew=(e,t,n)=>Math.min(n,Math.max(t,e)),tw=new Map;function nw(e,t=`kg`){let n=Number(e);return Number.isFinite(n)?(t===`lb`&&(n*=bC),SC.reduce((e,t)=>Math.abs(t-n)<Math.abs(e-n)?t:e,SC[0])):20}function rw(e,t=`kg`,n=`bumper`){let r=wC(n);if(r===`change`)return vC(e,t);let i=nw(e,t),a=`bumper-${r}-kg${i}`;if(tw.has(a))return tw.get(a);let o=EC.D,s=o/2,c=xC[r][i]*yC,l=c/2,u=EC.bore/2,d;d=r===`color`?{co:ew(.2*c,3*yC,6.5*yC),rLip:s-20*yC,lipDrop:2*yC,lipRound:1.2*yC,rCol:113*yC,colDrop:.45*yC,colRound:1.6*yC,rDisc:95*yC,discDrop:+yC,discChamfer:2.2*yC,numbers:{h:44*yC,aspect:.6,gap:.14,r:160*yC,raise:.12*yC,painted:!0,flipLeft:!1}}:{co:ew(.16*c,4*yC,9*yC),rBand:s-40*yC,fieldDrop:2.6*yC,rHub:88*yC,hubDrop:.6*yC,rRing:32*yC,ringDrop:1.1*yC,discChamfer:.9*yC,numbers:{h:46*yC,aspect:.74,gap:.16,r:136*yC,raise:1.8*yC,painted:!1,flipLeft:!0}};let f=Object.freeze({key:a,family:`bumper`,style:r,coded:TC[i],darkPrint:i===5,weight:i,units:`kg`,material:CC[r],label:String(i),massKg:i,D:o,R:s,T:c,h:l,bore:EC.bore,rb:u,tubeWall:EC.tubeWall,rInsert:r===`color`?d.rDisc:d.rRing,...d,estimated:r===`black`||i===5,source:r===`color`?i===5?`ESTIMATED (5 kg at 450 mm)`:`SOURCE (published colour-coded bumper dimensions)`:`ESTIMATED`});return tw.set(a,f),f}function iw(e){let t=[[e.h,e.rb,e.R-e.co]];for(let n=0;n<4;n++){let r=e.R-e.co+n/4*e.co,i=e.R-e.co+(n+1)/4*e.co,a=r-(e.R-e.co);t.push([e.h-e.co+Math.sqrt(Math.max(0,e.co*e.co-a*a)),r,i])}return t}var aw={high:{seg:144,insertSeg:72,arc:6,glyphSeg:4,numbers:!0},low:{seg:64,insertSeg:36,arc:3,glyphSeg:2,numbers:!0},far:{seg:32,insertSeg:18,arc:1,glyphSeg:1,numbers:!1}},Y=.001,ow=new Map,sw=(e,t,n,r,i,a)=>Array.from({length:a+1},(o,s)=>{let c=r+(i-r)*(s/a);return[e+n*Math.cos(c),t+n*Math.sin(c)]});function cw(e,t=1e-9){let n=[];for(let r of e){let e=n[n.length-1];(!e||Math.hypot(r[0]-e[0],r[1]-e[1])>t)&&n.push(r)}for(;n.length>2&&Math.hypot(n[0][0]-n[n.length-1][0],n[0][1]-n[n.length-1][1])<t;)n.pop();return n}var lw=e=>cw([...e,...e.slice().reverse().map(([e,t])=>[e,-t])]);function uw(e,t=6){let{R:n,h:r,co:i}=e,a=Math.max(1,t),o=Math.max(1,Math.round(t/2));if(e.style===`color`){let t=r-e.lipDrop,s=r-e.colDrop,c=e.lipRound,l=e.colRound;return[[n,0],...sw(n-i,r-i,i,0,Math.PI/2,a),...sw(e.rLip+c*.4,r-c,c,Math.PI/2,Math.PI*.9,o),[e.rLip-.9*Y,t+.15*Y],[e.rLip-1.6*Y,t],[e.rCol+l,t],[e.rCol+.3*Y,t+.1*Y],...sw(e.rCol-.6*Y,s-.6*Y,.6*Y,0,Math.PI/2,o),[e.rDisc+.5*Y,s],[e.rDisc,s-.4*Y],[e.rDisc,0]]}if(e.style===`change`){let t=r-e.lipDrop,s=r-e.colDrop,c=e.lipRound,l=e.boreRound;return[[n,0],...sw(n-i,r-i,i,0,Math.PI/2,a),...sw(e.rLip+c*.4,r-c,c,Math.PI/2,Math.PI*.9,o),[e.rLip-.7*Y,t+.12*Y],[e.rLip-1.3*Y,t],[e.rCol+e.colRound,t],[e.rCol+.25*Y,t+.1*Y],...sw(e.rCol-.6*Y,s-.6*Y,.6*Y,0,Math.PI/2,o),...sw(e.rb+l,s-l,l,Math.PI/2,Math.PI,a),[e.rb,0]]}let s=r-e.fieldDrop,c=r-e.hubDrop;return[[n,0],...sw(n-i,r-i,i,0,Math.PI/2,a),...sw(e.rBand+1.2*Y,r-1.2*Y,1.2*Y,Math.PI/2,Math.PI*.8,o),[e.rBand-1.4*Y,s+.5*Y],...sw(e.rBand-2.6*Y,s+.9*Y,.9*Y,-Math.PI*.28,-Math.PI/2,o),...sw(e.rHub+2.2*Y,s+.8*Y,.8*Y,-Math.PI/2,-Math.PI*.72,o),[e.rHub+.5*Y,c-.6*Y],...sw(e.rHub-.6*Y,c-.9*Y,.9*Y,Math.PI*.15,Math.PI/2,o),[e.rRing+1*Y,c],[e.rRing,c-.6*Y],[e.rRing,0]]}function dw(e,t,n){let r=e.numbers;return xS(sC(e.label,r.h,{aspect:r.aspect,gap:r.gap,seg:t.glyphSeg}).map(e=>{let t=new x1(e.outer.map(([e,t])=>new W(e,t)));for(let n of e.holes)t.holes.push(new b1(n.map(([e,t])=>new W(e,t))));let i=vS(t,{thickness:n,bevel:r.painted?0:Math.min(.35*Y,n*.2),bevelSegments:2,curveSegments:4,creaseAngle:55});return i.translate(0,0,-n/2),i}),`label`)}function fw(e,t=`kg`,n=`bumper`,r=`high`){let i=rw(e,t,n),a=aw[r]?r:`high`,o=`${i.key}|${a}`;if(ow.has(o))return ow.get(o);let s=aw[a],c={spec:i,detail:a,parts:[`plate`]};c.plate=mS(bS(lw(uw(i,s.arc)),{segments:Math.max(24,Math.round(s.seg*Math.min(1,i.D/.4)/4)*4),closed:!0,creaseAngle:32}),`z`),c.plate.name=`bumper-${i.key}-${a}`,i.rInsert&&(c.insert=function(e,t){let n=e.rb,r=e.rInsert-.05*Y,i=e.discChamfer,a=.4*Y,o=e.h-(e.style===`color`?e.discDrop:e.ringDrop);return mS(bS(lw(e.style===`color`?[[r,0],[r,o-a],[r-a,o],[n+15*Y,o],[n+14.2*Y,o-.25*Y],[n+i+1.2*Y,o-.25*Y],[n+i,o-.25*Y-.6*Y],[n+.6*Y,o-i],[n,o-i-.6*Y],[n,0]]:[[r,0],[r,o-a],[r-a,o],[n+i,o],[n,o-i],[n,0]]),{segments:t.insertSeg,closed:!0,creaseAngle:30}),`z`)}(i,s),c.insert.name=`bumper-insert-${i.key}-${a}`,c.parts.push(`insert`)),s.numbers&&(c.numbers=function(e,t){let n=e.numbers,r=e.h-(e.style===`black`?e.fieldDrop:e.lipDrop),i=n.painted?.25*Y:.5*Y,a=[];for(let o of[1,-1])for(let s of[-1,1]){let c=dw(e,t,n.raise+i);(s===-1?n.flipLeft:!n.flipLeft)&&c.rotateZ(Math.PI),c.translate(s*n.r,0,r+n.raise),o===-1&&c.rotateY(Math.PI),a.push(c)}return xS(a,`bumper-numbers`)}(i,s),c.parts.push(`numbers`));for(let e of c.parts)c[e].computeBoundingSphere(),c[e].computeBoundingBox();return c.tris=c.parts.reduce((e,t)=>e+c[t].index.count/3,0),ow.set(o,c),c}var pw={black:`#151617`,grey:`#5f6266`,navy:`#1c2a47`,red:`#8e1c20`,blue:`#1d3f7a`,green:`#2f6b3a`},mw={type:`plateRubber`,color:`#e9e9e4`,roughness:.62},hw={color:{type:`plateRubber`,roughness:.6,params:{pebble:3200,slope:.022,chalk:.16}},black:{type:`rubber`,roughness:.88,params:{flecks:.025,fleckColor:`#5a5d61`}},change:{type:`plateRubber`,roughness:.64,params:{pebble:3600,slope:.02,chalk:.12}}};function gw(e,t,n,r=0){return t===`plate`?C9(e,`plate`,{seed:r,params:hw[n].params}):t===`numbers`?C9(e,`numbers`,{seed:r}):C9(e,`insert`,{family:`turned`,seed:r,params:{axis:[0,0,1],origin:[0,0,0]}})}var _w=e=>[void 0,null,``,`auto`,`default`].includes(e),vw=(e,t)=>Object.entries(e??{}).find(([e])=>!e.startsWith(`_`)&&d7(e)?.name===t)?.[1];function yw(e,t,n){if(!_w(t))return t===`coded`?`coded`:pw[t]??t;let r=n?d7(n):null;if(r){let e=vw(yx.presetPlateColor,r.name);if(e!==void 0)return e===`coded`?`coded`:pw[e]??e}return e===`black`?pw.black:`coded`}function bw(e,t){let n={};for(let r of l7){let i={};for(let[e,t]of Object.entries(vw(yx.presetFinish,r)??{}))i[e]=t&&typeof t==`object`?{...t}:t;let a=yw(e,t.plateColor,r);i.plate={color:a===`coded`?`#ffffff`:a},i.numbers?.plain&&(i.numbers={type:i.numbers.type,color:i.plate.color}),n[r]=i}return n}function xw(e,t){let n=new K;e.traverse(e=>{if(!e.isInstancedMesh||!e.instanceColor)return;let r=e.userData.bumperPart;if(r===`plate`||r===`numbers`){for(let i=0;i<e.count;i++){let a=e.userData.spec;r===`plate`?n.set(t===`coded`?a.coded:`#ffffff`):n.set(t===`coded`&&a.darkPrint?`#25272a`:`#ffffff`),e.setColorAt(i,n)}e.instanceColor.needsUpdate=!0}})}var Sw=(e,t)=>typeof e==`object`&&e?{weight:e.weight,units:e.units??t.units??`kg`,material:e.material??t.material??`bumper`}:{weight:e,units:t.units??`kg`,material:t.material??`bumper`};function Cw(e,t,n={}){n={...n};let r=wC(n.material??Sw(e[0]??20,n).material);n.material=CC[r];let i=new gp;i.name=`bumper-instances`;let a=new Map;e.forEach((e,r)=>{let i=Sw(e,n),o=rw(i.weight,i.units,n.material);a.has(o.key)||a.set(o.key,{s:o,mats:[]}),a.get(o.key).mats.push(t[r])});let o=0,s=0,c=aw[n.detail]?n.detail:`high`;for(let{s:e,mats:t}of a.values()){let a=fw(e.weight,`kg`,e.material,c);for(let c of a.parts){let l=new Tg(a[c],void 0,t.length);l.name=`${c}-${e.key}-x${t.length}`,t.forEach((e,t)=>l.setMatrixAt(t,e)),(c===`plate`||c===`numbers`)&&t.forEach((e,t)=>l.setColorAt(t,new K(1,1,1))),l.instanceMatrix.needsUpdate=!0,l.computeBoundingSphere(),l.computeBoundingBox(),l.userData.bumperPart=c,l.userData.plateKey=e.key,l.userData.spec=e,gw(l,c,r,n.seed??0),i.add(l),s++,o+=a[c].index.count/3*t.length}}i.userData.instancing={draws:s,instances:e.length,tris:o,keys:[...a.keys()],detail:c},i.userData.items=e.map(e=>Sw(e,n)),i.userData.style=r;let l=function(e,t){let n=function(e,t){let n=hw[e],r=yw(e,t.plateColor,null),i={type:n.type,color:r===`coded`?`#ffffff`:r,roughness:n.roughness};return{plate:i,numbers:e!==`black`||r===`coded`?{...mw}:{type:n.type,color:i.color,roughness:n.roughness},insert:e===`black`?{type:`bareSteel`,color:`#c8cacc`}:{type:`zinc`,color:`#aeb5bb`,roughness:.42}}}(e,t);return{...yx,finishSlots:{...yx.finishSlots,plate:{...yx.finishSlots.plate,default:n.plate},numbers:{...yx.finishSlots.numbers,default:n.numbers},insert:{...yx.finishSlots.insert,default:n.insert}},presetFinish:bw(e,t)}}(r,n);return i.userData.bumperFinishMeta=l,function(e,t,n){let r=e.userData.bumperFinishMeta;e.userData.onFinishPreset=r=>{e.userData.bumperPreset=r,xw(e,yw(t,n.plateColor,r))},e.userData.finishFollow=t=>n.finish!=null&&n.finish!==``?null:t?oS(e,t):sS(e),e.userData.setPlateColor=i=>{n.plateColor=i,r.presetFinish=bw(t,n);let a=yw(t,i,e.userData.bumperPreset??null);xw(e,a);let o={plate:{color:a===`coded`?`#ffffff`:a}};return t===`black`&&a!==`coded`&&e.userData.finish?.numbers?.color===e.userData.finish?.plate?.color&&(o.numbers={color:o.plate.color}),oS(e,o)}}(i,r,n),aS(i,l,n.finish),xw(i,yw(r,n.plateColor,typeof n.finish==`string`&&d7(n.finish)?n.finish:null)),i}[`color`,`black`,`change`].map(e=>Object.freeze({name:CC[e],owns:t=>t===CC[e]||e===`color`&&t===`bumper-color`,spec:(e,t,n)=>rw(e,t,n===`bumper-color`?`bumper`:n),instances:(t,n,r)=>Cw(t,n,{...r,material:CC[e],numbers:void 0}),envelope:iw}));var ww={id:`collars`,name:`Barbell Collars (spring clip, lever clamp, competition)`,category:`plates`,description:`Olympic 50 mm barbell collars in three types: a chrome spring clip (4.8 mm wire, ~3-turn coil, crossing loop + hook handles), a lever cam-lock clamp in a commercial style (nylon-resin body 89 x 95 mm, 50 mm along the bar, red elastomer liner, hinge barrel, cam lever with thumb tab and latch, pin heads) and a 2.5 kg competition collar (knurled band with a rubber face seal, octagonal head, blank printed ring, side spanner lever with a knurled grip). No brand text. Loads onto every Olympic sleeve through plate-loading.js (addCollar / loadPlates option collar): it clamps on the sleeve outside the last plate.`,dims_m:{width:.089,depth:.05,height:.095},materials:[`chrome steel wire`,`nylon resin + elastomer`,`machined steel + rubber`],options:{type:`leverClamp`,set:`off`,open:!1,detail:`high`},finishSlots:{wire:{label:`Spring wire`,types:[`chrome`,`zinc`,`blackZinc`,`bareSteel`,`ceramicCoat`,`brass`],default:{type:`chrome`,color:`#e4e6e8`}},body:{label:`Clamp body (nylon)`,types:[`uhmw`,`rubber`,`powderCoat`],default:{type:`uhmw`,color:`#151617`,roughness:.55}},liner:{label:`Clamp liner (elastomer)`,types:[`rubber`],default:{type:`rubber`,color:`#b3232a`}},latch:{label:`Latch tab`,types:[`uhmw`,`paint`,`powderCoat`],default:{type:`uhmw`,color:`#c8202a`}},hardware:{label:`Pins`,types:[`zinc`,`blackZinc`,`bareSteel`,`chrome`,`brass`],default:{type:`zinc`,color:`#c9d0d6`}},metal:{label:`Collar body (steel)`,types:[`bareSteel`,`chrome`,`zinc`,`blackZinc`,`ceramicCoat`,`powderCoat`,`brass`],default:{type:`bareSteel`,color:`#c2c4c6`}},ring:{label:`Face ring`,types:[`paint`,`powderCoat`,`ceramicCoat`,`bareSteel`],default:{type:`paint`,color:`#1c2a47`}},seal:{label:`Rubber seal`,types:[`rubber`],default:{type:`rubber`,color:`#161718`}}},presetFinish:{"Stealth Black":{wire:{type:`blackZinc`,color:`#2d2e31`},body:{type:`uhmw`,color:`#141414`},liner:{type:`rubber`,color:`#2a2b2d`},latch:{type:`uhmw`,color:`#1b1c1e`},hardware:{type:`blackZinc`,color:`#2d2e31`},metal:{type:`blackZinc`,color:`#2d2e31`},ring:{type:`paint`,color:`#17181a`},seal:{type:`rubber`,color:`#161718`}},"Platinum / Navy":{wire:{type:`ceramicCoat`,color:`#1b3a73`},body:{type:`uhmw`,color:`#1b3a73`},liner:{type:`rubber`,color:`#6c6f73`},latch:{type:`uhmw`,color:`#e8e8e4`},hardware:{type:`chrome`,color:`#e4e6e8`},metal:{type:`chrome`,color:`#e4e6e8`},ring:{type:`paint`,color:`#1b3a73`},seal:{type:`rubber`,color:`#161718`}},"Platinum / Black":{wire:{type:`zinc`,color:`#c9d0d6`,roughness:.4},body:{type:`powderCoat`,color:`#7d7c79`,metalness:.35},liner:{type:`rubber`,color:`#161718`},latch:{type:`uhmw`,color:`#141414`},hardware:{type:`blackZinc`,color:`#2d2e31`},metal:{type:`powderCoat`,color:`#7d7c79`,metalness:.35},ring:{type:`paint`,color:`#17181a`},seal:{type:`rubber`,color:`#161718`}},"Red / Black":{wire:{type:`ceramicCoat`,color:`#a8141b`},body:{type:`uhmw`,color:`#141414`},liner:{type:`rubber`,color:`#b3232a`},latch:{type:`uhmw`,color:`#c8202a`},hardware:{type:`blackZinc`,color:`#2d2e31`},metal:{type:`blackZinc`,color:`#2d2e31`},ring:{type:`paint`,color:`#a8141b`},seal:{type:`rubber`,color:`#161718`}},"White / Grey":{wire:{type:`ceramicCoat`,color:`#8f939a`},body:{type:`uhmw`,color:`#f2f0ea`},liner:{type:`rubber`,color:`#6c6f73`},latch:{type:`uhmw`,color:`#6c6f73`},hardware:{type:`zinc`,color:`#c9d0d6`},metal:{type:`ceramicCoat`,color:`#8f939a`},ring:{type:`paint`,color:`#6c6f73`},seal:{type:`rubber`,color:`#2a2b2d`}},"Raw Steel":{wire:{type:`bareSteel`,color:`#a9abad`},body:{type:`powderCoat`,color:`#3a3d41`},liner:{type:`rubber`,color:`#6b4a30`},latch:{type:`uhmw`,color:`#8f9195`},hardware:{type:`bareSteel`,color:`#a9abad`},metal:{type:`bareSteel`,color:`#a9abad`},ring:{type:`bareSteel`,color:`#8f9195`},seal:{type:`rubber`,color:`#161718`}},Competition:{wire:{type:`chrome`,color:`#e4e6e8`},body:{type:`uhmw`,color:`#141414`},liner:{type:`rubber`,color:`#b3232a`},latch:{type:`uhmw`,color:`#c8202a`},hardware:{type:`chrome`,color:`#e4e6e8`},metal:{type:`chrome`,color:`#e4e6e8`},ring:{type:`paint`,color:`#1d4f9c`},seal:{type:`rubber`,color:`#161718`}}},controls:[{key:`type`,label:`Type`,type:`select`,values:[`leverClamp`,`spring`,`competition`],labels:[`Lever clamp`,`Spring clip`,`Competition 2.5 kg`],default:`leverClamp`},{key:`set`,label:`Set`,type:`select`,values:[`off`,`pair`,`trio`,`bar`],labels:[`Single`,`Pair`,`All three types`,`On a loaded bar`],default:`off`},{key:`open`,label:`Lever open (clamp)`,type:`bool`,default:!1},{key:`detail`,label:`Detail`,type:`select`,values:[`high`,`low`,`far`],labels:[`High`,`Low`,`Far (bulk)`],default:`high`}],licence:`MIT`,views:{"ref-3q":{dir:[-.8,.35,1],margin:1.15},"face-on":{dir:[0,.05,1],margin:1.15},side:{dir:[1,.15,.05],margin:1.15},macro:{dir:[-.6,.6,1],margin:.75},"bar-collar":{target:[.9,.23,0],dir:[.75,.3,1],distance:.55}}},X=.001,Tw={high:{seg:96,wireStep:1.2*X,wireRadial:12,knurl:!0},low:{seg:48,wireStep:2.5*X,wireRadial:8,knurl:!0},far:{seg:24,wireStep:5*X,wireRadial:5,knurl:!1}},Ew=4.8*X,eT={rc:.0274,turns:2.861,pitch:4.95*X,exitA:-65*Math.PI/180};eT.width=Ew+eT.turns*eT.pitch;var tT={spring:{type:`spring`,label:`Spring clip`,width:eT.width,bore:2*(eT.rc-Ew/2),massKg:.05,bands:[[0,eT.width,25*X,eT.rc+Ew/2],[0,eT.width,eT.rc+Ew/2,105*X]],source:`ESTIMATED (spring collars; no published dimensions)`},leverClamp:{type:`leverClamp`,label:`Lever clamp (lever-clamp)`,width:50*X,bore:50.2*X,massKg:.227,bands:[[0,50*X,25.1*X,44.5*X],[0,50*X,44.5*X,62*X]],source:`SOURCE 95 x 89 x 50 mm, 1 lb / pair (published lever clamp); section ESTIMATED`},competition:{type:`competition`,label:`Competition collar 2.5 kg`,width:40*X,bore:50.2*X,massKg:2.5,bands:[[0,40*X,25.1*X,50*X],[0,46*X,50*X,73*X]],source:`SOURCE 50 mm bore, 40 mm wide, 2.5 kg (competition collar); body ~92 mm ESTIMATED`}};for(let e of Object.values(tT))Object.freeze(e);function nT(e=`spring`){let t=String(e).toLowerCase().replace(/[^a-z]/g,``),n=t.startsWith(`spring`)?`spring`:t.startsWith(`lever`)?`leverClamp`:t.startsWith(`comp`)?`competition`:null;return n?tT[n]:null}var rT=(e,t,n)=>new G(e,t,n);function iT(e,t,n=4){let r=new x1,i=e.length;for(let a=0;a<i;a++){let o=new W(...e[a]),s=new W(...e[(a-1+i)%i]),c=new W(...e[(a+1)%i]),l=Array.isArray(t)?t[a]:t,u=s.sub(o).normalize(),d=c.sub(o).normalize(),f=Math.acos(_d.clamp(u.dot(d),-1,1)),p=l/Math.tan(f/2),m=o.clone().addScaledVector(u,p),h=o.clone().addScaledVector(u.clone().add(d).normalize(),l/Math.sin(f/2)),g=Math.atan2(m.y-h.y,m.x-h.x),_=o.clone().addScaledVector(d,p),v=Math.atan2(_.y-h.y,_.x-h.x)-g;for(;v>Math.PI;)v-=2*Math.PI;for(;v<-Math.PI;)v+=2*Math.PI;a===0?r.moveTo(m.x,m.y):r.lineTo(m.x,m.y);for(let e=1;e<=n;e++)r.lineTo(h.x+l*Math.cos(g+v*e/n),h.y+l*Math.sin(g+v*e/n))}return r.closePath(),r}function aT(e,t,n,r,i=48){let a=vS(e,{thickness:n-t,bevel:r,bevelSegments:3,curveSegments:i,creaseAngle:40});return a.translate(0,0,(t+n)/2),a}var oT=(e,t,n={})=>mS(bS(e,{segments:t,closed:n.closed??!0,creaseAngle:n.crease??35}),`z`);function sT(e,t,n,r,i,a,o=0){let s=[[0,r]];if(o>0){for(let e=0;e<=3;e++)s.push([n-o+o*Math.sin(e/3*Math.PI/2),r+o-o*Math.cos(e/3*Math.PI/2)]);for(let e=0;e<=3;e++)s.push([n-o+o*Math.cos(e/3*Math.PI/2),i-o+o*Math.sin(e/3*Math.PI/2)])}else s.push([n,r],[n,i]);return s.push([0,i]),mS(bS(s,{segments:a,creaseAngle:50}),`z`).translate(e,t,0)}function cT(e,t,n,r,i,a,o=+X){return yS({width:t-e,height:r-n,depth:a-i,radius:o,segments:3}).translate((e+t)/2,(n+r)/2,(i+a)/2)}var lT=class extends T_{constructor(e){super(),this.pts=e,this.cum=[0];for(let t=1;t<e.length;t++)this.cum.push(this.cum[t-1]+e[t].distanceTo(e[t-1]));this.len=this.cum[this.cum.length-1]}getPoint(e,t=new G){let n=_d.clamp(e,0,1)*this.len,r=0,i=this.cum.length-1;for(;i-r>1;){let e=r+i>>1;this.cum[e]<=n?r=e:i=e}let a=(n-this.cum[r])/Math.max(1e-12,this.cum[i]-this.cum[r]);return t.copy(this.pts[r]).lerp(this.pts[i],a)}};function uT(e,t=2){let n=e;for(let e=0;e<t;e++)n=n.map((e,t)=>t===0||t===n.length-1?e.clone():e.clone().multiplyScalar(.5).addScaledVector(n[t-1],.25).addScaledVector(n[t+1],.25));return n}var dT={W:50*X,rLiner:25.1*X,rHole:28*X,outline:[[-28,-40],[28,-40],[44.5,-22],[44.5,22],[32,40],[-32,40],[-44.5,22],[-44.5,-22]].map(([e,t])=>[e*X,t*X]),knuckle:{x:26*X,y:42*X,r:7.5*X}},fT={W:40*X,rBore:26.6*X,rBand:42.3*X,zHead:22.2*X,apothem:46*X,grip:{x:64*X,r:8.4*X,z0:2*X,z1:46*X}},pT=new Map;function mT(e=`spring`,t=`high`,n=!1){let r=nT(e)??tT.spring,i=Tw[t]?t:`high`,a=`${r.type}|${i}|${n&&r.type===`leverClamp`?`open`:`shut`}`;if(pT.has(a))return pT.get(a);let o=Tw[i],s=r.type===`spring`?function(e){let t=uT(function(e){let{rc:t,turns:n,pitch:r,exitA:i}=eT,a=Ew/2,o=[],s=(t,n)=>{let r=Math.max(1,Math.ceil(t.distanceTo(n)/e));for(let e=1;e<=r;e++)o.push(t.clone().lerp(n,e/r))},c=(t,n,r,i)=>{let a=rT(-n.y,n.x,0).multiplyScalar(Math.sign(i)),s=t.clone().addScaledVector(a,r),c=Math.atan2(t.y-s.y,t.x-s.x),l=Math.max(4,Math.ceil(r*Math.abs(i)/e));for(let e=1;e<=l;e++){let n=c+i*e/l;o.push(rT(s.x+r*Math.cos(n),s.y+r*Math.sin(n),t.z))}let u=n.clone().applyAxisAngle(rT(0,0,1),i);return{p:o[o.length-1].clone(),d:u}},l=rT(t*Math.cos(i),t*Math.sin(i),a),u=rT(Math.sin(i),-Math.cos(i),0),d=[];{let e=o.length,t=l.clone().addScaledVector(u,66*X);o.push(l.clone()),s(l,t);let n=c(t,u,3.6*X,Math.PI*1.08),r=n.p.clone().addScaledVector(n.d,26*X).addScaledVector(rT(-u.y,u.x,0),3.2*X);s(n.p,r),d.push(...o.splice(e).reverse())}let f=[],p=2*Math.PI*n,m=Math.ceil(t*p/e);for(let e=0;e<=m;e++){let o=i+p*e/m;f.push(rT(t*Math.cos(o),t*Math.sin(o),a+r*n*(e/m)))}let h=i+p,g=rT(t*Math.cos(h),t*Math.sin(h),eT.width-a),_=rT(-Math.sin(h),Math.cos(h),0),v=[];{let e=o.length,t=g.clone().addScaledVector(_,62*X);s(g,t);let n=c(t,_,3.2*X,-Math.PI);s(n.p,n.p.clone().addScaledVector(n.d,11*X)),v.push(...o.splice(e))}return[...d.slice(0,-1),...f,...v]}(e.wireStep));return[{slot:`wire`,geo:xS([new rv(new lT(t),t.length-1,Ew/2,e.wireRadial,!1),...[t[0],t[t.length-1]].map(t=>new tv(Ew/2,e.wireRadial,Math.max(3,e.wireRadial>>1)).translate(t.x,t.y,t.z))],`spring-wire`)}]}(o):r.type===`leverClamp`?function(e,t){let{W:n,rHole:r,rLiner:i,knuckle:a}=dT,o=e.seg,s=1.5*X,c=n-1.5*X,l=iT(dT.outline,5*X,4);l.holes.push(gS(r));let u=[aT(l,s,c,1.6*X,o),sT(-a.x,a.y,a.r,3*X,n-3*X,Math.max(16,o/3),.8*X),sT(a.x,a.y,a.r,3*X,12*X,Math.max(16,o/3),.8*X),sT(a.x,a.y,a.r,n-12*X,n-3*X,Math.max(16,o/3),.8*X),cT(-20*X,18*X,38.5*X,41.5*X,6*X,n-6*X,1.2*X)],d=xS([sT(0,0,8.4*X,12.4*X,n-12.4*X,Math.max(16,o/3),.6*X),cT(-70*X,3*X,7.5*X,13.5*X,8*X,n-8*X,2*X),cT(-78*X,-64*X,8.5*X,12.5*X,4*X,n-4*X,1.6*X),cT(-60*X,-6*X,5.5*X,8*X,12*X,n-12*X,.8*X)],`leverClamp-lever`);d.rotateZ(-(t?110:0)*Math.PI/180),d.translate(a.x,a.y,0);let f=xS([...u,d],`leverClamp-body`),p=oT([[i+1.1*X,.8*X],[r+.5*X,.8*X],[r+.5*X,n-.8*X],[i+1.1*X,n-.8*X],[i,n-2.6*X],[i,2.6*X]],o),m=cT(-50.5*X,-42.5*X,22*X,36*X,17*X,33*X,1.5*X),h=[],g=Math.max(10,o/6);for(let[e,t,r,i]of[[-a.x,a.y,3*X,n-3*X],[a.x,a.y,3*X,n-3*X],[-30*X,-26*X,s,c],[30*X,-26*X,s,c]])h.push(sT(e,t,2.8*X,i-.3*X,i+1.1*X,g,.6*X)),h.push(sT(e,t,2.8*X,r-1.1*X,r+.3*X,g,.6*X));return[{slot:`body`,geo:f},{slot:`liner`,geo:p,family:`turned`},{slot:`latch`,geo:m},{slot:`hardware`,geo:xS(h,`leverClamp-pins`),family:`turned`}]}(o,n):function(e){let{W:t,rBore:n,rBand:r,zHead:i,apothem:a,grip:o}=fT,s=e.seg,c=.6*X,l=oT([[n+c,1.2*X],[r-c,1.2*X],[r,.0018],[r,i+.6*X],[n,i+.6*X],[n,.0018]],s),u=a/Math.cos(Math.PI/8),d=iT(Array.from({length:8},(e,t)=>{let n=Math.PI/8+t/8*Math.PI*2;return[u*Math.cos(n),u*Math.sin(n)]}),7*X,3);d.holes.push(gS(n));let f=[aT(d,i,t-.2*X,1.6*X,s)],p=31*X,m=mS(bS([[0,a-2*X],[6.2*X,a-2*X],[6.2*X,o.x-2*X],[0,o.x-2*X]],{segments:20,creaseAngle:50}),`x`);m.translate(0,0,p),f.push(m),f.push(new tv(7.4*X,20,12).translate(o.x,0,p)),f.push(sT(o.x,0,o.r,o.z0,o.z1,24,2.6*X));let h=[{slot:`metal`,geo:l,family:`turned`},{slot:`metal`,geo:xS(f,`competition-head`)}];if(e.knurl){let e=(e,t,n)=>oT([[e,t],[e,n]],s,{closed:!1});h.push({slot:`metal`,geo:e(r+.25*X,3*X,i-1.8*X),family:`knurl`,params:{radius:r+.25*X,axis:[0,0,1],origin:[0,0,0],pitch:.0016}});let t=e(o.r+.2*X,o.z0+4*X,o.z1-4*X);t.translate(o.x,0,0),h.push({slot:`metal`,geo:t,family:`knurl`,params:{radius:o.r+.2*X,axis:[0,0,1],origin:[o.x,0,0],pitch:.0012}})}h.push({slot:`ring`,geo:oT([[30.5*X,t-.5*X],[38.5*X,t-.5*X],[38.5*X,t],[30.5*X,t]],s)});let g=oT([[31*X,0],[39*X,0],[39*X,1.6*X],[31*X,1.6*X]],s),_=oT([[25.1*X,3.5*X],[n+.3*X,3*X],[n+.3*X,t-3*X],[25.1*X,t-3.5*X]],s);return h.push({slot:`seal`,geo:xS([g,_],`competition-rubber`),family:`turned`}),h}(o);for(let e of s)e.geo.computeBoundingBox(),e.geo.computeBoundingSphere();let c={spec:r,detail:i,parts:s,tris:s.reduce((e,t)=>e+(t.geo.index?t.geo.index.count:t.geo.attributes.position.count)/3,0)};return pT.set(a,c),c}function hT(e=`spring`,t={}){let n=mT(e,t.detail,t.open),r=new gp;return r.name=`collar-${n.spec.type}`,n.parts.forEach((e,t)=>{let i=new q(e.geo);i.name=`${n.spec.type}-${e.slot}-${t}`,C9(i,e.slot,{family:e.family,seed:t,params:e.params??(e.family===`turned`?{axis:[0,0,1],origin:[0,0,0]}:void 0)}),r.add(i)}),r.userData.collar={type:n.spec.type,spec:n.spec,detail:n.detail,tris:n.tris,draws:n.parts.length},t.own===!1?r:(r.userData.finishFollow=e=>t.finish!=null&&t.finish!==``?null:e?oS(r,e):sS(r),aS(r,ww,t.finish))}var gT=new Sy(-1,1,1,-1,0,1),_T=new class extends yh{constructor(){super(),this.setAttribute(`position`,new sh([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new sh([0,2,0,0,2,0],2))}},vT=class{constructor(e){this._mesh=new q(_T,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,gT)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},yT={name:`HorizontalBlurShader`,uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float h;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

			gl_FragColor = sum;

		}`},bT={name:`VerticalBlurShader`,uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float v;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

			gl_FragColor = sum;

		}`},xT=_d.degToRad,ST=(e,t)=>{let n=xT(e),r=xT(t);return new G(Math.sin(n)*Math.cos(r),Math.sin(r),Math.cos(n)*Math.cos(r))},CT={studio:{label:`Studio`,exposure:1,envIntensity:1,stageEnv:.22,background:9408915,cove:0x9a9c9e,coveGlow:1842462,key:{color:0xfff6ec,intensity:2.6,az:-38,el:62,softness:.05,spread:1.5,penumbra:.95,shadowIntensity:.7},fill:{color:0xe6edff,intensity:.35,az:70,el:20},rim:{color:0xffffff,intensity:2.4,az:150,el:28},kicker:{color:0xffffff,intensity:1.8,az:-150,el:24},contact:{opacity:.95,height:.4,blur:.05,core:.02,tight:.95,wide:2.8},ao:{radius:.35,distanceExponent:1.4,thickness:.25,scale:1,blend:1}},gym:{label:`Gym floor`,exposure:1,envIntensity:1,stageEnv:.3,background:1382170,fog:[12,30],room:{radius:8.5,height:4.6,wall:5001302,lights:!0},key:{color:0xfff3e2,intensity:3.2,az:-12,el:72,softness:.04,spread:1.6,penumbra:.9,shadowIntensity:.6},fill:{color:0xc9d6ff,intensity:.3,az:80,el:15},rim:{color:0xd7e4ff,intensity:2.8,az:160,el:26},kicker:{color:0xfff1e0,intensity:1.6,az:-140,el:20},contact:{opacity:.92,height:.4,blur:.05,core:.02,tight:.95,wide:2.6},ao:{radius:.35,distanceExponent:1.4,thickness:.25,scale:1.1,blend:1}}};function wT(e,t,n,r=0xffffff){let i=new rg({color:new K(r).multiplyScalar(n),side:2});return new q(new E0(e,t),i)}function TT(e,t,n=[0,1,0]){return e.position.set(...t),e.lookAt(...n),e}function ET(e,t,n,r){let i=new q(new S_(...e),[t,t,r,n,t,t].map(e=>new rg({color:new K().setScalar(e),side:1})));return i.position.y=e[1]/2,i}function eE(e,t){let n=t?new xy(e.color,e.intensity,0,Math.PI/8,e.penumbra??.75,0):new wy(e.color,e.intensity);return n.userData.dir=ST(e.az,e.el),t&&(n.castShadow=!0,n.shadow.mapSize.set(4096,4096),n.shadow.bias=-8e-5,n.shadow.normalBias=.004,n.shadow.intensity=e.shadowIntensity??1),n}function tE(e,t=`studio`){let n=CT[t]??CT.studio,r=new f4(e),i=t===`gym`?function(){let e=new Tp;e.add(ET([32,6,32],.2,.05,.12));for(let t=0;t<4;t++){let n=wT(30,2.4,2.2,0xf2ece4),r=t*Math.PI/2;n.position.set(Math.sin(r)*15.9,3.3,Math.cos(r)*15.9),n.lookAt(0,3.3,0),e.add(n)}for(let t=-9;t<=9;t+=3)for(let n of[-6,-1,4]){let r=wT(.22,3.6,14,0xfff4e6);r.rotation.x=Math.PI/2,r.position.set(t,5.95,n),e.add(r)}return e.add(TT(wT(12,2.5,.6,0xbfd0ff),[0,2.5,-15.5],[0,2.5,0])),e}():function(){let e=new Tp;return e.add(ET([24,12,24],.45,.2,.45)),e.add(TT(wT(5,3.5,9),[-5.5,6.5,6])),e.add(TT(wT(7,4,2.6),[2.5,2.6,10])),e.add(TT(wT(1.2,7,6),[-9,3.5,2])),e.add(TT(wT(1.2,7,6),[9,3.5,-1])),e.add(TT(wT(7,7,3.5),[0,11.5,0],[0,0,0])),e.add(TT(wT(3,5,2.2,0xe8efff),[8,3.5,4])),e.add(TT(wT(.8,6,10),[-6,4,-7])),e.add(TT(wT(.8,6,10),[6,4,-7])),e.add(TT(wT(.6,7,9),[-8,3.8,6.5])),e.add(TT(wT(.6,7,7),[8.5,3.8,5])),e.add(TT(wT(10,1.2,1.2),[0,.8,9])),e}(),a=r.fromScene(i,.02,.1,100,{position:new G(0,1,0)});i.traverse(e=>{e.isMesh&&(e.geometry.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>e.dispose()))}),r.dispose();let o=t===`gym`?function(e){let t=new gp;t.name=`gym-stage`;let n=new E0(60,60,1,1);n.rotateX(-Math.PI/2),n.translate(.5,0,.5);let r=new q(n,b5({tileSize:1}));return r.name=`gym-floor`,r.position.set(-.5,0,-.5),r.receiveShadow=!0,t.add(r),e.room&&t.add(function(e){let t=new gp;t.name=`gym-room`;let n=e.radius,r=e.height,i=n*1.25,a=new S_(2*n,r,2*i,24,10,24);a.translate(0,r/2,0);let o=new K(e.wall),s=[],c=a.attributes.position;for(let e=0;e<c.count;e++){let t=c.getY(e)/r,a=.32+.85*Math.exp(-(((t-.6)/.28)**2));t<.035&&(a=.18),t>.999&&(a=.22);let l=Math.abs(c.getX(e))/n,u=Math.abs(c.getZ(e))/i;a*=1-.25*Math.min(l,u)**6,s.push(o.r*a,o.g*a,o.b*a)}a.setAttribute(`color`,new sh(s,3)),a.clearGroups();let l=a.index.array,u=[];for(let e=0;e<l.length;e+=3)[0,1,2].map(t=>c.getY(l[e+t])).every(e=>e<1e-4)||u.push(l[e],l[e+1],l[e+2]);a.setIndex(u);let d=new q(a,new rg({vertexColors:!0,side:1,fog:!0,name:`gym-wall`}));if(d.name=`gym-wall`,d.userData.castShadow=!1,t.add(d),e.lights){let e=new rg({color:new K(0xfff4e6).multiplyScalar(2.2),fog:!0,name:`gym-lamp`}),a=new rg({color:new K(0xe8eef8).multiplyScalar(.3),fog:!0,name:`gym-panel`});for(let n of[-3,0,3])for(let i of[-5.5,-1.5,2.5,6.5]){let a=new q(new S_(.12,.05,2.4),e);a.position.set(n,r-.05,i),t.add(a)}for(let[e,o,s,c]of[[0,-i+.03,0,2*n-1],[0,i-.03,Math.PI,2*n-1],[-n+.03,0,Math.PI/2,2*i-1],[n-.03,0,-Math.PI/2,2*i-1]]){let n=new q(new E0(c,.06),a);n.position.set(e,r-.35,o),n.rotation.y=s,t.add(n)}}return t.traverse(e=>{e.isMesh&&(e.castShadow=!1,e.receiveShadow=!1,e.userData.noEnv=!0)}),t}(e.room)),t}(n):function(e){let t=new gp;t.name=`studio-stage`;let n=[[0,0]];for(let e=0;e<=16;e++){let t=e/16*Math.PI/2;n.push([10+4*Math.sin(t),4-4*Math.cos(t)])}n.push([14,14]);let r=new q(bS(n,{segments:96,flip:!0,creaseAngle:80}),new pv({color:e.cove??9342865,emissive:e.coveGlow??0,roughness:.92,metalness:0,name:`studio-cove`}));return r.name=`cove`,r.receiveShadow=!0,t.add(r),t}(n),s=n.contact?function(e){let t={type:mc},n=(e=1024)=>{let n=new ff(e,e,t);return n.texture.generateMipmaps=!1,n},r=n(),i=n(),a=n(),o=n(256),s=n(256),c=new Sy(-1,1,1,-1,0,e.height??.45);c.rotation.x=Math.PI/2;let l=new gv({side:2});l.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );`,`float gymC = 1.0 - fragCoordZ; gl_FragColor = vec4( vec3( gymC * gymC ), 1.0 );`)};let u=e=>new dv({...e,uniforms:cv.clone(e.uniforms)}),d=new vT(u(yT)),f=new vT(u(bT));function p(e,t,n,r,i,a){let o=n.width;d.material.uniforms.h.value=i/o,f.material.uniforms.v.value=i/o;let s=t;for(let t=0;t<a;t++)d.material.uniforms.tDiffuse.value=s.texture,e.setRenderTarget(r),d.render(e),f.material.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(n),f.render(e),s=n}let m=new E0(2,2);m.rotateX(Math.PI/2);let h=new q(m,new dv({name:`contact-shadow`,uniforms:{tTight:{value:i.texture},tWide:{value:o.texture},uAmount:{value:new G(e.tight??.85,e.wide??.55,e.opacity??.92)}},vertexShader:`
			varying vec2 vUv;
			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			uniform sampler2D tTight;
			uniform sampler2D tWide;
			uniform vec3 uAmount;
			varying vec2 vUv;
			void main() {
				float t = texture2D( tTight, vUv ).r;
				float w = texture2D( tWide, vUv ).r;
				// soft edge so the plane's border never shows
				vec2 e = smoothstep( 0.0, 0.08, vUv ) * smoothstep( 0.0, 0.08, 1.0 - vUv );
				// wide: gain > 1 lifts thin parts (rails, tubes) that the wide blur dilutes
				float dark = clamp( 1.0 - ( 1.0 - clamp( t * uAmount.x, 0.0, 1.0 ) ) * ( 1.0 - clamp( w * uAmount.y, 0.0, 1.0 ) ), 0.0, 1.0 ) * uAmount.z * e.x * e.y;
				gl_FragColor = vec4( vec3( 1.0 - dark ), 1.0 );
			}`,transparent:!0,depthWrite:!1,side:2,blending:5,blendEquation:100,blendSrc:200,blendDst:202,blendSrcAlpha:200,blendDstAlpha:201}));h.name=`contact-shadow`,h.position.y=8e-4,h.renderOrder=1,h.castShadow=!1,h.receiveShadow=!1,h.userData.noEnv=!0,h.userData.contactTarget=o;let g=``,_=1,v=new K;return{plane:h,setExtent:function(e,t){_=t,c.left=c.bottom=-t,c.right=c.top=t,c.updateProjectionMatrix(),c.position.set(e.x,0,e.z),h.position.set(e.x,8e-4,e.z),h.scale.set(t,1,t),g=``},update:function(t,n){let u=n.getObjectByName(`asset-pivot`);if(!u||!u.children.length)return;let d=`${u.children[0].uuid}:${u.rotation.y.toFixed(5)}:${_}`;if(d===g)return;g=d;let f=t.getRenderTarget(),m=t.shadowMap.autoUpdate,h=t.getClearAlpha();t.getClearColor(v);let y=t.xr.enabled;t.xr.enabled=!1,t.shadowMap.autoUpdate=!1;let b=[];u.traverse(e=>{e.isMesh&&(b.push([e,e.material]),e.material=l)}),t.setClearColor(0,0),t.setRenderTarget(r),t.state.buffers.depth.setMask(!0),t.clear(),t.render(u,c);for(let[e,t]of b)e.material=t;let x=2*_/1024,S=2*_/256;p(t,r,i,a,Math.max(.6,(e.core??.004)/x),2);let C=(e.blur??.035)/S,w=Math.min(12,Math.max(3,Math.ceil(3*(C/1.5)**2)));p(t,r,o,s,Math.min(1.5,Math.max(.5,C)),w),t.setRenderTarget(f),t.setClearColor(v,h),t.shadowMap.autoUpdate=m,t.xr.enabled=y},dispose:function(){for(let e of[r,i,o,a,s])e.dispose();d.dispose(),f.dispose(),d.material.dispose(),f.material.dispose(),l.dispose()}}}(n.contact):null;s&&o.add(s.plane),o.traverse(e=>{e.isMesh&&n.stageEnv!==void 0&&!e.userData.noEnv&&(e.material.envMap=a.texture,e.material.envMapIntensity=n.stageEnv)});let c=eE(n.key,!0),l=eE(n.fill,!1),u=eE(n.rim,!1),d=n.kicker?eE(n.kicker,!1):null,f=[l,u,d].filter(Boolean),p=new gp;p.name=`lights`;for(let e of[c,...f])p.add(e),p.add(e.target);o.add(p);let m=null;return{name:t,preset:n,stage:o,lights:{key:c,fill:l,rim:u,kicker:d},envMap:a.texture,fit:function(e){let t=e.center,r=Math.max(e.radius,.3);for(let e of[c,...f])e.target.position.copy(t),e.position.copy(t).addScaledVector(e.userData.dir,r*4+2);let i=r*3.2+2.5;c.position.copy(t).addScaledVector(c.userData.dir,i),c.angle=Math.atan(r*(n.key.spread??1.9)/i),c.shadow.camera.near=Math.max(.1,i-r*2.5),c.shadow.camera.far=i+r*3+4,c.shadow.camera.updateProjectionMatrix();let a=2*i*Math.tan(c.angle)/c.shadow.mapSize.x;c.shadow.radius=Math.min(28,(n.key.softness??.012)/a),s&&s.setExtent(t,r*.95+.25)},apply:function(e,t){m=e,e.onBeforeRender=s?(e,t)=>s.update(e,t):()=>{},e.environment=a.texture,e.environmentIntensity=n.envIntensity,e.background=new K(n.background),e.fog=n.fog?new wp(n.background,n.fog[0],n.fog[1]):null,t.toneMappingExposure=n.exposure},dispose:function(){a.dispose(),s?.dispose(),m&&(m.onBeforeRender=()=>{}),o.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose()),e.isLight&&e.shadow?.map&&e.shadow.map.dispose()})}}}var nE=[{id:`three-quarter`,label:`3/4`},{id:`side`,label:`End-On`},{id:`front`,label:`Front`},{id:`top`,label:`Top`}],rE=[{id:`boutique`,label:`Boutique`},{id:`concrete`,label:`Concrete`},{id:`garage`,label:`Garage`},{id:`comp`,label:`Comp`}],iE=[{id:`bayer-8`,label:`Bayer 8`},{id:`bayer-4`,label:`Bayer 4`},{id:`clean`,label:`Clean 3D`},{id:`ink-1bit`,label:`1-Bit`}],aE={boutique:{id:`boutique`,label:`Boutique`,bg:`#f2eee6`,fog:`#ece7dc`,hemiSky:`#fffdf8`,hemiGround:`#32383e`,hemiInt:1.24,keyColor:`#fff8ec`,keyInt:2.35,rimColor:`#c4dced`,rimInt:1,rackLeft:`#c9624f`,rackRight:`#365fa8`,laneLine:`#d8b44a`,rail:`#2b3238`},concrete:{id:`concrete`,label:`Concrete`,bg:`#d7dad9`,fog:`#cfd2d1`,hemiSky:`#f4f7f8`,hemiGround:`#2f3337`,hemiInt:1.22,keyColor:`#f8fafc`,keyInt:2.25,rimColor:`#aebec9`,rimInt:.95,rackLeft:`#464d54`,rackRight:`#3c4248`,laneLine:`#c7ccd0`,rail:`#22262a`},garage:{id:`garage`,label:`Garage`,bg:`#2c3034`,fog:`#26292d`,hemiSky:`#d9c8ab`,hemiGround:`#1a1d20`,hemiInt:.85,keyColor:`#ffdfb0`,keyInt:2.65,rimColor:`#7ea1c4`,rimInt:.72,rackLeft:`#8f302c`,rackRight:`#24292e`,laneLine:`#8b8372`,rail:`#1c2024`},comp:{id:`comp`,label:`Comp`,bg:`#1c2d4a`,fog:`#182740`,hemiSky:`#edf3fc`,hemiGround:`#242d3a`,hemiInt:1.18,keyColor:`#fffcf2`,keyInt:2.45,rimColor:`#9ac1f0`,rimInt:1.05,rackLeft:`#b6312d`,rackRight:`#244682`,laneLine:`#e6c24c`,rail:`#1b222c`}};function oE(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var sE=class{container;renderer;scene;camera;dither;envHandle;barbellGroup;collarMesh;plateMeshes=new Map;stampTextures=new Map;hubTex;sleeveRibTex;shaftKnurlTex;chalkPool=[];chalkGeo=new S_(.015,.015,.015);chalkMat=new rg({color:`#f6f6f2`,transparent:!0,opacity:.8});tetherLine;targetGhost;barKg=20;currentSkin=`boutique`;currentCamera=`three-quarter`;currentStyle=`bayer-8`;envGroup=null;envTextures=[];hemiLight;keyLight;rimLight;shakeAmp=0;barWhipY=0;barWhipVel=0;baseCamPos=new G;baseCamLook=new G;dragPlane=new n_(new G(0,0,1),0);raycaster=new f2;ndc=new W;constructor(e){this.container=e,this.renderer=new dx({antialias:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(1),this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=2,this.renderer.domElement.style.width=`100%`,this.renderer.domElement.style.height=`100%`,this.renderer.domElement.style.display=`block`,this.renderer.domElement.style.imageRendering=`pixelated`,e.appendChild(this.renderer.domElement),this.scene=new Tp,this.scene.background=new K(`#f2efe8`),this.scene.fog=new wp(`#ece8de`,4.2,9.5),this.envHandle=tE(this.renderer,`studio`),this.scene.environment=this.envHandle.texture,this.camera=new yy(32,1,.05,20),this.hemiLight=new sy(`#fffdf8`,`#333b42`,1.24),this.scene.add(this.hemiLight),this.keyLight=new wy(`#fff8eb`,2.35),this.keyLight.position.set(1.65,2.7,1.9),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(1024,1024),this.keyLight.shadow.camera.near=.5,this.keyLight.shadow.camera.far=8,this.keyLight.shadow.camera.left=-1.8,this.keyLight.shadow.camera.right=1.8,this.keyLight.shadow.camera.top=1.8,this.keyLight.shadow.camera.bottom=-1.8,this.keyLight.shadow.bias=-5e-4,this.scene.add(this.keyLight),this.rimLight=new wy(`#c4dced`,1),this.rimLight.position.set(-1.7,1.4,-.8),this.scene.add(this.rimLight),this.hubTex=function(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,256,256);n.addColorStop(0,`#c6d0d8`),n.addColorStop(.26,`#f2f6f9`),n.addColorStop(.46,`#8d97a0`),n.addColorStop(.58,`#667079`),n.addColorStop(.76,`#dfe6ec`),n.addColorStop(1,`#a0aab4`),t.fillStyle=n,t.fillRect(0,0,256,256);for(let e=34;e<126;e+=5)t.strokeStyle=e%10==0?`rgba(255,255,255,0.24)`:`rgba(24,30,36,0.09)`,t.lineWidth=1.4,t.beginPath(),t.arc(128,128,e,0,Math.PI*2),t.stroke();t.strokeStyle=`#4e565e`,t.lineWidth=6,t.beginPath(),t.arc(128,128,122,0,Math.PI*2),t.stroke();for(let e=0;e<6;e+=1){let n=e/6*Math.PI*2+.2,r=128+Math.cos(n)*86,i=128+Math.sin(n)*86;t.fillStyle=`#383f45`,t.beginPath(),t.arc(r,i,10.5,0,Math.PI*2),t.fill(),t.fillStyle=`#bec7ce`,t.beginPath(),t.arc(r-1.5,i-1.5,6.4,0,Math.PI*2),t.fill(),t.fillStyle=`#464e55`,t.beginPath(),t.arc(r+.8,i+.8,3.3,0,Math.PI*2),t.fill()}let r=new v_(e);return r.colorSpace=bu,r}(),this.sleeveRibTex=function(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,128);n.addColorStop(0,`#626c75`),n.addColorStop(.16,`#f6f9fc`),n.addColorStop(.28,`#e3e9ee`),n.addColorStop(.46,`#909aa3`),n.addColorStop(.65,`#464f57`),n.addColorStop(.84,`#b8c3cb`),n.addColorStop(1,`#5a636c`),t.fillStyle=n,t.fillRect(0,0,128,128);for(let e=0;e<128;e+=6)t.fillStyle=`rgba(22, 28, 34, 0.24)`,t.fillRect(e,0,2,128),t.fillStyle=`rgba(255, 255, 255, 0.20)`,t.fillRect(e+2,0,1.5,128);let r=new v_(e);return r.wrapS=Ts,r.wrapT=Ts,r.repeat.set(6,1),r.colorSpace=bu,r}(),this.shaftKnurlTex=function(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,128);n.addColorStop(0,`#4c545b`),n.addColorStop(.2,`#dde4e9`),n.addColorStop(.48,`#8d969e`),n.addColorStop(.75,`#3b4248`),n.addColorStop(1,`#78828a`),t.fillStyle=n,t.fillRect(0,0,128,128),t.strokeStyle=`rgba(18, 22, 26, 0.56)`,t.lineWidth=2;for(let e=-128;e<256;e+=8)t.beginPath(),t.moveTo(e,0),t.lineTo(e+128,128),t.stroke(),t.beginPath(),t.moveTo(e+128,0),t.lineTo(e,128),t.stroke();let r=new v_(e);return r.wrapS=Ts,r.wrapT=Ts,r.repeat.set(14,1),r.colorSpace=bu,r}(),this.buildPlatformEnvironment(`boutique`),this.buildBarbell(20),this.collarMesh=hT(`competition`,{detail:`high`}),this.collarMesh.visible=!1,this.scene.add(this.collarMesh);let t=new yh().setFromPoints([new G,new G]),n=new vv({color:`#121518`,dashSize:.018,gapSize:.014,transparent:!0,opacity:.78});this.tetherLine=new h_(t,n),this.tetherLine.visible=!1,this.scene.add(this.tetherLine),this.targetGhost=new q(new ev(.036,.049,28),new rg({color:`#f2c12e`,side:2,transparent:!0,opacity:0})),this.targetGhost.rotation.y=Math.PI/2,this.scene.add(this.targetGhost),this.dither=new vx(this.renderer,this.scene,this.camera,{enabled:!0,mode:`color`,matrixSize:8,pixelSize:2,levels:7,contrast:1.05,brightness:.02,edgeBoost:.14,scanlines:0,invert:!1}),this.resize()}buildPlatformEnvironment(e){this.envGroup&&this.scene.remove(this.envGroup);for(let e of this.envTextures)e.dispose();this.envTextures=[];let t=aE[e];this.currentSkin=e,this.scene.background=new K(t.bg),this.scene.fog=new wp(t.fog,4.2,9.8),this.hemiLight.color.set(t.hemiSky),this.hemiLight.groundColor.set(t.hemiGround),this.hemiLight.intensity=t.hemiInt,this.keyLight.color.set(t.keyColor),this.keyLight.intensity=t.keyInt,this.rimLight.color.set(t.rimColor),this.rimLight.intensity=t.rimInt;let n=new gp,r=function(e){let t=document.createElement(`canvas`);t.width=512,t.height=512;let n=t.getContext(`2d`),r=oE(9001+e.charCodeAt(0)*31);if(e===`boutique`){let e=n.createLinearGradient(0,0,0,512);e.addColorStop(0,`#f4f0e8`),e.addColorStop(.66,`#ede9df`),e.addColorStop(1,`#ddd8cc`),n.fillStyle=e,n.fillRect(0,0,512,512),n.fillStyle=`#d0dfd7`,n.fillRect(0,408,512,104),n.fillStyle=`#335eb5`,n.fillRect(0,438,512,13),n.fillStyle=`#cf6652`,n.fillRect(0,457,512,10),n.fillStyle=`#d9b546`,n.fillRect(0,473,512,7)}else if(e===`concrete`){let e=n.createLinearGradient(0,0,0,512);e.addColorStop(0,`#dee1e0`),e.addColorStop(1,`#c2c7c7`),n.fillStyle=e,n.fillRect(0,0,512,512),n.strokeStyle=`rgba(72, 78, 84, 0.22)`,n.lineWidth=2;for(let e=128;e<512;e+=128)n.beginPath(),n.moveTo(e,0),n.lineTo(e,512),n.stroke();n.beginPath(),n.moveTo(0,286.72),n.lineTo(512,286.72),n.stroke(),n.fillStyle=`rgba(60, 66, 72, 0.28)`;for(let e=32;e<512;e+=128)for(let t of[174.08,368.64])n.beginPath(),n.arc(e,t,4,0,Math.PI*2),n.arc(e+64,t,4,0,Math.PI*2),n.fill();for(let e=0;e<400;e+=1)n.fillStyle=r()>.5?`rgba(255,255,255,0.06)`:`rgba(60,65,70,0.05)`,n.fillRect(r()*512,r()*512,14+r()*24,6+r()*14);n.fillStyle=`#4a5258`,n.fillRect(0,458,512,6)}else if(e===`garage`){n.fillStyle=`#2d3236`,n.fillRect(0,0,512,512);for(let e=0;e<16;e+=1){let t=e%2==0?0:-32;for(let i=t;i<576;i+=64){let t=Math.floor((r()-.5)*14);n.fillStyle=`rgb(${48+t}, ${52+t}, ${56+t})`,n.fillRect(i+2,e*32+2,60,28)}}n.fillStyle=`#8d362d`,n.fillRect(0,444,512,12),n.fillStyle=`#5c5850`,n.fillRect(0,462,512,4)}else{let e=n.createLinearGradient(0,0,0,512);e.addColorStop(0,`#1e3357`),e.addColorStop(.75,`#192a47`),e.addColorStop(1,`#14223a`),n.fillStyle=e,n.fillRect(0,0,512,512),n.fillStyle=`rgba(255,255,255,0.035)`;for(let e=0;e<512;e+=64)n.fillRect(e,0,28,512);n.fillStyle=`#edece6`,n.fillRect(0,414,512,98),n.fillStyle=`#c22926`,n.fillRect(0,414,512,14),n.fillStyle=`#e5be42`,n.fillRect(0,432,512,8)}let i=new v_(t);return i.colorSpace=bu,i}(e),i=function(e){let t=document.createElement(`canvas`);t.width=256,t.height=64;let n=t.getContext(`2d`);n.fillStyle=e===`garage`?`#121517`:`#182026`,n.fillRect(0,0,256,64);for(let t=0;t<2;t+=1){let r=t===1?-32:0;for(let i=r;i<280;i+=64){let r=58+(t*19+Math.abs(i))%18;n.fillStyle=e===`garage`?`rgb(${r-10}, ${r-10}, ${r-8})`:e===`comp`?`rgb(${r-12}, ${r-2}, ${r+18})`:`rgb(${r+4}, ${r+16}, ${r+22})`,n.fillRect(i+2,t*32+2,60,28),n.fillStyle=`rgba(220, 236, 240, 0.2)`,n.fillRect(i+2,t*32+2,60,4),n.fillStyle=`rgba(12, 18, 22, 0.34)`,n.fillRect(i+2,t*32+26,60,4)}}let r=new v_(t);return r.wrapS=Ts,r.wrapT=Es,r.repeat.set(9,1),r.magFilter=tc,r.minFilter=ic,r.colorSpace=bu,r}(e),a=function(e){let t=document.createElement(`canvas`);t.width=256,t.height=256;let n=t.getContext(`2d`),r=oE(20261231+e.length*17);n.fillStyle=e===`comp`?`#212a38`:e===`garage`?`#1c1f22`:`#23272b`,n.fillRect(0,0,256,256);let i=e===`comp`?[`#242e3d`,`#1f2835`,`#222c3a`,`#263040`]:e===`garage`?[`#1e2124`,`#1a1d20`,`#1d2023`,`#202327`]:[`#252a2e`,`#202428`,`#22262a`,`#272c31`];for(let e=0;e<2;e+=1)for(let t=0;t<2;t+=1)n.fillStyle=i[e*2+t],n.fillRect(t*128+2,e*128+2,124,124);let a=[`#2e3338`,`#383e44`,`#464d54`,`#555d64`],o=e===`concrete`?[`#697178`,`#7d858c`,`#5a6269`]:e===`garage`?[`#524e48`,`#686259`,`#4c545b`]:e===`comp`?[`#394e73`,`#617087`,`#8c8364`]:[`#354f7a`,`#754642`,`#827347`,`#3a5948`,`#8d949b`],s=e===`garage`?1200:1550;for(let t=0;t<s;t+=1){let t=Math.floor(r()*256),i=Math.floor(r()*256),s=r()<.88?1.2:1.9;n.fillStyle=r()<(e===`boutique`?.19:.13)?o[Math.floor(r()*o.length)]:a[Math.floor(r()*a.length)],n.fillRect(t,i,s,s)}let c=e===`comp`?.14:.09;for(let e=0;e<4;e+=1){let e=r()*256,t=r()*256,i=18+r()*26,a=n.createRadialGradient(e,t,2,e,t,i);a.addColorStop(0,`rgba(232, 236, 240, ${c})`),a.addColorStop(1,`rgba(232, 236, 240, 0)`),n.fillStyle=a,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fill()}for(let e=0;e<=2;e+=1){let t=e*128;n.fillStyle=`#0f1215`,n.fillRect(0,Math.max(0,t-2),256,3.5),n.fillRect(Math.max(0,t-2),0,3.5,256),n.fillStyle=`rgba(255, 255, 255, 0.07)`,t<256&&(n.fillRect(0,t+2,256,1.2),n.fillRect(t+2,0,1.2,256))}let l=new v_(t);return l.wrapS=Ts,l.wrapT=Ts,l.repeat.set(8,5),l.magFilter=tc,l.colorSpace=bu,l}(e),o=function(e){let t=document.createElement(`canvas`);t.width=256,t.height=128;let n=t.getContext(`2d`),r=e===`concrete`?[`#cfc5b4`,`#c5baa7`,`#d8cfbe`,`#bbb09d`,`#cbc1b0`,`#c0b5a2`]:e===`garage`?[`#7a5c3c`,`#6e5234`,`#826342`,`#664b30`,`#745738`,`#6a4e32`]:e===`comp`?[`#ddb06e`,`#d3a461`,`#e4ba7a`,`#ca9a56`,`#d8a966`,`#cea05c`]:[`#d49e5c`,`#c88e4b`,`#dcab6d`,`#bf8541`,`#d09956`,`#c58b47`];for(let t=0;t<6;t+=1){let i=t*22;n.fillStyle=r[t%r.length],n.fillRect(0,i,256,21),n.fillStyle=e===`garage`?`rgba(255, 226, 180, 0.14)`:`rgba(255, 236, 198, 0.25)`,n.fillRect(0,i+2,256,3),n.fillStyle=e===`garage`?`rgba(20, 12, 6, 0.24)`:`rgba(84, 48, 16, 0.15)`;for(let e=0;e<4;e+=1)n.fillRect(0,i+7+e*4,256,1);n.fillStyle=e===`garage`?`#3d2c1b`:`#7b4f24`,n.fillRect(0,i+22-1,256,1)}let i=new v_(t);return i.wrapS=Ts,i.wrapT=Ts,i.repeat.set(4,1.4),i.magFilter=tc,i.colorSpace=bu,i}(e);this.envTextures.push(r,i,a,o);let s=new q(new E0(14,2.5),new rg({map:r}));s.position.set(.6,1.44,-1.25),n.add(s);let c=new q(new S_(14,.24,.06),new hv({map:i}));c.position.set(.6,.12,-1.22),c.receiveShadow=!0,n.add(c);let l=new pv({color:t.rackLeft,roughness:.56,metalness:.2}),u=new pv({color:t.rackRight,roughness:.56,metalness:.2}),d=new pv({color:`#2b3238`,roughness:.42,metalness:.55}),f=new q(new S_(.085,2.2,.085),l);f.position.set(-.92,1.1,-.82),f.castShadow=!0,n.add(f);let p=new rg({color:`#15191d`});for(let e=.22;e<1.6;e+=.11){let t=new q(new w_(.011,.011,.088,8),p);t.rotation.x=Math.PI/2,t.position.set(-.92,e,-.82),n.add(t)}let m=new q(new S_(.11,.12,.14),d);m.position.set(-.92,.27,-.72),n.add(m);let h=new q(new S_(.085,2.2,.085),u);h.position.set(2.15,1.1,-.98),n.add(h);let g=new q(new w_(.022,.022,.22,12),d);g.rotation.z=Math.PI/2,g.position.set(2.04,.44,-.98),n.add(g);let _=new q(new E0(14,7),new pv({map:a,roughness:.92,metalness:.02}));_.rotation.x=-Math.PI/2,_.position.set(.6,0,1.35),_.receiveShadow=!0,n.add(_);let v=new q(new S_(1.55,.012,.96),new pv({map:o,roughness:.6,metalness:.04}));v.position.set(-.08,.004,-.58),v.receiveShadow=!0,n.add(v);let y=new pv({color:t.rail,roughness:.46,metalness:.48}),b=new q(new S_(1.62,.016,.036),y);b.position.set(-.08,.006,-.09),b.receiveShadow=!0,n.add(b);let x=new q(new S_(.038,.016,1),y);x.position.set(.71,.006,-.58),x.receiveShadow=!0,n.add(x);let S=new q(new S_(.11,.02,.11),y);S.position.set(.675,.008,-.115),n.add(S);let C=new rg({color:`#cfd8df`});for(let[e,t]of[[.65,-.095],[.695,-.135]]){let r=new q(new w_(.008,.008,.024,6),C);r.position.set(e,.011,t),n.add(r)}let w=new q(new E0(3.8,.024),new rg({color:t.laneLine}));w.rotation.x=-Math.PI/2,w.position.set(1.5,.003,-.09),n.add(w),this.envGroup=n,this.scene.add(n)}buildBarbell(e){this.barKg=e,this.barbellGroup&&this.scene.remove(this.barbellGroup);let t=ys(e),n=new gp,r=hs,i=new rg({map:this.shaftKnurlTex}),a=new rg({map:this.hubTex}),o=new rg({map:this.sleeveRibTex}),s=new rg({color:`#c98b3b`}),c=new rg({color:`#1b2025`}),l=new rg({map:function(e){let t=document.createElement(`canvas`);t.width=128,t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#aeb8c0`,n.fillRect(0,0,128,128),n.strokeStyle=`#3b434a`,n.lineWidth=8,n.beginPath(),n.arc(64,64,58,0,Math.PI*2),n.stroke(),n.fillStyle=e===20?`#1e5fe8`:`#eab308`,n.beginPath(),n.arc(64,64,48,0,Math.PI*2),n.fill(),n.strokeStyle=`#181d22`,n.lineWidth=5,n.beginPath(),n.arc(64,64,34,0,Math.PI*2),n.stroke(),n.fillStyle=`#dfe5ea`,n.beginPath(),n.arc(64,64,31,0,Math.PI*2),n.fill(),n.fillStyle=`#14171a`,n.font=`900 28px "Big Shoulders Display", system-ui, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(String(e),64,65);let r=new v_(t);return r.colorSpace=bu,r}(e)}),u=new q(new w_(t.shaftRadius,t.shaftRadius,1.31,24),i);u.rotation.z=Math.PI/2,u.position.set(0,r,0),u.castShadow=!0,n.add(u);for(let e of[-.405,.405]){let i=new q(new w_(t.shaftRadius+6e-4,t.shaftRadius+6e-4,.012,24),a);i.rotation.z=Math.PI/2,i.position.set(e,r,0),n.add(i)}for(let i of[1,-1]){let u=i*.655,d=new q(new w_(.023,.023,.008,28),s);d.rotation.z=Math.PI/2,d.position.set(u-i*.004,r,0),n.add(d);let f=new T0([new W(.014,-.016),new W(.036,-.016),new W(.042,-.011),new W(.042,.012),new W(.038,.016),new W(.025,.016)],32);f.rotateZ(Math.PI/2);let p=new q(f,a);p.position.set(u+i*.014,r,0),p.castShadow=!0,n.add(p);let m=new q(new w_(.0262,.0262,.005,28),c);m.rotation.z=Math.PI/2,m.position.set(i*(t.sleeveStart+.002),r,0),n.add(m);let h=new q(new w_(t.sleeveRadius,t.sleeveRadius,t.sleeveLen,32),o);h.rotation.z=Math.PI/2,h.position.set(i*(t.sleeveStart+t.sleeveLen/2),r,0),h.castShadow=!0,h.receiveShadow=!0,n.add(h);let g=e===20?`#1e5fe8`:`#eab308`,_=new q(new w_(t.sleeveRadius+9e-4,t.sleeveRadius+9e-4,.016,32),new rg({color:g}));_.rotation.z=Math.PI/2,_.position.set(i*(t.sleeveStart+.026),r,0),n.add(_);let v=i*t.sleeveEnd,y=new q(new nv(.0228,.0028,10,28),a);y.rotation.y=Math.PI/2,y.position.set(v,r,0),n.add(y);let b=new q(new C_(.023,28),l);b.rotation.y=i===1?Math.PI/2:-Math.PI/2,b.position.set(v+i*8e-4,r,0),n.add(b)}this.barbellGroup=n,this.scene.add(this.barbellGroup)}createPlateVisual(e){let t=new gp,n=P[e],r=bs[e],i=xs[e],a=r.thickness/2;this.stampTextures.has(e)||this.stampTextures.set(e,function(e){let t=P[e],n={25:`#e52d24`,20:`#1e5fe8`,15:`#f0b91e`,10:`#1fa356`,5:`#f3f2ec`,2.5:`#c61e2b`,1.25:`#b8c3cc`},r={25:`#9d1812`,20:`#123c9d`,15:`#b5840b`,10:`#126b37`,5:`#b6bcb8`,2.5:`#7c1018`,1.25:`#6d7882`},i=n[e],a=r[e],o=e===15||e===5||e===1.25?`#15181c`:`#f7f4ea`,s=document.createElement(`canvas`);s.width=256,s.height=256;let c=s.getContext(`2d`);c.clearRect(0,0,256,256),c.fillStyle=i,c.beginPath(),c.arc(128,128,126.72,0,Math.PI*2),c.fill(),c.strokeStyle=a,c.lineWidth=9,c.beginPath(),c.arc(128,128,122.368,0,Math.PI*2),c.stroke(),c.strokeStyle=`rgba(255,255,255,0.22)`,c.lineWidth=3,c.beginPath(),c.arc(128,128,112.64,0,Math.PI*2),c.stroke();let l=t.hubRatio*.5;c.strokeStyle=a,c.lineWidth=5,c.beginPath(),c.arc(128,128,256*l+3,0,Math.PI*2),c.stroke(),c.save(),c.globalCompositeOperation=`destination-out`,c.beginPath(),c.arc(128,128,256*l,0,Math.PI*2),c.fill(),c.restore(),c.fillStyle=o,c.textAlign=`center`,c.textBaseline=`middle`,c.font=t.label.length>=4?`900 50px "Big Shoulders Display", "DIN Alternate", system-ui, sans-serif`:`900 68px "Big Shoulders Display", "DIN Alternate", system-ui, sans-serif`;let u=256*(t.isBumper?.35:.33);c.fillText(t.label,128,128-u),c.save(),c.translate(128,128+u),c.rotate(Math.PI),c.fillText(t.label,0,0),c.restore(),(t.isBumper||e===5)&&(c.font=`900 32px "Big Shoulders Display", "DIN Alternate", system-ui, sans-serif`,c.save(),c.translate(128-u,128),c.rotate(-Math.PI/2),c.fillText(`KG`,0,0),c.restore(),c.save(),c.translate(128+u,128),c.rotate(Math.PI/2),c.fillText(`KG`,0,0),c.restore());let d=new v_(s);return d.colorSpace=bu,d.anisotropy=4,d}(e));let o=this.stampTextures.get(e);if(e>=2.5){let a=e>=5&&n.isBumper?`bumper`:`change`,o=Cw([e],[new hf],{material:a,units:`kg`,detail:`high`,numbers:!1});o.rotation.y=Math.PI/2;let s=i/r.radius;o.scale.set(s,s,1),o.traverse(e=>{(e instanceof q||e instanceof Tg)&&(e.castShadow=!0,e.receiveShadow=!0)}),t.add(o)}else{let e=new T0([new W(r.boreRadius-.009,-a),new W(i-.004,-a),new W(i,-a+.003),new W(i,a-.003),new W(i-.004,a),new W(r.boreRadius-.009,a)],36);e.rotateZ(Math.PI/2);let n=new q(e,new pv({color:`#b8c3cc`,roughness:.28,metalness:.72}));n.castShadow=!0,n.receiveShadow=!0,t.add(n)}let s=new ev(.027,i*.985,44),c=new pv({map:o,transparent:!0,roughness:n.isBumper?.56:.36,metalness:e===1.25?.42:.04,depthWrite:!0}),l=new q(s,c);l.rotation.y=Math.PI/2,l.position.x=a+.0032,t.add(l);let u=new q(s,c);if(u.rotation.y=-Math.PI/2,u.position.x=-a-.0032,t.add(u),n.isBumper){let e=new ev(.027,i*n.hubRatio*1.01,40),r=new rg({map:this.hubTex,side:2}),o=new q(e,r);o.rotation.y=Math.PI/2,o.position.x=a+.0044,t.add(o);let s=new q(e,r);s.rotation.y=-Math.PI/2,s.position.x=-a-.0044,t.add(s)}let d=new q(new w_(i+.0014,i+.0014,r.thickness*.94,44,1,!0),new pv({color:{25:`#e52d24`,20:`#1e5fe8`,15:`#f0b91e`,10:`#1fa356`,5:`#f3f2ec`,2.5:`#c61e2b`,1.25:`#b8c3cc`}[e],roughness:.46,metalness:e===1.25?.55:.04,side:2}));return d.rotation.z=Math.PI/2,t.add(d),t.userData.plateKg=e,t}syncPhysics(e,t){this.barWhipVel+=(-160*this.barWhipY-14*this.barWhipVel)*t,this.barWhipY+=this.barWhipVel*t,this.barbellGroup.position.y=this.barWhipY,this.shakeAmp=Math.max(0,this.shakeAmp-t*.045);let n=(Math.random()-.5)*this.shakeAmp,r=(Math.random()-.5)*this.shakeAmp;this.camera.position.set(this.baseCamPos.x+n,this.baseCamPos.y+r,this.baseCamPos.z),this.camera.lookAt(this.baseCamLook);let i=new Set;for(let t of e.plates){i.add(t.id);let e=this.plateMeshes.get(t.id);e||(e=this.createPlateVisual(t.kg),e.userData.plateId=t.id,this.scene.add(e),this.plateMeshes.set(t.id,e));let n=t.body.position,r=t.body.quaternion;e.position.set(n.x,n.y+(t.onSleeve?this.barWhipY:0),n.z),e.quaternion.set(r.x,r.y,r.z,r.w)}for(let[e,t]of this.plateMeshes.entries())i.has(e)||(this.scene.remove(t),this.plateMeshes.delete(e));let a=e.getOutermostLoaded();e.collarLocked&&a?(this.collarMesh.visible=!0,this.collarMesh.position.set(a.body.position.x+a.thickness/2+.025,hs+this.barWhipY,0),this.collarMesh.rotation.z=Math.PI/2):this.collarMesh.visible=!1;let o=ys(e.barKg);if(this.targetGhost.position.set(o.sleeveEnd+.008,hs+this.barWhipY,0),e.grab){let t=e.plates.find(t=>t.id===e.grab.plateId);if(t){let n=this.tetherLine.geometry.attributes.position;n.setXYZ(0,e.grab.targetX,e.grab.targetY,e.grab.targetZ+.04),n.setXYZ(1,t.body.position.x,t.body.position.y,t.body.position.z+.04),n.needsUpdate=!0,this.tetherLine.computeLineDistances(),this.tetherLine.visible=!0;let r=Math.hypot(t.body.position.x-o.sleeveEnd,t.body.position.y-hs),i=this.targetGhost.material;i.opacity=r<.36?Math.min(.92,(.36-r)*3.2):.1}}else this.tetherLine.visible=!1,this.targetGhost.material.opacity=0;for(let e=this.chalkPool.length-1;e>=0;--e){let n=this.chalkPool[e];if(n.life+=t,n.life>=n.maxLife){this.scene.remove(n.mesh),this.chalkPool.splice(e,1);continue}n.vy-=1.8*t,n.mesh.position.x+=n.vx*t,n.mesh.position.y+=n.vy*t,n.mesh.position.z+=n.vz*t;let r=1-n.life/n.maxLife;n.mesh.scale.setScalar(r*1.15)}}triggerImpactFx(e,t,n,r,i){let a=P[i].mass,o=Math.min(1,r/3.2)*(.35+a*.65);this.shakeAmp=Math.max(this.shakeAmp,o*.015),t>.14&&(this.barWhipVel-=o*.42);let s=Math.min(10,Math.round(3+o*7));for(let r=0;r<s;r+=1){let r=new q(this.chalkGeo,this.chalkMat);r.position.set(e+(Math.random()-.5)*.04,t+(Math.random()-.5)*.08,n+.04),this.scene.add(r),this.chalkPool.push({mesh:r,vx:(Math.random()-.35)*.7,vy:.25+Math.random()*.55,vz:(Math.random()-.5)*.45,life:0,maxLife:.35+Math.random()*.35})}}setDitherEnabled(e){this.setArtStyle(e?`bayer-8`:`clean`)}setSkin(e){this.currentSkin!==e&&this.buildPlatformEnvironment(e)}getSkin(){return this.currentSkin}setCameraPreset(e){this.currentCamera=e,this.applyCameraFraming()}getCameraPreset(){return this.currentCamera}setArtStyle(e){this.currentStyle=e;let t=this.dither.settings;e===`clean`?t.enabled=!1:(e===`bayer-4`?(t.enabled=!0,t.mode=`color`,t.matrixSize=4,t.pixelSize=3,t.levels=4,t.contrast=1.14,t.brightness=.02,t.edgeBoost=.22):e===`ink-1bit`?(t.enabled=!0,this.dither.setPalette(`obra-dinn`),t.mode=`1bit`,t.matrixSize=8,t.pixelSize=2,t.contrast=1.12,t.brightness=.04,t.edgeBoost=.25):(t.enabled=!0,t.mode=`color`,t.matrixSize=8,t.pixelSize=2,t.levels=7,t.contrast=1.05,t.brightness=.02,t.edgeBoost=.14),t.scanlines=0,t.invert=!1)}getArtStyle(){return this.currentStyle}applyCameraFraming(){let e=Math.max(1,this.container.clientWidth)/Math.max(1,this.container.clientHeight)<.82;this.currentCamera===`side`?e?(this.baseCamPos.set(1.78,.36,.86),this.baseCamLook.set(.9,.25,0),this.camera.fov=40):(this.baseCamPos.set(1.78,.35,.56),this.baseCamLook.set(.9,.28,0),this.camera.fov=34):this.currentCamera===`front`?e?(this.baseCamPos.set(.76,.52,2.25),this.baseCamLook.set(.58,.25,-.04),this.camera.fov=44):(this.baseCamPos.set(.55,.46,1.72),this.baseCamLook.set(.48,.31,-.04),this.camera.fov=36):this.currentCamera===`top`?e?(this.baseCamPos.set(1.06,1.75,1.38),this.baseCamLook.set(.72,.14,-.04),this.camera.fov=42):(this.baseCamPos.set(1.04,1.56,.96),this.baseCamLook.set(.68,.2,-.04),this.camera.fov=36):e?(this.baseCamPos.set(1.68,.56,1.62),this.baseCamLook.set(.82,.23,-.04),this.camera.fov=41):(this.baseCamPos.set(1.66,.54,1.04),this.baseCamLook.set(.86,.3,-.04),this.camera.fov=33),this.camera.position.copy(this.baseCamPos),this.camera.lookAt(this.baseCamLook),this.camera.updateProjectionMatrix()}screenToBarPlane(e,t){let n=this.renderer.domElement.getBoundingClientRect();this.ndc.x=(e-n.left)/n.width*2-1,this.ndc.y=-((t-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.ndc,this.camera);let r=new G;return this.raycaster.ray.intersectPlane(this.dragPlane,r),r}pickPlateId(e,t,n){let r=this.renderer.domElement.getBoundingClientRect();this.ndc.x=(e-r.left)/r.width*2-1,this.ndc.y=-((t-r.top)/r.height)*2+1,this.raycaster.setFromCamera(this.ndc,this.camera);let i=[];for(let e of n){let t=this.plateMeshes.get(e.id);t&&i.push(t)}let a=this.raycaster.intersectObjects(i,!0);for(let e of a){let t=e.object;for(;t;){if(typeof t.userData.plateId==`number`)return t.userData.plateId;t=t.parent}}return null}resize(){let e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight);this.renderer.setSize(e,t,!1),this.dither.setSize(e,t),this.camera.aspect=e/t,this.applyCameraFraming()}render(){this.dither.render()}getBarKg(){return this.barKg}getSleeveStartX(){return gs}dispose(){this.dither.dispose(),this.envHandle.dispose(),this.hubTex.dispose(),this.sleeveRibTex.dispose(),this.shaftKnurlTex.dispose();for(let e of this.envTextures)e.dispose();for(let e of this.stampTextures.values())e.dispose();this.renderer.dispose(),this.renderer.domElement.remove()}};function cE(...e){return lE.play(...e)}var lE={volume:.3,sampleRate:44100,audioContext:new AudioContext,play:function(...e){return this.playSamples([this.buildSamples(...e)])},playSamples:function(e,t=1,n=1,r=0,i=!1){let a=e.length,o=e[0].length,s=this.audioContext.createBuffer(a,o,this.sampleRate),c=this.audioContext.createBufferSource();e.forEach((e,t)=>s.getChannelData(t).set(e)),c.buffer=s,c.playbackRate.value=n,c.loop=i;let l=this.audioContext.createGain();l.gain.value=this.volume*t,l.connect(this.audioContext.destination),c.gainNode=l;let u=new StereoPannerNode(this.audioContext,{pan:r});return c.connect(u).connect(l),c.start(),c},buildSamples:function(e=1,t=.05,n=220,r=0,i=0,a=.1,o=0,s=1,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=1,v=0,y=0,b=0){let x=this.sampleRate,S=Math.PI*2,C=Math.abs,w=e=>e<0?-1:1,T=c*=500*S/x/x,E=n*=(1+t*2*Math.random()-t)*S/x,D=0,O=0,k=0,A=1,j,M,N=0,P=0,F=0,I=1,ee,L=S*C(b)*2/x,te=Math.cos(L),ne=Math.sin(L)/2/2,re=1+ne,R=-2*te/re,ie=(1-ne)/re,ae=(1+w(b)*te)/2/re,oe=-(w(b)+te)/re,se=0,ce=0,le=0,ue=0;for(r=r*x||9,v*=x,i*=x,a*=x,g*=x,l*=500*S/x**3,m*=S/x,u*=S/x,d*=x,f=f*x|0,j=r+v+i+a+g|0,M=new Float32Array(j>0?j:0);P<j;M[P++]=F*e)++k%(h*100|0)||(F=o?o>1?o>2?o>3?o>4?N/S%1<s/2?1:-1:Math.sin(N**3):Math.max(Math.min(Math.tan(N),1),-1):1-(2*N/S%2+2)%2:1-4*C(Math.round(N/S)-N/S):Math.sin(N),F=(f?1-y+y*Math.sin(S*P/f):1)*(o>4?F:w(F)*C(F)**s)*(P<r?P/r:P<r+v?1-(P-r)/v*(1-_):P<r+v+i?_:P<j-g?(j-P-g)/a*_:0),F=g?F/2+(g>P?0:(P<j-g?1:(j-P)/g)*M[P-g|0]/2/e):F,b&&(F=ue=ae*se+oe*(se=ce)+ae*(ce=F)-ie*le-R*(le=ue))),ee=(n+=c+=l)*Math.cos(m*D++),N+=ee+ee*p*((I=I*48271%0x7fffffff)/2**30-1),A&&++A>d&&(n+=u,E+=u,A=0),f&&!(++O%f)&&(n=E,c=T,A||=1);return M},getNote:function(e=0,t=440){return t*2**(e/12)}},uE={bing1:`./audio/bing1.wav`,bong1:`./audio/bong1.wav`,clink1:`./audio/clink1_0.wav`,clink2:`./audio/clink2.wav`,clink3:`./audio/clink3.wav`,thud2:`./audio/thud2.wav`,thud3:`./audio/thud3.wav`},dE=class{ctx=null;buffers=new Map;loading=!1;muted=!1;constructor(){try{this.muted=localStorage.getItem(`iron-load:muted`)===`1`}catch{this.muted=!1}}unlock(){let e=navigator;if(e.audioSession)try{e.audioSession.type=`playback`}catch{}if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,lE.audioContext=this.ctx}this.ctx.state===`suspended`&&this.ctx.resume(),this.loading||this.preloadSamples()}setMuted(e){this.muted=e;try{localStorage.setItem(`iron-load:muted`,e?`1`:`0`)}catch{}}async preloadSamples(){this.ctx&&(this.loading=!0,await Promise.all(Object.entries(uE).map(async([e,t])=>{try{let n=await fetch(t);if(!n.ok)return;let r=await n.arrayBuffer(),i=await this.ctx.decodeAudioData(r);this.buffers.set(e,i)}catch{}})))}playSample(e,t=.5,n=1){if(this.muted||!this.ctx||this.ctx.state!==`running`)return!1;let r=this.buffers.get(e);if(!r)return!1;let i=this.ctx.createBufferSource(),a=this.ctx.createGain();return i.buffer=r,i.playbackRate.value=Math.max(.4,Math.min(2.2,n)),a.gain.value=Math.max(0,Math.min(1,t)),i.connect(a),a.connect(this.ctx.destination),i.start(),!0}synth(e){if(!this.muted&&this.ctx&&this.ctx.state===`running`)try{cE(...e)}catch{}}playImpact(e,t,n){if(this.muted)return;let r=P[e].mass,i=Math.max(.18,Math.min(1,t/3.2)),a=.94+Math.random()*.12;if(n===`floor`){let e=r>=.55?`thud2`:`thud3`;this.playSample(e,i*(.42+r*.42),(1.28-r*.52)*a)||this.synth([i*.6,.05,95-r*35,.002,.04,.14,0,1.8,-4,,,,,.35]),r<=.38&&this.playSample(`clink2`,i*.28,(1.15-r*.4)*a);return}if(n===`collar`||n===`plate`){let e=r>=.7?`bong1`:r>=.4?`bing1`:`clink1`,t=(1.36-r*.64)*a,n=this.playSample(e,i*.62,t);r>=.5&&this.playSample(`thud2`,i*.38,(1.1-r*.35)*a),n||this.synth([i*.7,.04,420-r*260,.001,.05,.18,2,1.4,,,90,.02]);return}let o=r<=.3?`clink3`:r<=.6?`clink2`:`clink1`;this.playSample(o,i*.38,(1.3-r*.45)*a)||this.synth([i*.3,.06,980-r*420,.001,.01,.06])}playThread(){this.muted||this.synth([.16,.04,580,.002,.03,.08,0,1.1,6])}playGrab(e){let t=P[e].mass;this.playSample(t>=.5?`thud3`:`clink3`,.18,1.25-t*.45)}playRulerTick(){this.synth([.08,.02,1150,.001,.008,.018])}playBarSwitch(){this.playSample(`bing1`,.45,.85)||this.synth([.3,.03,310,.002,.06,.25,1,1.2])}playCollarLock(){this.playSample(`clink1`,.5,.92),this.synth([.32,.02,523.25,.004,.05,.22,0,1.1,,,130.8,.04])}playBadgeUnlock(){this.synth([.28,.01,659.25,.005,.08,.32,0,1.2,,,165,.07,.08])}};function fE(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function Z(e,t,n){return e<t?t:e>n?n:e}function Q(e,t,n){return e+(t-e)*n}function pE(e,t,n){let r=Z((n-e)/(t-e),0,1);return r*r*(3-2*r)}function mE(e){let t=e.replace(`#`,``),n=t.length===3?t[0]+t[0]+t[1]+t[1]+t[2]+t[2]:t,r=parseInt(n,16);return[r>>16&255,r>>8&255,r&255]}function hE(e,t,n){let r=e=>Z(Math.round(e),0,255).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function gE(e,t){let[n,r,i]=mE(e);if(t>=0)return hE(n+(255-n)*t,r+(255-r)*t,i+(255-i)*t);let a=1+t;return hE(n*a,r*a,i*a)}var _E=`#f6f5ee.#d9dde4.#8d95a3.#49505e.#151821.#0f2f7a.#1652cc.#2574e8.#0ea5e9.#5cc8ff.#0b5d36.#148249.#5cc41b.#9be21c.#d9f94d.#d91c48.#f44b81.#ff8bb5.#ffd6e6.#ea580c.#f97316.#facc15.#fef08a.#4c1d95.#7c3aed.#7c4627.#b67443.#f3e5c8`.split(`.`).map(e=>{let[t,n,r]=mE(e);return[t,n,r,e]});function vE(e,t,n){let r=_E[0][3],i=1e18;for(let a=0;a<_E.length;a++){let o=_E[a],s=e-o[0],c=t-o[1],l=n-o[2],u=.299*s*s+.587*c*c+.114*l*l;u<i&&(i=u,r=o[3])}return r}function yE(e,t,n){let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,0x55fdc781);return r=(r^r>>>13)>>>0,(((r=Math.imul(r,0x4bf19f61)>>>0)^r>>>16)>>>0)/4294967296}function bE(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*a*(a*(a*6-15)+10),c=o*o*o*(o*(o*6-15)+10),l=yE(r,i,n),u=yE(r+1,i,n),d=yE(r,i+1,n),f=yE(r+1,i+1,n);return Q(Q(l,u,s),Q(d,f,s),c)}function xE(e,t,n,r=4){let i=0,a=.5,o=1,s=0;for(let c=0;c<r;c++)i+=a*bE(e*o,t*o,n+c*97),s+=a,o*=2.03,a*=.5;return i/s}function SE(e,t,n,r=4){let i=0,a=.5,o=1,s=0;for(let c=0;c<r;c++){let r=bE(e*o,t*o,n+c*131),l=1-Math.abs(2*r-1);i+=a*l*l,s+=a,o*=2.07,a*=.5}return i/s}var CE=1e9;function wE(e,t,n,r,i){let a=0;r[0]=0,i[0]=-1e15,i[1]=1e15;for(let n=1;n<t;n++){let t=r[a],o=(e[n]+n*n-(e[t]+t*t))/(2*(n-t));for(;o<=i[a];)a--,t=r[a],o=(e[n]+n*n-(e[t]+t*t))/(2*(n-t));a++,r[a]=n,i[a]=o,i[a+1]=1e15}a=0;for(let o=0;o<t;o++){for(;i[a+1]<o;)a++;let t=o-r[a];n[o]=t*t+e[r[a]]}}function TE(e,t,n){let r=t*n,i=new Float32Array(r);for(let t=0;t<r;t++)i[t]=e[t]?0:CE;let a=Math.max(t,n),o=new Float32Array(a),s=new Float32Array(a),c=new Int32Array(a),l=new Float32Array(a+1);for(let e=0;e<n;e++){let n=e*t;for(let e=0;e<t;e++)o[e]=i[n+e];wE(o,t,s,c,l);for(let e=0;e<t;e++)i[n+e]=s[e]}for(let e=0;e<t;e++){for(let r=0;r<n;r++)o[r]=i[r*t+e];wE(o,n,s,c,l);for(let r=0;r<n;r++){let n=s[r];i[r*t+e]=n>=CE*.5?a:Math.sqrt(n)}}return i}var EE=[[],[[3,2]],[[2,1]],[[3,1]],[[1,0]],[[3,0],[1,2]],[[2,0]],[[3,0]],[[0,3]],[[0,2]],[[0,1],[2,3]],[[0,1]],[[1,3]],[[1,2]],[[2,3]],[]];function eD(e,t,n,r,i){let a=[],o=(e,t)=>{let n=t-e;return Math.abs(n)<1e-6?.5:Z((r-e)/n,.001,.999)};for(let i=0;i<n-1;i++){let n=i*t,s=(i+1)*t;for(let c=0;c<t-1;c++){let t=e[n+c],l=e[n+c+1],u=e[s+c+1],d=e[s+c],f=EE[(t>=r?8:0)|(l>=r?4:0)|(u>=r?2:0)|d>=r];if(f.length!==0)for(let e=0;e<f.length;e++){let[n,r]=f[e],s=e=>e===0?[c+o(t,l),i]:e===1?[c+1,i+o(l,u)]:e===2?[c+o(d,u),i+1]:[c,i+o(t,d)],[p,m]=s(n),[h,g]=s(r);Math.hypot(h-p,g-m)>1e-4&&a.push([p,m,h,g])}}}if(a.length===0)return[];let s=(e,t)=>`${Math.round(e*32)},${Math.round(t*32)}`,c=new Map,l=(e,t)=>{let n=c.get(e);n?n.push(t):c.set(e,[t])};for(let e=0;e<a.length;e++){let t=a[e];l(s(t[0],t[1]),e),l(s(t[2],t[3]),e)}let u=new Uint8Array(a.length),d=[];for(let e=0;e<a.length;e++){if(u[e])continue;u[e]=1;let t=[[a[e][0],a[e][1]],[a[e][2],a[e][3]]],n=0;for(;n++<a.length+4;){let e=t[t.length-1],n=c.get(s(e[0],e[1]));if(!n)break;let r=-1;for(let e=0;e<n.length;e++)if(!u[n[e]]){r=n[e];break}if(r===-1)break;u[r]=1;let i=a[r],o=Math.hypot(i[0]-e[0],i[1]-e[1]),l=Math.hypot(i[2]-e[0],i[3]-e[1]);t.push(o<=l?[i[2],i[3]]:[i[0],i[1]])}for(n=0;n++<a.length+4;){let e=t[0],n=c.get(s(e[0],e[1]));if(!n)break;let r=-1;for(let e=0;e<n.length;e++)if(!u[n[e]]){r=n[e];break}if(r===-1)break;u[r]=1;let i=a[r],o=Math.hypot(i[0]-e[0],i[1]-e[1]),l=Math.hypot(i[2]-e[0],i[3]-e[1]);t.unshift(o<=l?[i[2],i[3]]:[i[0],i[1]])}if(t.length<4)continue;let r=t[0],i=t[t.length-1],o=Math.hypot(r[0]-i[0],r[1]-i[1])<1.8;o&&t.pop(),d.push({pts:t,closed:o})}let f=(r,i)=>{let a=Z(Math.round(r),0,t-1);return e[Z(Math.round(i),0,n-1)*t+a]},p=[];for(let e of d){let t=e.pts,n=e.closed;for(let e=0;e<3;e++){let e=Array(t.length);for(let r=0;r<t.length;r++){if(!n&&(r===0||r===t.length-1)){e[r]=t[r];continue}let i=t[(r-1+t.length)%t.length],a=t[r],o=t[(r+1)%t.length];e[r]=[.25*i[0]+.5*a[0]+.25*o[0],.25*i[1]+.5*a[1]+.25*o[1]]}t=e}let r=n?t.length:t.length-1,a=new Float32Array(r+1),o=0;for(let e=0;e<r;e++){let n=t[e],r=t[(e+1)%t.length];o+=Math.hypot(r[0]-n[0],r[1]-n[1]),a[e+1]=o}if(o<i*1.5)continue;let s=Math.max(3,Math.round(o/i)),c=o/s,l=[],u=0;for(let e=0;e<(n?s:s+1);e++){let n=Math.min(e*c,o);for(;u<r-1&&a[u+1]<n;)u++;let i=a[u],s=a[u+1],d=s>i+1e-6?(n-i)/(s-i):0,f=t[u],p=t[(u+1)%t.length];l.push([Q(f[0],p[0],d),Q(f[1],p[1],d),n])}let d=[],m=l.length;for(let e=0;e<m;e++){let t=l[(e-1+m)%m],r=l[e],i=l[(e+1)%m],a=n||e>0&&e<m-1?i[0]-t[0]:e===0?i[0]-r[0]:r[0]-t[0],o=n||e>0&&e<m-1?i[1]-t[1]:e===0?i[1]-r[1]:r[1]-t[1],s=Math.hypot(a,o)||1,c=a/s,u=o/s,p=-u,h=c;f(r[0]+p*1.8,r[1]+h*1.8)<f(r[0]-p*1.8,r[1]-h*1.8)&&(p=-p,h=-h);let g=r[0]-t[0],_=r[1]-t[1],v=i[0]-r[0],y=i[1]-r[1],b=Math.hypot(g,_)||1,x=Math.hypot(v,y)||1,S=(g*y-_*v)/(b*x);d.push({x:r[0],y:r[1],tx:c,ty:u,nx:p,ny:h,s:r[2],curvature:Z(S*2.5,-1,1)})}p.push({pts:d,closed:n,length:o})}return p}function tD(e,t,n){let r=1-.88*Math.exp(-(((t-.06)/.2)**2)),i=.085*r,a=.098*r,o=.125*r;if(t<-.15){let e=pE(-.15,-.78,t)*.24;i+=e*.92,a+=e*.98,o+=e*1.08}if(n>-.1){let r=pE(-.88,-.68,e)*(1-pE(.06,.26,e)),s=pE(-.92,-.74,t)*(1-pE(-.24,-.06,t)),c=pE(-.08,.24,n),l=r*s*c*1.48;i+=l*1.02,a+=+l,o+=l*.97}if(n>-.2){let r=pE(.34,.48,e)*(1-pE(.76,.9,e)),s=pE(-.78,-.6,t)*(1-pE(.04,.22,t)),c=pE(-.18,.16,n),l=r*s*c*1.24;i+=l*.88,a+=l*.96,o+=l*1.08}if(t>.34){let n=pE(.34,.62,t)*(1-pE(.84,.98,t))*.56,r=1-.35*e*e;i+=n*r*.84,a+=n*r*.88,o+=n*r*.96}let s=(e+.32)*(e+.32)+(t+.54)*(t+.54)+(n-.78)*(n-.78),c=Math.exp(-s*18)*.65;return i+=c,a+=c,o+=c*.98,[i,a,o]}function nD(e,t,n){let r=pE(.58,.96,n),i=.84-.24*t-.14*e,a=r*i*.98,o=r*i*1,s=r*i*1.05,c=1-.82*(pE(.1,.35,n)*(1-pE(.52,.84,n)))*Math.exp(-(((t-.04)/.34)**2));a=Math.max(.055,a*c+.11*(1-r)*c),o=Math.max(.062,o*c+.125*(1-r)*c),s=Math.max(.078,s*c+.15*(1-r)*c);let l=pE(-.92,-.62,e)*(1-pE(.18,.42,e)),u=pE(-.96,-.72,t)*(1-pE(-.18,.05,t)),d=pE(-.15,.32,n),f=l*u*d*1.55;a+=f*1.02,o+=f*1.01,s+=f*.99;let p=pE(.32,.5,e)*(1-pE(.84,.98,e)),m=pE(-.84,-.58,t)*(1-pE(.12,.34,t)),h=pE(-.22,.22,n),g=p*m*h*1.28;if(a+=g*.9,o+=g*.97,s+=g*1.08,t>.26){let n=pE(.26,.58,t)*(1-pE(.88,1,t))*.84,r=1-.28*e*e;a+=n*r*.88,o+=n*r*.92,s+=n*r*1}let _=(e+.28)*(e+.28)+(t+.46)*(t+.46)+(n-.84)*(n-.84),v=Math.exp(-_*16)*.55;return a+=v,o+=v,s+=v*.98,[a,o,s]}function rD(e,t,n){let r=(e-n).toFixed(2),i=(e+n).toFixed(2),a=t.toFixed(2),o=n.toFixed(2);return`M${r} ${a} A${o} ${o} 0 1 0 ${i} ${a} A${o} ${o} 0 1 0 ${r} ${a} Z`}function iD(e,t,n,r){let i=(e-n).toFixed(2),a=(e+n).toFixed(2),o=t.toFixed(2);return`M${i} ${o} A${n.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${a} ${o} A${n.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${i} ${o} Z`}function aD(e,t,n,r,i){let a=Math.min(i,n/2,r/2);return`M${(e+a).toFixed(2)} ${t.toFixed(2)} H${(e+n-a).toFixed(2)} Q${(e+n).toFixed(2)} ${t.toFixed(2)} ${(e+n).toFixed(2)} ${(t+a).toFixed(2)} V${(t+r-a).toFixed(2)} Q${(e+n).toFixed(2)} ${(t+r).toFixed(2)} ${(e+n-a).toFixed(2)} ${(t+r).toFixed(2)} H${(e+a).toFixed(2)} Q${e.toFixed(2)} ${(t+r).toFixed(2)} ${e.toFixed(2)} ${(t+r-a).toFixed(2)} V${(t+a).toFixed(2)} Q${e.toFixed(2)} ${t.toFixed(2)} ${(e+a).toFixed(2)} ${t.toFixed(2)} Z`}function oD(e,t,n,r,i,a=-90){let o=[],s=a*Math.PI/180;for(let a=0;a<i*2;a++){let c=a%2==0?n:r,l=s+a*Math.PI/i,u=e+Math.cos(l)*c,d=t+Math.sin(l)*c;o.push(`${a===0?`M`:`L`}${u.toFixed(2)} ${d.toFixed(2)}`)}return o.join(` `)+` Z`}function sD(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}function cD(e,t,n,r,i){if(!i){e.fillText(t,n,r);return}let a=n;for(let n=0;n<t.length;n++){let o=t[n];e.fillText(o,a,r),a+=e.measureText(o).width+i}}function lD(e,t,n){let r=(t.tx??0)*n,i=(t.ty??0)*n,a=(t.pivotX??0)*n,o=(t.pivotY??0)*n,s=(t.rotateDeg??0)*Math.PI/180,c=t.scale??1;e.translate(r+a,i+o),s!==0&&e.rotate(s),c!==1&&e.scale(c,c),e.translate(-a,-o),e.scale(n,n)}function uD(e,t,n,r){let i=(n.tx??0)*r,a=(n.ty??0)*r,o=(n.pivotX??0)*r,s=(n.pivotY??0)*r,c=e-(i+o),l=t-(a+s),u=-((n.rotateDeg??0)*Math.PI)/180,d=Math.cos(u),f=Math.sin(u),p=n.scale??1,m=(c*d-l*f)/p,h=(c*f+l*d)/p;return[(m+o)/r,(h+s)/r]}function dD(e,t,n,r,i){let a=Math.round(t*r),o=Math.round(n*r),s=Math.max(1,Math.ceil(t*.5)),c=Math.max(1,Math.ceil(n*.5)),l=sD(s,c).getContext(`2d`,{willReadFrequently:!0});if(!l)return null;l.save(),lD(l,e,.5);let u=new Path2D(e.d);l.fillStyle=`#ffffff`,l.fill(u),l.restore();let d=l.getImageData(0,0,s,c).data,f=s,p=c,m=-1,h=-1;for(let e=0;e<c;e++){let t=e*s;for(let n=0;n<s;n++)d[(t+n)*4+3]>8&&(n<f&&(f=n),n>m&&(m=n),e<p&&(p=e),e>h&&(h=e))}if(m<f)return null;let g=r/.5,_=Z(Math.floor(f*g)-i,0,a-1),v=Z(Math.floor(p*g)-i,0,o-1),y=Z(Math.ceil((m+1)*g)+i,_+1,a),b=Z(Math.ceil((h+1)*g)+i,v+1,o),x=y-_,S=b-v,C=x*S,w=sD(x,S).getContext(`2d`,{willReadFrequently:!0});if(!w)return null;w.save(),w.translate(-_,-v),lD(w,e,r),w.fillStyle=`#ffffff`,w.fill(u),w.restore();let T=w.getImageData(0,0,x,S).data,E=new Float32Array(C),D=new Uint8Array(C),O=new Uint8Array(C);for(let e=0;e<C;e++){let t=T[e*4+3]/255;E[e]=t,t<.5?D[e]=1:O[e]=1}let k=sD(x,S).getContext(`2d`,{willReadFrequently:!0});if(!k)return null;if(k.save(),k.translate(-_,-v),lD(k,e,r),k.fillStyle=e.fill,k.fill(u),k.clip(u),e.pattern&&e.pattern!==`none`&&e.accent){let r=e.patternStep??22;if(e.pattern===`checker`){k.fillStyle=e.accent;for(let e=-100;e<n+100;e+=r)for(let n=-100;n<t+100;n+=r)Math.floor(n/r)+Math.floor(e/r)&1||k.fillRect(n,e,r,r)}else if(e.pattern===`stripes`){k.save();let i=e.pivotX??t/2,a=e.pivotY??n/2;k.translate(i,a),k.rotate((e.patternAngleDeg??-15)*Math.PI/180),k.fillStyle=e.accent;for(let e=-300;e<300;e+=r*2)k.fillRect(e,-300,r,600);k.restore()}else if(e.pattern===`quilt`){k.strokeStyle=e.accent,k.lineWidth=3.2;for(let e=-n;e<t+n;e+=r)k.beginPath(),k.moveTo(e,0),k.lineTo(e+n,n),k.stroke(),k.beginPath(),k.moveTo(e+n,0),k.lineTo(e,n),k.stroke()}else if(e.pattern===`waves`){k.strokeStyle=e.accent,k.lineWidth=5.5,k.lineJoin=`round`;for(let e=510;e<670;e+=r){k.beginPath();for(let t=20;t<=180;t+=8){let n=Math.sin(t*.28)*4.5;t===20?k.moveTo(t,e+n):k.lineTo(t,e+n)}k.stroke()}}}if(e.details)for(let t of e.details){let e=new Path2D(t.d);t.fill!==`none`&&(k.fillStyle=t.fill,k.fill(e)),t.stroke&&(k.strokeStyle=t.stroke,k.lineWidth=t.strokeWidth??2,k.lineJoin=`round`,k.lineCap=t.lineCap??`round`,k.stroke(e))}if(e.texts)for(let t of e.texts)k.fillStyle=t.fill??`#141720`,k.font=`${t.weight??900} ${t.size}px "Space Grotesk","Inter","Noto Sans SC",system-ui,sans-serif`,k.textAlign=t.align??`left`,cD(k,t.text,t.x,t.y,t.letterSpacing??0);k.restore();let A=k.getImageData(0,0,x,S).data,j=new Uint16Array(C),M=new Uint8Array(C),N=e.patternStep??22,P=(e.patternAngleDeg??-15)*Math.PI/180,F=Math.cos(P),I=Math.sin(P),ee=e.pivotX??t/2,L=e.pivotY??n/2;for(let t=0;t<S;t++){let n=t*x;for(let i=0;i<x;i++){let a=n+i;if(E[a]<.5)continue;let o=1;if(e.pattern&&e.pattern!==`none`&&e.accent){let[n,a]=uD(_+i,v+t,e,r);if(e.pattern===`checker`){let e=Math.floor(n/N)&7,t=Math.floor(a/N)&7;o=2+e+t*8}else if(e.pattern===`stripes`){let e=(n-ee)*F+(a-L)*I;o=2+(Math.floor(e/N)&31)}else if(e.pattern===`quilt`){let e=Math.floor((n-a)/N)&7,t=Math.floor((n+a)/N)&7;o=2+e+t*8}else if(e.pattern===`waves`){let e=a-Math.sin(n*.28)*4.5;o=2+(Math.floor(e/(N*.5))&31)}}j[a]=o}}let te=100;if(e.details&&e.details.length>0){let t=sD(x,S).getContext(`2d`,{willReadFrequently:!0});if(t)for(let n of e.details){if(n.cloison===!1)continue;t.clearRect(0,0,x,S),t.save(),t.translate(-_,-v),lD(t,e,r);let i=new Path2D(n.d);n.fill===`none`?n.stroke&&(t.strokeStyle=`#ffffff`,t.lineWidth=n.strokeWidth??4,t.lineJoin=`round`,t.lineCap=n.lineCap??`round`,t.stroke(i)):(t.fillStyle=`#ffffff`,t.fill(i)),t.restore();let a=t.getImageData(0,0,x,S).data,o=te++;for(let e=0;e<C;e++)E[e]>=.5&&a[e*4+3]>=128&&(j[e]=o)}}if(e.texts&&e.texts.length>0){let t=sD(x,S).getContext(`2d`,{willReadFrequently:!0});if(t){t.save(),t.translate(-_,-v),lD(t,e,r),t.fillStyle=`#ffffff`;for(let n of e.texts)t.font=`${n.weight??900} ${n.size}px "Space Grotesk","Inter","Noto Sans SC",system-ui,sans-serif`,t.textAlign=n.align??`left`,cD(t,n.text,n.x,n.y,n.letterSpacing??0);t.restore();let n=t.getImageData(0,0,x,S).data,i=te++;for(let e=0;e<C;e++)E[e]>=.5&&n[e*4+3]>=110&&(M[e]=1,j[e]=i)}}let ne=TE(D,x,S),re=TE(O,x,S),R=new Uint8Array(C);for(let e=0;e<S;e++){let t=e*x;for(let n=0;n<x;n++){let r=t+n,i=j[r];(i===0||n>0&&j[r-1]!==i||n<x-1&&j[r+1]!==i||e>0&&j[r-x]!==i||e<S-1&&j[r+x]!==i)&&(R[r]=1)}}let ie=TE(R,x,S),ae=1;for(let e=0;e<C;e++)ne[e]>ae&&(ae=ne[e]);return{piece:e,bx:_,by:v,bw:x,bh:S,scale:r,albedo:A,alpha:E,cellId:j,textMask:M,distIn:ne,distOut:re,cellDist:ie,maxDistIn:ae}}function fD(e,t,n){let r=new Float32Array(t*n),i=new Float32Array(t*n);for(let i=0;i<n;i++){let n=i*t;for(let i=0;i<t;i++){let a=i>0?e[n+i-1]:e[n+i],o=e[n+i],s=i<t-1?e[n+i+1]:e[n+i];r[n+i]=.25*a+.5*o+.25*s}}for(let e=0;e<n;e++){let a=e>0?(e-1)*t:e*t,o=e*t,s=e<n-1?(e+1)*t:e*t;for(let e=0;e<t;e++)i[o+e]=.25*r[a+e]+.5*r[o+e]+.25*r[s+e]}return i}function pD(e,t,n,r,i,a){let o=r>0?r-1:0,s=r<t-1?r+1:t-1,c=i>0?i-1:0,l=i<n-1?i+1:n-1,u=c*t,d=i*t,f=l*t,p=(3*e[u+s]+10*e[d+s]+3*e[f+s]-(3*e[u+o]+10*e[d+o]+3*e[f+o]))/32,m=(3*e[f+o]+10*e[f+r]+3*e[f+s]-(3*e[u+o]+10*e[u+r]+3*e[u+s]))/32,h=-p*a,g=-m*a,_=1/Math.hypot(h,g,1);return[h*_,g*_,+_]}function mD(e,t,n,r,i,a){let o=sD(t.bw,t.bh),s=o.getContext(`2d`);if(!s)return;let c=s.createImageData(t.bw,t.bh),l=c.data;for(let e=0;e<t.alpha.length;e++){let n=t.alpha[e];n>.01&&(l[e*4+3]=Math.round(n*255))}s.putImageData(c,0,0),e.save(),e.globalAlpha=a,e.filter=`blur(${(i*t.scale).toFixed(1)}px)`,e.drawImage(o,t.bx+n*t.scale,t.by+r*t.scale),e.restore()}function hD(e,t,n){let r=Z(t,0,e.bw-1.001),i=Z(n,0,e.bh-1.001),a=Math.floor(r),o=Math.floor(i),s=Math.min(a+1,e.bw-1),c=Math.min(o+1,e.bh-1),l=r-a,u=i-o,d=(o*e.bw+a)*4,f=(o*e.bw+s)*4,p=(c*e.bw+a)*4,m=(c*e.bw+s)*4;return[Q(Q(e.albedo[d],e.albedo[f],l),Q(e.albedo[p],e.albedo[m],l),u),Q(Q(e.albedo[d+1],e.albedo[f+1],l),Q(e.albedo[p+1],e.albedo[m+1],l),u),Q(Q(e.albedo[d+2],e.albedo[f+2],l),Q(e.albedo[p+2],e.albedo[m+2],l),u)]}function gD(e,t,n,r){let i=t.scale,a=n*i,o=fE(r+t.bx*17+t.by*31);mD(e,t,2.5,6.5,5.5,.72);let s=sD(t.bw,t.bh),c=s.getContext(`2d`);if(c){let n=c.createImageData(t.bw,t.bh),r=n.data;for(let e=0;e<t.alpha.length;e++)if(t.distOut[e]<=1.8*i){let n=pE(1.8*i,.3*i,t.distOut[e]);r[e*4]=28,r[e*4+1]=32,r[e*4+2]=40,r[e*4+3]=Math.round(n*215)}c.putImageData(n,0,0),e.drawImage(s,t.bx,t.by)}let l=Math.floor(t.bx/a),u=Math.ceil((t.bx+t.bw)/a),d=Math.floor(t.by/a),f=Math.ceil((t.by+t.bh)/a),p=u-l+1,m=f-d+1,h=Array(p*m).fill(null),g=Array(p*m);for(let e=d;e<=f;e++)for(let n=l;n<=u;n++){let r=(n+.5)*a,s=(e+.5)*a,c=Math.round(r-t.bx),u=Math.round(s-t.by);if(c<0||c>=t.bw||u<0||u>=t.bh)continue;let f=u*t.bw+c;if(t.alpha[f]<.48)continue;let m=0,_=0,v=0,y=0,b=0,x=Math.max(1,Math.round(a*.24));for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++){let r=Z(c+n*x,0,t.bw-1),i=Z(u+e*x,0,t.bh-1)*t.bw+r;t.alpha[i]<.35||(t.textMask[i]&&m++,_+=t.albedo[i*4],v+=t.albedo[i*4+1],y+=t.albedo[i*4+2],b++)}let S=t.textMask[f]===1||m>=5?`#151821`:vE(_/Math.max(1,b),v/Math.max(1,b),y/Math.max(1,b)),C=(e-d)*p+(n-l);h[C]=S,g[C]=[r+(o()-.5)*.32*i,s+(o()-.5)*.32*i]}let _=a*.485,v=a*.172;for(let t=0;t<m;t++)for(let n=0;n<p;n++){let r=t*p+n,i=h[r];if(!i)continue;let[a,o]=g[r],s=gE(i,-.14);if(n+1<p&&h[r+1]===i){let[t,n]=g[r+1];e.strokeStyle=s,e.lineWidth=_*.92,e.beginPath(),e.moveTo(a,o),e.lineTo(t,n),e.stroke()}if(t+1<m&&h[r+p]===i){let[t,n]=g[r+p];e.strokeStyle=s,e.lineWidth=_*.92,e.beginPath(),e.moveTo(a,o),e.lineTo(t,n),e.stroke()}}for(let t=0;t<h.length;t++){let n=h[t];if(!n)continue;let[r,a]=g[t],s=_*(.97+o()*.05),c=gE(n,-.44),l=gE(n,.24),u=gE(n,.62);e.fillStyle=`rgba(0,0,0,0.45)`,e.beginPath(),e.arc(r+.35*i,a+.95*i,s*1.01,0,Math.PI*2),e.fill();let d=e.createRadialGradient(r-s*.3,a-s*.32,s*.08,r,a,s);d.addColorStop(0,l),d.addColorStop(.55,n),d.addColorStop(.88,gE(n,-.24)),d.addColorStop(1,c),e.fillStyle=d,e.beginPath(),e.arc(r,a,s,0,Math.PI*2),e.fill(),e.strokeStyle=u,e.globalAlpha=.72,e.lineWidth=Math.max(.8,s*.22),e.lineCap=`round`,e.beginPath(),e.arc(r,a,s*.64,-Math.PI*.88,-Math.PI*.28),e.stroke(),e.globalAlpha=1,e.fillStyle=gE(n,-.58),e.beginPath(),e.arc(r,a,v*1.32,0,Math.PI*2),e.fill(),e.fillStyle=`#090b10`,e.beginPath(),e.arc(r+.12*i,a+.18*i,v,0,Math.PI*2),e.fill()}}function _D(e,t,n,r){let i=t.scale,a=n*i,o=fE(r+t.bx*23+t.by*41);mD(e,t,2.5,6.5,5.5,.72);let s=sD(t.bw,t.bh),c=s.getContext(`2d`);if(c){let n=c.createImageData(t.bw,t.bh),r=n.data;for(let e=0;e<t.alpha.length;e++)t.alpha[e]>.35&&(r[e*4]=10,r[e*4+1]=12,r[e*4+2]=17,r[e*4+3]=Math.round(t.alpha[e]*235));c.putImageData(n,0,0),e.drawImage(s,t.bx,t.by)}let l=Math.floor(t.bx/a),u=Math.ceil((t.bx+t.bw)/a),d=Math.floor(t.by/a),f=Math.ceil((t.by+t.bh)/a),p=a*.525;for(let n=d;n<=f;n++)for(let r=l;r<=u;r++){let s=(r+.5)*a,c=(n+.5)*a,l=Math.round(s-t.bx),u=Math.round(c-t.by);if(l<0||l>=t.bw||u<0||u>=t.bh)continue;let d=u*t.bw+l;if(t.alpha[d]<.48)continue;let f=0,m=0,h=0,g=0,_=0,v=Math.max(1,Math.round(a*.24));for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++){let r=Z(l+n*v,0,t.bw-1),i=Z(u+e*v,0,t.bh-1)*t.bw+r;t.alpha[i]<.35||(t.textMask[i]&&f++,m+=t.albedo[i*4],h+=t.albedo[i*4+1],g+=t.albedo[i*4+2],_++)}let y=t.textMask[d]===1||f>=5?`#161a24`:hE(m/Math.max(1,_),h/Math.max(1,_),g/Math.max(1,_)),b=s+(o()-.5)*.26*i,x=c+(o()-.5)*.26*i,S=p*(.98+o()*.04);e.fillStyle=`rgba(0,0,0,0.62)`,e.beginPath(),e.arc(b+.35*i,x+1*i,S*.99,0,Math.PI*2),e.fill();let C=e.createRadialGradient(b-S*.34,x-S*.36,S*.05,b,x,S);C.addColorStop(0,gE(y,.72)),C.addColorStop(.28,gE(y,.22)),C.addColorStop(.62,y),C.addColorStop(.88,gE(y,-.52)),C.addColorStop(1,gE(y,-.26)),e.fillStyle=C,e.beginPath(),e.arc(b,x,S,0,Math.PI*2),e.fill(),e.fillStyle=`rgba(255,255,255,0.92)`,e.beginPath(),e.ellipse(b-S*.32,x-S*.34,S*.22,S*.16,-.55,0,Math.PI*2),e.fill(),e.fillStyle=`rgba(220,238,255,0.26)`,e.beginPath(),e.arc(b+S*.3,x+S*.34,S*.11,0,Math.PI*2),e.fill()}}function vD(e,t,n){let r=t.scale,i=t.bw,a=t.bh,o=i*a;mD(e,t,2.5,6,5.2,.68);let s=(t.piece.kind===`mini`?2.8:4.2)*r,c=(t.piece.kind===`mini`?1.1:1.75)*r,l=3.2*r,u=new Float32Array(o),d=new Float32Array(o);for(let e=0;e<o;e++){if(t.alpha[e]<.02)continue;let n=t.distIn[e],i=t.cellDist[e],a=0,o=0;if(n<=s){let e=Z(n/s,0,1);a=Math.sin(e*Math.PI)*1.15+.55*pE(0,.3,e),o=1-pE(s-.8*r,s+.3*r,n)}let f=t.piece.kind===`plaque`||t.piece.id===`mini-plaque`,p=t.textMask[e]===1||f&&n>s*1.4,m=p?c*.38:c;if(i<=m+.5*r&&n>s*.65){let e=Z(i/Math.max(.4,m),0,1),t=Math.cos(e*Math.PI*.5)*(p?.55:1.08)+.35,n=(1-pE(m*.45,m+.35*r,i))*(p?.58:1);t>a&&(a=t),n>o&&(o=n)}let h=Math.min(n-s,i-m),g=.52;if(h>0&&h<l){let e=h/l;g+=(1-e)*(1-e)*.22}u[e]=Q(g,a+.75,o),d[e]=o}let f=fD(u,i,a),p=n===`gold`?[1.04,.84,.44]:n===`gunmetal`?[.48,.52,.6]:[.94,.96,1],m=sD(i,a),h=m.getContext(`2d`);if(!h)return;let g=h.createImageData(i,a),_=g.data;for(let e=0;e<a;e++){let n=e*i;for(let o=0;o<i;o++){let s=n+o,l=t.alpha[s];if(l<.02)continue;let[u,m,h]=pD(f,i,a,o,e,2.4/r),g=2*h*u,v=2*h*m,y=2*h*h-1,[b,x,S]=tD(g,v,y),[C,w,T]=nD(g,v,y),E=d[s],D=t.albedo[s*4]/255,O=t.albedo[s*4+1]/255,k=t.albedo[s*4+2]/255,A=Z(u*-.42+m*-.62+h*.66,0,1),j=.74+.32*A,M=.05+.38*(1-Z(h,0,1))**4,N=((t.bx+o)*.65+(t.by+e)*.35)/(600*r),P=Math.exp(-(((N-.34)/.075)**2))*.17+Math.exp(-(((N-.66)/.05)**2))*.11,F=t.cellDist[s],I=.78+.22*pE(c*.7,c+3*r,F),ee=D*j*I+b*M*.65+P,L=O*j*I+x*M*.65+P,te=k*j*I+S*M*.65+P,ne=.16+.78*A,re=p[0]*(C*.88+ne*.24),R=p[1]*(w*.88+ne*.24),ie=p[2]*(T*.88+ne*.24);if(t.distIn[s]<1.3*r){let e=pE(0,1.3*r,t.distIn[s]);re*=.42+.58*e,R*=.42+.58*e,ie*=.42+.58*e}let ae=Q(ee,re,E),oe=Q(L,R,E),se=Q(te,ie,E);_[s*4]=Z(Math.round(ae*255),0,255),_[s*4+1]=Z(Math.round(oe*255),0,255),_[s*4+2]=Z(Math.round(se*255),0,255),_[s*4+3]=Math.round(l*255)}}h.putImageData(g,0,0),e.drawImage(m,t.bx,t.by)}function yD(e,t,n){let r=t.scale,i=t.bw,a=t.bh,o=i*a,s=t.piece.acrylic??`backprint`,c=fE(n+t.bx*19+t.by*53);mD(e,t,2,9,6.5,.72);let l=sD(i,a),u=l.getContext(`2d`);if(u){let n=u.createImageData(i,a),c=n.data,[d,f,p]=mE(t.piece.fill),m=s===`crystal-clear`;for(let e=0;e<o;e++){let n=t.alpha[e];if(n<.05)continue;let i=1-pE(0,7*r,t.distIn[e]);c[e*4]=Math.round(m?180+i*70:Q(d*.55,220,i*.65)),c[e*4+1]=Math.round(m?205+i*50:Q(f*.68,244,i*.72)),c[e*4+2]=Math.round(m?230+i*25:Q(p*.82,255,i*.8)),c[e*4+3]=Math.round(n*(m?72+i*120:120+i*105))}u.putImageData(n,0,0),e.drawImage(l,t.bx+1.2*r,t.by+3.8*r)}let d=(t.piece.kind===`mini`?6.5:13)*r,f=new Float32Array(o);for(let e=0;e<o;e++){if(t.alpha[e]<.02)continue;let n=Z(t.distIn[e]/d,0,1);f[e]=Math.sin(n*Math.PI*.5)**.62+Math.min(t.distIn[e]/(80*r),.16)}let p=fD(fD(f,i,a),i,a),m=[];if(s===`speckled-lime`){let e=Math.round(i*a/(155*r*r));for(let n=0;n<e;n++){let e=c()*i,n=c()*a,o=Z(Math.floor(n),0,a-1)*i+Z(Math.floor(e),0,i-1);t.distIn[o]<3*r||m.push({x:e,y:n,r:(.9+c()*2.1)*r,dark:c()<.72})}}let h=sD(i,a),g=h.getContext(`2d`);if(!g)return;let _=g.createImageData(i,a),v=_.data,y=e.getImageData(t.bx,t.by,i,a).data;for(let e=0;e<a;e++){let n=e*i;for(let o=0;o<i;o++){let c=n+o,l=t.alpha[c];if(l<.02)continue;let[u,d,f]=pD(p,i,a,o,e,5.2/r),[m,h,g]=tD(2*f*u,2*f*d,2*f*f-1),_=(s===`crystal-clear`?4.5:7.5)*r,[b,x,S]=hD(t,o-u*_,e-d*_),C=b/255,w=x/255,T=S/255,E=y[c*4]/255,D=y[c*4+1]/255,O=y[c*4+2]/255,k=t.distIn[c],A=.045+.88*(1-Z(f,0,1))**3.2,j=Math.exp(-(((k-3*r)/(2.4*r))**2)),M=Math.exp(-(((k-1.1*r)/r)**2)),N=C,P=w,F=T;if(s===`crystal-clear`)Math.abs(C-w)<.08&&Math.abs(w-T)<.08&&C>.35&&C<.72?(N=Q(E,.24,.22),P=Q(D,.27,.22),F=Q(O,.32,.24)):(N=C*.94,P=w*.95,F=T*.98),N+=j*.42+M*.55,P+=j*.46+M*.58,F+=j*.52+M*.62;else if(s===`tinted-blue`){let e=.76-Z(k/(34*r),0,1)*.14;N=Q(E*.35,C*(.86+j*.42),e),P=Q(D*.35,w*(.94+j*.52),e),F=Q(O*.35,T*(1.02+j*.58),e),N+=j*.22+M*.52,P+=j*.42+M*.64,F+=j*.62+M*.76}else if(s===`speckled-lime`){let e=Z(k/(32*r),0,1);N=Q(E*.35,C*(.95-e*.08),.88)+j*.26,P=Q(D*.35,w*(.98-e*.04),.9)+j*.34,F=Q(O*.35,T*.88,.84)+j*.18,N+=M*.44,P+=M*.5,F+=M*.4}else{let e=-u*.65-d*.75,t=Math.exp(-(((k-7.5*r)/(3.4*r))**2))*Z(e+.35,0,1);N=C*.95+j*(e>0?.38:.14)+M*.44+t*.26,P=w*.95+j*(e>0?.42:.18)+M*.48+t*.28,F=T*.96+j*(e>0?.46:.24)+M*.54+t*.32}let I=s===`crystal-clear`?.98:.78;N+=m*A*I,P+=h*A*I,F+=g*A*I;let ee=Z(-u*.46-d*.74+f*.49,0,1)**22*.56;N+=ee,P+=ee*1.02,F+=ee*1.06,v[c*4]=Z(Math.round(N*255),0,255),v[c*4+1]=Z(Math.round(P*255),0,255),v[c*4+2]=Z(Math.round(F*255),0,255),v[c*4+3]=Math.round(l*255)}}if(g.putImageData(_,0,0),m.length>0){g.save(),g.globalCompositeOperation=`source-atop`;for(let e of m)g.fillStyle=e.dark?`rgba(8, 56, 38, 0.78)`:`rgba(22, 130, 88, 0.62)`,g.beginPath(),g.ellipse(e.x,e.y,e.r*1.1,e.r*.75,c()*Math.PI,0,Math.PI*2),g.fill();g.restore()}if(s===`tinted-blue`||s===`speckled-lime`||s===`crystal-clear`){let e=t.piece.kind===`mini`?3:10;g.save(),g.globalCompositeOperation=`source-atop`;for(let n=0;n<e;n++){let e=c()*i,n=c()*a,o=Z(Math.floor(n),0,a-1)*i+Z(Math.floor(e),0,i-1);if(t.distIn[o]<8*r)continue;let s=(1.6+c()*3.1)*r;g.strokeStyle=`rgba(0, 12, 32, 0.42)`,g.lineWidth=+r,g.beginPath(),g.arc(e,n,s,.1,Math.PI-.1),g.stroke(),g.strokeStyle=`rgba(255, 255, 255, 0.85)`,g.lineWidth=+r,g.beginPath(),g.arc(e,n,s,Math.PI+.2,Math.PI*2-.2),g.stroke(),g.fillStyle=`rgba(255, 255, 255, 0.94)`,g.beginPath(),g.arc(e-s*.34,n-s*.34,s*.28,0,Math.PI*2),g.fill()}g.restore()}e.drawImage(h,t.bx,t.by)}function bD(e,t,n){let r=t.scale,i=t.bw,a=t.bh,o=i*a,s=t.piece.marble??`stone`;mD(e,t,2.5,7,5.5,.72);let c=(t.piece.kind===`mini`?6:12.5)*r,l=new Float32Array(o);for(let e=0;e<o;e++){if(t.alpha[e]<.02)continue;let n=Z(t.distIn[e]/c,0,1),i=Math.sin(n*Math.PI*.5)**.68*1.15;t.cellDist[e]<2*r&&t.distIn[e]>c*.45&&t.textMask[e]===0&&(i-=(1-t.cellDist[e]/(2*r))*.14),t.textMask[e]===1&&(i-=.24),l[e]=i}let u=fD(fD(l,i,a),i,a),d=sD(i,a),f=d.getContext(`2d`);if(!f)return;let p=f.createImageData(i,a),m=p.data;for(let e=0;e<a;e++){let o=e*i;for(let c=0;c<i;c++){let l=o+c,d=t.alpha[l];if(d<.02)continue;let[f,p,h]=pD(u,i,a,c,e,4.4/r),[g,_,v]=tD(2*h*f,2*h*p,2*h*h-1),y=t.albedo[l*4]/255,b=t.albedo[l*4+1]/255,x=t.albedo[l*4+2]/255,S=t.cellId[l],C=S*37%113*.73,w=S*71%97*.67,T=(t.bx+c)/(58*r)+C,E=(t.by+e)/(58*r)+w,D=xE(T*1.15,E*1.15,n+11,4),O=xE(T*1.15+5.2,E*1.15+1.3,n+29,4),k=T+1.45*(D-.5),A=E+1.45*(O-.5),j=y,M=b,N=x;if(t.textMask[l]===1)j=.14,M=.12,N=.1;else if(s===`lapis`&&S<100){let i=xE(k*1.6,A*1.6,n+41,4),a=Z(1-Math.abs(Math.sin((k*2.2-A*1.4+i*3.4)*Math.PI)),0,1)**9,o=SE(k*2.8,A*2.8,n+67,4)**5.5*.72,s=xE(k*2,A*2,n+83,3);j=Q(.05,.14,s),M=Q(.14,.34,s),N=Q(.42,.78,s);let l=Z(a*.92+o*.55,0,1);j=Q(j,.92,l),M=Q(M,.95,l),N=Q(N,1,l),bE((t.bx+c)/(2.2*r),(t.by+e)/(2.2*r),n+99)>.972&&(j=Q(j,.88,.55),M=Q(M,.74,.55),N=Q(N,.35,.55))}else if(s===`malachite`&&S<100){let i=(t.bx+c)/(44*r),a=(t.by+e)/(44*r),o=xE(i*1.4,a*1.4,n+121,4)-.5,s=xE(i*1.4+4.1,a*1.4-2.3,n+149,4)-.5,l=xE(i*1.9+o*2.3,a*1.9+s*2.3,n+173,4),u=pE(.12,.88,.5+.5*Math.sin(l*17.5+(i*.8+a*1.1)*2.2)),d=.5+.5*Math.sin(l*38);j=Q(.03,.28,u)+d*.06,M=Q(.24,.8,u)+d*.1,N=Q(.13,.36,u)+d*.04}else if(s===`carrara-checker`&&S<100){let e=y>.65&&b>.65,t=(1-Math.abs(Math.sin((k*2.1+A*1.6+D*3.1)*Math.PI)))**7.5,r=xE(k*2.2,A*2.2,n+201,3);e?(j=Q(.9,.98,r)-t*.2,M=Q(.91,.98,r)-t*.19,N=Q(.93,.99,r)-t*.16):(j=Q(.07,.18,r),M=Q(.2,.42,r),N=Q(.5,.82,r),j=Q(j,.9,t*.78),M=Q(M,.93,t*.78),N=Q(N,.98,t*.8))}else if(S>=100&&(t.piece.kind===`letter`||t.piece.kind===`mascot`)){let e=.94+.1*xE(k*1.8,A*1.8,n+219,2);j=Z(y*e,0,1),M=Z(b*e,0,1),N=Z(x*e,0,1)}else if(s===`rose`&&S<100){let e=(1-Math.abs(Math.sin((k*2.4-A*1.2+O*2.8)*Math.PI)))**8,t=xE(k*2,A*2,n+233,4);j=Z(y*(.82+t*.28)+e*.34,0,1),M=Z(b*(.76+t*.3)+e*.36,0,1),N=Z(x*(.78+t*.28)+e*.34,0,1)}else if(s===`slate`&&S<100){let e=y>.78&&b>.78,t=(1-Math.abs(Math.sin((k*2+A*1.8+D*3)*Math.PI)))**9.5,r=xE(k*2.1,A*2.1,n+257,4);if(e)j=.91,M=.92,N=.91;else{let e=Q(.32,.56,r);j=Q(e,.88,t*.72),M=Q(e*1.01,.89,t*.72),N=Q(e*1.03,.9,t*.72)}}else if(s===`travertine`){let e=xE(T*.65,E*2.6+D*.7,n+277,4),t=(1-Math.abs(Math.sin((E*3+D*1.8)*Math.PI)))**8;j=Q(.84,.95,e)-t*.08,M=Q(.79,.91,e)-t*.09,N=Q(.68,.82,e)-t*.1}else{let e=(1-Math.abs(Math.sin((k*2.2-A*1.5+D*2.9)*Math.PI)))**8.5,t=SE(k*2,A*2,n+311,3)**6,r=.82+.34*xE(k*2.2,A*2.2,n+331,4);.299*y+.587*b+.114*x>.75?(j=Z(y*r-e*.18,0,1),M=Z(b*r-e*.18,0,1),N=Z(x*r-e*.16,0,1)):(j=Z(y*r*(1-t*.26)+e*.42,0,1),M=Z(b*r*(1-t*.26)+e*.42,0,1),N=Z(x*r*(1-t*.26)+e*.44,0,1))}let P=.48+.62*Z(f*-.45+p*-.6+h*.66,0,1),F=.045+.34*(1-Z(h,0,1))**3.8,I=1.6600000000000001,ee=Math.hypot(-.45,-.6,I),L=Z((f*-.45+p*-.6+h*I)/ee,0,1)**42*.52,te=j*P+g*F*.58+L,ne=M*P+_*F*.58+L,re=N*P+v*F*.58+L;m[l*4]=Z(Math.round(te*255),0,255),m[l*4+1]=Z(Math.round(ne*255),0,255),m[l*4+2]=Z(Math.round(re*255),0,255),m[l*4+3]=Math.round(d*255)}}f.putImageData(p,0,0),e.drawImage(d,t.bx,t.by)}function xD(e,t,n){let r=t.scale,i=t.bw,a=t.bh,o=i*a,s=t.piece.fabric??`twill`,c=fE(n+t.bx*13+t.by*29);mD(e,t,2,6,5.2,.72);let l=(t.piece.kind===`mini`?8:18)*r,u=new Float32Array(o);for(let e=0;e<a;e++){let n=e*i;for(let e=0;e<i;e++){let i=n+e;if(t.alpha[i]<.02)continue;let a=Z(t.distIn[i]/l,0,1),o=Math.sin(a*Math.PI*.5)**.74*1.15;s===`quilted`&&t.cellDist[i]<2.6*r&&t.distIn[i]>5*r&&(o-=(1-t.cellDist[i]/(2.6*r))*.28);let c=Math.abs(t.distIn[i]-7.8*r);c<2*r&&t.piece.kind!==`mini`&&(o-=(1-c/(2*r))*.14),t.textMask[i]===1&&(o+=.22),u[i]=o}}let d=fD(u,i,a),f=sD(i,a),p=f.getContext(`2d`);if(!p)return;let m=p.createImageData(i,a),h=m.data;for(let e=0;e<a;e++){let o=e*i;for(let c=0;c<i;c++){let l=o+c,u=t.alpha[l];if(u<.02)continue;let[f,p,m]=pD(d,i,a,c,e,2.8/r),g=t.albedo[l*4]/255,_=t.albedo[l*4+1]/255,v=t.albedo[l*4+2]/255,y=(t.bx+c)/r,b=(t.by+e)/r,x=1;if(t.textMask[l]===1){let e=Math.sin((y*2.8+b*.4)*Math.PI);f+=e*.18,x=.92+.14*e,g=.14,_=.25,v=.5}else if(s===`twill`){let e=Math.sin((y+b)*1.38),t=Math.sin((y-b)*1.95),r=bE(y*.85,b*.85,n+19)-.5;f+=e*.2+r*.14,p+=t*.11+r*.14,x=.92+.12*e+.05*t+.09*r}else if(s===`suede`){let e=bE(y*.72,b*.72,n+41)-.5,t=bE(y*1.55,b*1.55,n+59)-.5,r=xE(y*.055,b*.055,n+71,3);f+=(e+t*.6)*.22,p+=(t-e*.5)*.22,x=.85+.2*r+.13*e}else if(s===`fleece`){let e=xE(y*.52,b*.52,n+89,3)-.5,t=bE(y*1.25,b*1.25,n+101)-.5;f+=e*.26+t*.22,p+=t*.26-e*.16,x=.91+.15*e+.11*t}else if(s===`quilted`){let e=Math.sin(y*1.65)*.5+Math.sin(b*1.65)*.5,i=bE(y*.85,b*.85,n+127)-.5;f+=e*.14+i*.12,x=.92+.09*e+.1*i,t.cellDist[l]<1.9*r&&t.distIn[l]>5*r&&t.cellId[l]<100&&(Math.sin((y+b)*.75)*Math.sin((y-b)*.75)>.05?(g=.22,_=.34,v=.54,x=1.02):(g=.44,_=.48,v=.54,x=.78))}else{let e=Math.sin(b*1.85),t=Math.sin(y*2.4)*.35,r=bE(y*.8,b*.8,n+151)-.5;p+=e*.15,x=.94+.075*e+.03*t+.06*r}let S=1/Math.hypot(f,p,m);f*=S,p*=S,m*=S;let C=Z(f*-.4+p*-.58+m*.71,0,1),w=(1-Z(m,0,1))**2.4*.18,T=(.56+.5*C)*x,E=.8+.2*pE(2*r,9*r,t.distIn[l]),D=Z(g*T*E+w*(g*.6+.15),0,1),O=Z(_*T*E+w*(_*.6+.15),0,1),k=Z(v*T*E+w*(v*.6+.15),0,1);h[l*4]=Math.round(D*255),h[l*4+1]=Math.round(O*255),h[l*4+2]=Math.round(k*255),h[l*4+3]=Math.round(u*255)}}p.putImageData(m,0,0);let g=t.piece.kind===`mini`,_=(g?1.8:2.6)*r,v=(g?2:2.35)*r,y=eD(t.distIn,i,a,_,v),b=(g?2.3:3.5)*r,x=(g?1.45:1.75)*r;for(let e of y)if(!(e.pts.length<3)){p.strokeStyle=`rgba(0,0,0,0.42)`,p.lineWidth=b*2.05,p.lineJoin=`round`,p.lineCap=`round`,p.beginPath(),e.pts.forEach((e,t)=>{t===0?p.moveTo(e.x,e.y):p.lineTo(e.x,e.y)}),e.closed&&p.closePath(),p.stroke();for(let n=0;n<e.pts.length;n++){let o=e.pts[n],s=Z(Math.round(o.x+o.nx*5*r),0,i-1),c=(Z(Math.round(o.y+o.ny*5*r),0,a-1)*i+s)*4,l=hE(t.albedo[c],t.albedo[c+1],t.albedo[c+2]),u=gE(l,-.34),d=gE(l,-.04),f=gE(l,.3),m=o.nx*.94+o.tx*.34,h=o.ny*.94+o.ty*.34,g=o.x-m*b,_=o.y-h*b,v=o.x+m*b,y=o.y+h*b;p.strokeStyle=u,p.lineWidth=x*1.25,p.lineCap=`round`,p.beginPath(),p.moveTo(g+.5*r,_+.7*r),p.lineTo(v+.5*r,y+.7*r),p.stroke();let S=p.createLinearGradient(g,_,v,y);S.addColorStop(0,u),S.addColorStop(.45,f),S.addColorStop(.65,d),S.addColorStop(1,u),p.strokeStyle=S,p.lineWidth=x,p.beginPath(),p.moveTo(g,_),p.lineTo(v,y),p.stroke()}}if(!g){let e=7.8*r,n=eD(t.distIn,i,a,e,3.2*r);for(let e of n)if(!(e.pts.length<6))for(let n=0;n<e.pts.length;n+=2){let o=e.pts[n],s=e.pts[(n+1)%e.pts.length];if(!e.closed&&n+1>=e.pts.length)break;if(Math.hypot(s.x-o.x,s.y-o.y)>7*r)continue;let l=Z(Math.round(o.x),0,i-1),u=(Z(Math.round(o.y),0,a-1)*i+l)*4,d=hE(t.albedo[u],t.albedo[u+1],t.albedo[u+2]),f=.299*t.albedo[u]+.587*t.albedo[u+1]+.114*t.albedo[u+2]>180?gE(d,-.32):gE(d,.52);p.fillStyle=`rgba(0,0,0,0.42)`,p.beginPath(),p.arc(o.x,o.y,+r,0,Math.PI*2),p.arc(s.x,s.y,+r,0,Math.PI*2),p.fill(),p.strokeStyle=f,p.lineWidth=1.45*r,p.lineCap=`round`,p.beginPath(),p.moveTo(o.x+(c()-.5)*.2*r,o.y+(c()-.5)*.2*r),p.lineTo(s.x,s.y),p.stroke()}}e.drawImage(f,t.bx,t.by)}function SD(e,t,n){let r=t.scale,i=t.bw,a=t.bh,o=i*a,s=(t.piece.woodAngleDeg??0)*Math.PI/180,c=Math.cos(s),l=Math.sin(s),u=t.piece.kind===`plaque`||t.piece.id===`mini-plaque`,d=t.piece.pattern===`quilt`,f=t.piece.id===`letter-a`;mD(e,t,3,8,5.5,.74);let p=sD(i,a),m=p.getContext(`2d`);if(m){let n=m.createImageData(i,a),s=n.data,[c,l,d]=mE(u?`#b08658`:t.piece.fill);for(let e=0;e<o;e++){let n=t.alpha[e];n<.05||(s[e*4]=Math.round(c*.42),s[e*4+1]=Math.round(l*.36),s[e*4+2]=Math.round(d*.3),s[e*4+3]=Math.round(n*255))}m.putImageData(n,0,0),e.drawImage(p,t.bx+1*r,t.by+4*r)}let h=(t.piece.kind===`mini`?5.5:10.5)*r,g=new Float32Array(o),_=new Float32Array(o);for(let e=0;e<a;e++){let a=e*i;for(let o=0;o<i;o++){let i=a+o;if(t.alpha[i]<.02)continue;let s=(t.bx+o)/r,u=(t.by+e)/r,p=s*c+u*l,m=-s*l+u*c,v=xE(p*.014,m*.042,n+17,3)*14,y=m*.24+v+Math.sin(p*.018)*1.6,b=(.5+.5*Math.sin(y*Math.PI))**2.2,x=bE(p*.12,m*1.35,n+53),S=b*.65+x*.35;_[i]=S;let C=(xE(s*.05,u*.05,n+83,2)-.5)*1.6*r,w=Z((t.distIn[i]+C)/h,0,1),T=Math.sin(w*Math.PI*.5)**.72*1.25,E=(d?3.2:2.2)*r;if(t.cellDist[i]<E&&t.distIn[i]>h*.45&&t.textMask[i]===0){let e=t.cellDist[i]/E;T-=(1-e)*(d?.55:.34)}t.textMask[i]===1&&(T-=.42);let D=f?.26:.09,O=SE(p*.055,m*.16,n+111,2);T+=(O-.5)*D+(S-.5)*.09,g[i]=T}}let v=fD(g,i,a),y=sD(i,a),b=y.getContext(`2d`);if(!b)return;let x=b.createImageData(i,a),S=x.data;for(let e=0;e<a;e++){let n=e*i;for(let o=0;o<i;o++){let s=n+o,c=t.alpha[s];if(c<.02)continue;let[l,f,p]=pD(v,i,a,o,e,3.6/r),m=_[s],g=t.albedo[s*4]/255,y=t.albedo[s*4+1]/255,b=t.albedo[s*4+2]/255;if(t.textMask[s]===1)g=.26,y=.15,b=.08;else if(u)g=Q(.84,.96,m),y=Q(.71,.87,m),b=Q(.54,.72,m);else{let e=Q(.54,.86,m),n=Q(.4,.72,m),i=Q(.25,.52,m),a=.68+.44*m;g=Q(g*a,e,.18),y=Q(y*a,n,.18),b=Q(b*a,i,.18);let o=(d?3.6:2.3)*r;if(t.cellDist[s]<o&&t.distIn[s]>h*.45){let r=(1-t.cellDist[s]/o)*(d?.82:.48);g=Q(g,e*.92,r),y=Q(y,n*.86,r),b=Q(b,i*.76,r)}}let x=.48+.6*Z(l*-.44+f*-.58+p*.68,0,1),C=1.6800000000000002,w=Math.hypot(-.44,-.58,C),T=Z((l*-.44+f*-.58+p*C)/w,0,1)**22*.16,E=t.cellDist[s]<2.2*r&&t.distIn[s]>h*.4?.76+.24*(t.cellDist[s]/(2.2*r)):1,D=Z(g*x*E+T*1.05,0,1),O=Z(y*x*E+T*.98,0,1),k=Z(b*x*E+T*.88,0,1);S[s*4]=Math.round(D*255),S[s*4+1]=Math.round(O*255),S[s*4+2]=Math.round(k*255),S[s*4+3]=Math.round(c*255)}}b.putImageData(x,0,0),e.drawImage(y,t.bx,t.by)}function CD(e,t,n){let r=t.scale,i=t.bw,a=t.bh,o=fE(n+t.bx*37+t.by*61),s=t.piece.kind===`plaque`||t.piece.id===`mini-plaque`,c=!!t.piece.rugShaggy;mD(e,t,2,6.5,6,.72);let l=sD(i,a),u=l.getContext(`2d`);if(!u)return;let d=u.createImageData(i,a),f=d.data;for(let e=0;e<t.alpha.length;e++){let n=t.alpha[e];if(n<.08)continue;let i=.65+.35*pE(0,3*r,t.cellDist[e]),a=.72+.28*pE(0,12*r,t.distIn[e]),o=.56*i*a;f[e*4]=Math.round(t.albedo[e*4]*o),f[e*4+1]=Math.round(t.albedo[e*4+1]*o),f[e*4+2]=Math.round(t.albedo[e*4+2]*o),f[e*4+3]=Math.round(n*255)}u.putImageData(d,0,0);let p=(s?2.6:c?3.2:2.9)*r,m=(s?3.2:c?8.6:5.4)*r,h=(s?1.55:c?2.2:1.95)*r,g=eD(t.distIn,i,a,1.5*r,(c?2.1:2.7)*r);for(let e of g)for(let n of e.pts){let e=Z(Math.round(n.x+n.nx*3.5*r),0,i-1),s=(Z(Math.round(n.y+n.ny*3.5*r),0,a-1)*i+e)*4,l=hE(t.albedo[s],t.albedo[s+1],t.albedo[s+2]),d=c?3:2;for(let e=0;e<d;e++){let e=Math.atan2(-n.ny,-n.nx)+(o()-.5)*1.15,t=m*(.65+o()*.85),i=n.x+(o()-.5)*2*r,a=n.y+(o()-.5)*2*r,s=i+Math.cos(e)*t,c=a+Math.sin(e)*t;u.strokeStyle=gE(l,(o()-.35)*.35),u.lineWidth=h*(.72+o()*.45),u.lineCap=`round`,u.beginPath(),u.moveTo(i,a),u.lineTo(s,c),u.stroke()}}for(let e of[{lenMul:.72,wMul:1.25,shadeBias:-.34,density:.85},{lenMul:1,wMul:1,shadeBias:.02,density:1},{lenMul:.68,wMul:.68,shadeBias:.24,density:.72}]){let s=p/Math.sqrt(e.density);for(let c=2;c<a-2;c+=s)for(let l=2;l<i-2;l+=s){let d=l+(o()-.5)*s*1.15,f=c+(o()-.5)*s*1.15,p=Z(Math.round(d),0,i-1),g=Z(Math.round(f),0,a-1)*i+p;if(t.alpha[g]<.48)continue;let _=t.textMask[g]===1,v=t.albedo[g*4],y=t.albedo[g*4+1],b=t.albedo[g*4+2],x=_?`#10131a`:hE(v,y,b),S=xE((t.bx+d)/(26*r),(t.by+f)/(26*r),n+193,2),C=-Math.PI*.5+(S-.5)*1.9+(o()-.5)*1.2,w=(_?1.9*r:m)*e.lenMul*(.65+o()*.65),T=pE(0,14*r,t.distIn[g]),E=(xE((t.bx+d)/(11*r),(t.by+f)/(11*r),n+251,2)-.5)*.34+(o()-.48)*.24+(T-.4)*.14,D=_?Z(e.shadeBias*.35+(o()-.5)*.12,-.35,.14):Z(e.shadeBias+E,-.62,.42),O=d+Math.cos(C)*w,k=f+Math.sin(C)*w,A=(d+O)*.5+(o()-.5)*w*.35,j=(f+k)*.5+(o()-.5)*w*.35;u.strokeStyle=gE(x,D),u.lineWidth=(_?1.55*r:h)*e.wMul*(.78+o()*.38),u.lineCap=`round`,u.beginPath(),u.moveTo(d,f),u.quadraticCurveTo(A,j,O,k),u.stroke()}}e.drawImage(l,t.bx,t.by)}function wD(e,t,n){let r=t.scale,i=t.bw,a=t.bh,o=i*a,s=t.piece.balloon??`foil-tint`,c=t.piece.kind===`mini`;mD(e,t,3,10,7.5,.72);let l=(c?2.6:5.2)*r,u=(c?16:34)*r,d=(c?11:24)*r,f=new Float32Array(o),p=new Float32Array(o),m=eD(t.distIn,i,a,Math.max(1.5*r,l*.65),1.4*r),h=new Float32Array(o);h.fill(1e9);let g=Math.ceil(l+d);for(let e of m){let n=e.pts,r=new Float32Array(n.length);for(let e=0;e<n.length;e++){let t=0;for(let r=-3;r<=3;r++)t+=n[(e+r+n.length)%n.length].curvature;r[e]=t/7}for(let e=0;e<n.length;e++){let o=n[e],s=Math.round(o.x),c=Math.round(o.y),l=Math.max(0,c-g),u=Math.min(a-1,c+g),d=Math.max(0,s-g),m=Math.min(i-1,s+g),_=Math.abs(r[e]);for(let e=l;e<=u;e++){let n=e-o.y,r=e*i;for(let e=d;e<=m;e++){let i=r+e;if(t.alpha[i]<.02||t.distIn[i]>g)continue;let a=e-o.x,s=a*a+n*n;s<h[i]&&(h[i]=s,f[i]=o.s,p[i]=_)}}}}let _=new Float32Array(o),v=new Float32Array(o);for(let e=0;e<o;e++){if(t.alpha[e]<.02)continue;let a=t.distIn[e],o=1-pE(l*.65,l*1.15,a);v[e]=o;let s=Math.sin(f[e]/r*1.75)*.14*o,c=Math.max(0,a-l*.72),m=Z(c/u,0,1),h=Math.sin(m*Math.PI*.5)**.66*2.15+Math.sqrt(Z(c/Math.max(1,t.maxDistIn),0,1))*.72;if(c>0&&c<d){let t=Math.exp(-c/(d*.44))*pE(0,3.2*r,c),n=.24+Z(p[e]*3.8,0,1.35),i=Math.sin(f[e]/r*.52+c*.03),a=Math.sin(f[e]/r*1.08-.7)*.45;h+=(i+a)*.16*t*n}let g=(xE((t.bx+e%i)/(44*r),(t.by+Math.floor(e/i))/(44*r),n+223,3)-.5)*.1*(1-o);_[e]=Q(h+g,.2+s,o)}let y=fD(fD(_,i,a),i,a),b=sD(i,a),x=b.getContext(`2d`);if(!x)return;let S=x.createImageData(i,a),C=S.data;for(let e=0;e<a;e++){let n=e*i;for(let o=0;o<i;o++){let u=n+o,d=t.alpha[u];if(d<.02)continue;let[f,p,m]=pD(y,i,a,o,e,5.2/r),[h,g,_]=nD(2*m*f,2*m*p,2*m*m-1),b=t.piece.kind===`plaque`||t.piece.id===`mini-plaque`,x=(c?2.2:b?1.8:4.8)*r*(1-v[u]),[S,w,T]=hD(t,o-f*x,e-p*x),E=S/255,D=w/255,O=T/255,k=v[u],A=.299*E+.587*D+.114*O,j=Math.max(E,D,O)-Math.min(E,D,O),M=Z(h*1.06+.04,0,1.8),N=Z(g*1.07+.05,0,1.8),P=Z(_*1.1+.06,0,1.8),F=M,I=N,ee=P;if(s===`foil-tint`){let e=Z(E*1.24+.06,0,1),t=Z(D*1.24+.06,0,1),n=Z(O*1.24+.06,0,1),r=Z((h+g+_)/3-.55,0,1.4)**1.9*.72;F=e*(.24+M*.96)+r,I=t*(.24+N*.96)+r,ee=n*(.24+P*.96)+r,k>.05&&(F=Q(F,M*Q(.82,e,.55),k*.5),I=Q(I,N*Q(.84,t,.55),k*.5),ee=Q(ee,P*Q(.9,n,.55),k*.5))}else if(s===`silver-print`){if(t.textMask[u]===1)F=.05+Math.max(0,h-.8)*.22,I=.06+Math.max(0,g-.8)*.22,ee=.08+Math.max(0,_-.8)*.24;else if(k>.35)F=M*.96,I=N*.98,ee=P*1.02;else if(j>.22&&A<.82){let e=Z((h+g+_)/3-.55,0,1.5)**1.9*.62;F=E*(.42+M*.76)+e,I=D*(.42+N*.76)+e,ee=O*(.42+P*.76)+e}else F=M*(A>.78?1.05:.92),I=N*(A>.78?1.06:.94),ee=P*(A>.78?1.1:.98)}else{let e=pE(l*1.65,l*.55,t.distIn[u]),n=Z((h+g+_)/3-.6,0,1.5)**2*.54,r=E*(.48+M*.62)+n,i=D*(.48+N*.62)+n,a=O*(.48+P*.62)+n;F=Q(r,M*.98,e*.82),I=Q(i,+N,e*.82),ee=Q(a,P*1.04,e*.82)}let L=e=>e/(1+e*.16);C[u*4]=Z(Math.round(L(F)*255),0,255),C[u*4+1]=Z(Math.round(L(I)*255),0,255),C[u*4+2]=Z(Math.round(L(ee)*255),0,255),C[u*4+3]=Math.round(d*255)}}x.putImageData(S,0,0),e.drawImage(b,t.bx,t.by)}function TD(e,t,n){let r=t.scale,i=t.bw,a=t.bh,o=fE(n+t.bx*43+t.by*71),s=t.piece.seedBeadMode??(t.piece.kind===`sticker`?`satin-stitch`:`contour-beads`);mD(e,t,2,6,5.2,.7);let c=sD(i,a),l=c.getContext(`2d`);if(!l)return;if(s===`satin-stitch`){let o=l.createImageData(i,a),s=o.data,u=14*r;for(let e=0;e<a;e++){let a=e*i;for(let o=0;o<i;o++){let i=a+o,c=t.alpha[i];if(c<.02)continue;let l=t.cellId[i],d=l*53%180*Math.PI/180,f=(t.bx+o)/r,p=(t.by+e)/r,m=f*Math.cos(d)+p*Math.sin(d),h=-f*Math.sin(d)+p*Math.cos(d),g=Math.floor(m*.78),_=(m*.78-g)*Math.PI,v=Math.sin(_),y=(yE(g,l,n+19)-.5)*.16,b=(.5+.5*Math.sin(h*.065+l*.9))**3*.24,x=.74+.3*pE(0,u,t.distIn[i])**.65,S=(.76+.3*v+y)*x,C=t.albedo[i*4]/255,w=t.albedo[i*4+1]/255,T=t.albedo[i*4+2]/255;s[i*4]=Z(Math.round((C*S+b*(.4+C*.6))*255),0,255),s[i*4+1]=Z(Math.round((w*S+b*(.4+w*.6))*255),0,255),s[i*4+2]=Z(Math.round((T*S+b*(.4+T*.6))*255),0,255),s[i*4+3]=Math.round(c*255)}}l.putImageData(o,0,0);let d=eD(t.distIn,i,a,2.4*r,1.9*r);for(let e of d)for(let n of e.pts){let e=Z(Math.round(n.x+n.nx*5*r),0,i-1),o=(Z(Math.round(n.y+n.ny*5*r),0,a-1)*i+e)*4,s=hE(t.albedo[o],t.albedo[o+1],t.albedo[o+2]),c=3.2*r,u=n.x-n.nx*c,d=n.y-n.ny*c,f=n.x+n.nx*c,p=n.y+n.ny*c,m=l.createLinearGradient(u,d,f,p);m.addColorStop(0,gE(s,-.35)),m.addColorStop(.45,gE(s,.36)),m.addColorStop(1,gE(s,-.28)),l.strokeStyle=m,l.lineWidth=1.55*r,l.lineCap=`round`,l.beginPath(),l.moveTo(u,d),l.lineTo(f,p),l.stroke()}e.drawImage(c,t.bx,t.by);return}let u=l.createImageData(i,a),d=u.data;for(let e=0;e<t.alpha.length;e++){let n=t.alpha[e];n<.05||(d[e*4]=Math.round(t.albedo[e*4]*.34),d[e*4+1]=Math.round(t.albedo[e*4+1]*.34),d[e*4+2]=Math.round(t.albedo[e*4+2]*.34),d[e*4+3]=Math.round(n*255))}l.putImageData(u,0,0);let f=t.piece.kind===`plaque`,p=t.piece.kind===`mini`,m=(p||f?3.7:4.5)*r,h=(p?4.3:f?4.2:5)*r,g=h*.9,_=m*.8,v=(e,t,n,i,a,s)=>{let c=gE(i,(o()-.5)*.22);l.save(),l.translate(e,t),l.rotate(n),l.fillStyle=`rgba(0,0,0,0.62)`,l.beginPath(),l.ellipse(.3*r,.7*r,a*.52,s*.54,0,0,Math.PI*2),l.fill();let u=l.createLinearGradient(0,-s*.55,0,s*.55);u.addColorStop(0,gE(c,.62)),u.addColorStop(.32,c),u.addColorStop(.78,gE(c,-.44)),u.addColorStop(1,gE(c,-.18)),l.fillStyle=u;let d=a*.48,f=s*.48;l.beginPath(),l.roundRect(-d,-f,d*2,f*2,f*.88),l.fill(),l.fillStyle=`rgba(255,255,255,0.82)`,l.beginPath(),l.ellipse(-d*.1,-f*.36,d*.56,f*.22,0,0,Math.PI*2),l.fill(),l.fillStyle=`rgba(0,0,0,0.45)`,l.beginPath(),l.arc(-d*.88,0,f*.24,0,Math.PI*2),l.arc(d*.88,0,f*.24,0,Math.PI*2),l.fill(),l.restore()};if(f){for(let e=3*r;e<a-3*r;e+=m)for(let n=3*r;n<i-3*r;n+=h){let s=Z(Math.round(n),0,i-1),c=Z(Math.round(e),0,a-1),l=c*i+s;if(t.alpha[l]<.5)continue;let u=0,d=Math.max(1,Math.round(1.3*r));for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++){let r=Z(c+e*d,0,a-1)*i+Z(s+n*d,0,i-1);t.textMask[r]&&u++}let f=t.textMask[l]===1||u>=5?`#12151e`:`#f4f2ea`;v(n+(o()-.5)*.35*r,e+(o()-.5)*.35*r,(o()-.5)*.08,f,g,_)}let e=eD(t.distIn,i,a,2.5*r,h*.94);for(let t of e)for(let e of t.pts)v(e.x,e.y,Math.atan2(e.ty,e.tx),`#ece9df`,g,_)}else{let e=Math.min(t.maxDistIn-1.2*r,90*r),n=2.6*r;for(let s=2.6*r;s<=e;s+=m){n=s;let e=eD(t.distIn,i,a,s,h);for(let n of e)for(let e of n.pts){let n=Z(Math.round(e.x),0,i-1),s=Z(Math.round(e.y),0,a-1)*i+n;if(t.alpha[s]<.45)continue;let c=hE(t.albedo[s*4],t.albedo[s*4+1],t.albedo[s*4+2]),l=Math.atan2(e.ty,e.tx)+(o()-.5)*.1;v(e.x+(o()-.5)*.35*r,e.y+(o()-.5)*.35*r,l,c,g,_)}}for(let e=2;e<a-2;e+=m)for(let s=2;s<i-2;s+=h){let c=Z(Math.round(s),0,i-1),l=Z(Math.round(e),0,a-1)*i+c;if(t.distIn[l]>n+.6*r){let n=hE(t.albedo[l*4],t.albedo[l*4+1],t.albedo[l*4+2]);v(s,e,(o()-.5)*.4,n,g,_)}}}e.drawImage(c,t.bx,t.by)}function ED(e,t=1){let n=Math.ceil(18*t),r=[];for(let i of e.pieces){let a=dD(i,e.width,e.height,t,n);a&&r.push(a)}return{scene:e,scale:t,pieces:r}}function eO(e,t,n,r={}){let i=r.scale??1,a=r.seed??5902,o=r.metal??`silver`,s=r.gridPitch??5.2,c=n&&`pieces`in n&&!(`width`in n)?n:ED(n??{width:600,height:720,background:`#05060a`,showFrameChrome:!0,pieces:[{id:`plaque`,kind:`plaque`,d:function(e,t,n,r,i,a,o,s){return`M69 ${t} H305 Q320 ${t} 320 63 V89 Q320 104 335 104 H385 Q400 104 400 119 V143 Q400 158 385 158 H167 Q${i} 158 ${i} 143 V119 Q${i} 104 137 104 H69 Q${e} 104 ${e} 89 V63 Q${e} ${t} 69 ${t} Z`}(54,48,266,56,152,248,54,15),fill:`#f5f2ea`,marble:`travertine`,acrylic:`backprint`,balloon:`silver-print`,fabric:`ribbed`,woodAngleDeg:0,seedBeadMode:`contour-beads`,texts:[{text:`LAB 059`,x:76,y:90,size:36,fill:`#141720`,weight:900,letterSpacing:2.2},{text:`10 STYLES`,x:170,y:143,size:31,fill:`#141720`,weight:900,letterSpacing:1.8}]},{id:`letter-p`,kind:`letter`,d:`M30 172 C30 144, 54 136, 86 136 H122 C164 136, 186 164, 184 204 C182 246, 154 268, 114 268 H94 V308 C94 334, 78 344, 58 344 C38 344, 30 330, 30 306 Z`,fill:`#1754cc`,tx:0,ty:14,pivotX:106,pivotY:242,rotateDeg:-5.5,marble:`lapis`,acrylic:`tinted-blue`,balloon:`foil-tint`,fabric:`suede`,woodAngleDeg:88,seedBeadMode:`contour-beads`,details:[{d:aD(88,174,46,42,20),fill:`#0b2c78`,cloison:!0},{d:iD(76,242,13,8.5),fill:`#a3e635`,stroke:`#0d265c`,strokeWidth:2.5},{d:iD(112,236,13,8.5),fill:`#a3e635`,stroke:`#0d265c`,strokeWidth:2.5},{d:rD(79,241,3.6),fill:`#0f172a`,cloison:!1},{d:rD(115,235,3.6),fill:`#0f172a`,cloison:!1}]},{id:`letter-l`,kind:`letter`,d:`M172 178 C172 146, 198 134, 224 134 C252 134, 272 150, 272 182 V258 H302 C326 258, 336 274, 334 298 C332 322, 318 336, 294 336 H204 C178 336, 172 320, 172 296 Z`,fill:`#1a5bd1`,accent:`#f8fafc`,pattern:`checker`,patternStep:21,tx:0,ty:10,pivotX:240,pivotY:238,rotateDeg:6.5,marble:`carrara-checker`,acrylic:`backprint`,balloon:`silver-print`,fabric:`twill`,woodAngleDeg:18,seedBeadMode:`contour-beads`,details:[{d:rD(206,180,17),fill:`#ffffff`,stroke:`#111827`,strokeWidth:3.5},{d:rD(244,180,17),fill:`#ffffff`,stroke:`#111827`,strokeWidth:3.5},{d:rD(210,182,7.5),fill:`#111827`,cloison:!1},{d:rD(248,182,7.5),fill:`#111827`,cloison:!1},{d:rD(213,178,2.6),fill:`#ffffff`,cloison:!1},{d:rD(251,178,2.6),fill:`#ffffff`,cloison:!1}]},{id:`letter-a`,kind:`letter`,d:`M358 158 C374 146, 404 148, 418 166 C428 178, 434 198, 444 218 C454 240, 466 266, 474 296 C480 322, 466 342, 442 344 C420 346, 406 336, 400 318 L394 300 H352 L346 318 C338 338, 322 346, 302 342 C280 338, 272 318, 282 292 C294 260, 310 228, 326 196 C336 176, 344 166, 358 158 Z`,fill:`#97e219`,tx:-10,ty:16,pivotX:374,pivotY:256,rotateDeg:-4,marble:`malachite`,acrylic:`speckled-lime`,balloon:`foil-tint`,fabric:`fleece`,woodAngleDeg:-14,rugShaggy:!0,seedBeadMode:`contour-beads`,details:[{d:`M375 204 L356 254 H394 Z`,fill:`#1550c4`,stroke:`#0c3b20`,strokeWidth:2.5},{d:iD(324,314,12,8.5),fill:`#1550c4`,stroke:`#0c3b20`,strokeWidth:2},{d:iD(422,314,12,8.5),fill:`#1550c4`,stroke:`#0c3b20`,strokeWidth:2}]},{id:`letter-y`,kind:`letter`,d:`M440 166 C440 146, 456 138, 476 138 C494 138, 502 150, 508 168 L518 198 L528 168 C534 150, 544 138, 560 138 C580 138, 592 152, 588 176 L552 248 V314 C552 336, 538 344, 518 344 C498 344, 484 336, 484 314 V248 L444 182 C440 176, 440 171, 440 166 Z`,fill:`#89919e`,accent:`#f1f5f9`,pattern:`quilt`,patternStep:28,tx:-12,ty:14,pivotX:514,pivotY:242,rotateDeg:3.5,marble:`slate`,acrylic:`crystal-clear`,balloon:`silver-print`,fabric:`quilted`,woodAngleDeg:90,seedBeadMode:`contour-beads`,details:[{d:iD(496,224,10,12),fill:`#a3e635`,stroke:`#2c3340`,strokeWidth:2},{d:iD(534,224,10,12),fill:`#a3e635`,stroke:`#2c3340`,strokeWidth:2}]},{id:`ribbon`,kind:`mascot`,d:`M392 86 C392 60, 424 54, 446 68 L498 98 C524 114, 516 146, 490 144 L456 142 L446 174 C438 198, 404 198, 396 172 L390 142 C376 130, 392 104, 392 86 Z`,fill:`#f44c7f`,accent:`#fff5f8`,pattern:`stripes`,patternStep:17,patternAngleDeg:26,tx:12,ty:-4,pivotX:446,pivotY:126,rotateDeg:-6,marble:`rose`,acrylic:`backprint`,balloon:`silver-print`,fabric:`ribbed`,woodAngleDeg:24,seedBeadMode:`contour-beads`,details:[{d:rD(416,152,6.2),fill:`#38bdf8`,stroke:`#1d4ed8`,strokeWidth:1.6},{d:rD(434,158,6.2),fill:`#38bdf8`,stroke:`#1d4ed8`,strokeWidth:1.6}]},{id:`st-globe`,kind:`sticker`,d:rD(384,466,44),fill:`#181c26`,tx:0,ty:0,pivotX:384,pivotY:466,rotateDeg:6,marble:`slate`,acrylic:`crystal-clear`,balloon:`sticker-pouch`,fabric:`twill`,woodAngleDeg:0,seedBeadMode:`satin-stitch`,details:[{d:rD(384,466,36),fill:`#f1f5f9`},{d:iD(384,466,18,36),fill:`none`,stroke:`#181c26`,strokeWidth:5},{d:`M348 466 H420 M384 430 V502 M354 448 H414 M354 484 H414`,fill:`none`,stroke:`#181c26`,strokeWidth:4.5}]},{id:`st-sunburst`,kind:`sticker`,d:aD(112,424,108,86,14),fill:`#7d4425`,tx:0,ty:0,pivotX:166,pivotY:467,rotateDeg:-7,marble:`stone`,acrylic:`backprint`,balloon:`sticker-pouch`,fabric:`suede`,woodAngleDeg:4,seedBeadMode:`satin-stitch`,details:[{d:oD(166,467,36,22,12,0),fill:`#15803d`},{d:rD(166,467,21),fill:`#facc15`},{d:rD(166,467,11),fill:`#ea580c`}]},{id:`st-hills`,kind:`sticker`,d:aD(410,434,106,86,14),fill:`#c2ec1c`,tx:0,ty:0,pivotX:463,pivotY:477,rotateDeg:5,marble:`malachite`,acrylic:`backprint`,balloon:`sticker-pouch`,fabric:`twill`,woodAngleDeg:-6,seedBeadMode:`satin-stitch`,details:[{d:rD(462,460,18),fill:`#f97316`},{d:`M410 500 Q442 464 476 488 T516 480 V520 H410 Z`,fill:`#127c44`},{d:`M454 520 Q482 486 516 496 V520 Z`,fill:`#ef4444`},{d:rD(455,458,3.2),fill:`#111827`,cloison:!1},{d:rD(469,458,3.2),fill:`#111827`,cloison:!1}]},{id:`st-heart`,kind:`sticker`,d:aD(236,414,126,92,15),fill:`#ff89b5`,tx:0,ty:0,pivotX:299,pivotY:460,rotateDeg:-2,marble:`rose`,acrylic:`backprint`,balloon:`sticker-pouch`,fabric:`twill`,woodAngleDeg:0,seedBeadMode:`satin-stitch`,details:[{d:function(e,t,n){return`M${e.toFixed(1)} ${489.88.toFixed(1)} C${(e-n*1.15).toFixed(1)} ${468.12.toFixed(1)}, ${(e-n*1.18).toFixed(1)} ${(t-n*.72).toFixed(1)}, ${(e-n*.45).toFixed(1)} ${(t-n*.76).toFixed(1)} C${(e-n*.14).toFixed(1)} ${(t-n*.78).toFixed(1)}, ${e.toFixed(1)} ${(t-n*.5).toFixed(1)}, ${e.toFixed(1)} ${(t-n*.36).toFixed(1)} C${e.toFixed(1)} ${(t-n*.5).toFixed(1)}, ${302.76.toFixed(1)} ${(t-n*.78).toFixed(1)}, ${313.3.toFixed(1)} ${(t-n*.76).toFixed(1)} C${338.12.toFixed(1)} ${(t-n*.72).toFixed(1)}, ${337.1.toFixed(1)} ${468.12.toFixed(1)}, ${e.toFixed(1)} ${489.88.toFixed(1)} Z`}(298,462,34),fill:`#e11d48`},{d:rD(324,444,13),fill:`#161820`},{d:rD(324,444,4.5),fill:`#f43f5e`},{d:oD(264,442,13,6,6,15),fill:`#97e219`},{d:`M286 462 Q298 474 310 462`,fill:`none`,stroke:`#fff5f8`,strokeWidth:3.5,lineCap:`round`,cloison:!1}]},{id:`st-badge`,kind:`sticker`,d:aD(468,496,102,86,14),fill:`#184299`,tx:0,ty:0,pivotX:519,pivotY:539,rotateDeg:4.5,marble:`lapis`,acrylic:`backprint`,balloon:`sticker-pouch`,fabric:`suede`,woodAngleDeg:90,seedBeadMode:`satin-stitch`,details:[{d:aD(544,496,26,86,8),fill:`#f97316`},{d:rD(508,539,27),fill:`#fef3c7`}],texts:[{text:`K`,x:496,y:551,size:34,fill:`#151822`,weight:900}]},{id:`st-comet`,kind:`sticker`,d:aD(444,574,112,82,14),fill:`#e8ecf2`,tx:0,ty:0,pivotX:500,pivotY:615,rotateDeg:-5,marble:`travertine`,acrylic:`backprint`,balloon:`sticker-pouch`,fabric:`ribbed`,woodAngleDeg:0,seedBeadMode:`satin-stitch`,details:[{d:`M454 590 L526 604 L510 644 L452 612 Z`,fill:`#f43f5e`},{d:rD(522,622,20),fill:`#0ea5e9`},{d:rD(522,622,12),fill:`#facc15`},{d:rD(522,622,5.5),fill:`#e11d48`}]},{id:`st-target`,kind:`sticker`,d:aD(354,594,98,88,14),fill:`#ec4899`,tx:0,ty:0,pivotX:403,pivotY:638,rotateDeg:4,marble:`rose`,acrylic:`backprint`,balloon:`sticker-pouch`,fabric:`twill`,woodAngleDeg:10,seedBeadMode:`satin-stitch`,details:[{d:rD(403,638,33),fill:`#facc15`},{d:rD(403,638,24),fill:`#f43f5e`},{d:rD(403,638,15),fill:`#ffffff`},{d:rD(403,638,7),fill:`#ec4899`}]},{id:`st-spark`,kind:`sticker`,d:aD(252,598,98,86,14),fill:`#127d44`,tx:0,ty:0,pivotX:301,pivotY:641,rotateDeg:-2.5,marble:`malachite`,acrylic:`backprint`,balloon:`sticker-pouch`,fabric:`fleece`,woodAngleDeg:85,seedBeadMode:`satin-stitch`,details:[{d:`M301 609 V673 M269 641 H333 M278 618 L324 664 M324 618 L278 664`,fill:`none`,stroke:`#f8fafc`,strokeWidth:11,lineCap:`round`}]},{id:`st-saturn`,kind:`sticker`,d:aD(146,588,108,86,14),fill:`#0ea5e9`,tx:0,ty:0,pivotX:200,pivotY:631,rotateDeg:5,marble:`lapis`,acrylic:`tinted-blue`,balloon:`sticker-pouch`,fabric:`twill`,woodAngleDeg:-5,seedBeadMode:`satin-stitch`,details:[{d:`M158 644 Q200 608 244 624 Q202 658 158 644 Z`,fill:`#facc15`},{d:rD(200,630,23),fill:`#ff5d97`},{d:rD(192,628,3.2),fill:`#111827`,cloison:!1},{d:rD(208,628,3.2),fill:`#111827`,cloison:!1}]},{id:`st-wave`,kind:`sticker`,d:aD(48,550,104,88,14),fill:`#4c1d95`,accent:`#facc15`,pattern:`waves`,patternStep:15,tx:0,ty:0,pivotX:100,pivotY:594,rotateDeg:-6.5,marble:`stone`,acrylic:`backprint`,balloon:`sticker-pouch`,fabric:`twill`,woodAngleDeg:0,seedBeadMode:`satin-stitch`,details:[{d:rD(100,594,27),fill:`#fef9c3`,stroke:`#151822`,strokeWidth:3},{d:`M102 574 L87 596 H99 L94 614 L114 590 H101 Z`,fill:`#ea580c`,stroke:`#151822`,strokeWidth:2}]},{id:`st-burst`,kind:`sticker`,d:aD(38,466,102,90,14),fill:`#0284c7`,tx:0,ty:0,pivotX:89,pivotY:511,rotateDeg:6,marble:`lapis`,acrylic:`backprint`,balloon:`sticker-pouch`,fabric:`twill`,woodAngleDeg:14,seedBeadMode:`satin-stitch`,details:[{d:aD(38,514,102,42,8),fill:`#16a34a`},{d:oD(92,510,29,13,8,12),fill:`#ff5d97`,stroke:`#111827`,strokeWidth:2.2},{d:rD(92,510,9),fill:`#fef08a`}]},{id:`mini-1`,kind:`mini`,d:rD(232,540,24),fill:`#97e219`,marble:`malachite`,acrylic:`speckled-lime`,balloon:`foil-tint`,fabric:`fleece`,woodAngleDeg:0,seedBeadMode:`contour-beads`,details:[{d:rD(225,539,4),fill:`#151822`,cloison:!1},{d:rD(239,539,4),fill:`#151822`,cloison:!1}]},{id:`mini-2`,kind:`mini`,d:aD(260,518,42,44,14),fill:`#f44c7f`,accent:`#ffffff`,pattern:`checker`,patternStep:11,tx:0,ty:0,pivotX:281,pivotY:540,rotateDeg:7,marble:`rose`,acrylic:`backprint`,balloon:`silver-print`,fabric:`twill`,woodAngleDeg:20,seedBeadMode:`contour-beads`,details:[{d:rD(274,532,5.5),fill:`#ffffff`,stroke:`#111827`,strokeWidth:1.8},{d:rD(288,532,5.5),fill:`#ffffff`,stroke:`#111827`,strokeWidth:1.8},{d:rD(275,533,2.3),fill:`#111827`,cloison:!1},{d:rD(289,533,2.3),fill:`#111827`,cloison:!1}]},{id:`mini-3`,kind:`mini`,d:oD(326,538,26,15,6,0),fill:`#facc15`,marble:`travertine`,acrylic:`backprint`,balloon:`foil-tint`,fabric:`fleece`,woodAngleDeg:-10,seedBeadMode:`contour-beads`,details:[{d:rD(326,538,8),fill:`#1550c4`}]},{id:`mini-4`,kind:`mini`,d:aD(348,520,40,44,12),fill:`#1652cc`,tx:0,ty:0,pivotX:368,pivotY:542,rotateDeg:-5,marble:`lapis`,acrylic:`tinted-blue`,balloon:`foil-tint`,fabric:`suede`,woodAngleDeg:85,seedBeadMode:`contour-beads`,details:[{d:iD(362,538,4.5,6),fill:`#a3e635`},{d:iD(375,538,4.5,6),fill:`#a3e635`}]},{id:`mini-plaque`,kind:`mini`,d:aD(244,558,110,28,9),fill:`#f5f2ea`,marble:`travertine`,acrylic:`backprint`,balloon:`silver-print`,fabric:`ribbed`,woodAngleDeg:0,seedBeadMode:`satin-stitch`,texts:[{text:`PLAY 059`,x:256,y:578,size:17,fill:`#151822`,weight:900}]}]},i),l=c.scene,u=c.scale,d=Math.round(l.width*u),f=Math.round(l.height*u);t.width!==d&&(t.width=d),t.height!==f&&(t.height=f);let p=t.getContext(`2d`,{willReadFrequently:!0});if(!p)return;p.fillStyle=l.background??`#05060a`,p.fillRect(0,0,d,f);let m=p.createRadialGradient(d*.5,f*.28,d*.05,d*.5,f*.45,d*.72);m.addColorStop(0,e===`acrylic`?`rgba(34, 48, 72, 0.42)`:`rgba(26, 32, 46, 0.28)`),m.addColorStop(1,`rgba(5, 6, 10, 0)`),p.fillStyle=m,p.fillRect(0,0,d,f),(r.showFrameChrome??l.showFrameChrome??!0)&&function(e,t,n,r){e.save(),e.scale(r,r),e.font=`700 10.5px "Space Grotesk","Inter",system-ui,sans-serif`,e.fillStyle=`#38bdf8`,e.beginPath(),e.roundRect(22,16,62,18,9),e.fill(),e.fillStyle=`#071019`,e.fillText(`LAB 059`,31,29),e.fillStyle=`#ff85b3`,e.beginPath(),e.roundRect(90,16,98,18,9),e.fill(),e.fillStyle=`#180710`,e.fillText(`2.5D SDF BENCH`,99,29),e.fillStyle=`rgba(226,232,240,0.68)`,e.textAlign=`right`,e.fillText(`PURE CODE · ZERO ASSETS`,t-22,29),e.textAlign=`left`,e.fillStyle=`rgba(226,232,240,0.58)`,e.font=`600 10px "Space Grotesk","Inter",system-ui,sans-serif`,e.fillText(`SINGLE BASE · 10 PHYSICAL SURFACES`,22,392),e.textAlign=`right`,e.fillText(`EDT + NORMAL + MATCAP`,t-22,392),e.textAlign=`left`,e.fillStyle=`rgba(226,232,240,0.55)`,e.fillText(`059_V2`,22,n-14),e.fillStyle=`#a3e635`,e.beginPath(),e.roundRect(t-84,n-28,62,19,9.5),e.fill(),e.fillStyle=`#091404`,e.textAlign=`center`,e.font=`800 10.5px "Space Grotesk","Inter",system-ui,sans-serif`,e.fillText(`10 / 10`,t-53,n-15),e.restore()}(p,l.width,l.height,u);for(let t=0;t<c.pieces.length;t++){let n=c.pieces[t],r=a+t*197;switch(e){case`perler`:gD(p,n,s,r);break;case`enamel`:vD(p,n,o);break;case`acrylic`:yD(p,n,r);break;case`marble`:bD(p,n,r);break;case`patch`:xD(p,n,r);break;case`wood`:SD(p,n,r);break;case`rug`:CD(p,n,r);break;case`balloon`:wD(p,n,r);break;case`bead`:_D(p,n,s,r);break;case`seedbead`:TD(p,n,r)}}}function tO(e,t,n={},r=`image/png`){let i=document.createElement(`canvas`);return eO(e,i,t,n),i.toDataURL(r)}var nO=[{id:`first-thread`,title:`First Thread`,hint:`Slide any plate onto the steel sleeve`,material:`enamel`,metal:`silver`,scoreRef:`9.3`,primary:`#1e5fe8`,accent:`#f3f2ec`,label:`LOAD`},{id:`heavy-red`,title:`Heavy Red`,hint:`Thread a 25 kg bumper plate`,material:`enamel`,metal:`gold`,scoreRef:`9.3`,primary:`#e52d24`,accent:`#f8fafc`,label:`25`},{id:`micro-master`,title:`Micro Steel`,hint:`Thread a 1.25 kg chrome change plate`,material:`bead`,scoreRef:`9.3`,primary:`#7c8b96`,accent:`#f0b91e`,label:`1.25`},{id:`club-100`,title:`Century Club`,hint:`Load 100 kg or more total on the bar`,material:`perler`,scoreRef:`9.2`,primary:`#1fa356`,accent:`#f3f2ec`,label:`100`},{id:`club-140`,title:`Three-Plate Pull`,hint:`Load 140 kg or more total on the bar`,material:`patch`,scoreRef:`9.1`,primary:`#e52d24`,accent:`#f0b91e`,label:`140`},{id:`floor-drop`,title:`Mat Drop`,hint:`Drop a plate onto the EPDM rubber tiles`,material:`acrylic`,scoreRef:`9.0`,primary:`#1e5fe8`,accent:`#f8fafc`,label:`THUD`},{id:`target-hit`,title:`Dialed In`,hint:`Hit any called target on the ruler`,material:`balloon`,scoreRef:`9.1`,primary:`#f0b91e`,accent:`#1e5fe8`,label:`LOCK`}],rO=new Map;function iO(e){let t=rO.get(e.id);if(t)return t;let n=ED(function(e){let t=e.material===`enamel`||e.material===`patch`||e.material===`bead`?rD(90,90,72):e.material===`balloon`?oD(90,90,76,48,8):aD(18,22,144,136,28);return{width:180,height:180,background:`#161a1d`,showFrameChrome:!1,pieces:[{id:`badge-${e.id}`,kind:e.material===`enamel`?`plaque`:`sticker`,d:t,fill:e.primary,accent:e.accent,pattern:e.material===`perler`?`stripes`:e.material===`patch`?`checker`:void 0,patternStep:20,acrylic:e.material===`acrylic`?`tinted-blue`:void 0,balloon:e.material===`balloon`?`foil-tint`:void 0,fabric:e.material===`patch`?`twill`:void 0,details:[{d:rD(90,90,44),fill:`#f4f4ee`,stroke:`#14171a`,strokeWidth:4}],texts:[{text:e.label,x:90,y:98,size:e.label.length>=4?22:30,fill:`#14171a`,weight:900}]}]}}(e),.85),r=tO(e.material,n,{metal:e.metal??`silver`});return rO.set(e.id,r),r}var aO=class{unlocked=new Set;constructor(){try{let e=localStorage.getItem(`iron-load:badges`);if(e)for(let t of JSON.parse(e))this.unlocked.add(t)}catch{}}unlock(e){if(this.unlocked.has(e))return null;let t=nO.find(t=>t.id===e);if(!t)return null;this.unlocked.add(e);try{localStorage.setItem(`iron-load:badges`,JSON.stringify([...this.unlocked]))}catch{}return t}count(){return this.unlocked.size}},oO=20,sO=document.getElementById(`stage`),cO=document.getElementById(`weight-flow`);cO.format={maximumFractionDigits:2},cO.update(60);var lO=document.getElementById(`target-chip`),uO=document.getElementById(`ruler-input`),dO=document.getElementById(`ruler-current`),fO=document.getElementById(`ruler-target`),pO=document.getElementById(`side-readout`),mO=document.getElementById(`status-hint`),hO=document.getElementById(`btn-bar-20`),gO=document.getElementById(`btn-bar-15`),_O=document.getElementById(`btn-target`),vO=document.getElementById(`btn-collar`),yO=document.getElementById(`btn-badges`),bO=document.getElementById(`badge-preview-stack`),xO=document.getElementById(`badge-count`),SO=document.getElementById(`btn-cam`),CO=document.getElementById(`cam-label`),wO=document.getElementById(`btn-skin`),TO=document.getElementById(`skin-label`),EO=document.getElementById(`btn-style`),ek=document.getElementById(`style-label`),tk=document.getElementById(`btn-sound`),nk=document.getElementById(`btn-strip`),rk=document.getElementById(`plate-rack`),ik=document.getElementById(`drag-badge`),ak=document.getElementById(`badge-toast`),ok=document.getElementById(`badge-toast-img`),sk=document.getElementById(`badge-toast-title`),ck=document.getElementById(`badge-toast-sub`),lk=document.getElementById(`badge-drawer`),uk=document.getElementById(`badge-grid`),dk=document.getElementById(`btn-close-badges`),$=new ws(20),fk=new sE(sO),pk=new dE,mk=new aO;$.loadSeatedStack([20]);var hk=`three-quarter`,gk=`boutique`,_k=`bayer-8`,vk=null,yk=60,bk=60,xk,Sk=0,Ck=[`heavy-red`,`club-100`,`target-hit`];function wk(){xO.textContent=`${mk.count()}/${nO.length}`,bO.innerHTML=``;for(let e of Ck){let t=nO.find(t=>t.id===e);if(!t)continue;let n=document.createElement(`img`);n.src=iO(t),n.alt=``,mk.unlocked.has(e)||(n.className=`is-preview-locked`),bO.appendChild(n)}}function Tk(e){hk=e,fk.setCameraPreset(e),CO.textContent=nE.find(t=>t.id===e)?.label??e}function Ek(e){gk=e,fk.setSkin(e),TO.textContent=rE.find(t=>t.id===e)?.label??e}function eA(e){_k=e,fk.setArtStyle(e),ek.textContent=iE.find(t=>t.id===e)?.label??e}function tA(e){let t=mk.unlock(e);t&&function(e){ok.src=iO(e),sk.textContent=e.title,ck.textContent=`${e.material} badge · ${e.hint}`,ak.hidden=!1,pk.playBadgeUnlock(),window.clearTimeout(xk),xk=window.setTimeout(()=>{ak.hidden=!0},4e3),wk(),lk.hidden||nA()}(t)}function nA(){uk.innerHTML=``;for(let e of nO){let t=document.createElement(`div`),n=mk.unlocked.has(e.id);t.className=`badge-card${n?``:` is-locked`}`;let r=document.createElement(`img`);r.src=iO(e),r.alt=e.title;let i=document.createElement(`div`);i.className=`badge-card-title`,i.textContent=n?e.title:`${e.title}`;let a=document.createElement(`div`);a.className=`badge-card-meta`,a.textContent=n?`${e.material} · unlocked`:`locked · ${e.hint}`,t.append(r,i,a),uk.appendChild(t)}}function rA(e){let t=(e-oO)/200*100;return Math.max(0,Math.min(100,t))}function iA(){let e=$.getTotalLoadedKg(),t=$.getEachSideKgList();if(e!==yk&&(cO.update(e),yk=e),pO.textContent=`Each side: ${t.length===0?`Bar only`:t.map(e=>F(e)).join(`, `)}`,dO.style.left=`${rA(e)}%`,vk!==null){fO.hidden=!1,fO.style.left=`${rA(vk)}%`,lO.hidden=!1;let t=Math.abs(e-vk)<.01;lO.textContent=t?`Locked ${F(vk)} kg`:`Goal ${F(vk)} kg`,lO.classList.toggle(`is-hit`,t),t&&Sk<=0&&(Sk=1.2,$.collarLocked=!0,vO.classList.add(`is-active`),pk.playCollarLock(),tA(`target-hit`),mO.textContent=`Target locked — drag Target or Ruler for next call`)}else fO.hidden=!0,lO.hidden=!0,lO.classList.remove(`is-hit`);e>=100&&tA(`club-100`),e>=140&&tA(`club-140`)}function aA(e){$.barKg!==e&&(pk.unlock(),$.setBarKg(e),fk.buildBarbell(e),hO.classList.toggle(`is-active`,e===20),gO.classList.toggle(`is-active`,e===15),vO.classList.remove(`is-active`),pk.playBarSwitch(),mO.textContent=`${e} kg Olympic bar loaded`,iA())}var oA=null,sA=0;function cA(e,t,n,r){$.collarLocked&&($.collarLocked=!1,vO.classList.remove(`is-active`));let i=fk.screenToBarPlane(t,n),a=Math.max(ys($.barKg).sleeveEnd+.14,Math.min(1.55,i.x)),o=Math.max(.24,Math.min(.85,i.y)),s=$.spawnPlate(e,a,o,0);$.startGrab(s.id,a,o,0),oA=r,sA=0,sO.classList.add(`is-grabbing`),pk.playGrab(e),mO.textContent=e>=20?`Holding ${F(e)} kg — feel the sag! Hoist high & align hole`:e<=2.5?`Holding ${F(e)} kg — featherlight micro plate`:`Holding ${F(e)} kg — line up bore with sleeve tip`,lA(e,t,n)}function lA(e,t,n){e===null?ik.hidden=!0:(ik.hidden=!1,ik.textContent=`${F(e)} kg`,ik.style.left=`${t}px`,ik.style.top=`${n}px`)}function uA(e){oA!==null&&(e&&e.pointerId!==oA||($.releaseGrab(),oA=null,sO.classList.remove(`is-grabbing`),lA(null,0,0)))}sO.addEventListener(`pointerdown`,e=>{pk.unlock();let t=fk.pickPlateId(e.clientX,e.clientY,$.plates);if(t===null)return;let n=$.plates.find(e=>e.id===t);if(!n)return;if($.collarLocked&&n.onSleeve){mO.textContent=`Collar locked — unlock Collar first to pull plates off`;return}let r=fk.screenToBarPlane(e.clientX,e.clientY);$.startGrab(n.id,r.x,r.y,0)&&(oA=e.pointerId,sA=0,sO.setPointerCapture(e.pointerId),sO.classList.add(`is-grabbing`),pk.playGrab(n.kg),lA(n.kg,e.clientX,e.clientY))}),window.addEventListener(`pointermove`,e=>{if(oA===null||e.pointerId!==oA||!$.grab)return;let t=fk.screenToBarPlane(e.clientX,e.clientY),n=Math.max(ys($.barKg).sleeveStart+.02,Math.min(1.62,t.x)),r=Math.max(.14,Math.min(.95,t.y));$.updateGrabTarget(n,r,sA);let i=$.plates.find(e=>e.id===$.grab.plateId);lA(i?i.kg:null,e.clientX,e.clientY)}),window.addEventListener(`pointerup`,uA),window.addEventListener(`pointercancel`,uA),window.addEventListener(`wheel`,e=>{$.grab&&(e.preventDefault(),$.adjustGrabTilt(e.deltaY*-.0018))},{passive:!1}),window.addEventListener(`keydown`,e=>{if(e.target instanceof HTMLInputElement)return;let t=e.key.toLowerCase();if(t===`m`){tk.click();return}if(t===`v`){SO.click();return}if(t===`g`){wO.click();return}if(t===`p`){EO.click();return}if(t===`c`){nk.click();return}if(t===`b`){aA($.barKg===20?15:20);return}t===`q`&&$.grab&&$.adjustGrabTilt(.1),t===`e`&&$.grab&&$.adjustGrabTilt(-.1);let n=N.find(e=>e.keyHint===t);if(n){pk.unlock();let e=ys($.barKg);$.spawnPlate(n.kg,e.sleeveEnd+.16,hs+.08,0),pk.playGrab(n.kg),mO.textContent=`Dropped ${n.label} kg plate near sleeve — drag to thread!`}}),uO.addEventListener(`input`,()=>{pk.unlock();let e=Number(uO.value);vk=e,_O.classList.add(`is-active`),Math.abs(e-bk)>=2.5&&(pk.playRulerTick(),bk=e),iA()}),hO.addEventListener(`click`,()=>aA(20)),gO.addEventListener(`click`,()=>aA(15)),_O.addEventListener(`click`,function(){pk.unlock();let e=$.barKg+20,t=[60,70,80,87.5,95,100,112.5,120,132.5,140,155,165,180,192.5].filter(t=>t>=e&&t!==$.getTotalLoadedKg()),n=t[Math.floor(Math.random()*t.length)]??140;vk=n,uO.value=String(n),$.collarLocked=!1,vO.classList.remove(`is-active`),_O.classList.add(`is-active`),pk.playRulerTick(),mO.textContent=`Goal ${F(n)} kg — heave plates onto the sleeve`,iA()}),vO.addEventListener(`click`,function(){pk.unlock(),$.collarLocked=!$.collarLocked,vO.classList.toggle(`is-active`,$.collarLocked),pk.playCollarLock(),mO.textContent=$.collarLocked?`Collar locked on sleeve`:`Collar released`}),yO.addEventListener(`click`,()=>{let e=!lk.hidden;lk.hidden=e,e||nA()}),dk.addEventListener(`click`,()=>{lk.hidden=!0}),SO.addEventListener(`click`,()=>{let e=nE[(nE.findIndex(e=>e.id===hk)+1)%nE.length];Tk(e.id),mO.textContent=`Camera: ${e.label}`}),wO.addEventListener(`click`,()=>{let e=rE[(rE.findIndex(e=>e.id===gk)+1)%rE.length];Ek(e.id),mO.textContent=`Gym skin: ${e.label}`}),EO.addEventListener(`click`,()=>{let e=iE[(iE.findIndex(e=>e.id===_k)+1)%iE.length];eA(e.id),mO.textContent=`Art style: ${e.label}`}),tk.addEventListener(`click`,()=>{pk.unlock(),pk.setMuted(!pk.muted),tk.textContent=pk.muted?`Muted`:`Sound`,tk.classList.toggle(`is-active`,!pk.muted)}),nk.addEventListener(`click`,()=>{pk.unlock(),$.clearAllPlates(),vO.classList.remove(`is-active`),pk.playBarSwitch(),mO.textContent=`Bar stripped — drag plates from the rack below`,iA()}),tk.textContent=pk.muted?`Muted`:`Sound`,tk.classList.toggle(`is-active`,!pk.muted),function(){rk.innerHTML=``;for(let e of N){let t=document.createElement(`button`);t.type=`button`,t.className=`plate-btn`,t.setAttribute(`aria-label`,`Grab ${e.label} kg plate`),t.dataset.kg=String(e.kg);let n=Math.round(30+e.radiusRatio*26),r=document.createElement(`span`);r.className=`plate-disc`,r.style.setProperty(`--disc-size`,`${n}px`),r.style.setProperty(`--disc-color`,e.color),r.style.setProperty(`--disc-rim`,e.rimColor);let i=document.createElement(`span`);i.className=`plate-label`,i.textContent=e.label;let a=document.createElement(`span`);a.className=`plate-key`,a.textContent=e.keyHint,t.append(r,i,a),t.addEventListener(`pointerdown`,t=>{t.preventDefault(),t.stopPropagation(),pk.unlock(),cA(e.kg,t.clientX,t.clientY,t.pointerId)}),rk.appendChild(t)}}(),wk(),iA(),window.addEventListener(`resize`,()=>fk.resize());var dA=globalThis.__IRON_LOAD_HOST__,fA=!1,pA=performance.now();function mA(e){let t=Math.min(.05,(e-pA)/1e3);if(pA=e,fA)fk.render(),requestAnimationFrame(mA);else{Sk>0&&(Sk=Math.max(0,Sk-t)),$.step(t),dA?.onStep?.(t);for(let e of $.drainEvents())e.type===`impact`?(pk.playImpact(e.kg,e.speed,e.target),e.speed>.65&&fk.triggerImpactFx(e.x,e.y,e.z,e.speed,e.kg)):e.type===`threaded`?(pk.playThread(),tA(`first-thread`),e.kg===25&&tA(`heavy-red`),e.kg===1.25&&tA(`micro-master`),mO.textContent=`${P[e.kg].label} kg threaded — push inward to seat!`):e.type===`seated`?(pk.playImpact(e.kg,Math.max(1.2,e.speed),`plate`),fk.triggerImpactFx(e.x,e.y,e.z,Math.max(1.2,e.speed),e.kg)):e.type===`floor-drop`&&tA(`floor-drop`);iA(),fk.syncPhysics($,t),fk.render(),requestAnimationFrame(mA)}}requestAnimationFrame(mA),dA?.onAttach?.({startDemo:()=>{fA=!1,$.loadSeatedStack([25,25,10]),iA()},startHuman:()=>{fA=!1,pk.unlock(),iA()},setPaused:e=>{fA=e},setMuted:e=>{pk.setMuted(e),tk.textContent=pk.muted?`Muted`:`Sound`,tk.classList.toggle(`is-active`,!pk.muted)},unlockAudio:()=>pk.unlock(),setBarKg:e=>aA(e),clearBar:()=>{$.clearAllPlates(),iA()},getState:()=>({phase:fA?`paused`:`playing`,score:Math.round($.getTotalLoadedKg()),best:Math.round($.getTotalLoadedKg()),over:!1,assetsReady:!0,audioMuted:pk.muted,meta:{totalKg:$.getTotalLoadedKg(),targetKg:vk??$.getTotalLoadedKg(),barKg:$.barKg,platesOnBar:$.getLoadedPlates().length,mode:vk===null?`free`:`target`,streak:mk.count()}})}),dA?.onReady?.(),window.__IRON_LOAD__={getState:()=>({barKg:$.barKg,totalKg:$.getTotalLoadedKg(),plates:$.plates.map(e=>({id:e.id,kg:e.kg,onSleeve:e.onSleeve,x:Number(e.body.position.x.toFixed(3)),y:Number(e.body.position.y.toFixed(3))})),camera:hk,skin:gk,style:_k,ditherEnabled:_k!==`clean`,targetKg:vk,unlockedBadges:[...mk.unlocked]}),loadStack:e=>{$.loadSeatedStack(e),iA()},openBadges:()=>{lk.hidden=!1,nA()},setDither:e=>{eA(e?`bayer-8`:`clean`)},setCamera:e=>Tk(e),setSkin:e=>Ek(e),setStyle:e=>eA(e),spawnNearTip:e=>{let t=ys($.barKg),n=$.spawnPlate(e,t.sleeveEnd+.14,hs+.04,0);return $.startGrab(n.id,t.sleeveEnd+.14,hs+.04,0),n.id},stageHeroShowcase:()=>{$.loadSeatedStack([25,20,15,10]);let e=ys($.barKg),t=$.spawnPlate(5,e.sleeveEnd+.16,hs+.075,0);t.body.mass=0,t.body.updateMassProperties(),t.body.velocity.set(0,0,0),t.body.quaternion.setFromEuler(0,-.06,-.18),iA()}};