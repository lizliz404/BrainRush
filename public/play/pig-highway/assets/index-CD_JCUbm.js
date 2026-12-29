import{$ as ot,A,B as st,C as F,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as m,O as h,P as g,Q as _,R as N,S as y,T as b,U as x,V as S,W,X,Y as ee,Z as te,_ as T,a as ne,b as re,c as ie,d as ae,et,f as se,g as E,h as D,i as ce,j as le,k,l as ue,m as O,n as de,nt as P,o as oe,p as j,q as tt,r as nt,rt,s as it,t as at,tt as M,u as e,v,w as t,x as n,y as r,z as ct}from"./three-DT3U8ozt.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var lt=7.2;function ut(e){return Number.isFinite(e)?Math.max(52,Math.min(140,e)):140}function dt(e,t=0){let n=ut(e),r=function(e){return(140-ut(e))/88}(n),i=1-r,a=Math.max(0,Number.isFinite(t)?t:0),o=16.5+r**1.8*29.5,s=6.8+r**1.35*7,c=2.4+r**1.65*6.4,l=.55+r*.25,u=.36-r**1.15*.22,d=function(e){let t=ut(e);return t<=75?{tier:3,label:`VAULT`}:t<=105?{tier:2,label:`HURDLE`}:{tier:1,label:`HOP`}}(n),f=d.tier===3?.85:d.tier===2?.42:0,p=8.8+r**1.2*3.15+f,m=28+r**1.1*1.4,h=p*p/(2*m),g=.54-r**1.25*.28,_=1.12-r**1.2*.22,N=.6-r**1.35*.24,y=.72+r**.9*.2,b=10.5+r**1.4*17.5,x=18+r**1.35*15.5,S=x+Math.min(8.5,(a/400)**.85*2.1),W=1+r**1.25*.58+Math.min(.35,a/2200),X=1+r*1.1;return{weightKg:n,leanness:r,fatness:i,lateralAccel:o,lateralMaxSpeed:s,lateralGrip:c,driftSkidThreshold:l,leanMaxRad:u,jumpTier:d.tier,jumpTierLabel:d.label,jumpVelocity:p,gravity:m,estimatedPeakY:h,standHalfW:g,standHeight:_,slideHeight:N,slideDurationSec:y,slideTransitionRate:b,baseForwardSpeed:x,forwardSpeed:S,trafficIntensity:W,trotCadence:X}}function en(e,t,n=.1){return e+n>=t}var I=3.2,tn=[-4.8,-1.6,1.6,4.8],nn=I*4,rn=17.6,an=.068,on=2.8,sn=4.6,L=.34,cn=1.08,ln=1.48,un=2.48,dn=[{line1:`PORK CHOPS`,line2:`NEXT EXIT →`,accent:`#ffb742`,bg:`#16202c`},{line1:`FREE BACON`,line2:`2 KM AHEAD`,accent:`#ff6f61`,bg:`#221519`},{line1:`WATCH FOR`,line2:`LIVESTOCK`,accent:`#ffe14d`,bg:`#181c18`},{line1:`CARDIO PLAN:`,line2:`DON’T GET CAUGHT`,accent:`#6ef2b4`,bg:`#10221c`},{line1:`140 KG → 52 KG`,line2:`JUST KEEP RUNNING`,accent:`#ff8fb4`,bg:`#231524`},{line1:`NO REFUNDS ON`,line2:`OPEN TAILGATES`,accent:`#ffa94d`,bg:`#1d1c16`}],er=`highway_pig_best_v2`;function tr(e,t,n=1,r=1){return t&&(e.colorSpace=x),e.wrapS=S,e.wrapT=S,e.minFilter=k,e.magFilter=h,e.generateMipmaps=!0,e.anisotropy=4,e.repeat.set(n,r),e.needsUpdate=!0,e}async function nr(e){let t=new nt().setTranscoderPath(`./basis/`).detectSupport(e),n=new ce().setMeshoptDecoder(at).setKTX2Loader(t),r=new _,i=new de,a=(e,t,n=1,i=1)=>r.loadAsync(e).then(e=>tr(e,t,n,i)),[o,s,c,l,u,d,f,p,m,h,g,N,y,b]=await Promise.all([n.loadAsync(`./assets/models/pig.glb`),n.loadAsync(`./assets/models/sedan.glb`),n.loadAsync(`./assets/models/suv.glb`),n.loadAsync(`./assets/models/van.glb`),n.loadAsync(`./assets/models/semi.glb`),n.loadAsync(`./assets/models/pickup.glb`),n.loadAsync(`./assets/models/cone.glb`),a(`./assets/pbr/asphalt_diff.webp`,!0,1,1),a(`./assets/pbr/asphalt_nor.webp`,!1,1,1),a(`./assets/pbr/asphalt_rough.webp`,!1,1,1),a(`./assets/pbr/concrete_diff.webp`,!0,6,1),a(`./assets/pbr/concrete_nor.webp`,!1,6,1),a(`./assets/pbr/concrete_rough.webp`,!1,6,1),i.loadAsync(`./assets/hdri/evening_road_01_puresky_1k.hdr`)]);return t.dispose(),{pig:o,sedan:s,suv:c,van:l,semi:u,pickup:d,cone:f,asphalt:{diff:p,nor:m,rough:h},concrete:{diff:g,nor:N,rough:y},twilightHdri:b}}var rr=class{ctx=null;noiseBuffer=null;masterGain=null;rumbleOsc=null;rumbleGain=null;muted=!1;unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.72,this.masterGain.connect(this.ctx.destination);let t=this.ctx.sampleRate;this.noiseBuffer=this.ctx.createBuffer(1,t*1.5,t);let n=this.noiseBuffer.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;this.rumbleOsc=this.ctx.createOscillator(),this.rumbleOsc.type=`sawtooth`,this.rumbleOsc.frequency.value=54;let r=this.ctx.createBiquadFilter();r.type=`lowpass`,r.frequency.value=115,this.rumbleGain=this.ctx.createGain(),this.rumbleGain.gain.value=.04,this.rumbleOsc.connect(r),r.connect(this.rumbleGain),this.rumbleGain.connect(this.masterGain),this.rumbleOsc.start()}this.ctx.state===`suspended`&&this.ctx.resume()}isMuted(){return this.muted}toggleMute(){return this.muted=!this.muted,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.muted?0:.72,this.ctx.currentTime,.03),this.muted}setRumble(e,t=56){if(!this.ctx||!this.rumbleGain||!this.rumbleOsc)return;let n=this.ctx.currentTime;this.rumbleGain.gain.setTargetAtTime(Math.max(0,Math.min(.14,e)),n,.08),this.rumbleOsc.frequency.setTargetAtTime(t,n,.12)}playOink(e=1){if(!this.ctx||!this.masterGain||this.muted)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),r=this.ctx.createOscillator(),i=this.ctx.createGain(),a=this.ctx.createBiquadFilter(),o=this.ctx.createGain();n.type=`sawtooth`,n.frequency.setValueAtTime(165*e,t),n.frequency.exponentialRampToValueAtTime(245*e,t+.06),n.frequency.exponentialRampToValueAtTime(140*e,t+.19),r.frequency.value=34,i.gain.value=26*e,r.connect(i),i.connect(n.frequency),a.type=`bandpass`,a.frequency.setValueAtTime(620*e,t),a.Q.value=3.2,o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.32,t+.025),o.gain.exponentialRampToValueAtTime(.001,t+.21),n.connect(a),a.connect(o),o.connect(this.masterGain),n.start(t),r.start(t),n.stop(t+.23),r.stop(t+.23)}playSqueal(e=.52){if(!this.ctx||!this.masterGain||this.muted)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),i=this.ctx.createGain();n.type=`sawtooth`,n.frequency.setValueAtTime(480,t),n.frequency.exponentialRampToValueAtTime(920,t+e*.28),n.frequency.exponentialRampToValueAtTime(610,t+e),r.type=`bandpass`,r.frequency.setValueAtTime(1650,t),r.Q.value=2.6,i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.22,t+.03),i.gain.exponentialRampToValueAtTime(.001,t+e),n.connect(r),r.connect(i),i.connect(this.masterGain),n.start(t),n.stop(t+e+.03)}playLatchClang(){if(!this.ctx||!this.masterGain||!this.noiseBuffer||this.muted)return;let e=this.ctx.currentTime;for(let t of[640,1485,2120]){let n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type=`square`,n.frequency.setValueAtTime(t,e),n.frequency.exponentialRampToValueAtTime(t*.72,e+.22),r.gain.setValueAtTime(.11,e),r.gain.exponentialRampToValueAtTime(.001,e+.25),n.connect(r),r.connect(this.masterGain),n.start(e),n.stop(e+.27)}let t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;let n=this.ctx.createBiquadFilter();n.type=`highpass`,n.frequency.value=1800;let r=this.ctx.createGain();r.gain.setValueAtTime(.32,e),r.gain.exponentialRampToValueAtTime(.001,e+.14),t.connect(n),n.connect(r),r.connect(this.masterGain),t.start(e),t.stop(e+.16)}playSplash(e=1){if(!this.ctx||!this.masterGain||!this.noiseBuffer||this.muted)return;let t=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;let r=this.ctx.createBiquadFilter();r.type=`bandpass`,r.frequency.setValueAtTime(1400,t),r.frequency.exponentialRampToValueAtTime(420,t+.36),r.Q.value=1.2;let i=this.ctx.createGain();i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.42*e,t+.02),i.gain.exponentialRampToValueAtTime(.001,t+.42*e),n.connect(r),r.connect(i),i.connect(this.masterGain),n.start(t),n.stop(t+.48*e)}playCloseCallHorn(e=!1){if(!this.ctx||!this.masterGain||this.muted)return;let t=this.ctx.currentTime,n=e?172:340,r=e?[n,n*1.25]:[n,n*1.2];for(let n of r){let r=this.ctx.createOscillator(),i=this.ctx.createBiquadFilter(),a=this.ctx.createGain();r.type=`sawtooth`,r.frequency.setValueAtTime(n*1.12,t),r.frequency.exponentialRampToValueAtTime(n*.78,t+.38),i.type=`lowpass`,i.frequency.value=e?880:1400,a.gain.setValueAtTime(.001,t),a.gain.linearRampToValueAtTime(e?.14:.08,t+.04),a.gain.exponentialRampToValueAtTime(.001,t+.4),r.connect(i),i.connect(a),a.connect(this.masterGain),r.start(t),r.stop(t+.42)}}playJump(){if(!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type=`triangle`,t.frequency.setValueAtTime(190,e),t.frequency.exponentialRampToValueAtTime(380,e+.12),n.gain.setValueAtTime(.18,e),n.gain.exponentialRampToValueAtTime(.001,e+.16),t.connect(n),n.connect(this.masterGain),t.start(e),t.stop(e+.18)}playSlide(){if(!this.ctx||!this.masterGain||!this.noiseBuffer||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;let n=this.ctx.createBiquadFilter();n.type=`bandpass`,n.frequency.setValueAtTime(1900,e),n.frequency.exponentialRampToValueAtTime(750,e+.4),n.Q.value=1.6;let r=this.ctx.createGain();r.gain.setValueAtTime(.22,e),r.gain.exponentialRampToValueAtTime(.001,e+.42),t.connect(n),n.connect(r),r.connect(this.masterGain),t.start(e),t.stop(e+.45)}playWeightMilestone(){if(!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx.currentTime;[523.25,659.25,783.99].forEach((t,n)=>{let r=this.ctx.createOscillator(),i=this.ctx.createGain();r.type=`triangle`;let a=e+n*.055;r.frequency.setValueAtTime(t,a),i.gain.setValueAtTime(.14,a),i.gain.exponentialRampToValueAtTime(.001,a+.24),r.connect(i),i.connect(this.masterGain),r.start(a),r.stop(a+.26)})}playCrash(){if(!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type=`sawtooth`,t.frequency.setValueAtTime(135,e),t.frequency.exponentialRampToValueAtTime(34,e+.34),n.gain.setValueAtTime(.45,e),n.gain.exponentialRampToValueAtTime(.001,e+.38),t.connect(n),n.connect(this.masterGain),t.start(e),t.stop(e+.4),this.playSplash(.9),this.playSqueal(.68)}},ir=class{phase=`title`;simTime=0;introTime=0;hitstopTimer=0;screenShake=0;flashAlpha=0;pigX=-2.25;pigY=1.24;pigZ=6.55;latVel=0;vertVel=0;steerInput=0;touchTargetX=null;isSkidding=!1;isAirborne=!1;slideTimer=0;slideBlend=0;slideHeld=!1;meters=0;weightKg=140;closeCount=0;currentSpeed=19.5;worldScrollSpeed=-19.5;lastMilestoneKg=140;truckX=-2.25;truckZ=8.4;tailgateAngle=0;truckBumpOffset=0;orbitAngle=0;introBumpFired=!1;introSplashFired=!1;introRevealSeeded=!1;idleOinkTimer=2.6;spawnTimer=.65;spawnSeed=17;best=function(){try{let e=localStorage.getItem(er);if(!e)return{bestMeters:0,lightestKg:140,bestClose:0};let t=JSON.parse(e);return{bestMeters:Number.isFinite(t.bestMeters)?Math.max(0,t.bestMeters):0,lightestKg:Number.isFinite(t.lightestKg)?Math.max(52,Math.min(140,t.lightestKg)):140,bestClose:Number.isFinite(t.bestClose)?Math.max(0,t.bestClose):0}}catch{return{bestMeters:0,lightestKg:140,bestClose:0}}}();events={};get physics(){return dt(this.weightKg,this.meters)}get fatness(){return this.physics.fatness}get isSliding(){return this.slideTimer>0||this.slideHeld}returnToTitle(){this.events.onClearObstacles?.(),this.phase=`title`,this.hitstopTimer=0,this.screenShake=0,this.flashAlpha=0,this.steerInput=0,this.touchTargetX=null,this.truckX=-2.25,this.truckZ=8.4,this.tailgateAngle=0,this.truckBumpOffset=0,this.orbitAngle=0,this.pigX=this.truckX,this.pigY=1.24,this.pigZ=this.truckZ-1.85,this.currentSpeed=19.5,this.worldScrollSpeed=-19.5}setPaused(e){e&&this.phase===`playing`?this.phase=`paused`:!e&&this.phase===`paused`&&(this.phase=`playing`)}togglePause(){return this.phase===`playing`?(this.phase=`paused`,!0):(this.phase===`paused`&&(this.phase=`playing`),!1)}startIntroDrop(){this.phase!==`intro_drop`&&(this.events.onClearObstacles?.(),this.phase=`intro_drop`,this.introTime=0,this.introBumpFired=!1,this.introSplashFired=!1,this.introRevealSeeded=!1,this.hitstopTimer=0,this.screenShake=0,this.flashAlpha=0,this.meters=0,this.weightKg=140,this.lastMilestoneKg=140,this.closeCount=0,this.pigX=-2.25,this.pigY=1.24,this.pigZ=6.55,this.latVel=0,this.vertVel=0,this.steerInput=0,this.touchTargetX=null,this.isAirborne=!1,this.slideTimer=0,this.slideBlend=0,this.slideHeld=!1,this.truckX=-2.25,this.truckZ=8.4,this.tailgateAngle=0,this.truckBumpOffset=0,this.orbitAngle=0,this.currentSpeed=19.5,this.worldScrollSpeed=-19.5,this.spawnTimer=1.05)}forcePlaying(e=140,t=0){this.events.onClearObstacles?.(),this.phase=`playing`,this.meters=t,this.weightKg=Math.max(52,Math.min(140,e)),this.lastMilestoneKg=Math.ceil(this.weightKg/20)*20,this.pigX=-1.6,this.pigY=0,this.pigZ=0,this.latVel=0,this.vertVel=0,this.steerInput=0,this.touchTargetX=null,this.isAirborne=!1,this.slideTimer=0,this.slideBlend=0,this.truckZ=280,this.orbitAngle=Math.PI,this.currentSpeed=this.physics.forwardSpeed,this.worldScrollSpeed=this.currentSpeed,this.spawnTimer=.25}setSteerInput(e){this.steerInput=Math.max(-1,Math.min(1,e))}setTouchTargetX(e){this.touchTargetX=e}jump(){this.phase!==`playing`||this.isAirborne||(this.vertVel=this.physics.jumpVelocity,this.isAirborne=!0,this.slideTimer=0,this.events.onJump?.())}triggerSlide(){this.phase===`playing`&&(this.isAirborne&&(this.vertVel=Math.min(this.vertVel,-18.5)),this.slideTimer=this.physics.slideDurationSec,this.events.onSlide?.())}setSlideHeld(e){this.slideHeld=e,e&&this.phase===`playing`&&this.slideTimer<=.05&&(this.slideTimer=.22,this.events.onSlide?.())}triggerCrash(){if(this.phase!==`playing`)return;this.phase=`gameover`,this.screenShake=.85,this.flashAlpha=.55,this.steerInput=0,this.touchTargetX=null;let e=Math.round(this.meters);e>this.best.bestMeters&&(this.best.bestMeters=e),this.weightKg<this.best.lightestKg&&(this.best.lightestKg=Math.round(this.weightKg)),this.closeCount>this.best.bestClose&&(this.best.bestClose=this.closeCount),function(e){try{localStorage.setItem(er,JSON.stringify(e))}catch{}}(this.best),this.events.onCrash?.()}registerCloseCall(e,t,n){let r=e===`under_semi`||e===`vault`,i=r?10:5,a=r?sn:on;this.closeCount+=i,this.burnWeight(a),this.screenShake=Math.max(this.screenShake,r?.25:.14),this.hitstopTimer=Math.max(this.hitstopTimer,r?.04:.022),this.events.onCloseCall?.(i,e,a,t,n)}burnWeight(e){let t=this.weightKg;this.weightKg=Math.max(52,this.weightKg-e);for(let e of[{kg:120,label:`120 KG · LIGHTER`},{kg:105,label:`105 KG · HURDLE UNLOCKED`},{kg:90,label:`90 KG · GRIP UP`},{kg:75,label:`75 KG · VAULT UNLOCKED`},{kg:55,label:`55 KG · TURBO HOG`}])t>e.kg&&this.weightKg<=e.kg&&this.lastMilestoneKg>e.kg&&(this.lastMilestoneKg=e.kg,this.events.onMilestone?.(e.kg,e.label))}step(e){if(this.phase===`paused`)return 0;let t=Math.min(e,.05);if(this.simTime+=t,this.screenShake=Math.max(0,this.screenShake-t*2.2),this.flashAlpha=Math.max(0,this.flashAlpha-t*2.4),this.hitstopTimer>0)return this.hitstopTimer-=t,t*.15;if(this.phase===`title`)return this.currentSpeed=19.5,this.worldScrollSpeed=-19.5,this.truckX=-2.25,this.truckZ=8.4,this.tailgateAngle=0,this.truckBumpOffset=0,this.orbitAngle=0,this.pigX=this.truckX,this.pigY=1.24,this.pigZ=this.truckZ-1.85,this.idleOinkTimer-=t,this.idleOinkTimer<=0&&(this.idleOinkTimer=3.2+Math.random()*2.6,this.events.onIdleOink?.()),t;if(this.phase===`intro_drop`){let e=this.introTime>.56&&this.introTime<.94?t*.44:t;this.introTime+=e;let n=this.introTime;if(n<.34){let e=n/L;this.truckBumpOffset=Math.sin(e*Math.PI*2.2)*.22*(1-e*.3),this.pigY=1.24+this.truckBumpOffset*1.4,this.pigZ=this.truckZ-1.85,this.tailgateAngle=0,this.orbitAngle=0,this.worldScrollSpeed=-19.5}else{this.introBumpFired||(this.introBumpFired=!0,this.screenShake=.34,this.events.onBump?.());let e=Math.min(1,(n-L)/.2);this.tailgateAngle=1.68*(1-(1-e)**3),this.truckBumpOffset*=.85;let t=n-L;if(this.truckZ=8.4+t*t*20,n<1.08){let e=(n-L)/(cn-L);this.pigZ=6.55*(1-e),this.pigY=1.24*(1-e)+Math.sin(e*Math.PI)*.95,this.pigX=-2.25,this.orbitAngle=e*.42,this.worldScrollSpeed=-19.5*(1-e*.65)}else if(n<1.48){this.introSplashFired||(this.introSplashFired=!0,this.screenShake=.48,this.flashAlpha=.16,this.events.onSplashImpact?.(this.pigX,0,1.15,!0));let e=(n-cn)/(ln-cn);this.pigY=0,this.pigZ=0,this.pigX=-2.25+e*.65,this.orbitAngle=.42+e*.84,this.worldScrollSpeed=-6.8*(1-e)}else{this.introRevealSeeded||(this.introRevealSeeded=!0,this.events.onSeedOncomingReveal?.());let e=1-(1-Math.min(1,(n-ln)/(un-ln)))**3;this.orbitAngle=1.26+e*(Math.PI-1.26),this.pigY=0,this.pigZ=0,this.worldScrollSpeed=this.physics.baseForwardSpeed*e,this.currentSpeed=Math.max(4,Math.abs(this.worldScrollSpeed))}}return n>=2.52&&(this.phase=`playing`,this.orbitAngle=Math.PI,this.pigX=-1.6,this.pigY=0,this.pigZ=0,this.currentSpeed=this.physics.forwardSpeed,this.worldScrollSpeed=this.currentSpeed,this.spawnTimer=.72),e}if(this.phase===`gameover`)return this.currentSpeed=Math.max(0,this.currentSpeed-t*26),this.worldScrollSpeed=this.currentSpeed,t;let n=this.physics;this.currentSpeed=n.forwardSpeed,this.worldScrollSpeed=this.currentSpeed;let r=this.currentSpeed*t;this.meters+=r,this.burnWeight(r*an),this.truckZ<280&&(this.truckZ+=t*36);let i=function(e,t,n,r,i,a){let o=t;if(r!==null){let n=Math.max(-7.2,Math.min(lt,r)),s=8.5+i.leanness**1.5*18,c=Math.max(-i.lateralMaxSpeed*1.35,Math.min(i.lateralMaxSpeed*1.35,(n-e)*s)),l=Math.min(1,a*(6.5+i.leanness**1.4*14));o=t+(c-t)*l}else{let e=Math.max(-1,Math.min(1,n));if(Math.abs(e)>.01){let n=Math.sign(e)!==Math.sign(t)&&Math.abs(t)>.8?.85+i.leanness*.65:1;o+=e*i.lateralAccel*n*a,o=Math.max(-i.lateralMaxSpeed,Math.min(i.lateralMaxSpeed,o))}else o*=Math.exp(-i.lateralGrip*a),Math.abs(o)<.04&&(o=0)}let s=e+o*a,c=!1,l=lt-i.standHalfW*.6;s>l?(s=l,o>2.2&&(c=!0),o=-o*.28):s<-l&&(s=-l,o<-2.2&&(c=!0),o=-o*.28);let u=Math.abs(o)>i.lateralMaxSpeed*i.driftSkidThreshold;return{x:s,vel:o,hitGuardrail:c,isSkidding:u}}(this.pigX,this.latVel,this.steerInput,this.touchTargetX,n,t);this.pigX=i.x,this.latVel=i.vel,this.isSkidding=i.isSkidding&&!this.isAirborne,i.hitGuardrail&&(this.screenShake=Math.max(this.screenShake,.22),this.events.onGuardrailScrape?.(this.pigX)),(this.isAirborne||this.pigY>0)&&(this.vertVel-=n.gravity*t,this.pigY+=this.vertVel*t,this.pigY<=0&&(this.pigY=0,this.vertVel=0,this.isAirborne=!1,this.events.onSplashImpact?.(this.pigX,0,.62,!1))),this.slideTimer>0&&(this.slideTimer=Math.max(0,this.slideTimer-t));let a=this.isSliding&&!this.isAirborne?1:0;return this.slideBlend+=(a-this.slideBlend)*Math.min(1,t*n.slideTransitionRate),this.spawnTimer-=t,this.spawnTimer<=0&&(this.spawnWave(n),this.spawnTimer=1.68/n.trafficIntensity+Math.random()*.28),t}spawnWave(e){let t=-118,n=()=>(this.spawnSeed=this.spawnSeed*1664525+0x3c6ef35f>>>0,(this.spawnSeed>>>8)/16777216),r=[...tn];for(let e=r.length-1;e>0;e--){let t=Math.floor(n()*(e+1));[r[e],r[t]]=[r[t],r[e]]}let i=()=>(n()-.5)*.55,a=n();if(a<.3){this.events.onSpawn?.({kind:`semi`,x:r[0]+i()*.5,z:t,seed:this.spawnSeed++});let a=e.trafficIntensity>1.25?2:1;for(let e=1;e<=a;e++){let a=n()<.32?`barrier`:`sedan`;this.events.onSpawn?.({kind:a,x:r[e]+i(),z:t-e*6.5,seed:this.spawnSeed++})}return}if(a<.52){let n=this.weightKg<=108?`barrier`:`cones`;this.events.onSpawn?.({kind:n,x:r[0]+i()*.4,z:t,seed:this.spawnSeed++}),e.trafficIntensity>1.15&&this.events.onSpawn?.({kind:`cones`,x:r[1]+i()*.4,z:t,seed:this.spawnSeed++}),this.events.onSpawn?.({kind:`van`,x:r[2]+i(),z:-123,seed:this.spawnSeed++});return}if(a<.62){this.events.onSpawn?.({kind:`livestock`,x:r[0],z:t,seed:this.spawnSeed++}),this.events.onSpawn?.({kind:`sedan`,x:r[2]+i(),z:-127,seed:this.spawnSeed++});return}let o=e.trafficIntensity>1.3?3:2;for(let e=0;e<o;e++){let a=n(),o=a<.42?`sedan`:a<.72?`van`:a<.88?`cones`:`barrier`;this.events.onSpawn?.({kind:o,x:r[e]+i(),z:t-e*5,seed:this.spawnSeed+e})}}},R={uLightDir:{value:new M(.45,.72,-.52).normalize()},uKeyColor:{value:new T(0xfff1dc)},uMidTint:{value:new T(8150438)},uShadowTint:{value:new T(2627655)},uRimColor:{value:new T(0xffb87a)},uRimStrength:{value:.75},uInkColor:{value:new T(1117212)},uFogColor:{value:new T(3810398)},uFogDensity:{value:.0068},uDotScale:{value:5.5},uDotStrength:{value:.42},uLightning:{value:0},uResolution:{value:new et(1366,820)}};function ar(e){R.uLightning.value=e}function or(e,t){R.uResolution.value.set(Math.max(1,e),Math.max(1,t))}var sr=`
  #include <skinning_pars_vertex>
  varying vec3 vNormalW;
  varying vec3 vViewPos;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 objectNormal = vec3(normal);
    vec3 transformed = vec3(position);
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <skinning_vertex>
    vec4 wp = modelMatrix * vec4(transformed, 1.0);
    vWorldPos = wp.xyz;
    vNormalW = normalize(mat3(modelMatrix) * objectNormal);
    vec4 mvPos = viewMatrix * wp;
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`,cr=`
  uniform vec3 uBaseColor;
  uniform sampler2D uMap;
  uniform float uHasMap;
  uniform vec3 uEmissive;
  uniform float uEmissiveInt;
  uniform sampler2D uEmissiveMap;
  uniform float uHasEmissiveMap;

  uniform float uRimBoost;
  uniform float uSpecIntensity;
  uniform float uSpecSize;
  uniform float uShadowOffset;
  uniform float uHalftoneBoost;
  uniform float uUnlit;
  uniform float uUseFog;
  uniform float uOpacity;

  // Shared global comic weather uniforms
  uniform vec3 uLightDir;
  uniform vec3 uKeyColor;
  uniform vec3 uMidTint;
  uniform vec3 uShadowTint;
  uniform vec3 uRimColor;
  uniform float uRimStrength;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uDotScale;
  uniform float uDotStrength;
  uniform float uLightning;

  varying vec3 vNormalW;
  varying vec3 vViewPos;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  // Screen-space rotated Ben-Day comic halftone dots (zero moire, crisp AA!)
  float bendayDot(vec2 fragPx, float radius) {
    float cs = 0.70710678;
    float sn = 0.70710678;
    vec2 rp = mat2(cs, -sn, sn, cs) * (fragPx / max(uDotScale, 2.0));
    vec2 cell = fract(rp) - 0.5;
    float d = length(cell);
    float aa = max(fwidth(d), 0.04);
    return 1.0 - smoothstep(radius - aa, radius + aa, d);
  }

  void main() {
    vec3 base = uBaseColor;
    float alpha = uOpacity;
    if (uHasMap > 0.5) {
      vec4 tex = texture2D(uMap, vUv);
      base *= tex.rgb;
      alpha *= tex.a;
    }
    if (alpha < 0.02) discard;

    vec3 col;
    if (uUnlit > 0.5) {
      col = base;
    } else {
      vec3 N = normalize(vNormalW);
      vec3 V = normalize(vViewPos);
      vec3 L = normalize(uLightDir);
      vec3 H = normalize(L + V);

      // Wrap diffuse slightly so silhouettes keep generous comic lit shapes
      float ndl = dot(N, L) * 0.5 + 0.5 + uShadowOffset;

      // Crisp 3-band stepped Cel shading!
      float litBand = smoothstep(0.60, 0.65, ndl);
      float midBand = smoothstep(0.32, 0.37, ndl);

      vec3 shadowCol = mix(base * uShadowTint * 1.35, uShadowTint, 0.38);
      vec3 midCol    = mix(base * mix(vec3(1.0), uMidTint, 0.36), base * 0.88, 0.22);
      vec3 litCol    = base * mix(vec3(1.0), uKeyColor, 0.22) * 1.02;

      col = mix(shadowCol, midCol, midBand);
      col = mix(col, litCol, litBand);

      // Ben-Day halftone dots strictly inside shadow & low-mid comic band!
      float inShadow = (1.0 - midBand) * 0.85 + (midBand - litBand) * 0.32;
      if (inShadow > 0.02 && uDotStrength * uHalftoneBoost > 0.01) {
        float dotRadius = mix(0.18, 0.34, 1.0 - clamp(ndl, 0.0, 1.0));
        float dots = bendayDot(gl_FragCoord.xy, dotRadius);
        vec3 dotInk = uShadowTint * 0.38;
        col = mix(col, dotInk, dots * inShadow * uDotStrength * uHalftoneBoost);
      }

      // Crisp stepped graphic specular cel highlight (never blow out to bloom white!)
      float specVal = max(dot(N, H), 0.0);
      float specBand = smoothstep(uSpecSize, uSpecSize + 0.03, specVal);
      col += mix(uKeyColor, vec3(1.0), 0.35) * specBand * min(uSpecIntensity, 0.26);

      // Punchy colored Fresnel rim-light (separates silhouettes off the background!)
      float fres = 1.0 - max(dot(N, V), 0.0);
      float rimMask = smoothstep(0.62, 0.70, fres) * (0.45 + 0.55 * clamp(dot(N, L) + 0.4, 0.0, 1.0));
      col += uRimColor * rimMask * uRimStrength * uRimBoost * 0.46;

      // Storm lightning rim flash (crisp highlight, zero nuclear whiteout!)
      col += vec3(0.55, 0.78, 1.0) * uLightning * (0.14 + 0.32 * fres);

      // Soft cap lit non-emissive surfaces below bloom threshold so pig & cars stay vivid!
      col = min(col, vec3(0.98));
    }

    // Emissive accent (headlights, signs, neon billboards, pig lift)
    if (uEmissiveInt > 0.001) {
      vec3 em = uEmissive;
      if (uHasEmissiveMap > 0.5) {
        em *= texture2D(uEmissiveMap, vUv).rgb;
      }
      col += em * uEmissiveInt;
    }

    if (uUseFog > 0.5) {
      float dist = length(vViewPos);
      float fogFactor = 1.0 - exp(-pow(dist * uFogDensity, 2.0));
      col = mix(col, uFogColor, clamp(fogFactor, 0.0, 0.92));
    }

    gl_FragColor = vec4(col, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function lr(e={}){let t=e.color instanceof T?e.color.clone():new T(e.color??0xffffff),n=e.emissive instanceof T?e.emissive.clone():new T(e.emissive??0);return new s({transparent:e.transparent??!1,depthWrite:e.depthWrite??!(e.transparent??!1),side:e.doubleSide?2:0,uniforms:{uBaseColor:{value:t},uMap:{value:e.map??null},uHasMap:{value:+!!e.map},uEmissive:{value:n},uEmissiveInt:{value:e.emissiveIntensity??0},uEmissiveMap:{value:e.emissiveMap??null},uHasEmissiveMap:{value:+!!e.emissiveMap},uRimBoost:{value:e.rimBoost??1},uSpecIntensity:{value:e.specIntensity??.18},uSpecSize:{value:e.specSize??.9},uShadowOffset:{value:e.shadowOffset??0},uHalftoneBoost:{value:e.halftoneBoost??1},uUnlit:{value:+!!e.unlit},uUseFog:{value:e.fog??!0?1:0},uOpacity:{value:e.opacity??1},uLightDir:R.uLightDir,uKeyColor:R.uKeyColor,uMidTint:R.uMidTint,uShadowTint:R.uShadowTint,uRimColor:R.uRimColor,uRimStrength:R.uRimStrength,uFogColor:R.uFogColor,uFogDensity:R.uFogDensity,uDotScale:R.uDotScale,uDotStrength:R.uDotStrength,uLightning:R.uLightning},vertexShader:sr,fragmentShader:cr})}var ur=`
  #include <skinning_pars_vertex>
  attribute vec3 aSmoothNormal;
  uniform float uThickness;
  uniform float uMinDist;
  uniform float uMaxThickness;
  varying float vDist;

  void main() {
    vec3 nrm = length(aSmoothNormal) > 0.001 ? normalize(aSmoothNormal) : normalize(normal);
    vec3 objectNormal = nrm;
    vec3 transformed = vec3(position);
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <skinning_vertex>

    vec4 mvPos = modelViewMatrix * vec4(transformed, 1.0);
    float dist = max(-mvPos.z, uMinDist);
    vDist = dist;

    // Distance-compensated world extrusion so outlines stay crisp ~2-3 px at close AND mid range!
    float scale = clamp(uThickness * (0.45 + dist * 0.072), uThickness * 0.55, uMaxThickness);
    vec3 outN = length(objectNormal) > 0.001 ? normalize(objectNormal) : vec3(0.0, 1.0, 0.0);
    vec3 extruded = transformed + outN * scale;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(extruded, 1.0);
  }
`,dr=`
  uniform vec3 uInkColor;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uFadeDist;
  varying float vDist;

  void main() {
    vec3 col = uInkColor;
    float fogFactor = 1.0 - exp(-pow(vDist * uFogDensity, 2.0));
    col = mix(col, uFogColor, clamp(fogFactor * 0.92, 0.0, 0.92));
    // Gently recede ink thickness/contrast far down the horizon so silhouettes stay clean
    float far = smoothstep(uFadeDist * 0.55, uFadeDist, vDist);
    col = mix(col, uFogColor, far * 0.55);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,ei=new WeakMap,ti=new Map;function ni(e=.028,t=.085,n=115){let r=`${e.toFixed(4)}|${t.toFixed(4)}|${n}`,i=ti.get(r);return i||(i=new s({side:1,uniforms:{uThickness:{value:e},uMinDist:{value:1.5},uMaxThickness:{value:t},uFadeDist:{value:n},uInkColor:R.uInkColor,uFogColor:R.uFogColor,uFogDensity:R.uFogDensity},vertexShader:ur,fragmentShader:dr}),ti.set(r,i)),i}function ri(e,t=.028,n=.085,r=115){let i=function(e){let t=ei.get(e);if(t)return t;let n=e.clone(),r=n.attributes.position,i=n.attributes.normal;if(!r||!i)return ei.set(e,n),n;let a=new Map;for(let e=0;e<r.count;e++){let t=`${Math.round(r.getX(e)*1e3)},${Math.round(r.getY(e)*1e3)},${Math.round(r.getZ(e)*1e3)}`,n=a.get(t);n||(n=[0,0,0],a.set(t,n)),n[0]+=i.getX(e),n[1]+=i.getY(e),n[2]+=i.getZ(e)}let o=new Float32Array(r.count*3);for(let e=0;e<r.count;e++){let t=`${Math.round(r.getX(e)*1e3)},${Math.round(r.getY(e)*1e3)},${Math.round(r.getZ(e)*1e3)}`,n=a.get(t),i=Math.hypot(n[0],n[1],n[2])||1;o[e*3]=n[0]/i,o[e*3+1]=n[1]/i,o[e*3+2]=n[2]/i}return n.setAttribute(`aSmoothNormal`,new O(o,3)),ei.set(e,n),n}(e.geometry),a=ni(t,n,r),o;if(e.isSkinnedMesh&&e.parent){let t=new u(i,a);t.bind(e.skeleton,e.bindMatrix),t.frustumCulled=e.frustumCulled,t.position.copy(e.position),t.quaternion.copy(e.quaternion),t.scale.copy(e.scale),t.castShadow=!1,t.receiveShadow=!1,t.raycast=()=>{},e.parent.add(t),o=t}else o=new p(i,a),o.castShadow=!1,o.receiveShadow=!1,o.raycast=()=>{},e.add(o);return o}var ii=`real`,ai=[],oi=new WeakSet,si=new WeakSet,ci=new WeakMap;function li(e,t){let n=`${+!!t.unlit}|${t.rimBoost??1}|${t.specIntensity??.18}|${t.specSize??.9}|${t.shadowOffset??0}|${t.halftoneBoost??1}|${t.emissiveBoost??1}|${t.comicColorHex??-1}`,r=ci.get(e);r||(r=new Map,ci.set(e,r));let i=r.get(n);if(i)return i;let a=(e.name||``).toLowerCase(),o=e.color?e.color.clone():new T(0xffffff);t.comicColorHex!==void 0&&(o=new T(t.comicColorHex));let s=e.emissive?e.emissive.clone():new T(0),c=(e.emissiveIntensity??0)*(t.emissiveBoost??1),l=t.unlit??!1,u=t.halftoneBoost??1,d=t.specIntensity??.18,f=t.specSize??.9;if(a.includes(`light_front`)||a===`lamp`)s=new T(0xffe97a),c=Math.max(c,1.35),l=!0;else if(a.includes(`lamp_red`)||a.includes(`light_rear`)||a===`red`)s=new T(0xff2f4a),c=Math.max(c,1.25),l=!0;else if(a.includes(`amber`)||a.includes(`beacon`))s=new T(0xffaa20),c=Math.max(c,1.15),l=!0;else if(a.includes(`glass`)&&!a.includes(`mirror`))o=new T(2045532),d=.26,f=.84,u=.4;else if(a.includes(`tire`)||a.includes(`rubber`))o=new T(1842216),d=.06;else if(a.includes(`paint`)){let e={h:0,s:0,l:0};o.getHSL(e),o.setHSL(e.h,Math.min(1,e.s*1.32+.08),Math.min(.76,e.l*1.22+.05)),d=.24,f=.88}else e.emissiveMap&&(c=Math.min(Math.max(c,.35),.72),l=!0,u=0);!l&&!e.emissiveMap&&c>0&&s.r+s.g+s.b>.2&&(c=Math.min(c,.55));let p=lr({color:o,map:e.map??null,emissive:s,emissiveIntensity:c,emissiveMap:e.emissiveMap??null,rimBoost:t.rimBoost??1,specIntensity:d,specSize:f,shadowOffset:t.shadowOffset??0,halftoneBoost:u,unlit:l,fog:e.fog??!0,transparent:e.transparent??!1,opacity:e.opacity??1,doubleSide:e.side===2,depthWrite:e.depthWrite??!(e.transparent??!1)});return r.set(n,p),p}function ui(e,t={}){if(si.has(e)||oi.has(e)||e.isSprite)return null;si.add(e);let n=e.material,r=Array.isArray(n)?n.some(e=>e.transparent):n.transparent,i=Array.isArray(n)?n.map(e=>li(e,t)):li(n,t),a=null;return(t.outline??!r)&&(a=ri(e,t.outlineThickness??.026,t.outlineMaxThickness??.08,t.outlineFadeDist??115),oi.add(a),a.visible=ii===`comic`),ii===`comic`&&(e.material=i),ai.push({mesh:e,realMat:n,comicMat:i,outline:a,comicColorOverride:t.comicColorHex}),Array.isArray(i)?i[0]:i}function z(e,t={}){let n=[];e.traverse(e=>{e.isMesh&&!oi.has(e)&&!si.has(e)&&n.push(e)});for(let e of n){let n=Array.isArray(e.material)?e.material[0]:e.material;n&&n.transparent&&!n.depthWrite||ui(e,t)}}var di=class{root=new F;bodyPivot=new F;fpvRig=new F;modelHolder=new F;mixer;idleAction=null;walkAction=null;headbandGroup=new F;activeClip=null;baseScale=1;baseCenterY=.4;trotPhase=0;constructor(e){this.root.add(this.bodyPivot);let t=e.scene;t.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0,(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>{e.roughness=Math.min(e.roughness??.65,.54),e.emissive.setHex(2624788),e.emissiveIntensity=.06}))});let n=new se().setFromObject(t),r=new M,i=new M;n.getSize(r),n.getCenter(i),this.baseScale=.92/Math.max(r.y,.1),t.scale.setScalar(this.baseScale),t.position.set(-i.x*this.baseScale,-n.min.y*this.baseScale,-i.z*this.baseScale),t.rotation.y=Math.PI,this.baseCenterY=r.y*this.baseScale*.5,this.modelHolder.add(t),this.modelHolder.position.y=-this.baseCenterY,this.bodyPivot.add(this.modelHolder);let a=new g({color:0xe6294b,roughness:.44,emissive:7015197,emissiveIntensity:.35}),o=new p(new ot(.115,.016,8,24),a);o.rotation.x=Math.PI/2-.18;let s=new p(new v(.008,.015,.22,6),a);s.position.set(-.04,.02,-.18),s.rotation.x=Math.PI/2+.18,s.rotation.z=.24;let c=new p(new v(.008,.015,.2,6),a);c.position.set(.04,.01,-.17),c.rotation.x=Math.PI/2+.22,c.rotation.z=-.26,this.headbandGroup.add(o,s,c),this.headbandGroup.position.set(0,.06,.02);let l=t.getObjectByName(`head`);l?l.add(this.headbandGroup):(this.headbandGroup.position.set(0,.65,-.58),this.modelHolder.add(this.headbandGroup)),this.headbandGroup.visible=!1,this.mixer=new ae(t);let u=t=>e.animations.find(e=>e.name.toLowerCase()===t),d=u(`idle`),f=u(`walk`);d&&(this.idleAction=this.mixer.clipAction(d),this.idleAction.setLoop(A,1/0)),f&&(this.walkAction=this.mixer.clipAction(f),this.walkAction.setLoop(A,1/0)),this.setClip(`idle`,1);let m=new g({color:0xe6849c,roughness:.42}),h=new g({color:1380627,roughness:.14}),_=new v(.18,.21,.19,20);_.rotateX(Math.PI/2);let N=new p(_,m);N.scale.set(1.26,.85,1),N.position.set(0,-.32,-.72);for(let e of[-1,1]){let t=new p(new ee(.042,10,8),h);t.position.set(e*.08,-.28,-.82),t.scale.set(.85,1.1,.42),this.fpvRig.add(t)}this.fpvRig.add(N),this.fpvRig.visible=!1,z(t,{outline:!0,outlineThickness:.022,outlineMaxThickness:.065,rimBoost:1.35,specIntensity:.16,specSize:.9,halftoneBoost:.72}),z(this.headbandGroup,{outline:!0,outlineThickness:.012,outlineMaxThickness:.032}),z(this.fpvRig,{outline:!0,outlineThickness:.016,outlineMaxThickness:.04})}setClip(e,t){let n=e===`walk`?this.walkAction:this.idleAction;n&&(this.activeClip!==e&&((this.activeClip===`walk`?this.walkAction:this.idleAction)?.fadeOut(.16),n.reset().fadeIn(.16).play(),this.activeClip=e),n.timeScale=t)}update(e,t){let n=t.fatness,r=t.slideBlend,i=.86+n*.54,a=.9+n*.26,o=1.02+n*.08;if(this.headbandGroup.visible=n<.72,this.trotPhase+=e*(t.mode===`running`?12.8*t.trotCadence:6),t.mode===`running`&&!t.isAirborne&&r<.35?this.setClip(`walk`,1.8+(1-n)*1.4*t.trotCadence):t.mode===`tumble`?this.setClip(`walk`,3.4):this.setClip(`idle`,1),this.mixer.update(e),this.bodyPivot.rotation.set(0,0,0),this.bodyPivot.position.set(0,this.baseCenterY*a,0),this.bodyPivot.scale.set(i,a,o),t.mode===`truck_idle`){let e=Math.abs(Math.sin(t.time*9.5))*.05+Math.sin(t.time*3.1)*.02;this.bodyPivot.position.y+=e-.34,this.bodyPivot.rotation.y=.28+Math.sin(t.time*1.4)*.16;return}if(t.mode===`tumble`){let e=t.tumbleProgress;this.bodyPivot.rotation.x=e*Math.PI*3.1,this.bodyPivot.rotation.z=Math.sin(e*Math.PI*3)*.78,this.bodyPivot.rotation.y=Math.sin(e*Math.PI*2)*.52;return}if(t.mode===`belly_slide`){this.bodyPivot.scale.set(i*1.06,a*.72,o*1.12),this.bodyPivot.position.y=this.baseCenterY*a*.72,this.bodyPivot.rotation.x=-.14,this.bodyPivot.rotation.y=Math.sin(t.time*10)*.08;return}if(t.mode===`crashed`){this.bodyPivot.position.y=this.baseCenterY*.75,this.bodyPivot.rotation.z=1.32,this.bodyPivot.rotation.y=.35;return}let s=(.045+n*.042)*(1-r),c=t.isAirborne?0:Math.abs(Math.sin(this.trotPhase))*s,l=Math.sin(this.trotPhase*.5)*(.03+n*.07)*(1-r),u=Math.max(-t.leanMaxRad,Math.min(t.leanMaxRad,-t.latVel*.032));this.bodyPivot.scale.set(i*(1+r*.08),a*(1-r*.28),o*(1+r*.1)),this.bodyPivot.position.y=this.baseCenterY*a*(1-r*.28)+c,this.bodyPivot.rotation.z=l+u,this.bodyPivot.rotation.x=(t.isAirborne?-.18:0)+r*.12,this.bodyPivot.rotation.y=Math.max(-.3,Math.min(.3,-t.latVel*.022)),this.fpvRig.visible&&(this.fpvRig.position.y=Math.abs(Math.sin(this.trotPhase))*.026-r*.04,this.fpvRig.rotation.z=u*.3)}},ea=new Map;function ta(e,t,n=`#110c1c`){let r=`${e}|${t}|${n}`,i=ea.get(r);if(i)return i;let a=document.createElement(`canvas`);a.width=512,a.height=256;let o=a.getContext(`2d`),s=(e,t)=>{o.beginPath();for(let n=0;n<28;n++){let r=n/28*Math.PI*2,i=n%2==0?228:156,a=n%2==0?112:72,s=256+e+Math.cos(r)*i,c=128+t+Math.sin(r)*a;n===0?o.moveTo(s,c):o.lineTo(s,c)}o.closePath()};s(10,10),o.fillStyle=`#110c1c`,o.fill(),s(0,0),o.fillStyle=t,o.fill(),o.lineWidth=11,o.strokeStyle=`#110c1c`,o.lineJoin=`miter`,o.stroke(),o.save(),o.translate(256,132),o.rotate(-.08),o.font=`900 italic ${e.length>9?52:e.length>6?64:82}px "Inter", "Arial Black", sans-serif`,o.textAlign=`center`,o.textBaseline=`middle`,o.lineWidth=14,o.strokeStyle=`#110c1c`,o.strokeText(e,0,0),o.fillStyle=n===`#110c1c`?`#fffef2`:n,o.fillText(e,0,0),o.restore();let c=new E(a);return c.needsUpdate=!0,ea.set(r,c),c}var na=class{scene;active=[];enabled=!1;constructor(e){this.scene=e}pop(e,t,n,r,i=`#ffe438`,a=2.6,o=.78){if(!this.enabled)return;let s=ta(e,i),c=new te({map:s,transparent:!0,depthWrite:!1,depthTest:!1}),l=new X(c);l.renderOrder=20,l.position.set(t,n,r);let u=(Math.random()-.5)*.28;if(c.rotation=u,l.scale.set(.01,.01,1),this.scene.add(l),this.active.push({sprite:l,age:0,maxAge:o,baseScale:a,vy:2.1,tilt:u}),this.active.length>10){let e=this.active.shift();this.scene.remove(e.sprite),e.sprite.material.dispose()}}update(e){for(let t=this.active.length-1;t>=0;t--){let n=this.active[t];if(n.age+=e,n.age>=n.maxAge){this.scene.remove(n.sprite),n.sprite.material.dispose(),this.active.splice(t,1);continue}let r=n.age/n.maxAge,i=r<.16?.25+r/.16*1.05:r<.3?1.3-(r-.16)/.14*.3:r>.78?1-(r-.78)/.22:1;n.sprite.position.y+=n.vy*e,n.vy*=Math.exp(-3.2*e),n.sprite.scale.set(n.baseScale*i,n.baseScale*.5*i,1),n.sprite.material.opacity=r>.72?(1-r)/.28:1}}clear(){for(let e of this.active)this.scene.remove(e.sprite),e.sprite.material.dispose();this.active.length=0}},ra=class{rainLines;rainPos;rainCount;burstPoints;burstMat;realDotTex;comicDotTex;burstPos;burstCol;bursts=[];maxBursts;splashRing;splashRingLife=0;precipMode=`rain`;rainWindX=.22;rainSpeed=24;splashColor=[.72,.88,1];constructor(e,t,n){this.rainCount=t,this.maxBursts=n,this.rainPos=new Float32Array(t*6);for(let e=0;e<t;e++)this.resetRainDrop(e,!0);let r=new D;r.setAttribute(`position`,new O(this.rainPos,3));let o=new a({color:0xaec4db,transparent:!0,opacity:.28,depthWrite:!1});this.rainLines=new i(r,o),this.rainLines.frustumCulled=!1,e.add(this.rainLines),this.burstPos=new Float32Array(n*3),this.burstCol=new Float32Array(n*3);let s=new D;s.setAttribute(`position`,new O(this.burstPos,3)),s.setAttribute(`color`,new O(this.burstCol,3)),this.realDotTex=function(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#000`,t.fillRect(0,0,128,128),t.globalCompositeOperation=`lighter`;for(let e=0;e<65;e++){let n=e*2.399%(Math.PI*2),r=(e*.37%1)**.78*34,i=64+Math.cos(n)*r,a=64+Math.sin(n)*r,o=12+e%16,s=.055*(1-r/52),c=t.createRadialGradient(i,a,0,i,a,o);c.addColorStop(0,`rgba(255,255,255,${s})`),c.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=c,t.fillRect(i-o,a-o,o*2,o*2)}t.globalCompositeOperation=`multiply`;let n=t.createRadialGradient(64,64,8,64,64,62);n.addColorStop(0,`#fff`),n.addColorStop(.55,`#888`),n.addColorStop(1,`#000`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new E(e);return r.needsUpdate=!0,r}(),this.comicDotTex=function(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.clearRect(0,0,128,128),t.beginPath(),t.arc(64,64,48,0,Math.PI*2),t.fillStyle=`#ffffff`,t.fill(),t.lineWidth=6,t.strokeStyle=`#161026`,t.stroke();let n=new E(e);return n.needsUpdate=!0,n}();let l=new ct({size:.17,map:this.realDotTex,vertexColors:!0,transparent:!0,opacity:.48,blending:2,depthWrite:!1,sizeAttenuation:!0});this.burstMat=l,this.burstPoints=new N(s,l),this.burstPoints.frustumCulled=!1,e.add(this.burstPoints);let u=new c(.1,1,32);u.rotateX(-Math.PI/2);let d=new m({map:function(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,34,64,64,64);n.addColorStop(0,`rgba(200,235,255,0.0)`),n.addColorStop(.45,`rgba(210,238,255,0.0)`),n.addColorStop(.68,`rgba(225,244,255,0.72)`),n.addColorStop(.84,`rgba(180,225,255,0.22)`),n.addColorStop(1,`rgba(180,225,255,0.0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new E(e);return r.needsUpdate=!0,r}(),color:0xdff2ff,transparent:!0,opacity:0,side:2,depthWrite:!1,blending:2});this.splashRing=new p(u,d),this.splashRing.position.y=.03,e.add(this.splashRing)}applyWeather(e,t,n,r,i,a,o=`real`){let s=this.precipMode!==e;this.precipMode=e,this.rainWindX=n,this.rainSpeed=r,this.splashColor=i;let c=o===`comic`;if(this.rainLines.visible=e!==`dust`,s){for(let e=0;e<this.rainCount;e++)this.resetRainDrop(e,!0);this.rainLines.geometry.attributes.position.needsUpdate=!0}let l=this.rainLines.material;l.opacity=t,l.color.setHex(a??(e===`dust`?0xffe8b8:e===`mist`?0xd8e4ea:0xaec4db)),this.burstMat.map=c?this.comicDotTex:this.realDotTex,this.burstMat.blending=c?1:2,this.burstMat.size=c?.24:.17,this.burstMat.opacity=c?.88:.48,this.burstMat.needsUpdate=!0}resetRainDrop(e,t){let n=(Math.random()-.5)*34,r=t?Math.random()*18:16+Math.random()*4,i=-65+Math.random()*88,a=this.precipMode===`rain`?.75+Math.random()*.72:this.precipMode===`dust`?.14:.28,o=e*6;this.rainPos[o]=n,this.rainPos[o+1]=r,this.rainPos[o+2]=i,this.rainPos[o+3]=n+this.rainWindX*.16,this.rainPos[o+4]=r-a,this.rainPos[o+5]=i+(this.precipMode===`rain`?.45:.08)}emitSplash(e,t,n,r,i=1,a=!1){for(let a=0;a<r&&!(this.bursts.length>=this.maxBursts);a++){let r=Math.random()*Math.PI*2,a=(1.6+Math.random()*4.8)*i;this.bursts.push({x:e+(Math.random()-.5)*.5,y:t+.08,z:n+(Math.random()-.5)*.4,vx:Math.cos(r)*a+this.rainWindX*.45,vy:(2.2+Math.random()*5.2)*i,vz:Math.sin(r)*a+3.2,r:this.splashColor[0],g:this.splashColor[1],b:this.splashColor[2],life:0,maxLife:.35+Math.random()*.42,gravity:this.precipMode===`dust`?9.5:15.5})}a&&(this.splashRing.position.set(e,.035,n),this.splashRing.scale.setScalar(1),this.splashRingLife=.62)}emitSparks(e,t,n,r){for(let i=0;i<r&&!(this.bursts.length>=this.maxBursts);i++){let r=Math.random()*Math.PI*2,i=2.8+Math.random()*6.5;this.bursts.push({x:e,y:t,z:n,vx:Math.cos(r)*i,vy:1.8+Math.random()*4.8,vz:Math.sin(r)*i+4.5,r:1,g:.65+Math.random()*.3,b:.16,life:0,maxLife:.25+Math.random()*.35,gravity:18})}}emitSweat(e,t,n,r){for(let i=0;i<r&&!(this.bursts.length>=this.maxBursts);i++)this.bursts.push({x:e+(Math.random()-.5)*.55,y:t+.3+Math.random()*.25,z:n+(Math.random()-.5)*.4,vx:(Math.random()-.5)*3.8,vy:1.6+Math.random()*3,vz:4.5+Math.random()*3.5,r:1,g:.58,b:.78,life:0,maxLife:.3+Math.random()*.25,gravity:13})}update(e,t){let n=this.rainSpeed,r=t*(this.precipMode===`rain`?.65:.25),i=this.rainWindX;for(let t=0;t<this.rainCount;t++){let a=t*6;this.rainPos[a]+=i*e,this.rainPos[a+3]+=i*e,this.rainPos[a+1]-=n*e,this.rainPos[a+4]-=n*e,this.rainPos[a+2]+=r*e,this.rainPos[a+5]+=r*e,(this.rainPos[a+1]<0||this.rainPos[a+2]>24||this.rainPos[a+2]<-72||Math.abs(this.rainPos[a])>22)&&this.resetRainDrop(t,!1)}this.rainLines.geometry.attributes.position.needsUpdate=!0;for(let n=this.bursts.length-1;n>=0;n--){let r=this.bursts[n];r.life+=e,r.life>=r.maxLife?this.bursts.splice(n,1):(r.vy-=r.gravity*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=(r.vz+t*.35)*e,r.y<.02&&(r.y=.02,r.vy*=-.2))}for(let e=0;e<this.maxBursts;e++){let t=e*3;if(e<this.bursts.length){let n=this.bursts[e],r=1-n.life/n.maxLife;this.burstPos[t]=n.x,this.burstPos[t+1]=n.y,this.burstPos[t+2]=n.z,this.burstCol[t]=n.r*r,this.burstCol[t+1]=n.g*r,this.burstCol[t+2]=n.b*r}else this.burstPos[t+1]=-999}if(this.burstPoints.geometry.attributes.position.needsUpdate=!0,this.burstPoints.geometry.attributes.color.needsUpdate=!0,this.splashRingLife>0){this.splashRingLife-=e;let t=1-Math.max(0,this.splashRingLife/.62);this.splashRing.scale.setScalar(.9+t*3.8),this.splashRing.material.opacity=(1-t)*.42}else this.splashRing.material.opacity=0}clearBursts(){this.bursts.length=0,this.splashRingLife=0,this.splashRing.material.opacity=0}},ia=new le().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),aa=class{mesh;material;reflectRT=null;reflectCam=null;textureMatrix=new le;clipPlane=new l(new M(0,1,0),.03);tmpDir=new M;tmpTarget=new M;lightPosInt;lightColors;tireWakes;planarEnabled;reflectionScale;lastW=0;lastH=0;scrollDist=0;constructor(e,t,n,r,i){this.planarEnabled=t.enablePlanarReflection,this.reflectionScale=t.reflectionScale,this.lightPosInt=Array.from({length:12},()=>new P(0,-100,0,0)),this.lightColors=Array.from({length:12},()=>new M(1,1,1)),this.tireWakes=Array.from({length:8},()=>new P(0,0,0,-1));let a=new f(rn+6,460,1,1);a.rotateX(-Math.PI/2),this.material=new s({glslVersion:y,uniforms:{uReflectTex:{value:null},uAsphaltTex:{value:i.diff},uAsphaltNor:{value:i.nor},uAsphaltRough:{value:i.rough},uHasReflection:{value:0},uTextureMatrix:{value:this.textureMatrix},uTime:{value:0},uScroll:{value:0},uCarriageWidth:{value:nn},uLaneWidth:{value:I},uFogColor:{value:new T(n)},uFogDensity:{value:r},uCamPos:{value:new M(0,2.2,4.4)},uLightsPosInt:{value:this.lightPosInt},uLightsCol:{value:this.lightColors},uTireWakes:{value:this.tireWakes},uPigPos:{value:new M(0,0,0)},uWetness:{value:.8},uRoadLightMult:{value:1},uBaseBright:{value:1},uPuddleThresh:{value:.45},uComicMode:{value:0},uRoadBase:{value:new T(2431813)},uRoadShade:{value:new T(1511472)},uRoadShoulder:{value:new T(3876444)},uDashColor:{value:new T(0xfff3df)},uCenterColor:{value:new T(0xffb830)},uReflectTint:{value:new T(0xff8254)},uInkColor:{value:new T(1313572)}},vertexShader:`
        uniform mat4 uTextureMatrix;
        out vec3 vWorldPos;
        out vec4 vReflectUv;
        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldPos = worldPos.xyz;
          vReflectUv = uTextureMatrix * worldPos;
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,fragmentShader:`
        precision highp float;
        #define MAX_LIGHTS 12
        #define MAX_WAKES 8

        uniform sampler2D uReflectTex;
        uniform sampler2D uAsphaltTex;
        uniform sampler2D uAsphaltNor;
        uniform sampler2D uAsphaltRough;
        uniform float uHasReflection;
        uniform float uTime;
        uniform float uScroll;
        uniform float uCarriageWidth;
        uniform float uLaneWidth;
        uniform vec3 uFogColor;
        uniform float uFogDensity;
        uniform vec3 uCamPos;
        uniform vec4 uLightsPosInt[MAX_LIGHTS];
        uniform vec3 uLightsCol[MAX_LIGHTS];
        uniform vec4 uTireWakes[MAX_WAKES];
        uniform vec3 uPigPos;
        uniform float uWetness;
        uniform float uRoadLightMult;
        uniform float uBaseBright;
        uniform float uPuddleThresh;
        uniform float uComicMode;
        uniform vec3 uRoadBase;
        uniform vec3 uRoadShade;
        uniform vec3 uRoadShoulder;
        uniform vec3 uDashColor;
        uniform vec3 uCenterColor;
        uniform vec3 uReflectTint;
        uniform vec3 uInkColor;

        in vec3 vWorldPos;
        in vec4 vReflectUv;
        out vec4 fragColor;

        float h21(vec2 p) {
          p = fract(p * vec2(123.34, 345.45));
          p += dot(p, p + 34.345);
          return fract(p.x * p.y);
        }

        float vn(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x),
            mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }

        float fbm(vec2 p) {
          return vn(p) * 0.50 + vn(p * 2.03 + 7.1) * 0.27 + vn(p * 4.1 + 3.3) * 0.15 + vn(p * 8.3) * 0.08;
        }

        float aaBand(float x, float center, float halfW) {
          float aa = fwidth(x) * 0.7 + 1e-5;
          return smoothstep(-halfW - aa, -halfW + aa, x - center)
               - smoothstep( halfW - aa,  halfW + aa, x - center);
        }

        vec2 rainRipple(vec2 p, float t) {
          vec2 cell = floor(p);
          vec2 f = fract(p) - 0.5;
          float h = h21(cell);
          float phase = fract(t * (1.05 + h * 0.45) + h * 7.3);
          float radius = phase * 0.44;
          vec2 center = (vec2(h21(cell + 1.3), h21(cell + 4.7)) - 0.5) * 0.40;
          vec2 d = f - center;
          float dist = length(d) + 0.0001;
          float ring = sin((dist - radius) * 48.0) * exp(-abs(dist - radius) * 24.0) * (1.0 - phase);
          return (d / dist) * ring * 0.055;
        }

        vec3 softKnee(vec3 x, float knee) {
          return x / (1.0 + x * knee);
        }

        float benday(vec2 fragPx, float scale, float radius) {
          float cs = 0.70710678;
          vec2 rp = mat2(cs, -cs, cs, cs) * (fragPx / scale);
          float d = length(fract(rp) - 0.5);
          float aa = max(fwidth(d), 0.05);
          return 1.0 - smoothstep(radius - aa, radius + aa, d);
        }

        void main() {
          vec2 roadUv = vec2(vWorldPos.x, vWorldPos.z - uScroll);
          float absX = abs(vWorldPos.x);
          float halfCarriage = uCarriageWidth * 0.5;
          float camDist = length(uCamPos - vWorldPos);

          // ====== COMIC CEL-SHADED BRANCH (toggled live via uComicMode) ======
          if (uComicMode > 0.5) {
            float laneF = (vWorldPos.x + halfCarriage) / uLaneWidth;
            float laneIdx = floor(laneF);
            float inCarriage = smoothstep(halfCarriage + 0.06, halfCarriage - 0.06, absX);
            float laneAlt = mod(laneIdx, 2.0);
            vec3 col = mix(uRoadShoulder, mix(uRoadBase, uRoadShade, 0.24 + laneAlt * 0.14), inCarriage);

            float edgeBand = smoothstep(halfCarriage - 1.6, halfCarriage + 0.2, absX);
            float hd = benday(gl_FragCoord.xy, 6.5, 0.23);
            col = mix(col, uInkColor, hd * edgeBand * 0.26);

            if (absX > halfCarriage + 0.12 && absX < halfCarriage + 2.2) {
              float chev = fract((roadUv.y + absX * 0.65) / 6.5);
              float chevMask = smoothstep(0.0, 0.08, chev) * (1.0 - smoothstep(0.28, 0.34, chev));
              col = mix(col, mix(uRoadBase, uCenterColor, 0.22), chevMask * 0.45);
            }

            float puddleField = vn(vec2(roadUv.x * 0.28, roadUv.y * 0.095)) * 0.68
                              + vn(vec2(roadUv.x * 0.72, roadUv.y * 0.22)) * 0.32;
            float puddle = smoothstep(uPuddleThresh, uPuddleThresh + 0.06, puddleField) * clamp(uWetness * 1.15, 0.0, 1.0) * inCarriage;
            float puddleRim = smoothstep(uPuddleThresh - 0.02, uPuddleThresh + 0.01, puddleField) * (1.0 - puddle) * clamp(uWetness * 1.15, 0.0, 1.0) * inCarriage;

            for (int i = 0; i < MAX_WAKES; i++) {
              vec4 w = uTireWakes[i];
              if (w.w < 0.0) continue;
              float bz = w.y - vWorldPos.z;
              if (bz < 0.0 || bz > 26.0) continue;
              float off = abs(abs(vWorldPos.x - w.x) - w.z);
              float wake = smoothstep(0.22, 0.10, off) * (1.0 - bz / 26.0);
              col = mix(col, uRoadBase * 1.25, wake * 0.32 * uWetness);
            }

            col = mix(col, uRoadShade * 0.78, puddle * 0.65);
            col = mix(col, uReflectTint * 0.52, puddleRim * 0.55);

            float ph = fract(roadUv.y / 8.5 + 0.37);
            float fw = fwidth(roadUv.y / 8.5) + 1e-4;
            float dash = smoothstep(0.0, fw, ph) * (1.0 - smoothstep(0.38, 0.38 + fw, ph));

            float whiteOuter = aaBand(absX, halfCarriage - 0.06, 0.12);
            float whiteDash = dash * (aaBand(vWorldPos.x, -uLaneWidth, 0.105) + aaBand(vWorldPos.x, uLaneWidth, 0.105));
            float whiteInk = aaBand(absX, halfCarriage - 0.06, 0.18) + dash * (aaBand(vWorldPos.x, -uLaneWidth, 0.16) + aaBand(vWorldPos.x, uLaneWidth, 0.16));
            float yellowMark = aaBand(vWorldPos.x, -0.17, 0.095) + aaBand(vWorldPos.x, 0.17, 0.095);
            float yellowInk = aaBand(vWorldPos.x, -0.17, 0.145) + aaBand(vWorldPos.x, 0.17, 0.145);

            col = mix(col, uInkColor, clamp(whiteInk, 0.0, 1.0) * 0.65);
            col = mix(col, uDashColor, clamp(whiteOuter + whiteDash, 0.0, 1.0) * (1.0 - puddle * 0.25));
            col = mix(col, uInkColor, clamp(yellowInk, 0.0, 1.0) * 0.72);
            col = mix(col, uCenterColor, clamp(yellowMark, 0.0, 1.0));

            if (uHasReflection > 0.5 && uWetness > 0.15) {
              vec2 rUv = vReflectUv.xy / max(vReflectUv.w, 0.0001);
              vec2 ripple = vec2(sin(roadUv.y * 2.2 + uTime * 7.0) * 0.003, 0.0) * puddle;
              vec3 ref = textureLod(uReflectTex, clamp(rUv + ripple, vec2(0.002), vec2(0.998)), mix(1.4, 0.2, puddle)).rgb;
              vec3 celRef = floor(ref * 6.0 + 0.35) / 6.0;
              float refAmt = mix(0.18, 0.52, puddle) * uWetness;
              col = mix(col, mix(celRef, uReflectTint, 0.14), refAmt * inCarriage);
            }

            vec3 lightAdd = vec3(0.0);
            for (int i = 0; i < MAX_LIGHTS; i++) {
              float lInt = uLightsPosInt[i].w;
              if (lInt <= 0.001) continue;
              vec3 lp = uLightsPosInt[i].xyz;
              vec2 dp = vWorldPos.xz - lp.xz;
              float rad = 2.6 + lInt * 0.14;
              float dNorm = length(dp / vec2(rad * 0.72, rad * 1.45));
              float poolOuter = 1.0 - smoothstep(0.75, 0.85, dNorm);
              float poolInner = 1.0 - smoothstep(0.32, 0.40, dNorm);
              float amt = (poolOuter * 0.18 + poolInner * 0.22) * uRoadLightMult * (0.50 + uWetness * 0.35);
              float dotRim = (poolOuter - poolInner) * benday(gl_FragCoord.xy, 6.0, 0.26) * 0.35;
              lightAdd += uLightsCol[i] * (amt + dotRim * 0.35);
            }
            col += lightAdd / (1.0 + lightAdd * 1.35);

            vec2 dPig = vWorldPos.xz - uPigPos.xz;
            float sr = 0.86 + uPigPos.y * 0.12;
            float sd = length(dPig / vec2(sr * 0.92, sr * 1.25));
            float shFill = 1.0 - smoothstep(0.78, 0.88, sd);
            float shScale = clamp(0.68 - uPigPos.y * 0.18, 0.15, 0.68);
            col = mix(col, uInkColor, shFill * shScale);

            float fogFactor = 1.0 - exp(-pow(camDist * uFogDensity, 2.0));
            col = mix(col, uFogColor, clamp(fogFactor, 0.0, 0.92));
            fragColor = vec4(col, 1.0);
            return;
          }

          // Dual-scale rotated REAL CC0 PBR asphalt photography sampling (zero tiling!)
          vec2 u1 = roadUv / 4.2;
          vec2 u2 = mat2(0.8, 0.6, -0.6, 0.8) * roadUv / 6.3 + 0.37;
          float mixer = smoothstep(0.32, 0.68, vn(roadUv * 0.28));
          vec3 pbrAlb = mix(texture(uAsphaltTex, u1).rgb, texture(uAsphaltTex, u2).rgb, mixer);
          vec3 pbrNor1 = texture(uAsphaltNor, u1).rgb * 2.0 - 1.0;
          vec3 pbrNor2 = texture(uAsphaltNor, u2).rgb * 2.0 - 1.0;
          vec2 pbrSlope = mix(pbrNor1.xy, pbrNor2.xy, mixer);
          float pbrRough = mix(texture(uAsphaltRough, u1).r, texture(uAsphaltRough, u2).r, mixer);
          float grain = dot(pbrAlb, vec3(0.299, 0.587, 0.114));
          float micro = vn(roadUv * 24.0);

          // Lane geometry: worn wet wheel ruts & darkened oil drip centerline!
          float laneF = (vWorldPos.x + halfCarriage) / uLaneWidth;
          float q = (fract(laneF) - 0.5) * uLaneWidth;
          float inCarriage = smoothstep(halfCarriage + 0.35, halfCarriage - 0.25, absX);
          float rut = exp(-pow((abs(q) - 0.88) / 0.29, 2.0)) * inCarriage;
          float oil = exp(-pow(q / 0.34, 2.0)) * inCarriage;

          // Procedural fBM puddles
          float puddleField = fbm(vec2(roadUv.x * 0.21, roadUv.y * 0.075)) + rut * 0.14 + 0.08 * (vn(roadUv * 2.1) - 0.5);
          float puddle = smoothstep(uPuddleThresh, uPuddleThresh + 0.14, puddleField) * clamp(uWetness * 1.15, 0.0, 1.0);

          // Receding dry tire-track wakes behind oncoming vehicles!
          float dryWake = 0.0;
          if (uWetness > 0.15 && camDist < 55.0) {
            float wav = 0.02 * vn(roadUv * vec2(3.0, 8.0));
            for (int i = 0; i < MAX_WAKES; i++) {
              vec4 w = uTireWakes[i];
              if (w.w < 0.0) continue;
              float behindZ = w.y - vWorldPos.z; // oncoming drives toward +Z, wake trails toward -Z!
              if (behindZ < 0.0 || behindZ > 32.0) continue;
              float off = abs(abs(vWorldPos.x - w.x) - w.z);
              float hw = w.z > 1.0 ? 0.24 : 0.13;
              float trk = smoothstep(hw + 0.04, hw - 0.02, off + wav) * exp(-behindZ / 16.0);
              dryWake = max(dryWake, trk);
            }
          }
          puddle *= (1.0 - dryWake * 0.88);
          float wetness = clamp(uWetness * (0.58 + 0.42 * smoothstep(0.32, 0.68, puddleField)) - oil * 0.18, 0.0, 1.0) * (1.0 - dryWake * 0.55);

          // Asphalt repair patches bordered by subtle dark tar seams
          float patchMask = 0.0;
          float tarSeam = 0.0;
          if (camDist < 42.0) {
            vec2 pc = vec2(floor(laneF), floor(roadUv.y / 22.0));
            float h1 = h21(pc + 3.1);
            if (h1 > 0.68) {
              vec2 pCenter = vec2((pc.x + 0.5) * uLaneWidth - halfCarriage, (pc.y + 0.5) * 22.0);
              vec2 hs = vec2(0.85 + 0.5 * fract(h1 * 13.0), 2.2 + 2.8 * fract(h1 * 7.0));
              vec2 dd = abs(roadUv - pCenter) - hs;
              float sd = max(dd.x, dd.y);
              float fade = smoothstep(42.0, 26.0, camDist);
              patchMask = smoothstep(0.02, -0.02, sd) * fade;
              tarSeam = smoothstep(0.045, 0.015, abs(sd)) * fade;
            }
          }

          // Rich moody photographic asphalt albedo (real CC0 Poly Haven asphalt_02 maps!)
          vec3 dryCol = pbrAlb * 0.14 * uBaseBright * (0.86 + micro * 0.18);
          vec3 wetCol = pbrAlb * 0.048 * mix(uBaseBright, 1.0, wetness);
          vec3 albedo = mix(dryCol, wetCol, wetness);
          albedo *= (1.0 - oil * 0.34) * (1.0 - puddle * 0.42);
          albedo *= mix(1.0, 0.68, patchMask);
          albedo = mix(albedo, vec3(0.004, 0.004, 0.005), tarSeam * 0.85);

          // Sand & grit gutter along outer highway shoulders
          float gut = smoothstep(halfCarriage - 0.1, halfCarriage + 1.4, absX) * (0.5 + 0.5 * vn(roadUv * vec2(6.0, 12.0)));
          albedo = mix(albedo, vec3(0.028, 0.024, 0.019) * uBaseBright * (0.55 + micro * 0.9), gut * 0.65);

          // Anti-aliased weathered MATTE highway markings!
          float ph = fract(roadUv.y / 9.0 + 0.37);
          float fw = fwidth(roadUv.y / 9.0) + 1e-5;
          float dash = smoothstep(0.0, fw, ph) * (1.0 - smoothstep(0.333, 0.333 + fw, ph));
          dash = mix(dash, 0.333, clamp(fw * 1.5, 0.0, 1.0));

          float whiteMark = aaBand(absX, halfCarriage - 0.08, 0.075)
                          + dash * (aaBand(vWorldPos.x, -uLaneWidth, 0.07) + aaBand(vWorldPos.x, uLaneWidth, 0.07));
          float yellowMark = aaBand(vWorldPos.x, -0.13, 0.062) + aaBand(vWorldPos.x, 0.13, 0.062);
          float worn = smoothstep(0.22, 0.62, grain * 0.55 + vn(roadUv * 12.0) * 0.45);
          whiteMark = clamp(whiteMark, 0.0, 1.0) * mix(0.42, 0.92, worn);
          yellowMark = clamp(yellowMark, 0.0, 1.0) * mix(0.45, 0.95, worn);

          albedo = mix(albedo, vec3(0.36, 0.37, 0.38) * mix(uBaseBright * 0.85, 1.0, wetness), whiteMark * (1.0 - puddle * 0.44));
          albedo = mix(albedo, vec3(0.50, 0.30, 0.025) * mix(uBaseBright * 0.85, 1.0, wetness), yellowMark * (1.0 - puddle * 0.38));

          // Surface normal from rain ripples & real PBR asphalt normal map
          vec2 rip = (rainRipple(roadUv * 0.9, uTime) + rainRipple(roadUv * 1.5 + 3.7, uTime * 1.15)) * puddle;
          vec2 gritN = pbrSlope * 0.26 * (1.0 - puddle * 0.90);
          vec3 gN = normalize(vec3(rip.x + gritN.x, 1.0, rip.y + gritN.y));

          vec3 toEye = uCamPos - vWorldPos;
          float dist = length(toEye);
          vec3 V = toEye / max(dist, 0.001);
          vec2 along = normalize(V.xz + vec2(1e-5));
          float fT = dot(gN.xz, along);
          float sT = dot(gN.xz, vec2(-along.y, along.x));

          float rgh = mix(mix(0.58, 0.24, wetness) * (0.55 + 0.72 * pbrRough), 0.042, puddle);
          rgh = clamp(rgh + dryWake * 0.16, 0.04, 1.0);

          // TRUE 6-TAP VIEW-RAY-ALIGNED MIPMAPPED textureLod PLANAR REFLECTION!
          vec3 reflectCol = vec3(0.02, 0.028, 0.044);
          if (uHasReflection > 0.5) {
            vec2 rUv = vReflectUv.xy / max(vReflectUv.w, 0.0001);
            float far = smoothstep(4.0, 42.0, dist);
            float roughEff = mix(rgh, max(rgh, 0.20), far);
            float lod = mix(0.35, 3.2, clamp(roughEff * 1.75, 0.0, 1.0));
            vec2 off = vec2(sT * 0.45 * (0.12 + V.y), abs(fT) * 1.05);
            float j = h21(gl_FragCoord.xy);
            vec3 acc = vec3(0.0);
            float wSum = 0.0;
            for (int i = 0; i < 6; i++) {
              float t = (float(i) + j) / 6.0;
              float wt = 1.0 - 0.72 * t;
              vec2 o = off * (0.32 + 1.15 * t) + vec2(0.0, roughEff * 0.08 * t * t);
              acc += textureLod(uReflectTex, clamp(rUv + o, vec2(0.002), vec2(0.998)), lod + t * 1.25).rgb * wt;
              wSum += wt;
            }
            reflectCol = softKnee(acc / wSum, 0.42);
          }

          // Physical Schlick Fresnel (F0 = 0.02)!
          float NdotV = clamp(dot(V, normalize(gN + vec3(0.0, 0.22, 0.0))), 0.0, 1.0);
          float F = (0.02 + 0.98 * pow(1.0 - NdotV, 5.0)) * mix(1.0, 0.62, clamp(rgh * 1.3, 0.0, 1.0));
          float reflScale = mix(0.08 + wetness * 0.52, 0.92, puddle);

          vec3 color = albedo * mix(2.2, 1.25, wetness);
          color = mix(color, reflectCol * 0.95, clamp(F * reflScale * 1.65, 0.02, 0.85));

          // Inverse-square directional headlight & sodium streetlight pools!
          vec3 specAccum = vec3(0.0);
          for (int i = 0; i < MAX_LIGHTS; i++) {
            float lInt = uLightsPosInt[i].w;
            if (lInt <= 0.001) continue;
            vec3 lPos = uLightsPosInt[i].xyz;
            vec3 toLight = lPos - vWorldPos;
            float d2 = dot(toLight, toLight) + 1.8;
            vec3 L = toLight / sqrt(d2);
            vec3 H = normalize(L + V);
            float nl = max(dot(gN, L), 0.0);
            float e = (lInt * 0.20) / d2;
            e = e / (1.0 + e * 0.45) * uRoadLightMult;
            color += albedo * uLightsCol[i] * nl * e * 3.0;

            float hx = H.x / (rgh * 0.52 + 0.024);
            float hz = H.z / (rgh * 2.6 + 0.09);
            float streak = exp(-(hx * hx + hz * hz) * 2.2);
            specAccum += uLightsCol[i] * streak * e * (0.14 + wetness * 0.28 + puddle * 0.42);
          }
          color += softKnee(specAccum, 0.72);

          // Grounded contact shadow beneath the hero pig
          vec2 dPig = vWorldPos.xz - uPigPos.xz;
          float sr = 0.78 + uPigPos.y * 0.18;
          float pigSh = exp(-dot(dPig / vec2(sr * 0.85, sr * 1.15), dPig / vec2(sr * 0.85, sr * 1.15)) * 2.2);
          color *= (1.0 - pigSh * clamp(0.76 - uPigPos.y * 0.25, 0.0, 0.76));

          float fogFactor = 1.0 - exp(-pow(dist * uFogDensity, 2.0));
          color = mix(color, uFogColor, clamp(fogFactor, 0.0, 0.94));
          fragColor = vec4(color, 1.0);
        }
      `}),this.mesh=new p(a,this.material),this.mesh.position.set(0,0,0),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,e.add(this.mesh),this.planarEnabled&&(this.reflectCam=new o)}ensureRenderTarget(e,t){if(!this.planarEnabled)return;let n=Math.max(128,Math.floor(e*this.reflectionScale)),r=Math.max(128,Math.floor(t*this.reflectionScale));this.reflectRT&&n===this.lastW&&r===this.lastH||(this.reflectRT&&this.reflectRT.dispose(),this.reflectRT=new rt(n,r,{minFilter:k,magFilter:h,generateMipmaps:!0,format:st,depthBuffer:!0}),this.lastW=n,this.lastH=r,this.material.uniforms.uReflectTex.value=this.reflectRT.texture)}setLight(e,t,n,r,i,a,o,s){e<0||e>=12||(this.lightPosInt[e].set(t,n,r,i),this.lightColors[e].set(a,o,s))}clearLights(){for(let e=0;e<12;e++)this.lightPosInt[e].w=0}setTireWake(e,t,n,r){e<0||e>=8||this.tireWakes[e].set(t,n,r,1)}clearTireWakes(){for(let e=0;e<8;e++)this.tireWakes[e].w=-1}applyWeather(e,t,n,r,i,a,o,s=`real`){this.material.uniforms.uFogColor.value.setHex(e),this.material.uniforms.uFogDensity.value=t,this.material.uniforms.uWetness.value=n,this.material.uniforms.uRoadLightMult.value=r,this.material.uniforms.uBaseBright.value=i,this.material.uniforms.uPuddleThresh.value=a,this.material.uniforms.uComicMode.value=+(s===`comic`),o&&(this.material.uniforms.uRoadBase.value.setHex(o.roadBaseColor),this.material.uniforms.uRoadShade.value.setHex(o.roadShadeColor),this.material.uniforms.uRoadShoulder.value.setHex(o.roadShoulderColor),this.material.uniforms.uDashColor.value.setHex(o.roadDashColor),this.material.uniforms.uCenterColor.value.setHex(o.roadCenterColor),this.material.uniforms.uReflectTint.value.setHex(o.roadReflectTint),this.material.uniforms.uInkColor.value.setHex(o.toonInkColor))}update(e,t,n,r){this.scrollDist+=t*e,this.material.uniforms.uTime.value+=e,this.material.uniforms.uScroll.value=this.scrollDist,this.material.uniforms.uCamPos.value.copy(n),this.material.uniforms.uPigPos.value.copy(r)}renderReflection(e,t,n,r,i){if(!this.planarEnabled||!this.reflectCam||this.material.uniforms.uWetness.value<.12){this.material.uniforms.uHasReflection.value=0;return}if(this.ensureRenderTarget(r,i),!this.reflectRT)return;let a=this.reflectCam;a.fov=n.fov,a.aspect=n.aspect,a.near=n.near,a.far=n.far,a.updateProjectionMatrix(),n.getWorldDirection(this.tmpDir),this.tmpTarget.copy(n.position).addScaledVector(this.tmpDir,20),a.position.set(n.position.x,-n.position.y,n.position.z),a.up.set(0,1,0),a.lookAt(this.tmpTarget.x,-this.tmpTarget.y,this.tmpTarget.z),a.updateMatrixWorld(!0),this.textureMatrix.copy(ia),this.textureMatrix.multiply(a.projectionMatrix),this.textureMatrix.multiply(a.matrixWorldInverse);let o=this.mesh.visible,s=e.getRenderTarget(),c=e.clippingPlanes,l=e.shadowMap.autoUpdate;this.mesh.visible=!1,e.clippingPlanes=[this.clipPlane],e.shadowMap.autoUpdate=!1,e.setRenderTarget(this.reflectRT),e.clear(),e.render(t,a),e.setRenderTarget(s),e.clippingPlanes=c,e.shadowMap.autoUpdate=l,this.mesh.visible=o,this.material.uniforms.uHasReflection.value=1}};function B(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function V(e,t=1,n=1){let r=new E(e);return r.colorSpace=x,r.minFilter=k,r.magFilter=h,r.generateMipmaps=!0,r.anisotropy=4,(t!==1||n!==1)&&(r.wrapS=S,r.wrapT=S,r.repeat.set(t,n)),r.needsUpdate=!0,r}function oa(e,t,n){let[r,i]=B(1024,340),a=i.createLinearGradient(0,0,0,r.height);a.addColorStop(0,`#096342`),a.addColorStop(.55,`#075236`),a.addColorStop(1,`#043c27`),i.fillStyle=a,i.fillRect(0,0,r.width,r.height);for(let e=0;e<42;e++){let t=(e*29+11)%r.width,n=4+e%7*3,a=i.createLinearGradient(0,0,0,r.height);a.addColorStop(0,`rgba(0,0,0,0.16)`),a.addColorStop(.5,`rgba(0,0,0,0.03)`),a.addColorStop(1,`rgba(0,0,0,0.12)`),i.fillStyle=a,i.fillRect(t,0,n,r.height)}i.fillStyle=`rgba(255,255,255,0.035)`;for(let e=0;e<720;e++)i.fillRect(e*197%r.width,e*89%r.height,2,2);return i.strokeStyle=`#ecebe0`,i.lineWidth=13,i.beginPath(),i.roundRect(16,16,r.width-32,r.height-32,22),i.stroke(),n&&(i.fillStyle=`#e8b326`,i.beginPath(),i.roundRect(r.width-285,36,240,56,10),i.fill(),i.fillStyle=`#141414`,i.font=`900 30px "Inter", "Arial Black", sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(n,r.width-165,65)),i.fillStyle=`#f7f6ee`,i.shadowColor=`rgba(0,0,0,0.48)`,i.shadowBlur=10,i.shadowOffsetY=4,i.font=`900 120px "Inter", "Arial Black", sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(e,r.width*.5,t?166:176),t&&(i.shadowBlur=6,i.fillStyle=`#f5d061`,i.font=`800 44px "Inter", "Arial", sans-serif`,i.fillText(t,r.width*.5,266)),V(r)}function sa(e=`#e3a620`,t=`#18181a`){let[n,r]=B(256,64);r.fillStyle=e,r.fillRect(0,0,n.width,n.height),r.fillStyle=t;for(let e=-64;e<n.width+64;e+=64)r.beginPath(),r.moveTo(e,0),r.lineTo(e+32,0),r.lineTo(e+32-32,n.height),r.lineTo(e-32,n.height),r.closePath(),r.fill();return V(n,2,1)}function ca(e,t=`#ece9df`){let[n,r]=B(256,80);return r.fillStyle=t,r.fillRect(0,0,n.width,n.height),r.strokeStyle=`#1d2228`,r.lineWidth=6,r.strokeRect(4,4,n.width-8,n.height-8),r.fillStyle=`#162030`,r.font=`900 42px "Inter", monospace`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,n.width/2,n.height/2+2),V(n)}var la=class{postsGroup=new F;lampGroups=[];gantryGroups=[];bridgeGroups=[];billboardGroups=[];sortedLampScratch=[];lampResults=[];comicVergeMats=[];comicHillNearMats=[];comicHillFarMats=[];totalLampSpan=336;constructor(e,t){let n=new g({map:t.diff,normalMap:t.nor,roughnessMap:t.rough,color:8028296,roughness:.92,metalness:.04}),r=new g({map:t.diff,normalMap:t.nor,roughnessMap:t.rough,color:5527904,roughness:.88,metalness:.06}),i=new g({color:5857900,roughness:.42,metalness:.78}),a=new g({color:2238512,roughness:.52,metalness:.68}),o=new g({color:592912,roughness:.96,metalness:.02}),s=new g({color:0xffe4ad,emissive:0xffa638,emissiveIntensity:3.1,roughness:.12}),c=new g({color:0xff4433,emissive:0xff3322,emissiveIntensity:2}),l=new d;l.moveTo(-.36,0),l.lineTo(.36,0),l.lineTo(.32,.24),l.lineTo(.16,.54),l.lineTo(.11,.96),l.lineTo(-.11,.96),l.lineTo(-.16,.54),l.lineTo(-.32,.24),l.closePath();let u=new re(l,{depth:460,bevelEnabled:!1});u.translate(0,0,-230);for(let t of[-1,1]){let r=new p(new j(160,.4,520),o);r.position.set(t*89.5,-.22,0),e.add(r);let a=ui(r,{outline:!1,halftoneBoost:.75,specIntensity:.02});a&&this.comicVergeMats.push(a);let s=new p(u,n);s.position.set(t*9.18,0,0),s.receiveShadow=!0,e.add(s),ui(s,{outline:!0,outlineThickness:.026,outlineMaxThickness:.075});let c=new p(new j(.14,.26,460),i);c.position.set(t*8.82,.72,0),e.add(c),ui(c,{outline:!0,outlineThickness:.02,outlineMaxThickness:.06})}let m=new j(.11,.92,.11),h=new j(.07,.13,.05);for(let e=0;e<42;e++){let t=140-e*8;for(let e of[-1,1]){let n=new p(m,a);n.position.set(e*8.75,.46,t);let r=new p(h,e===1?s:c);r.position.set(-e*.06,.3,.03),n.add(r),this.postsGroup.add(n)}}e.add(this.postsGroup),z(this.postsGroup,{outline:!0,outlineThickness:.018,outlineMaxThickness:.05});let _=new v(.085,.135,8.8,8),N=new j(2.7,.1,.11),y=new j(.76,.13,.34),b=new j(.58,.06,.24);for(let t=0;t<12;t++){let n=new F;n.position.z=54-t*28;for(let e of[-1,1]){let t=new p(_,a);t.position.set(e*9.55,4.4,0);let r=new p(N,i);r.position.set(e*8.28,8.75,0);let o=new p(y,a);o.position.set(e*7.1,8.68,0);let c=new p(b,s);c.position.set(e*7.1,8.59,0),n.add(t,r,o,c)}this.lampGroups.push(n),this.sortedLampScratch.push(n),e.add(n),z(n,{outline:!0,outlineThickness:.022,outlineMaxThickness:.065})}let x=oa(`I-95 NORTH`,`WATCH FOR LIVESTOCK ↑`,`EXIT 52`),S=new g({map:x,emissiveMap:x,emissive:0xffffff,emissiveIntensity:.32,roughness:.44});for(let t=0;t<3;t++){let n=new F;n.position.z=-58-t*96;for(let e of[-1,1]){let t=new p(new j(.62,8.6,.62),a);t.position.set(e*9.8,4.3,0),n.add(t)}let r=new p(new j(20.4,.28,.45),i);r.position.set(0,7.6,0);let o=new p(new j(20.4,.28,.45),i);o.position.set(0,8.6,0),n.add(r,o);let c=new p(new j(7.2,2.35,.18),a);c.position.set(0,8.15,.24);let l=new p(new f(7,2.2),S);l.position.set(0,8.15,.35),n.add(c,l);for(let e of[-4.8,-1.6,1.6,4.8]){let t=new p(new j(.32,.12,.08),s);t.position.set(e,7.42,.22),n.add(t)}this.gantryGroups.push(n),e.add(n),z(n,{outline:!0,outlineThickness:.028,outlineMaxThickness:.085})}for(let t=0;t<2;t++){let i=new F;i.position.z=-96-t*144;let a=new p(new j(52,1.8,9.5),r);a.position.set(0,9.8,0);let o=new p(new j(52,.85,.42),n);o.position.set(0,11,4.65);let c=o.clone();c.position.z=-4.65,i.add(a,o,c);for(let e of[-1,1]){let t=new p(new j(3.2,10.2,10.2),r);t.position.set(e*11.8,4.9,0),i.add(t)}for(let e of[-4.8,0,4.8]){let t=new p(new j(1.4,.12,.4),s);t.position.set(e,8.86,0),i.add(t)}this.bridgeGroups.push(i),e.add(i),z(i,{outline:!0,outlineThickness:.03,outlineMaxThickness:.095})}dn.forEach((t,n)=>{let r=n%2==0?1:-1,i=new F;i.position.set(r*15,0,-28-n*72);let o=new p(new v(.18,.22,6.2,8),a);o.position.set(-2.2,3.1,0);let s=new p(new v(.18,.22,6.2,8),a);s.position.set(2.2,3.1,0);let c=function(e,t,n,r){let[i,a]=B(768,320),o=a.createLinearGradient(0,0,i.width,i.height);return o.addColorStop(0,r),o.addColorStop(1,`#090c12`),a.fillStyle=o,a.fillRect(0,0,i.width,i.height),a.fillStyle=n,a.globalAlpha=.12,a.beginPath(),a.moveTo(0,i.height),a.lineTo(i.width*.42,0),a.lineTo(i.width*.62,0),a.lineTo(i.width*.2,i.height),a.closePath(),a.fill(),a.globalAlpha=1,a.strokeStyle=n,a.lineWidth=11,a.strokeRect(10,10,i.width-20,i.height-20),a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=`#f5f4ec`,a.font=`900 84px "Inter", "Arial Black", sans-serif`,a.fillText(e,i.width/2,118),a.fillStyle=n,a.font=`900 58px "Inter", "Arial Black", sans-serif`,a.fillText(t,i.width/2,224),V(i)}(t.line1,t.line2,t.accent,t.bg),l=new g({map:c,emissiveMap:c,emissive:0xffffff,emissiveIntensity:.78,roughness:.38}),u=new p(new j(7.6,3.2,.3),a);u.position.set(0,6.4,0);let d=new p(new f(7.35,3),l);d.position.set(0,6.4,.18),i.rotation.y=r===1?-.22:.22,i.add(o,s,u,d),this.billboardGroups.push(i),e.add(i),z(i,{outline:!0,outlineThickness:.026,outlineMaxThickness:.085})});let W=(e,t,n,r,i,a)=>{let o=new d;o.moveTo(0,-1);for(let e=0;e<=64;e++){let t=e/64,a=t*n,s=Math.sin(t*Math.PI*6+i)*.32+Math.sin(t*Math.PI*15+i*1.7)*.18+Math.sin(t*Math.PI*33+i*2.9)*.1+Math.cos(t*Math.PI*4+i*.5)*.25,c=Math.max(1.8,r*(.58+s*.45));o.lineTo(a,c)}o.lineTo(n,-1),o.closePath();let s=new re(o,{depth:2.2,bevelEnabled:!1});s.rotateY(Math.PI/2);let c=new g({color:a,roughness:.98,metalness:0}),l=new p(s,c);return l.position.set(t,0,e+n*.5),l};for(let t of[-1,1]){let n=W(0,t*27,460,12.5,t===1?1.3:4.2,922392);e.add(n);let r=ui(n,{outline:!0,outlineThickness:.08,outlineMaxThickness:.25,outlineFadeDist:280,halftoneBoost:.55,specIntensity:0});r&&this.comicHillNearMats.push(r);let i=W(0,t*55,480,26,t===1?2.7:5.9,1251618);e.add(i);let a=ui(i,{outline:!1,halftoneBoost:.35,specIntensity:0});a&&this.comicHillFarMats.push(a)}let X=new g({color:0xffd596,emissive:0xffad42,emissiveIntensity:2.2}),ee=new g({color:0xd0e6ff,emissive:9419519,emissiveIntensity:1.8}),te=new j(.45,.32,.45);for(let t=0;t<64;t++){let n=(t%2==0?-1:1)*(33+t*19%34),r=2+t*13%14*.65,i=180-t*29%360,a=new p(te,t%4==0?ee:X);a.position.set(n,r,i),e.add(a)}}applyWeather(e){for(let t of this.comicVergeMats)t.uniforms.uBaseColor.value.setHex(e.vergeColor);for(let t of this.comicHillNearMats)t.uniforms.uBaseColor.value.setHex(e.hillNearColor);for(let t of this.comicHillFarMats)t.uniforms.uBaseColor.value.setHex(e.hillFarColor)}update(e,t){let n=t*e;for(this.postsGroup.position.z+=n;this.postsGroup.position.z>=8;)this.postsGroup.position.z-=8;for(;this.postsGroup.position.z<-8;)this.postsGroup.position.z+=8;for(let e of this.lampGroups)e.position.z+=n,e.position.z>64?e.position.z-=this.totalLampSpan:e.position.z<64-this.totalLampSpan&&(e.position.z+=this.totalLampSpan);let r=96*this.gantryGroups.length;for(let e of this.gantryGroups)e.position.z+=n,e.position.z>32?e.position.z-=r:e.position.z<32-r&&(e.position.z+=r);for(let e of this.bridgeGroups)e.position.z+=n,e.position.z>42?e.position.z-=288:e.position.z<-246&&(e.position.z+=288);let i=72*this.billboardGroups.length;for(let e of this.billboardGroups)e.position.z+=n,e.position.z>34?e.position.z-=i:e.position.z<34-i&&(e.position.z+=i)}getNearestStreetlights(e){this.sortedLampScratch.sort((e,t)=>Math.abs(e.position.z+18)-Math.abs(t.position.z+18)),this.lampResults.length=0;for(let t=0;t<Math.min(e,this.sortedLampScratch.length);t++){let n=this.sortedLampScratch[t].position.z;if(n<20&&n>-110&&(this.lampResults.push({x:-7.1,y:8.5,z:n}),this.lampResults.length>=e||(this.lampResults.push({x:7.1,y:8.5,z:n}),this.lampResults.length>=e)))break}return this.lampResults}},ua=class{root=new F;initialZ=18.5;constructor(e){let t=new g({color:3883596,roughness:.45,metalness:.72}),n=new g({color:1975340,roughness:.6,metalness:.5});for(let e of[-1,1]){let t=new p(new j(.55,8.8,.55),n);t.position.set(e*9.5,4.4,0),this.root.add(t)}let r=new p(new j(19.8,.36,.42),t);r.position.set(0,7,0),this.root.add(r);let i=oa(`HIGHWAY PIG`,`140 KG → 52 KG · DROP & RUN ↑`,`EXIT 140`),a=new g({map:i,emissiveMap:i,emissive:0xffffff,emissiveIntensity:.46,roughness:.38}),o=new p(new j(9.8,3.2,.24),n);o.position.set(0,7.65,.16);let s=new p(new f(9.55,3.05),a);s.position.set(0,7.65,.3),this.root.add(o,s);for(let e of[-2.8,0,2.8]){let t=new p(new j(.65,.12,.36),new g({color:0xfff0c8,emissive:0xffcf78,emissiveIntensity:1.75}));t.position.set(e,5.95,.85),this.root.add(t)}let c=function(e){let[t,n]=B(512,160),r=n.createLinearGradient(0,0,0,t.height);r.addColorStop(0,`#efc43e`),r.addColorStop(1,`#cf9416`),n.fillStyle=r,n.fillRect(0,0,t.width,t.height),n.fillStyle=`rgba(0,0,0,0.06)`;for(let e=0;e<20;e++)n.fillRect(e*37%t.width,0,5,t.height);return n.strokeStyle=`#181612`,n.lineWidth=10,n.beginPath(),n.roundRect(12,12,t.width-24,t.height-24,16),n.stroke(),n.fillStyle=`#141210`,n.font=`900 52px "Inter", "Arial Black", sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,t.width/2,t.height/2+2),V(t)}(`WATCH FOR PIGS`),l=new g({map:c,emissiveMap:c,emissive:0xffd147,emissiveIntensity:.36,roughness:.35}),u=new p(new f(3.4,1.05),l);u.position.set(-4.8,5.35,.28),this.root.add(u),this.root.position.set(0,0,this.initialZ),this.root.rotation.y=Math.PI,e.add(this.root),z(this.root,{outline:!0,outlineThickness:.028,outlineMaxThickness:.085})}reset(){this.root.position.z=this.initialZ,this.root.visible=!0}update(e,t,n){t?this.root.visible&&(this.root.position.z+=n*e,this.root.position.z<-26||this.root.position.z>48)&&(this.root.visible=!1):(this.root.position.z=this.initialZ,this.root.visible=!0)}},da=class{mesh;material;comicMesh;comicMaterial;sunDir=new M(-.35,.14,-1).normalize();pmrem;envCache=new Map;hdriEnv=null;cloudGroup=new F;cloudLitMat;sunbeamGroup=new F;sunbeamMats=[];lightningBoltGroup=new F;lightningBoltTimer=0;style=`real`;activePreset;constructor(e,t,n,r){this.activePreset=n,this.pmrem=new ue(t),this.pmrem.compileEquirectangularShader(),r&&(r.mapping=303,this.hdriEnv=this.pmrem.fromEquirectangular(r));let i=new ee(380,48,28);this.material=new s({side:1,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uSunDir:{value:this.sunDir.clone()},uZenith:{value:new T(n.skyZenith)},uMidSky:{value:new T(n.skyMid)},uHorizon:{value:new T(n.skyHorizon)},uAmberGlow:{value:new T(n.skySunGlow)},uCloudCoverage:{value:n.cloudCoverage},uCloudDark:{value:new M(...n.cloudDarkColor)},uCloudLit:{value:new M(...n.cloudLitColor)},uTownHaze:{value:new M(.22,.1,.035)},uLightning:{value:0}},vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform vec3 uZenith;
        uniform vec3 uMidSky;
        uniform vec3 uHorizon;
        uniform vec3 uAmberGlow;
        uniform float uCloudCoverage;
        uniform vec3 uCloudDark;
        uniform vec3 uCloudLit;
        uniform vec3 uTownHaze;
        uniform float uLightning;
        varying vec3 vDir;

        float h31(vec3 p) {
          p = fract(p * 0.3183099 + 0.1);
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }

        float n3(vec3 x) {
          vec3 i = floor(x);
          vec3 f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(
              mix(h31(i), h31(i + vec3(1.0, 0.0, 0.0)), f.x),
              mix(h31(i + vec3(0.0, 1.0, 0.0)), h31(i + vec3(1.0, 1.0, 0.0)), f.x),
              f.y
            ),
            mix(
              mix(h31(i + vec3(0.0, 0.0, 1.0)), h31(i + vec3(1.0, 0.0, 1.0)), f.x),
              mix(h31(i + vec3(0.0, 1.0, 1.0)), h31(i + vec3(1.0, 1.0, 1.0)), f.x),
              f.y
            ),
            f.z
          );
        }

        float fb7(vec3 p) {
          float acc = 0.0;
          float amp = 0.5;
          for (int i = 0; i < 7; i++) {
            acc += amp * n3(p);
            p = p * 2.03 + vec3(1.7, 9.2, 3.1);
            amp *= 0.5;
          }
          return acc;
        }

        void main() {
          vec3 d = normalize(vDir);
          float h = max(d.y, 0.0);
          vec2 sunXZ = normalize(uSunDir.xz + vec2(1e-5));
          float west = 0.5 + 0.5 * dot(normalize(d.xz + vec2(1e-5)), sunXZ);

          vec3 clearSky = mix(uHorizon, uMidSky, smoothstep(0.0, 0.34, h));
          clearSky = mix(clearSky, uZenith, smoothstep(0.22, 0.88, h));
          clearSky *= mix(0.62, 1.18, west * west);
          clearSky += uAmberGlow * exp(-h * 13.0) * pow(west, 4.5) * 0.55;

          float drift = uTime * 0.008;
          vec3 p = vec3(d.x, 0.0, d.z) / (h + 0.16) * 1.12 + vec3(4.3 + drift, 0.0, 1.7 + drift * 1.4);
          vec3 warp = vec3(fb7(p * 0.85 + 3.0), fb7(p * 0.85 + 11.0), 0.0);
          float n = fb7(p * vec3(0.75, 1.0, 1.25) + warp * 1.65);
          float nEdge = fb7(p * vec3(0.75, 1.0, 1.25) + warp * 1.65 + vec3(0.13, 0.0, 0.05));

          float lowEdge = mix(0.56, 0.34, uCloudCoverage);
          float highEdge = mix(0.76, 0.52, uCloudCoverage);
          float cov = smoothstep(lowEdge, highEdge, n);
          float thick = smoothstep(lowEdge + 0.04, highEdge + 0.18, n);
          float edgeLit = clamp((n - nEdge) * 5.0 + 0.5, 0.0, 1.0);

          vec3 cloudCol = mix(uCloudLit, uCloudDark, thick) * mix(0.72, 1.32, edgeLit) * mix(0.65, 1.15, west);
          cloudCol = mix(cloudCol, clearSky * 0.55, exp(-h * 14.0) * 0.48);
          cloudCol += vec3(0.58, 0.72, 1.0) * uLightning * (0.35 + 0.65 * edgeLit);

          vec3 col = mix(clearSky, cloudCol, cov * mix(0.95, 0.68, exp(-h * 9.0)));
          col += uTownHaze * exp(-h * 7.8) * 0.72;
          col += vec3(0.28, 0.38, 0.58) * uLightning * 0.32;

          if (d.y < 0.0) {
            col = mix(col, uHorizon * 0.18, smoothstep(0.0, -0.14, d.y));
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `}),this.mesh=new p(i,this.material),this.mesh.frustumCulled=!1,e.add(this.mesh);let a=n.comic;this.comicMaterial=new s({side:1,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uSunDir:{value:this.sunDir.clone()},uZenith:{value:new T(a.skyZenith)},uMidSky:{value:new T(a.skyMid)},uHorizon:{value:new T(a.skyHorizon)},uAmberGlow:{value:new T(a.skySunGlow)},uSunDisc:{value:new T(a.skySunDisc)},uCloudCoverage:{value:a.cloudCoverage},uCloudDark:{value:new T(...a.cloudDarkColor)},uCloudLit:{value:new T(...a.cloudLitColor)},uLightning:{value:0},uStripedSun:{value:1},uShowSun:{value:1}},vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform vec3 uZenith;
        uniform vec3 uMidSky;
        uniform vec3 uHorizon;
        uniform vec3 uAmberGlow;
        uniform vec3 uSunDisc;
        uniform float uCloudCoverage;
        uniform vec3 uCloudDark;
        uniform vec3 uCloudLit;
        uniform float uLightning;
        uniform float uStripedSun;
        uniform float uShowSun;
        varying vec3 vDir;

        float h21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        float benday(vec2 fragPx, float scale, float radius) {
          float cs = 0.70710678;
          vec2 rp = mat2(cs, -cs, cs, cs) * (fragPx / scale);
          float d = length(fract(rp) - 0.5);
          float aa = max(fwidth(d), 0.05);
          return 1.0 - smoothstep(radius - aa, radius + aa, d);
        }

        float graphicCloudBand(vec3 d) {
          float h = max(d.y, 0.0);
          if (h < 0.02 || h > 0.65) return 0.0;
          vec2 uv = vec2(atan(d.z, d.x) * 2.2 + uTime * 0.012, h * 3.8);
          float row = floor(uv.y);
          float cell = floor(uv.x * 2.0 + row * 1.7);
          float fx = fract(uv.x * 2.0 + row * 1.7) - 0.5;
          float fy = fract(uv.y) - 0.5;
          float pick = h21(vec2(cell, row * 3.1));
          if (pick > uCloudCoverage) return 0.0;
          float r = 0.24 + pick * 0.14;
          float d0 = length(vec2(fx * 1.25, fy * 1.55)) - r;
          float d1 = length(vec2((fx - 0.22) * 1.35, (fy + 0.06) * 1.65)) - r * 0.72;
          float d2 = length(vec2((fx + 0.21) * 1.35, (fy + 0.08) * 1.65)) - r * 0.68;
          return 1.0 - smoothstep(-0.015, 0.015, min(d0, min(d1, d2)));
        }

        void main() {
          vec3 d = normalize(vDir);
          float h = clamp(d.y, 0.0, 1.0);

          // Crisp stylized 3-band anime sky gradient
          vec3 col = mix(uHorizon, uMidSky, smoothstep(0.03, 0.24, h));
          col = mix(col, uZenith, smoothstep(0.28, 0.68, h));

          // Ben-Day halftone pattern fading gently into the upper zenith!
          float dotZone = smoothstep(0.20, 0.65, h);
          float dots = benday(gl_FragCoord.xy, 9.0, 0.24 + dotZone * 0.12);
          col = mix(col, uZenith * 0.65, dots * dotZone * 0.34);

          // Soft graphic horizon glow band
          col += uAmberGlow * exp(-h * 11.0) * 0.28;

          // Bold retro-striped sunset / blazing anime sun disc!
          if (uShowSun > 0.5) {
            float sunDot = dot(d, normalize(uSunDir));
            float disc = smoothstep(0.986, 0.989, sunDot);
            float halo = smoothstep(0.945, 0.986, sunDot) * 0.22;
            vec3 sCol = uSunDisc;
            if (uStripedSun > 0.5) {
              float stripe = smoothstep(0.32, 0.38, fract(d.y * 28.0));
              float sliceZone = smoothstep(0.18, 0.02, d.y);
              disc *= mix(1.0, stripe, sliceZone);
              sCol = mix(uHorizon, uSunDisc, smoothstep(0.0, 0.22, d.y));
            }
            col += uAmberGlow * halo;
            col = mix(col, sCol, disc);
          }

          // Distant graphic cloud silhouettes inside dome
          float gc = graphicCloudBand(d);
          if (gc > 0.01) {
            vec3 cc = mix(uCloudDark, uCloudLit, smoothstep(0.08, 0.38, h));
            col = mix(col, cc, gc * 0.55);
          }

          col += vec3(0.55, 0.80, 1.0) * uLightning * 0.42;
          if (d.y < 0.0) {
            col = mix(col, uZenith * 0.35, smoothstep(0.0, -0.14, d.y));
          }

          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}),this.comicMesh=new p(i,this.comicMaterial),this.comicMesh.frustumCulled=!1,this.comicMesh.visible=!1,e.add(this.comicMesh),this.cloudLitMat=lr({color:0xffffff,fog:!1,rimBoost:.9,specIntensity:.08,halftoneBoost:.65,shadowOffset:.14});let o=new b(1,1),c=(e,t)=>{let n=new F;return[[0,0,0,5.2],[-4.2,-.9,.4,3.8],[4.5,-.7,-.3,4.1],[-1.8,2.2,.2,3.4],[2,1.7,-.2,3.2]].forEach(([e,r,i,a],s)=>{let c=new p(o,this.cloudLitMat);c.position.set(e+Math.sin(t+s)*.6,r,i),c.scale.set(a*1.15,a*.72,a*.8),n.add(c)}),n.scale.setScalar(e),n};[[-55,36,-155,3.2],[48,32,-165,3],[-10,44,-195,3.8],[-82,24,-125,2.4],[76,27,-210,3.6],[-28,28,125,2.8],[24,32,150,3.1],[-6,36,178,3.4],[42,24,105,2.2]].forEach(([e,t,n,r],i)=>{let a=c(r,i*2.1);a.position.set(e,t,n),this.cloudGroup.add(a)}),this.cloudGroup.visible=!1,e.add(this.cloudGroup);let l=new f(14,140);for(let e=0;e<4;e++){let t=new m({color:0xfff8c4,transparent:!0,opacity:.14,blending:2,side:2,depthWrite:!1,fog:!1}),n=new p(l,t);n.position.set(-48+e*32,42,-125-e%2*35),n.rotation.z=-.48,this.sunbeamMats.push(t),this.sunbeamGroup.add(n)}this.sunbeamGroup.visible=!1,e.add(this.sunbeamGroup);let u=new m({color:0xffe938,side:2,fog:!1}),h=new m({color:0xffffff,side:2,fog:!1}),g=(e,t,n)=>{let r=new F,i=e=>{let t=new d,n=[[2,48],[-3.8,28],[1.8,25],[-4.8,6],[.4,3],[-6.2,-16]];t.moveTo(n[0][0]-e,n[0][1]);for(let r=1;r<n.length;r++)t.lineTo(n[r][0]-e*(1-r*.12),n[r][1]);for(let r=n.length-1;r>=0;r--)t.lineTo(n[r][0]+e*(1-r*.12),n[r][1]);return t.closePath(),t},a=new p(new tt(i(2.1)),u),o=new p(new tt(i(.8)),h);return o.position.z=.2,r.add(a,o),r.position.set(e,6,t),r.scale.setScalar(n),r};this.lightningBoltGroup.add(g(-32,-120,1.25)),this.lightningBoltGroup.add(g(36,-145,1.1)),this.lightningBoltGroup.add(g(6,-180,1.45)),this.lightningBoltGroup.visible=!1,e.add(this.lightningBoltGroup),this.applyWeather(e,n,`real`)}applyWeather(e,t,n=this.style){this.activePreset=t,this.style=n;let r=n===`comic`;this.sunDir.set(...t.sunDir).normalize(),this.material.uniforms.uSunDir.value.copy(this.sunDir),this.material.uniforms.uZenith.value.setHex(t.skyZenith),this.material.uniforms.uMidSky.value.setHex(t.skyMid),this.material.uniforms.uHorizon.value.setHex(t.skyHorizon),this.material.uniforms.uAmberGlow.value.setHex(t.skySunGlow),this.material.uniforms.uCloudCoverage.value=t.cloudCoverage,this.material.uniforms.uCloudDark.value.set(...t.cloudDarkColor),this.material.uniforms.uCloudLit.value.set(...t.cloudLitColor),this.material.uniforms.uLightning.value=0,t.id===`sunny`?this.material.uniforms.uTownHaze.value.set(.08,.1,.12):t.id===`storm`?this.material.uniforms.uTownHaze.value.set(.16,.085,.032):t.id===`fog`?this.material.uniforms.uTownHaze.value.set(.24,.19,.12):this.material.uniforms.uTownHaze.value.set(.24,.11,.038);let i=t.comic;if(this.comicMaterial.uniforms.uSunDir.value.copy(this.sunDir),this.comicMaterial.uniforms.uZenith.value.setHex(i.skyZenith),this.comicMaterial.uniforms.uMidSky.value.setHex(i.skyMid),this.comicMaterial.uniforms.uHorizon.value.setHex(i.skyHorizon),this.comicMaterial.uniforms.uAmberGlow.value.setHex(i.skySunGlow),this.comicMaterial.uniforms.uSunDisc.value.setHex(i.skySunDisc),this.comicMaterial.uniforms.uCloudCoverage.value=i.cloudCoverage,this.comicMaterial.uniforms.uCloudDark.value.setRGB(...i.cloudDarkColor),this.comicMaterial.uniforms.uCloudLit.value.setRGB(...i.cloudLitColor),this.comicMaterial.uniforms.uLightning.value=0,this.comicMaterial.uniforms.uStripedSun.value=+(t.id===`twilight`),this.comicMaterial.uniforms.uShowSun.value=t.id===`storm`?0:1,this.cloudLitMat.uniforms.uBaseColor.value.setHex(i.cloudHex),this.mesh.visible=!r,this.comicMesh.visible=r,this.cloudGroup.visible=r,this.sunbeamGroup.visible=r&&i.hasSunbeams,this.lightningBoltGroup.visible=!1,r){e.environment=null;return}if(this.hdriEnv&&t.id!==`sunny`){e.environment=this.hdriEnv.texture,e.environmentIntensity=t.envIntensity*(t.id===`storm`?.85:1.25);return}let a=this.envCache.get(t.id);if(!a){let e=new W,n=new ee(12,24,16),r=new p(n,this.material);e.add(r),a=this.pmrem.fromScene(e,.03),this.envCache.set(t.id,a),n.dispose()}e.environment=a.texture,e.environmentIntensity=t.envIntensity}setStyle(e,t){this.applyWeather(e,this.activePreset,t)}setLightning(e){this.material.uniforms.uLightning.value=e,this.comicMaterial.uniforms.uLightning.value=e,this.style===`comic`&&e>.25?(this.lightningBoltGroup.visible=!0,this.lightningBoltTimer=.14):(this.lightningBoltTimer<=0||this.style!==`comic`)&&(this.lightningBoltGroup.visible=!1)}update(e,t){let n=this.material.uniforms.uTime.value+=e;this.comicMaterial.uniforms.uTime.value=n,this.mesh.position.set(t.x,0,t.z),this.comicMesh.position.set(t.x,0,t.z),this.cloudGroup.position.x=Math.sin(n*.06)*6,this.lightningBoltTimer>0&&(this.lightningBoltTimer-=e,this.lightningBoltTimer<=0&&(this.lightningBoltGroup.visible=!1)),this.sunbeamGroup.visible&&this.sunbeamMats.forEach((e,t)=>{e.opacity=.11+Math.sin(n*1.4+t*1.7)*.04})}},H=(()=>{let e=new g({color:2237996,roughness:.56,metalness:.62}),t=new g({color:0xfff5dc,emissive:0xffe8be,emissiveIntensity:2.5,roughness:.1}),n=new g({color:0xff3b2f,emissive:0xff281a,emissiveIntensity:2.6,roughness:.15}),r=new g({color:0xffa620,emissive:0xff9100,emissiveIntensity:2.2,roughness:.15}),i=new te({map:function(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`rgba(255,248,232,1.0)`),n.addColorStop(.18,`rgba(255,228,175,0.72)`),n.addColorStop(.45,`rgba(255,198,125,0.20)`),n.addColorStop(1,`rgba(255,180,95,0.0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new E(e);return r.needsUpdate=!0,r}(),color:0xffe4b8,transparent:!0,opacity:.62,blending:2,depthWrite:!1}),a=new m({map:function(){let[e,t]=B(128,128),n=t.createRadialGradient(64,64,14,64,64,64);n.addColorStop(0,`rgba(0,0,0,0.82)`),n.addColorStop(.55,`rgba(0,0,0,0.52)`),n.addColorStop(.85,`rgba(0,0,0,0.14)`),n.addColorStop(1,`rgba(0,0,0,0.0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new E(e);return r.needsUpdate=!0,r}(),transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),o=new g({map:sa(),roughness:.52}),s=function(){let[e,t]=B(512,96);t.fillStyle=`#15120f`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#f5b629`;for(let n=0;n<3;n++){let r=26+n*24;t.fillRect(r,12,10,e.height-24),t.fillRect(e.width-r-10,12,10,e.height-24)}return t.fillStyle=`#ffd15c`,t.font=`900 50px "Inter", "Arial Black", sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`↓ SLIDE ↓`,e.width/2,e.height/2+2),V(e)}(),c=new g({map:s,emissiveMap:s,emissive:0xffbe33,emissiveIntensity:1.5,roughness:.35}),l=new g({map:function(){let[e,t]=B(256,256);t.fillStyle=`#65442d`,t.fillRect(0,0,256,256);for(let e=0;e<256;e+=2){let n=Math.sin(e*.17)*14+Math.cos(e*.43)*6+e*37%13-6;t.fillStyle=`rgb(${Math.round(104+n)}, ${Math.round(70+n*.68)}, ${Math.round(45+n*.5)})`,t.fillRect(0,e,256,2)}for(let e=0;e<6;e++){let n=(e*53+20)%230,r=(e*71+15)%230;t.fillStyle=`rgba(32,18,10,0.28)`,t.beginPath(),t.ellipse(n,r,14,5,.1,0,Math.PI*2),t.fill()}return V(e,1,1)}(),roughness:.84}),u=new g({map:function(){let[e,t]=B(512,128);t.fillStyle=`#734c30`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#573720`;for(let n=0;n<e.height;n+=16)t.fillRect(0,n,e.width,3);return t.fillStyle=`#f4ead2`,t.globalAlpha=.88,t.font=`900 42px "Inter", "Arial Black", sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`OINK EXPRESS · 140 KG`,e.width/2,e.height/2+2),V(e)}(),roughness:.72}),p=new g({map:ca(`OINK 140`),roughness:.45}),h=new g({color:9343640,roughness:.9}),_=new d;_.moveTo(-.34,0),_.lineTo(.34,0),_.lineTo(.28,.28),_.lineTo(.14,.72),_.lineTo(.11,1.02),_.lineTo(-.11,1.02),_.lineTo(-.14,.72),_.lineTo(-.28,.28),_.closePath();let N=new re(_,{depth:2.35,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:2});N.translate(0,0,-1.175),N.rotateY(Math.PI/2);let y=new f(1,1);return y.rotateX(-Math.PI/2),{darkMetal:e,headlightMat:t,taillightMat:n,amberMat:r,beamMat:i,shadowMat:a,hazardMat:o,slideBannerMat:c,woodMat:l,stencilMat:u,heroPlateMat:p,concreteMat:h,hurdleGeo:N,shadowGeo:y,unitBox:new j(1,1,1),unitPlane:new f(1,1),unitCyl:new v(1,1,1,10)}})(),eo=[2374485,7020585,2501169,0xa2aab2,1916726,6047282],to=[0xd4d8dc,2767694,5397090,0xa2a9b0],U=null;function no(e){let t=Math.min(.62,e*6.2);H.beamMat.opacity=t,H.beamMat.visible=t>.01}function ro(e,t,n){let r=new p(H.shadowGeo,H.shadowMat);r.position.set(0,.02,0),r.scale.set(t,1,n),e.add(r)}function io(e,t,n,r,i){let a=new X(H.beamMat);a.position.set(t,n,r+.14);let o=i*1.38;a.scale.set(o*1.25,o*.78,1),e.add(a)}function ao(e,t,n=!0){let r=new F,i=e.scene.clone(!0),a=[],o=null,s=t===null?null:new T(t);i.traverse(e=>{let t=e.name.toLowerCase();if(t.includes(`wheel`)&&!t.includes(`mesh`)&&!t.includes(`steering`)&&a.push(e),t===`tailgate`&&(o=e),e.isMesh){e.castShadow=!0,e.receiveShadow=!0;let t=(Array.isArray(e.material)?e.material:[e.material]).map(e=>{let t=e.clone(),r=(t.name||``).toLowerCase();return s&&r.includes(`paint`)&&(t.color.copy(s),t.roughness=.34,t.metalness=Math.max(t.metalness,.3),`clearcoat`in t&&(t.clearcoat=.65,t.clearcoatRoughness=.14)),r.includes(`glass`)&&!r.includes(`mirror`)&&(t.roughness=.08,t.metalness=.22),n&&(r.includes(`light_front`)||r===`lamp`?(t.emissive=new T(0xffe8b8),t.emissiveIntensity=3.2):r.includes(`lamp_red`)||r.includes(`light_rear`)||r===`red`?(t.emissive=new T(0xff2818),t.emissiveIntensity=2.8):(r.includes(`amber`)||r.includes(`beacon`))&&(t.emissive=new T(0xff9b18),t.emissiveIntensity=2.6)),t});e.material=Array.isArray(e.material)?t:t[0]}});let c=new se().setFromObject(i),l=new M,u=new M;return c.getCenter(l),c.getSize(u),i.position.set(-l.x,-c.min.y,-l.z),r.add(i),{root:r,size:u,wheels:a,tailgate:o}}var oo=class{root=new F;bodyGroup=new F;tailgatePivot=new F;wheels=[];latchSparkAnchor=new F;realTailgate=null;realTailgateBaseRotX=0;constructor(){if(this.root.add(this.bodyGroup),ro(this.root,3,6.2),U){let{root:e,wheels:t,tailgate:n}=ao(U.pickup,6103072,!0);e.rotation.y=Math.PI,this.bodyGroup.add(e),this.wheels.push(...t),this.realTailgate=n,n&&(this.realTailgateBaseRotX=n.rotation.x);for(let e of[-1,1]){let t=new X(new te({map:H.beamMat.map,color:0xff2c1a,transparent:!0,opacity:.72,blending:2,depthWrite:!1}));t.position.set(e*.96,1,2.66),t.scale.set(.65,.55,1),this.bodyGroup.add(t)}}let e=(e,t,n,r,i,a,o)=>{let s=new p(H.unitBox,e);s.position.set(t,n,r),s.scale.set(i,a,o),this.bodyGroup.add(s)};for(let t of[-1,1]){let n=t*.98;for(let t of[.55,1.52,2.48])e(H.darkMetal,n,1.62,t,.07,1.18,.07);for(let t=0;t<3;t++)e(H.woodMat,n,1.24+t*.34,1.52,.055,.22,2.02);let r=new p(H.unitPlane,H.stencilMat);r.position.set(n+t*.04,1.58,1.52),r.scale.set(1.9,.38,1),r.rotation.y=Math.PI/2*t,this.bodyGroup.add(r)}e(H.woodMat,0,1.62,.52,1.98,1.16,.08),e(H.hazardMat,0,.52,2.66,2.08,.16,.1);let t=new p(H.unitPlane,H.heroPlateMat);t.position.set(0,.52,2.72),t.scale.set(.46,.15,1),this.bodyGroup.add(t),this.tailgatePivot.position.set(0,.98,2.52),this.bodyGroup.add(this.tailgatePivot);for(let e=0;e<3;e++){let t=new p(H.unitBox,H.woodMat);t.position.set(0,.24+e*.34,0),t.scale.set(1.92,.22,.07),this.tailgatePivot.add(t)}for(let e of[-.9,.9]){let t=new p(H.unitBox,H.darkMetal);t.position.set(e,.56,0),t.scale.set(.07,1.12,.09),this.tailgatePivot.add(t)}this.latchSparkAnchor.position.set(.96,1.85,2.54),this.bodyGroup.add(this.latchSparkAnchor),z(this.bodyGroup,{outline:!0,outlineThickness:.028,outlineMaxThickness:.085,rimBoost:1.15})}update(e,t,n,r,i){this.bodyGroup.position.y=i+Math.sin(n*8.4)*.022,this.bodyGroup.rotation.z=Math.sin(n*5.6)*.008,this.tailgatePivot.rotation.x=r,this.realTailgate&&(this.realTailgate.rotation.x=this.realTailgateBaseRotX+r*.85);let a=t/.42*e;for(let e of this.wheels)e.rotation.x-=a}},so=new Map;function C(e,t,n,r){var i;let a=so.get(e),o=a&&a.length>0?a.pop():(i=function(e,t){let n=new F,r=[];if(!U)throw Error(`Vehicle GLB templates not initialized. Call initVehicleAssets() before spawning.`);if(e===`sedan`){let i=Math.abs(t)%3==1,a=eo[Math.abs(t)%eo.length],{root:o,size:s,wheels:c}=ao(i?U.suv:U.sedan,a,!0);r.push(...c),n.add(o),ro(n,s.x*1.32,s.z*1.14);let l=s.z*.5,u=i?.86:.68;for(let e of[-1,1])io(n,e*s.x*.34,u,l-.06,1.25);return{kind:e,mesh:n,lane:0,x:0,z:0,ownSpeed:18+t%5*1.3,halfW:s.x*.49,halfLen:s.z*.49,topY:s.y,clearanceY:0,jumpable:!i,nearMissed:!1,underSlid:!1,vaulted:!1,headlightZ:l,lightColor:[1,.94,.82],lightIntensity:20,wheels:r}}if(e===`van`){let i=to[Math.abs(t)%to.length],{root:a,size:o,wheels:s}=ao(U.van,i,!0);r.push(...s),n.add(a),ro(n,o.x*1.32,o.z*1.12);let c=o.z*.5;for(let e of[-1,1])io(n,e*o.x*.36,.92,c-.06,1.35);return{kind:e,mesh:n,lane:0,x:0,z:0,ownSpeed:15.5+t%4*1.1,halfW:o.x*.48,halfLen:o.z*.48,topY:o.y,clearanceY:0,jumpable:!1,nearMissed:!1,underSlid:!1,vaulted:!1,headlightZ:c,lightColor:[1,.86,.62],lightIntensity:24,wheels:r}}if(e===`semi`){let{root:i,size:a,wheels:o}=ao(U.semi,null,!0);i.scale.set(.92,.94,.58),i.position.y=0,r.push(...o),n.add(i);let s=a.x*.92,c=a.y*.94,l=a.z*.58,u=l*.5;ro(n,s*1.18,l*1.05);for(let e of[-1,1])io(n,e*.96,1.25,u-.1,1.65);let d=new p(H.unitPlane,H.slideBannerMat);d.scale.set(1.88,.34,1),d.position.set(0,.78,u+.06),n.add(d);let f=new p(H.unitBox,H.hazardMat);return f.scale.set(2.38,.12,.08),f.position.set(0,.54,u+.04),n.add(f),{kind:e,mesh:n,lane:0,x:0,z:0,ownSpeed:13.5+t%3*1.2,halfW:Math.min(1.32,s*.44),halfLen:Math.min(5.8,l*.48),topY:c,clearanceY:1.18,jumpable:!1,nearMissed:!1,underSlid:!1,vaulted:!1,headlightZ:u,lightColor:[1,.8,.48],lightIntensity:34,wheels:r}}if(e===`barrier`){ro(n,2.9,1.3);let t=new p(H.hurdleGeo,H.concreteMat);t.castShadow=!0,t.receiveShadow=!0,n.add(t);let i=new p(H.unitBox,H.hazardMat);i.position.set(0,1.18,0),i.scale.set(2.42,.24,.14),n.add(i);for(let e of[-.92,.92]){let t=new p(H.unitCyl,H.amberMat);t.scale.set(.085,.14,.085),t.position.set(e,1.36,0),n.add(t)}return{kind:e,mesh:n,lane:0,x:0,z:0,ownSpeed:0,halfW:1.22,halfLen:.48,topY:1.32,clearanceY:0,jumpable:!0,nearMissed:!1,underSlid:!1,vaulted:!1,headlightZ:0,lightColor:[1,.65,.18],lightIntensity:11,wheels:r}}if(e===`livestock`){let t=new oo;return t.root.rotation.y=Math.PI,n.add(t.root),{kind:e,mesh:n,lane:0,x:0,z:0,ownSpeed:14.5,halfW:1.15,halfLen:2.75,topY:2.4,clearanceY:0,jumpable:!1,nearMissed:!1,underSlid:!1,vaulted:!1,headlightZ:2.8,lightColor:[1,.88,.65],lightIntensity:26,wheels:t.wheels}}ro(n,2.7,1.1);let i=new p(H.unitBox,H.hazardMat);i.position.set(0,.56,0),i.scale.set(2.2,.22,.12),n.add(i);for(let e of[-.82,0,.82]){let{root:t}=ao(U.cone,null,!1);t.position.set(e,0,.18),n.add(t)}let a=new p(H.unitCyl,H.amberMat);return a.scale.set(.085,.13,.085),a.position.set(0,.78,0),n.add(a),{kind:`cones`,mesh:n,lane:0,x:0,z:0,ownSpeed:0,halfW:1.12,halfLen:.42,topY:.72,clearanceY:0,jumpable:!0,nearMissed:!1,underSlid:!1,vaulted:!1,headlightZ:0,lightColor:[1,.62,.15],lightIntensity:9,wheels:r}}(e,r),z(i.mesh,{outline:!0,outlineThickness:i.kind===`semi`?.032:i.kind===`cones`?.018:.026,outlineMaxThickness:i.kind===`semi`?.095:.075,rimBoost:i.kind===`semi`?1.2:1.05}),i);return o.x=t,o.z=n,o.nearMissed=!1,o.underSlid=!1,o.vaulted=!1,o.mesh.position.set(t,0,n),o.mesh.visible=!0,o}function co(e){e.mesh.visible=!1;let t=so.get(e.kind);t||(t=[],so.set(e.kind,t)),t.push(e)}var lo=[`twilight`,`storm`,`sunny`,`fog`],uo={twilight:{id:`twilight`,label:`WET TWILIGHT`,shortLabel:`TWILIGHT`,skyZenith:791330,skyMid:2304574,skyHorizon:6046008,skySunGlow:0xff8e3c,sunDir:[.08,.14,-1],cloudCoverage:.72,cloudDarkColor:[.06,.08,.13],cloudLitColor:[.36,.28,.34],roseBandStrength:.55,fogColor:856605,fogDensity:.0086,hemiSky:6124184,hemiGround:1578267,hemiIntensity:.62,keyColor:0xffa85c,keyIntensity:1.65,keyPos:[14,18,-42],rimColor:0xffcca8,rimIntensity:.72,envIntensity:.5,exposure:.86,wetness:.8,roadLightMult:1,roadBaseBrightness:1,puddleThreshold:.45,bloomStrength:.2,bloomThreshold:1.32,beamOpacity:.044,precipMode:`rain`,rainOpacity:.28,rainWindX:.22,rainSpeed:24,hasLightning:!1,splashColor:[.72,.88,1],comic:{label:`CORAL TWILIGHT`,skyZenith:2102090,skyMid:8072303,skyHorizon:0xff6e42,skySunGlow:0xffcc4d,skySunDisc:0xffe46b,cloudCoverage:.48,cloudDarkColor:[.24,.11,.35],cloudLitColor:[1,.65,.42],cloudHex:0xffc6a8,toonKeyColor:0xffc684,toonMidTint:9063838,toonShadowTint:2889298,toonRimColor:0xffae42,toonRimStrength:.82,toonInkColor:1313572,dotScale:6,dotStrength:.46,fogColor:4989788,fogDensity:.0068,hemiSky:0xff8f68,hemiGround:2824010,hemiIntensity:1.15,keyColor:0xffc278,keyIntensity:2,keyPos:[14,22,-40],rimColor:0xff8c5a,rimIntensity:1.1,exposure:1,wetness:.84,roadLightMult:1.15,roadBaseColor:2431813,roadShadeColor:1511472,roadShoulderColor:3876444,roadDashColor:0xfff3df,roadCenterColor:0xffb830,roadReflectTint:0xff8254,puddleThreshold:.46,hillNearColor:2626373,hillFarColor:4594787,vergeColor:3283018,bloomStrength:.12,bloomThreshold:1.38,beamOpacity:.044,rainColor:0xffd7b8,rainOpacity:.42,rainWindX:.55,rainSpeed:24,hasSunbeams:!1,splashColor:[1,.82,.65]}},storm:{id:`storm`,label:`TORRENTIAL STORM`,shortLabel:`STORM`,skyZenith:330002,skyMid:1054760,skyHorizon:1977406,skySunGlow:6326456,sunDir:[-.25,.22,-1],cloudCoverage:.94,cloudDarkColor:[.025,.035,.06],cloudLitColor:[.15,.21,.31],roseBandStrength:.06,fogColor:527640,fogDensity:.0112,hemiSky:3887989,hemiGround:922136,hemiIntensity:.54,keyColor:9483488,keyIntensity:1.25,keyPos:[-16,22,-36],rimColor:7379148,rimIntensity:.72,envIntensity:.44,exposure:.94,wetness:.98,roadLightMult:1.35,roadBaseBrightness:.86,puddleThreshold:.3,bloomStrength:.26,bloomThreshold:1.18,beamOpacity:.068,precipMode:`rain`,rainOpacity:.46,rainWindX:2.35,rainSpeed:31,hasLightning:!0,splashColor:[.76,.9,1],comic:{label:`COBALT STORM`,skyZenith:465490,skyMid:1328552,skyHorizon:3313909,skySunGlow:0xffe438,skySunDisc:8053503,cloudCoverage:.78,cloudDarkColor:[.06,.14,.36],cloudLitColor:[.34,.62,1],cloudHex:6131711,toonKeyColor:0xb0e2ff,toonMidTint:2643642,toonShadowTint:727629,toonRimColor:4714751,toonRimStrength:.92,toonInkColor:593700,dotScale:6,dotStrength:.5,fogColor:1192568,fogDensity:.0086,hemiSky:6468351,hemiGround:793415,hemiIntensity:1.05,keyColor:0xbce6ff,keyIntensity:1.85,keyPos:[-16,26,-34],rimColor:5040383,rimIntensity:1.25,exposure:1,wetness:.96,roadLightMult:1.38,roadBaseColor:1188429,roadShadeColor:660531,roadShoulderColor:1716841,roadDashColor:0xeaf7ff,roadCenterColor:0xffe438,roadReflectTint:5424383,puddleThreshold:.34,hillNearColor:793930,hillFarColor:1454712,vergeColor:926034,bloomStrength:.12,bloomThreshold:1.42,beamOpacity:.028,rainColor:0xffffff,rainOpacity:.78,rainWindX:5.2,rainSpeed:34,hasSunbeams:!1,splashColor:[.68,.94,1]}},sunny:{id:`sunny`,label:`BLAZING SUNNY`,shortLabel:`SUNNY`,skyZenith:1861048,skyMid:5216998,skyHorizon:0xcbe4f7,skySunGlow:0xfff0b8,sunDir:[.42,.56,-.71],cloudCoverage:.34,cloudDarkColor:[.76,.82,.88],cloudLitColor:[1,.99,.96],roseBandStrength:0,fogColor:0xb7d4ea,fogDensity:.0044,hemiSky:0x9cd2ff,hemiGround:8153170,hemiIntensity:1.25,keyColor:0xfff4d6,keyIntensity:3.1,keyPos:[26,36,-28],rimColor:0xdff0ff,rimIntensity:.72,envIntensity:.88,exposure:.94,wetness:.05,roadLightMult:.28,roadBaseBrightness:2.15,puddleThreshold:.92,bloomStrength:.12,bloomThreshold:1.65,beamOpacity:0,precipMode:`dust`,rainOpacity:.28,rainWindX:.65,rainSpeed:3.2,hasLightning:!1,splashColor:[.92,.82,.66],comic:{label:`ANIME SUNNY`,skyZenith:35030,skyMid:2015989,skyHorizon:0xaef3ff,skySunGlow:0xfff5a8,skySunDisc:0xfff578,cloudCoverage:.34,cloudDarkColor:[.58,.78,.96],cloudLitColor:[1,.99,.94],cloudHex:0xffffff,toonKeyColor:0xfff6cf,toonMidTint:5023462,toonShadowTint:2514078,toonRimColor:0xfff28a,toonRimStrength:.65,toonInkColor:1250859,dotScale:6.2,dotStrength:.34,fogColor:9168127,fogDensity:.0042,hemiSky:0xa8e8ff,hemiGround:8022108,hemiIntensity:1.35,keyColor:0xfff4c4,keyIntensity:2.8,keyPos:[26,36,-24],rimColor:0xfff6b0,rimIntensity:.9,exposure:1,wetness:.06,roadLightMult:.35,roadBaseColor:4409958,roadShadeColor:2962253,roadShoulderColor:6055042,roadDashColor:0xffffff,roadCenterColor:0xffc824,roadReflectTint:0xa8ecff,puddleThreshold:.92,hillNearColor:2729579,hillFarColor:4440032,vergeColor:5819480,bloomStrength:.08,bloomThreshold:1.42,beamOpacity:0,rainColor:0xfff3a8,rainOpacity:.45,rainWindX:.75,rainSpeed:3.6,hasSunbeams:!0,splashColor:[1,.94,.76]}},fog:{id:`fog`,label:`FOGGY DAWN`,shortLabel:`FOG`,skyZenith:3885400,skyMid:7307148,skyHorizon:0xb6bec2,skySunGlow:0xf0d2a8,sunDir:[.12,.16,-1],cloudCoverage:.88,cloudDarkColor:[.36,.4,.44],cloudLitColor:[.72,.74,.72],roseBandStrength:.12,fogColor:9279388,fogDensity:.0245,hemiSky:0xc2cdd1,hemiGround:4541005,hemiIntensity:1.28,keyColor:0xffdfc0,keyIntensity:1.45,keyPos:[10,16,-45],rimColor:0xcad6d8,rimIntensity:.8,envIntensity:.65,exposure:1,wetness:.36,roadLightMult:.92,roadBaseBrightness:1.35,puddleThreshold:.62,bloomStrength:.24,bloomThreshold:1.15,beamOpacity:.068,precipMode:`mist`,rainOpacity:.16,rainWindX:.45,rainSpeed:5.5,hasLightning:!1,splashColor:[.84,.89,.92],comic:{label:`PASTEL MIST`,skyZenith:7252152,skyMid:0xb1a4d9,skyHorizon:0xf2d9eb,skySunGlow:0xffcf88,skySunDisc:0xffe09c,cloudCoverage:.58,cloudDarkColor:[.64,.58,.78],cloudLitColor:[.98,.9,.96],cloudHex:0xf5e8f8,toonKeyColor:0xffe8c2,toonMidTint:9274042,toonShadowTint:4999288,toonRimColor:0xffba52,toonRimStrength:.85,toonInkColor:2498624,dotScale:6.2,dotStrength:.36,fogColor:0xc2b8df,fogDensity:.0175,hemiSky:0xdad0f2,hemiGround:6052738,hemiIntensity:1.3,keyColor:0xffd79e,keyIntensity:1.5,keyPos:[10,18,-42],rimColor:0xffc05e,rimIntensity:1,exposure:1,wetness:.42,roadLightMult:1.05,roadBaseColor:4869232,roadShadeColor:3487575,roadShoulderColor:6579340,roadDashColor:0xf7f2ff,roadCenterColor:0xffb83d,roadReflectTint:0xffca7a,puddleThreshold:.58,hillNearColor:7769264,hillFarColor:0xa29cc9,vergeColor:6919321,bloomStrength:.14,bloomThreshold:1.36,beamOpacity:.072,rainColor:0xf5ecff,rainOpacity:.38,rainWindX:.55,rainSpeed:4.8,hasSunbeams:!1,splashColor:[.92,.86,1]}}},es=document.getElementById(`app`),ts=document.getElementById(`title-overlay`),ns=document.getElementById(`title-hint`),G=document.getElementById(`btn-start`),rs=document.getElementById(`btn-retry`),is=document.getElementById(`btn-share`),as=document.getElementById(`btn-go-title`),os=document.getElementById(`btn-pause`),ss=document.getElementById(`pause-overlay`),cs=document.getElementById(`pause-stats`),ls=document.getElementById(`btn-resume`),us=document.getElementById(`btn-pause-restart`),ds=document.getElementById(`btn-pause-title`),ec=document.getElementById(`p-wx`),tc=document.getElementById(`p-cam`),nc=document.getElementById(`p-sfx`),rc=document.getElementById(`p-style`),ic=document.getElementById(`btn-style`),ac=document.getElementById(`btn-weather`),oc=document.getElementById(`btn-cam`),sc=document.getElementById(`btn-mute`),cc=document.getElementById(`hud`),lc=document.getElementById(`hud-meters`),uc=document.getElementById(`hud-weight`),dc=document.getElementById(`hud-close`),el=document.getElementById(`callout`),tl=document.getElementById(`tier-badge`),nl=document.getElementById(`flash`),rl=document.getElementById(`gameover`),il=document.getElementById(`go-tag`),al=document.getElementById(`go-title`),ol=document.getElementById(`go-meters`),sl=document.getElementById(`go-lost`),cl=document.getElementById(`go-best`),ll=document.getElementById(`go-lightest`),ul=document.getElementById(`go-sub`);function dl(e){e?(ns.textContent=`Drag 1:1 Steer · Flick ↑ Hop · Hold ↓ Slide`,ul.textContent=`Tap DROP AGAIN · Share your weight loss`):(ns.textContent=`Hold A/D Steer · Space/↑ Hop · S Slide · T Style · W Weather · V Cam`,ul.textContent=`Space / Enter restart · T style · W weather · V cam`)}dl(window.matchMedia?.(`(pointer: coarse)`).matches??!1);var K=function(){let e=typeof window<`u`&&(`ontouchstart`in window||navigator.maxTouchPoints>0),t=typeof window<`u`?window.innerWidth:1280,n=typeof navigator<`u`?navigator.deviceMemory??8:8,r=typeof navigator<`u`?navigator.hardwareConcurrency??8:8,i=typeof window<`u`&&window.devicePixelRatio||1;return n<=2||r<=2?{tier:`low`,pixelRatio:Math.min(i,1.25),enablePlanarReflection:!1,reflectionScale:.25,enableBloom:!1,shadowMapSize:512,rainCount:380,sprayMaxParticles:240}:e||t<820||n<=4?{tier:`medium`,pixelRatio:Math.min(i,1.5),enablePlanarReflection:!0,reflectionScale:.35,enableBloom:!1,shadowMapSize:512,rainCount:550,sprayMaxParticles:360}:{tier:`high`,pixelRatio:Math.min(i,2),enablePlanarReflection:!0,reflectionScale:.5,enableBloom:!0,shadowMapSize:2048,rainCount:1100,sprayMaxParticles:650}}(),q=`twilight`,J=uo[q],Y=function(){try{return window.localStorage.getItem(`pig-highway-style`)===`comic`?`comic`:`real`}catch{return`real`}}();document.body.dataset.style=Y;var w=new e({antialias:K.tier!==`low`,powerPreference:`high-performance`});w.setPixelRatio(K.pixelRatio),w.setSize(window.innerWidth,window.innerHeight),w.outputColorSpace=x,w.toneMapping=Y===`comic`?0:6,w.toneMappingExposure=Y===`comic`?J.comic.exposure:J.exposure,w.shadowMap.enabled=K.tier!==`low`,w.localClippingEnabled=!1,es.appendChild(w.domElement),or(window.innerWidth,window.innerHeight);var Z=new W,eu=new n(J.fogColor,J.fogDensity);Z.fog=eu;var Q=new o(56,window.innerWidth/window.innerHeight,.12,460);Q.position.set(1.05,2.75,-4.6),Q.lookAt(-.35,1.95,16.5),Z.add(Q);var tu=new t(J.hemiSky,J.hemiGround,J.hemiIntensity);Z.add(tu);var $=new r(J.keyColor,J.keyIntensity);$.position.set(...J.keyPos),$.castShadow=K.tier!==`low`,$.shadow.mapSize.set(K.shadowMapSize,K.shadowMapSize),$.shadow.camera.near=2,$.shadow.camera.far=110,$.shadow.camera.left=-22,$.shadow.camera.right=22,$.shadow.camera.top=22,$.shadow.camera.bottom=-22,Z.add($);var nu=new r(J.rimColor,J.rimIntensity);nu.position.set(-10,9,18),Z.add(nu),async function(){let e=G.textContent;G.textContent=`LOADING…`,G.disabled=!0;let t=await nr(w);(function(e){U={sedan:e.sedan,suv:e.suv,van:e.van,semi:e.semi,pickup:e.pickup,cone:e.cone};let t=e.concrete;H.concreteMat.map=t.diff,H.concreteMat.normalMap=t.nor,H.concreteMat.roughnessMap=t.rough,H.concreteMat.needsUpdate=!0})(t),G.textContent=e,G.disabled=!1;let n=new da(Z,w,J,t.twilightHdri),r=new aa(Z,K,J.fogColor,J.fogDensity,t.asphalt),i=new la(Z,t.concrete),a=new ua(Z),o=new ra(Z,K.rainCount,K.sprayMaxParticles),s=new na(Z),c=new oo;c.root.rotation.y=Math.PI,Z.add(c.root);let l=new di(t.pig);Z.add(l.root),Q.add(l.fpvRig);let u=null,d=null;K.enableBloom&&((u=new ie(w)).addPass(new it(Z,Q)),d=new oe(new et(window.innerWidth*.5,window.innerHeight*.5),J.bloomStrength,.34,J.bloomThreshold),u.addPass(d),u.addPass(new ne));let f=!1,p=4.5,m=0;function h(){let e=Y===`comic`?`STYLE: COMIC`:`STYLE: REAL`,t=`WX: ${J.shortLabel}`,n=f?`CAM: 1P`:`CAM: 3P`,r=x.isMuted()?`SFX: OFF`:`SFX: ON`;ic.textContent=e,rc.textContent=e,ac.textContent=t,ec.textContent=t,oc.textContent=n,tc.textContent=n,sc.textContent=r,nc.textContent=r}function g(e,t=!1){q=e,J=uo[e];let a=Y===`comic`,c=J.comic;document.body.dataset.style=Y,w.toneMapping=a?0:6,w.toneMappingExposure=a?c.exposure:J.exposure,function(e){R.uLightDir.value.set(...e.keyDir).normalize(),R.uKeyColor.value.setHex(e.keyColor),R.uMidTint.value.setHex(e.midTint),R.uShadowTint.value.setHex(e.shadowTint),R.uRimColor.value.setHex(e.rimColor),R.uRimStrength.value=e.rimStrength,R.uInkColor.value.setHex(e.inkColor),R.uFogColor.value.setHex(e.fogColor),R.uFogDensity.value=e.fogDensity,R.uDotScale.value=e.dotScale,R.uDotStrength.value=e.dotStrength,R.uLightning.value=e.lightning}({keyDir:c.keyPos,keyColor:c.toonKeyColor,midTint:c.toonMidTint,shadowTint:c.toonShadowTint,rimColor:c.toonRimColor,rimStrength:c.toonRimStrength,inkColor:c.toonInkColor,fogColor:c.fogColor,fogDensity:c.fogDensity,dotScale:c.dotScale,dotStrength:c.dotStrength,lightning:m*.85}),eu.color.setHex(a?c.fogColor:J.fogColor),eu.density=a?c.fogDensity:J.fogDensity,tu.color.setHex(a?c.hemiSky:J.hemiSky),tu.groundColor.setHex(a?c.hemiGround:J.hemiGround),tu.intensity=a?c.hemiIntensity:J.hemiIntensity,$.color.setHex(a?c.keyColor:J.keyColor),$.intensity=a?c.keyIntensity:J.keyIntensity,$.position.set(...a?c.keyPos:J.keyPos),nu.color.setHex(a?c.rimColor:J.rimColor),nu.intensity=a?c.rimIntensity:J.rimIntensity,n.applyWeather(Z,J,Y),i.applyWeather(c),r.applyWeather(a?c.fogColor:J.fogColor,a?c.fogDensity:J.fogDensity,a?c.wetness:J.wetness,a?c.roadLightMult:J.roadLightMult,J.roadBaseBrightness,a?c.puddleThreshold:J.puddleThreshold,c,Y),o.applyWeather(J.precipMode,a?c.rainOpacity:J.rainOpacity,a?c.rainWindX:J.rainWindX,a?c.rainSpeed:J.rainSpeed,a?c.splashColor:J.splashColor,a?c.rainColor:void 0,Y),no(f?0:a?c.beamOpacity:J.beamOpacity),d&&(d.strength=a?c.bloomStrength:J.bloomStrength,d.threshold=a?c.bloomThreshold:J.bloomThreshold),function(e){ii=e;let t=e===`comic`;for(let e=0;e<ai.length;e++){let n=ai[e];n.mesh.material=t?n.comicMat:n.realMat,n.outline&&(n.outline.visible=t)}}(Y),s.enabled=a,a||(s.clear(),document.documentElement.style.setProperty(`--speedline-opacity`,`0`)),h(),t&&ae(a?c.label:J.label)}function _(e,t=!0,n=!1){Y=e,t&&function(e){try{window.localStorage.setItem(`pig-highway-style`,e)}catch{}}(e),g(q,!1),n&&ae(e===`comic`?`STYLE: COMIC`:`STYLE: REAL`)}function N(){_(Y===`real`?`comic`:`real`,!0,!0)}let y=[],b=[],x=new rr,S=new ir;g(q,!1);let W=0,X=0,ee=0,te=new M(1.05,2.75,-4.6),T=new M(-.35,1.95,16.5);function re(){for(let e of y)Z.remove(e.mesh),co(e);y.length=0}function ae(e){el.textContent=e,el.classList.add(`show`),W=.92}function se(){if(y.length>0)return;let e=C(`semi`,tn[1],-36,2),t=C(`sedan`,tn[3],-28,1),n=C(`van`,tn[0],-50,3);y.push(e,t,n),Z.add(e.mesh,t.mesh,n.mesh)}function E(){re();let e=C(`sedan`,tn[0],46,0);y.push(e),Z.add(e.mesh)}function D(){document.body.className=`state-${S.phase===`intro_drop`?`intro`:S.phase}`}function ce(e=!0){x.unlock(),(S.phase===`title`||S.phase===`gameover`||S.phase===`paused`)&&(e&&S.phase===`gameover`&&g(function(e){let t=e?lo.filter(t=>t!==e):[...lo];return t[Math.floor(Math.random()*t.length)]}(q),!1),te.copy(Q.position),T.copy(I),rl.classList.remove(`visible`),ss.classList.remove(`visible`),ts.classList.add(`hidden`),W=0,el.classList.remove(`show`),a.reset(),S.startIntroDrop(),D(),x.playOink(.92))}function le(){rl.classList.remove(`visible`),ss.classList.remove(`visible`),ts.classList.remove(`hidden`),W=0,el.classList.remove(`show`),a.reset(),S.returnToTitle(),E(),Q.position.set(1.05,2.75,-4.6),I.set(-.35,1.95,16.5),D()}function k(){if(S.phase!==`playing`&&S.phase!==`paused`)return;let e=S.togglePause();ss.classList.toggle(`visible`,e),cs.textContent=`${Math.round(S.meters)} m · ${Math.round(S.weightKg)} KG`,x.setRumble(e?0:.06,46+S.currentSpeed*1.15),D()}function ue(){f=!f,l.fpvRig.visible=f&&S.phase===`playing`,l.root.visible=!(f&&S.phase===`playing`),no(f?0:Y===`comic`?J.comic.beamOpacity:J.beamOpacity),h()}function O(){g(function(e){return lo[(lo.indexOf(e)+1)%lo.length]}(q),!0)}function de(){x.unlock(),x.toggleMute(),h()}S.events={onBump:()=>{x.playLatchClang(),x.playSqueal(.62);let e=new M;c.latchSparkAnchor.getWorldPosition(e),o.emitSparks(e.x,e.y,e.z,28),s.pop(`CLANK!`,e.x,e.y+.8,e.z,`#ff5436`,2.8,.72)},onSplashImpact:(e,t,n,r)=>{x.playSplash(n),r&&(x.playOink(1.18),s.pop(`OINK!`,e,1.45,t,`#ff7aa8`,2.8,.82)),o.emitSplash(e,.05,t,Math.round(28*n),n,r&&J.wetness>.2)},onGuardrailScrape:e=>{x.playLatchClang(),o.emitSparks(e+Math.sign(e)*.4,.5,0,10),s.pop(`SKRRR!`,e,1.3,0,`#ffe438`,2.1,.55)},onJump:()=>{x.playJump(),x.playOink(1.15+S.physics.jumpTier*.12),o.emitSplash(S.pigX,.05,S.pigZ,10,.45,!1),s.pop(S.physics.jumpTier>=3?`WOOSH!`:`OINK!`,S.pigX,S.pigY+1.55,S.pigZ,`#5effa8`,2.2,.6)},onSlide:()=>{x.playSlide(),o.emitSplash(S.pigX,.05,S.pigZ,12,.45,!1),s.pop(`SKRRR!`,S.pigX,1.15,S.pigZ,`#47e8ff`,2.2,.58)},onCloseCall:(e,t,n,r,i)=>{x.playCloseCallHorn(t===`under_semi`),o.emitSweat(r,i+.4,S.pigZ,t===`close`?12:20);let a=t===`under_semi`?`UNDER IT +${e}  -${n.toFixed(1)}KG`:t===`vault`?`OVER IT +${e}  -${n.toFixed(1)}KG`:`CLOSE +${e}  -${n.toFixed(1)}KG`,c=t===`under_semi`?`UNDER IT!`:t===`vault`?`WOOSH!`:`CLOSE +${e}!`;s.pop(c,r+.6,i+1.65,S.pigZ-.5,t===`under_semi`?`#ffe438`:`#ff6fa0`,2.65,.78),s.pop(`-${n.toFixed(1)} KG!`,r-.65,i+2.35,S.pigZ-.8,`#5effa8`,2.1,.76),ae(a)},onMilestone:(e,t)=>{x.playWeightMilestone(),x.playOink(1.36),o.emitSweat(S.pigX,S.pigY+.6,S.pigZ,22),s.pop(`${e} KG!`,S.pigX,S.pigY+2.1,S.pigZ-1,`#ffe438`,3,.92),ae(t)},onCrash:()=>{W=0,el.classList.remove(`show`),x.playCrash(),o.emitSparks(S.pigX,.6,S.pigZ,20),o.emitSplash(S.pigX,.05,S.pigZ,22,.85,J.wetness>.2),s.pop(`BAM!!`,S.pigX,1.8,S.pigZ,`#ff3b52`,3.4,.95),function(){let e=Math.max(0,Math.round(140-S.weightKg)),t=Math.round(S.weightKg);il.textContent=t<=60?`TURBO HOG LEGEND`:e>=35?`SHREDDED ESCAPE`:`CAUGHT BY TRAFFIC`,al.textContent=`140 KG → ${t} KG`,ol.textContent=`${Math.round(S.meters)} m`,sl.textContent=`-${e} kg`,cl.textContent=`${S.best.bestMeters} m`,ll.textContent=`${Math.round(S.best.lightestKg)} kg`,rl.classList.add(`visible`),ss.classList.remove(`visible`),D()}()},onIdleOink:()=>x.playOink(.95),onSpawn:e=>{let t=C(e.kind,e.x,e.z,e.seed);y.push(t),Z.add(t.mesh)},onClearObstacles:()=>{re(),o.clearBursts(),s.clear()},onSeedOncomingReveal:()=>se()},E(),G.addEventListener(`click`,e=>{e.stopPropagation(),ce(!1)}),rs.addEventListener(`click`,e=>{e.stopPropagation(),ce(!0)}),is.addEventListener(`click`,e=>{e.stopPropagation(),function(){let e=Math.round(S.meters),t=Math.round(S.weightKg),n=Math.max(0,140-t),r=`Fell off a livestock truck at 140 kg → ran ${e}m in ${J.shortLabel} → shredded down to ${t} kg (-${n} kg) 🐷🔥`;window.open(`https://x.com/intent/post?text=${encodeURIComponent(r)}&url=https%3A%2F%2Fbrainrush.run%2Fpig-highway%2F`,`_blank`,`noopener,noreferrer`)}()}),as.addEventListener(`click`,e=>{e.stopPropagation(),le()}),os.addEventListener(`click`,e=>{e.stopPropagation(),k()}),ls.addEventListener(`click`,e=>{e.stopPropagation(),k()}),us.addEventListener(`click`,e=>{e.stopPropagation(),ce(!0)}),ds.addEventListener(`click`,e=>{e.stopPropagation(),le()}),ic.addEventListener(`click`,e=>{e.stopPropagation(),N()}),rc.addEventListener(`click`,e=>{e.stopPropagation(),N()}),ac.addEventListener(`click`,e=>{e.stopPropagation(),O()}),ec.addEventListener(`click`,e=>{e.stopPropagation(),O()}),oc.addEventListener(`click`,e=>{e.stopPropagation(),ue()}),tc.addEventListener(`click`,e=>{e.stopPropagation(),ue()}),sc.addEventListener(`click`,e=>{e.stopPropagation(),de()}),nc.addEventListener(`click`,e=>{e.stopPropagation(),de()}),w.domElement.addEventListener(`pointerdown`,()=>{S.phase===`title`&&ce(!1)}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&S.phase===`playing`&&k()});let P={left:!1,right:!1};function j(){let e=+!!P.right-!!P.left;S.setSteerInput(e)}window.addEventListener(`keydown`,e=>{let t=e.code;if([`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Space`].includes(t)&&e.preventDefault(),x.unlock(),dl(!1),t===`KeyT`)N();else if(t===`KeyV`)ue();else if(t===`KeyM`)de();else if(t===`Escape`||t===`KeyP`)S.phase===`playing`||S.phase===`paused`?k():S.phase===`gameover`&&t===`Escape`&&le();else if(S.phase===`title`||S.phase===`gameover`){if(t===`KeyW`){O();return}(t===`Space`||t===`Enter`)&&ce(S.phase===`gameover`)}else(t===`KeyA`||t===`ArrowLeft`)&&(P.left=!0,j()),(t===`KeyD`||t===`ArrowRight`)&&(P.right=!0,j()),S.phase===`playing`&&((t===`KeyW`||t===`ArrowUp`||t===`Space`)&&S.jump(),t===`KeyS`||t===`ArrowDown`||t===`ShiftLeft`||t===`ShiftRight`)&&S.setSlideHeld(!0)}),window.addEventListener(`keyup`,e=>{(e.code===`KeyA`||e.code===`ArrowLeft`)&&(P.left=!1,j()),(e.code===`KeyD`||e.code===`ArrowRight`)&&(P.right=!1,j()),[`KeyS`,`ArrowDown`,`ShiftLeft`,`ShiftRight`].includes(e.code)&&S.setSlideHeld(!1)});let tt=0,nt=0,rt=0,at=0,ot=!1,v=!1,A=!1;function st(){let e=Math.max(1,es.clientWidth||window.innerWidth),t=Math.max(1,es.clientHeight||window.innerHeight);Q.aspect=e/t,Q.updateProjectionMatrix(),w.setSize(e,t),or(e,t),u&&u.setSize(e,t),d&&d.resolution.set(e*.5,t*.5)}window.addEventListener(`touchstart`,e=>{e.target?.closest(`button, #gameover, #pause-overlay, #title-overlay`)||(e.touches.length>=2&&S.phase===`playing`?(S.setSlideHeld(!0),A=!0):e.touches.length!==0&&(dl(!0),ot=!0,v=!1,A=!1,tt=e.touches[0].clientX,nt=e.touches[0].clientY,rt=S.pigX,at=performance.now()))},{passive:!0}),window.addEventListener(`touchmove`,e=>{if(!ot||e.touches.length===0||S.phase!==`playing`)return;let t=e.touches[0].clientX-tt,n=e.touches[0].clientY-nt;Math.hypot(t,n)>8&&(v=!0);let r=lt*2/Math.min(window.innerWidth,460);S.setTouchTargetX(rt+t*r),n>32&&Math.abs(n)>Math.abs(t)*.72?A||(A=!0,S.setSlideHeld(!0)):A&&n<16&&(A=!1,S.setSlideHeld(!1))},{passive:!0}),window.addEventListener(`touchend`,e=>{if(e.touches.length>0)return;if(!ot){A&&(A=!1,S.setSlideHeld(!1));return}let t=e.changedTouches[0],n=t?t.clientY-nt:0,r=performance.now()-at;ot=!1,S.setTouchTargetX(null),A&&(A=!1,S.setSlideHeld(!1)),S.phase===`playing`&&(n<-28&&r<360||!v&&r<240)&&S.jump()},{passive:!0}),new ResizeObserver(st).observe(es),window.visualViewport?.addEventListener(`resize`,st);function F(e){let t=Math.max(.42,Q.aspect);if(t>=1)return e;let n=2*Math.atan(Math.tan(66*Math.PI/180/2)/t)*180/Math.PI;return Math.min(86,Math.max(e,n))}let ct=new M(1.05,2.75,-4.6),dt=new M(-.35,1.95,16.5),I=new M(-.35,1.95,16.5),nn=new M,rn=new M,an=performance.now();function on(e){requestAnimationFrame(on);let t=Math.min(.05,(e-an)*.001);if(an=e,S.phase===`paused`){u?u.render():w.render(Z,Q);return}let d=S.step(t),h=S.worldScrollSpeed,g=S.currentSpeed,_=S.physics;if(J.hasLightning?((p-=t)<=0&&(p=4.2+Math.random()*5.8,m=1),m=Math.max(0,m-t*3.8),n.setLightning(m),ar(m*.85)):(m=0,ar(0)),a.update(d,S.phase!==`title`,h),c.root.position.set(S.truckX,0,S.truckZ),c.root.visible=S.truckZ<240&&S.truckZ>-30,c.update(d,g,S.simTime,S.tailgateAngle,S.truckBumpOffset),l.root.position.set(S.pigX,S.pigY,S.pigZ),S.phase===`title`)l.root.rotation.y=Math.PI;else if(S.phase===`intro_drop`){let e=Math.max(0,Math.min(1,(S.orbitAngle-.5)/1.4));l.root.rotation.y=Math.PI*(1-e)}else l.root.rotation.y=0;let N=S.phase===`title`?`truck_idle`:S.phase===`gameover`?`crashed`:S.phase===`intro_drop`?S.introTime<.34?`truck_idle`:S.introTime<1.08?`tumble`:S.introTime<1.48?`belly_slide`:`running`:`running`;l.update(d,{fatness:_.fatness,trotCadence:_.trotCadence,leanMaxRad:_.leanMaxRad,time:S.simTime,speed:g,y:S.pigY,latVel:S.latVel,isSliding:S.isSliding,slideBlend:S.slideBlend,isAirborne:S.isAirborne,mode:N,tumbleProgress:Math.max(0,Math.min(1,(S.introTime-L)/(cn-L)))}),S.phase===`playing`&&!S.isAirborne&&((ee-=t)<=0&&(ee=S.slideBlend>.3||S.isSkidding?.032:.095,o.emitSplash(S.pigX,.04,S.pigZ+.35,S.slideBlend>.3||S.isSkidding?5:2,.28,!1)),(X-=t)<=0&&(X=.24,o.emitSweat(S.pigX,S.pigY+.45,S.pigZ,2))),i.update(d,h),function(e){let t=S.worldScrollSpeed,n=S.physics;for(let r=y.length-1;r>=0;r--){let i=y[r];if(S.phase===`title`){i.z-=12*e,i.z<-26&&(i.z=78),i.mesh.position.set(i.x,0,i.z);continue}let a=t+i.ownSpeed;if(i.z+=a*e,i.mesh.position.set(i.x,0,i.z),i.wheels.length>0&&i.ownSpeed>0){let t=i.ownSpeed/.42*e;for(let e of i.wheels)e.rotation.x+=t}if(i.z>28&&S.phase===`playing`){Z.remove(i.mesh),co(i),y.splice(r,1);continue}if(S.phase!==`playing`)continue;let o=n.standHalfW,s=S.slideBlend>.35?n.slideHeight:n.standHeight,c=Math.abs(S.pigX-i.x),l=Math.abs(S.pigZ-i.z),u=l<i.halfLen+.3,d=c<i.halfW+o-.12;u&&d?i.jumpable?en(S.pigY,i.topY,.1)?i.vaulted||(i.vaulted=!0,i.nearMissed=!0,S.registerCloseCall(i.kind===`sedan`?`vault`:`close`,S.pigX,S.pigY)):S.triggerCrash():i.clearanceY>0?c+o*.65>.92?(c>.88&&S.pigY<1||S.pigY+s>i.clearanceY+.08)&&S.triggerCrash():S.pigY+s>i.clearanceY+.08?S.triggerCrash():!i.underSlid&&l<1.3&&(i.underSlid=!0,S.registerCloseCall(`under_semi`,S.pigX,S.pigY)):S.triggerCrash():!i.nearMissed&&i.z>-.6&&i.z<i.halfLen+1.3&&c<i.halfW+o+.9&&(i.nearMissed=!0,S.registerCloseCall(`close`,S.pigX,S.pigY))}}(d),o.update(d,h),s.update(d),function(e){let t=S.simTime,n=(Math.random()-.5)*S.screenShake*.52,r=(Math.random()-.5)*S.screenShake*.52,i=Q.aspect<.85;if(S.phase===`title`){let n=i?-11.8:-4.6,r=i?-.9:1.05;ct.set(r+Math.sin(t*.45)*.18,(i?3.5:2.75)+Math.sin(t*.75)*.05,n),dt.set(i?-1.05:-.35,i?2.2:1.95,16.5),Q.fov+=(F(56)-Q.fov)*Math.min(1,e*5),Q.updateProjectionMatrix(),Q.position.lerp(ct,Math.min(1,e*6)),I.lerp(dt,Math.min(1,e*6)),Q.lookAt(I),l.fpvRig.visible=!1,l.root.visible=!0}else if(S.phase===`intro_drop`){let t=S.orbitAngle,a=(i?6.4:4.9)+Math.sin(t)*1.1;nn.set(S.pigX+Math.sin(t)*a,2.35+Math.sin(t)*.42,S.pigZ-Math.cos(t)*a),rn.set(S.pigX*.55,S.pigY*.35+1.05+(1-Math.sin(t*.5))*.5,S.pigZ+Math.cos(t)*16);let o=Math.max(0,Math.min(1,S.introTime/.62)),s=o*o*(3-2*o);Q.position.lerpVectors(te,nn,s),Q.position.x+=n,Q.position.y+=r,I.lerpVectors(T,rn,s),Q.fov+=(F(62)-Q.fov)*Math.min(1,e*5),Q.updateProjectionMatrix(),Q.lookAt(I)}else f&&S.phase===`playing`?(l.fpvRig.visible=!0,l.root.visible=!1,Q.position.set(S.pigX+n*.5,S.pigY+.92-S.slideBlend*.42+r*.5,-.35),Q.lookAt(S.pigX*.72,.78-S.slideBlend*.22,-24),Q.fov+=(F(66+S.physics.leanness*14)-Q.fov)*Math.min(1,e*5),Q.updateProjectionMatrix()):(l.fpvRig.visible=!1,l.root.visible=!0,Q.fov+=(F(60+S.physics.leanness*13)-Q.fov)*Math.min(1,e*4),Q.updateProjectionMatrix(),S.phase===`gameover`?(ct.set(S.pigX+Math.sin(t*.6)*2+2.4,2.85,i?7.6:5.8),dt.set(S.pigX,.65,-2.5)):(ct.set(S.pigX*(i?.62:.8),(i?2.55:2.1)-S.slideBlend*.3+S.pigY*.26,(i?6:4.55)-S.physics.leanness*.3),dt.set(S.pigX*.52,.98+S.pigY*.22,-16.5)),Q.position.lerp(ct,Math.min(1,e*9)),Q.position.x+=n,Q.position.y+=r,I.lerp(dt,Math.min(1,e*11)),Q.lookAt(I))}(t),n.update(d,Q.position),r.update(d,h,Q.position,l.root.position),function(){r.clearLights(),r.clearTireWakes();let e=0;S.truckZ<68&&S.truckZ>-30&&(r.setLight(e++,S.truckX-.96,1,S.truckZ-2.8,18,1,.22,.16),r.setLight(e++,S.truckX+.96,1,S.truckZ-2.8,18,1,.22,.16)),b.length=0;for(let e=0;e<y.length;e++){let t=y[e];t.z<20&&t.z>-95&&b.push(t)}b.sort((e,t)=>Math.abs(e.z)-Math.abs(t.z));let t=0;for(let n=0;n<b.length&&e<8;n++){let i=b[n];if(r.setLight(e++,i.x,i.kind===`semi`?1.55:.85,i.z+i.headlightZ,i.lightIntensity,i.lightColor[0],i.lightColor[1],i.lightColor[2]),i.ownSpeed>0&&t<8){let e=i.kind===`semi`?1.18:i.kind===`van`?1.04:.92;r.setTireWake(t++,i.x,i.z,e)}}let n=i.getNearestStreetlights(12-e);for(let t=0;t<n.length&&e<12;t++){let i=n[t];r.setLight(e++,i.x,i.y,i.z,26,1,.68,.28)}}(),x.setRumble(S.phase===`gameover`?.01:S.phase===`title`?.045:.06,46+g*1.15),r.renderReflection(w,Z,Q,es.clientWidth||window.innerWidth,es.clientHeight||window.innerHeight),u?u.render():w.render(Z,Q),function(e){let t=S.phase===`playing`||S.phase===`intro_drop`&&S.orbitAngle>Math.PI*.78;if(cc.classList.toggle(`visible`,t),os.classList.toggle(`visible`,S.phase===`playing`),t){let e=S.physics,t=Math.round(S.weightKg);lc.textContent=`${Math.round(S.meters)} m`,uc.textContent=`${t} KG`,uc.classList.toggle(`lean`,t<=85),dc.textContent=`CLOSE ${S.closeCount}`,tl.textContent=`${function(e){let t=ut(e);return t>=122?`HEAVY BOAR`:t>=105?`CHONK DRIFT`:t>=82?`HURDLE TRIM`:t>=64?`VAULT SPRINTER`:`TURBO HOG`}(S.weightKg)} · ${e.jumpTierLabel}`}W>0&&(W-=e)<=0&&el.classList.remove(`show`);let n=Math.max(S.flashAlpha,m*.24);nl.style.opacity=n>.01?n.toFixed(3):`0`;let r=Y===`comic`&&S.phase===`playing`?Math.max(0,Math.min(.44,.08+S.physics.leanness*.34+(S.slideBlend>.25?.14:0))):0;document.documentElement.style.setProperty(`--speedline-opacity`,r.toFixed(3))}(t)}requestAnimationFrame(on),window.__PIG_DEBUG__={getState:()=>({phase:S.phase,style:Y,weather:q,meters:Math.round(S.meters),weightKg:Number(S.weightKg.toFixed(1)),pigX:Number(S.pigX.toFixed(2)),orbitAngle:Number(S.orbitAngle.toFixed(2)),jumpTier:S.physics.jumpTier,quality:K.tier}),setStyle:e=>{_(e,!1,!1)},setWeather:(e,t=!1)=>{g(e,!1),t&&(m=.85,n.setLightning(.85),ar(.7))},setIntroOrbit:(e,t,n=.4)=>{o.clearBursts(),ts.classList.add(`hidden`),rl.classList.remove(`visible`),S.phase=`intro_drop`,S.introTime=e,S.orbitAngle=t,S.tailgateAngle=1.68,S.truckZ=14.5,S.pigX=-1.6,S.pigY=n,S.pigZ=0,D(),se()},stageGameplay:(e,t,n,r=-1.6,i=!1)=>{o.clearBursts(),rl.classList.remove(`visible`),ss.classList.remove(`visible`),ts.classList.add(`hidden`),S.forcePlaying(e,t),S.closeCount=n,S.pigX=r,S.slideTimer=i?.8:0,S.slideBlend=+!!i,a.root.visible=!1,re();let c=C(`semi`,-1.55,-17,2),l=C(`sedan`,1.85,-12,1),u=C(`van`,-4.9,-26,3),d=C(`barrier`,5.1,-14,4);y.push(c,l,u,d),Z.add(c.mesh,l.mesh,u.mesh,d.mesh),D(),n>0?(ae(`UNDER IT +10  -4.6KG`),s.pop(`UNDER IT!`,r+1.5,2.05,-2.2,`#ffe438`,3,2.4),s.pop(`-4.6 KG!`,r-1.6,2.55,-2.4,`#5effa8`,2.4,2.4),s.pop(`SKRRR!`,r+.4,1.35,-1.2,`#47e8ff`,2.3,2.4)):e>=120&&s.pop(`OINK!`,r+1.6,2,-2.2,`#ff7aa8`,2.6,2.4)},stageGameOver:(e,t,n)=>{ts.classList.add(`hidden`),S.forcePlaying(t,e),S.closeCount=n,S.triggerCrash()}}}().catch(e=>{console.error(`HIGHWAY PIG boot failed:`,e),G.textContent=`LOAD ERROR`});