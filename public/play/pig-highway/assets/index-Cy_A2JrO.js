import{$ as ut,A as a,B,C as e,D as i,E as t,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as m,O as h,P,Q as _,R as v,S,T as b,U as x,V,W,X,Y,Z as E,_ as D,a as ee,at as O,b as k,c as te,d as A,et as ne,f as re,g,h as ie,i as ae,it as oe,j as se,k as ce,l as le,m as ue,n as de,nt as et,o as tt,ot as M,p as N,q as nt,r as rt,rt as it,s as at,st as ot,t as st,tt as j,u as n,v as I,w as ct,x as lt,y as r,z as dt}from"./three-DU6VQcO6.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var en=7.2;function tn(e){return Number.isFinite(e)?Math.max(52,Math.min(140,e)):140}function nn(e,t=0){let n=tn(e),r=function(e){return(140-tn(e))/88}(n),i=1-r,a=Math.max(0,Number.isFinite(t)?t:0),o=16.5+r**1.8*29.5,s=6.8+r**1.35*7,c=2.4+r**1.65*6.4,l=.55+r*.25,u=.36-r**1.15*.22,d=function(e){let t=tn(e);return t<=75?{tier:3,label:`VAULT`}:t<=105?{tier:2,label:`HURDLE`}:{tier:1,label:`HOP`}}(n),f=d.tier===3?.85:d.tier===2?.42:0,p=8.8+r**1.2*3.15+f,m=28+r**1.1*1.4,h=p*p/(2*m),P=.54-r**1.25*.28,_=1.12-r**1.2*.22,v=.6-r**1.35*.24,S=.72+r**.9*.2,b=10.5+r**1.4*17.5,x=18+r**1.35*15.5,V=x+Math.min(8.5,(a/400)**.85*2.1),W=1+r**1.25*.58+Math.min(.35,a/2200),X=1+r*1.1;return{weightKg:n,leanness:r,fatness:i,lateralAccel:o,lateralMaxSpeed:s,lateralGrip:c,driftSkidThreshold:l,leanMaxRad:u,jumpTier:d.tier,jumpTierLabel:d.label,jumpVelocity:p,gravity:m,estimatedPeakY:h,standHalfW:P,standHeight:_,slideHeight:v,slideDurationSec:S,slideTransitionRate:b,baseForwardSpeed:x,forwardSpeed:V,trafficIntensity:W,trotCadence:X}}function rn(e,t,n=.1){return e+n>=t}var L=3.2,an=[-4.8,-1.6,1.6,4.8],on=L*4,sn=17.6,cn=.068,ln=2.8,un=4.6,dn=.34,er=1.08,R=1.48,tr=2.48,nr=[{line1:`PORK CHOPS`,line2:`NEXT EXIT →`,accent:`#ffb742`,bg:`#16202c`},{line1:`FREE BACON`,line2:`2 KM AHEAD`,accent:`#ff6f61`,bg:`#221519`},{line1:`WATCH FOR`,line2:`LIVESTOCK`,accent:`#ffe14d`,bg:`#181c18`},{line1:`CARDIO PLAN:`,line2:`DON’T GET CAUGHT`,accent:`#6ef2b4`,bg:`#10221c`},{line1:`140 KG → 52 KG`,line2:`JUST KEEP RUNNING`,accent:`#ff8fb4`,bg:`#231524`},{line1:`NO REFUNDS ON`,line2:`OPEN TAILGATES`,accent:`#ffa94d`,bg:`#1d1c16`}],rr=`highway_pig_best_v2`;function ir(e,t,n=1,r=1){return t&&(e.colorSpace=nt),e.wrapS=s,e.wrapT=s,e.minFilter=p,e.magFilter=se,e.generateMipmaps=!0,e.anisotropy=4,e.repeat.set(n,r),e.needsUpdate=!0,e}function ar(e=`#3a3d42`){let t=(e,t)=>{let n=document.createElement(`canvas`);n.width=64,n.height=64;let r=n.getContext(`2d`);r.fillStyle=e,r.fillRect(0,0,64,64);for(let e=0;e<420;e++){let n=t?48+e*37%36:120+e*53%24;r.fillStyle=t?`rgb(${n},${n},${n+2})`:`rgb(${n},${n},255)`,r.fillRect(e*19%64,e*29%64,2,2)}return ir(new g(n),t,1,1)};return{diff:t(e,!0),nor:t(`#8080ff`,!1),rough:t(`#999999`,!1)}}var or=null;async function sr(){return await st.ready,or||=new de().setMeshoptDecoder(st)}async function cr(e,t=2){let n=await sr(),r;for(let i=0;i<=t;i++)try{return await n.loadAsync(e)}catch(e){r=e,i<t&&await new Promise(e=>setTimeout(e,350*(i+1)))}throw r}async function lr(){let[e,t]=await Promise.all([cr(`./assets/models/pig.glb`),cr(`./assets/models/semi.glb`)]);return{pig:e,semi:t}}async function ur(){let e=new et,t=(t,n,r=1,i=1)=>e.loadAsync(t).then(e=>ir(e,n,r,i)),[n,r,i,a,o,s,c,l,u]=await Promise.all([cr(`./assets/models/sedan.glb`),cr(`./assets/models/suv.glb`),cr(`./assets/models/van.glb`),t(`./assets/pbr/asphalt_diff.webp`,!0,1,1),t(`./assets/pbr/asphalt_nor.webp`,!1,1,1),t(`./assets/pbr/asphalt_rough.webp`,!1,1,1),t(`./assets/pbr/concrete_diff.webp`,!0,6,1),t(`./assets/pbr/concrete_nor.webp`,!1,6,1),t(`./assets/pbr/concrete_rough.webp`,!1,6,1)]);return{sedan:n,suv:r,van:i,asphalt:{diff:a,nor:o,rough:s},concrete:{diff:c,nor:l,rough:u}}}var dr=class{ctx=null;noiseBuffer=null;masterGain=null;rumbleOsc=null;rumbleGain=null;muted=!1;unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.72,this.masterGain.connect(this.ctx.destination);let t=this.ctx.sampleRate;this.noiseBuffer=this.ctx.createBuffer(1,t*1.5,t);let n=this.noiseBuffer.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;this.rumbleOsc=this.ctx.createOscillator(),this.rumbleOsc.type=`sawtooth`,this.rumbleOsc.frequency.value=54;let r=this.ctx.createBiquadFilter();r.type=`lowpass`,r.frequency.value=115,this.rumbleGain=this.ctx.createGain(),this.rumbleGain.gain.value=.04,this.rumbleOsc.connect(r),r.connect(this.rumbleGain),this.rumbleGain.connect(this.masterGain),this.rumbleOsc.start()}this.ctx.state===`suspended`&&this.ctx.resume()}isMuted(){return this.muted}toggleMute(){return this.muted=!this.muted,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.muted?0:.72,this.ctx.currentTime,.03),this.muted}setRumble(e,t=56){if(!this.ctx||!this.rumbleGain||!this.rumbleOsc)return;let n=this.ctx.currentTime;this.rumbleGain.gain.setTargetAtTime(Math.max(0,Math.min(.14,e)),n,.08),this.rumbleOsc.frequency.setTargetAtTime(t,n,.12)}playOink(e=1){if(!this.ctx||!this.masterGain||this.muted)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),r=this.ctx.createOscillator(),i=this.ctx.createGain(),a=this.ctx.createBiquadFilter(),o=this.ctx.createGain();n.type=`sawtooth`,n.frequency.setValueAtTime(165*e,t),n.frequency.exponentialRampToValueAtTime(245*e,t+.06),n.frequency.exponentialRampToValueAtTime(140*e,t+.19),r.frequency.value=34,i.gain.value=26*e,r.connect(i),i.connect(n.frequency),a.type=`bandpass`,a.frequency.setValueAtTime(620*e,t),a.Q.value=3.2,o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.32,t+.025),o.gain.exponentialRampToValueAtTime(.001,t+.21),n.connect(a),a.connect(o),o.connect(this.masterGain),n.start(t),r.start(t),n.stop(t+.23),r.stop(t+.23)}playSqueal(e=.52){if(!this.ctx||!this.masterGain||this.muted)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),i=this.ctx.createGain();n.type=`sawtooth`,n.frequency.setValueAtTime(480,t),n.frequency.exponentialRampToValueAtTime(920,t+e*.28),n.frequency.exponentialRampToValueAtTime(610,t+e),r.type=`bandpass`,r.frequency.setValueAtTime(1650,t),r.Q.value=2.6,i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.22,t+.03),i.gain.exponentialRampToValueAtTime(.001,t+e),n.connect(r),r.connect(i),i.connect(this.masterGain),n.start(t),n.stop(t+e+.03)}playLatchClang(){if(!this.ctx||!this.masterGain||!this.noiseBuffer||this.muted)return;let e=this.ctx.currentTime;for(let t of[640,1485,2120]){let n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type=`square`,n.frequency.setValueAtTime(t,e),n.frequency.exponentialRampToValueAtTime(t*.72,e+.22),r.gain.setValueAtTime(.11,e),r.gain.exponentialRampToValueAtTime(.001,e+.25),n.connect(r),r.connect(this.masterGain),n.start(e),n.stop(e+.27)}let t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;let n=this.ctx.createBiquadFilter();n.type=`highpass`,n.frequency.value=1800;let r=this.ctx.createGain();r.gain.setValueAtTime(.32,e),r.gain.exponentialRampToValueAtTime(.001,e+.14),t.connect(n),n.connect(r),r.connect(this.masterGain),t.start(e),t.stop(e+.16)}playSplash(e=1){if(!this.ctx||!this.masterGain||!this.noiseBuffer||this.muted)return;let t=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;let r=this.ctx.createBiquadFilter();r.type=`bandpass`,r.frequency.setValueAtTime(1400,t),r.frequency.exponentialRampToValueAtTime(420,t+.36),r.Q.value=1.2;let i=this.ctx.createGain();i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.42*e,t+.02),i.gain.exponentialRampToValueAtTime(.001,t+.42*e),n.connect(r),r.connect(i),i.connect(this.masterGain),n.start(t),n.stop(t+.48*e)}playCloseCallHorn(e=!1){if(!this.ctx||!this.masterGain||this.muted)return;let t=this.ctx.currentTime,n=e?172:340,r=e?[n,n*1.25]:[n,n*1.2];for(let n of r){let r=this.ctx.createOscillator(),i=this.ctx.createBiquadFilter(),a=this.ctx.createGain();r.type=`sawtooth`,r.frequency.setValueAtTime(n*1.12,t),r.frequency.exponentialRampToValueAtTime(n*.78,t+.38),i.type=`lowpass`,i.frequency.value=e?880:1400,a.gain.setValueAtTime(.001,t),a.gain.linearRampToValueAtTime(e?.14:.08,t+.04),a.gain.exponentialRampToValueAtTime(.001,t+.4),r.connect(i),i.connect(a),a.connect(this.masterGain),r.start(t),r.stop(t+.42)}}playJump(){if(!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type=`triangle`,t.frequency.setValueAtTime(190,e),t.frequency.exponentialRampToValueAtTime(380,e+.12),n.gain.setValueAtTime(.18,e),n.gain.exponentialRampToValueAtTime(.001,e+.16),t.connect(n),n.connect(this.masterGain),t.start(e),t.stop(e+.18)}playSlide(){if(!this.ctx||!this.masterGain||!this.noiseBuffer||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;let n=this.ctx.createBiquadFilter();n.type=`bandpass`,n.frequency.setValueAtTime(1900,e),n.frequency.exponentialRampToValueAtTime(750,e+.4),n.Q.value=1.6;let r=this.ctx.createGain();r.gain.setValueAtTime(.22,e),r.gain.exponentialRampToValueAtTime(.001,e+.42),t.connect(n),n.connect(r),r.connect(this.masterGain),t.start(e),t.stop(e+.45)}playWeightMilestone(){if(!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx.currentTime;[523.25,659.25,783.99].forEach((t,n)=>{let r=this.ctx.createOscillator(),i=this.ctx.createGain();r.type=`triangle`;let a=e+n*.055;r.frequency.setValueAtTime(t,a),i.gain.setValueAtTime(.14,a),i.gain.exponentialRampToValueAtTime(.001,a+.24),r.connect(i),i.connect(this.masterGain),r.start(a),r.stop(a+.26)})}playCrash(){if(!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type=`sawtooth`,t.frequency.setValueAtTime(135,e),t.frequency.exponentialRampToValueAtTime(34,e+.34),n.gain.setValueAtTime(.45,e),n.gain.exponentialRampToValueAtTime(.001,e+.38),t.connect(n),n.connect(this.masterGain),t.start(e),t.stop(e+.4),this.playSplash(.9),this.playSqueal(.68)}},ei=class{phase=`title`;simTime=0;introTime=0;hitstopTimer=0;screenShake=0;flashAlpha=0;pigX=-2.25;pigY=1.24;pigZ=6.55;latVel=0;vertVel=0;steerInput=0;touchTargetX=null;isSkidding=!1;isAirborne=!1;isInPuddle=!1;puddleDrag=0;slideTimer=0;slideBlend=0;slideHeld=!1;activeWeather=`twilight`;get weatherMods(){return function(e){switch(e){case`storm`:return{burnRateMult:1,closeCallBonusMult:1.15,puddleDragFactor:.18,wetness:.98,puddleThreshold:.3};case`twilight`:return{burnRateMult:1,closeCallBonusMult:1,puddleDragFactor:.1,wetness:.8,puddleThreshold:.45};case`sunny`:return{burnRateMult:1.35,closeCallBonusMult:1,puddleDragFactor:0,wetness:.05,puddleThreshold:.92};case`fog`:return{burnRateMult:1,closeCallBonusMult:1.5,puddleDragFactor:.05,wetness:.36,puddleThreshold:.62}}}(this.activeWeather)}puddleScrollAccum=0;meters=0;weightKg=140;closeCount=0;currentSpeed=19.5;worldScrollSpeed=-19.5;lastMilestoneKg=140;truckX=-2.25;truckZ=9.2;tailgateAngle=0;truckBumpOffset=0;orbitAngle=0;introBumpFired=!1;introSplashFired=!1;introRevealSeeded=!1;idleOinkTimer=2.6;spawnTimer=.65;spawnSeed=17;best=function(){try{let e=localStorage.getItem(rr);if(!e)return{bestMeters:0,lightestKg:140,bestClose:0};let t=JSON.parse(e);return{bestMeters:Number.isFinite(t.bestMeters)?Math.max(0,t.bestMeters):0,lightestKg:Number.isFinite(t.lightestKg)?Math.max(52,Math.min(140,t.lightestKg)):140,bestClose:Number.isFinite(t.bestClose)?Math.max(0,t.bestClose):0}}catch{return{bestMeters:0,lightestKg:140,bestClose:0}}}();events={};get physics(){return nn(this.weightKg,this.meters)}get fatness(){return this.physics.fatness}get isSliding(){return this.slideTimer>0||this.slideHeld}returnToTitle(){this.events.onClearObstacles?.(),this.phase=`title`,this.hitstopTimer=0,this.screenShake=0,this.flashAlpha=0,this.steerInput=0,this.touchTargetX=null,this.truckX=-2.25,this.truckZ=9.2,this.tailgateAngle=0,this.truckBumpOffset=0,this.orbitAngle=0,this.pigX=this.truckX,this.pigY=1.48,this.pigZ=this.truckZ-4.45,this.currentSpeed=19.5,this.worldScrollSpeed=-19.5,this.isInPuddle=!1,this.puddleDrag=0}setPaused(e){e&&this.phase===`playing`?this.phase=`paused`:!e&&this.phase===`paused`&&(this.phase=`playing`)}togglePause(){return this.phase===`playing`?(this.phase=`paused`,!0):(this.phase===`paused`&&(this.phase=`playing`),!1)}startIntroDrop(){this.phase!==`intro_drop`&&(this.events.onClearObstacles?.(),this.phase=`intro_drop`,this.introTime=0,this.introBumpFired=!1,this.introSplashFired=!1,this.introRevealSeeded=!1,this.hitstopTimer=0,this.screenShake=0,this.flashAlpha=0,this.meters=0,this.weightKg=140,this.lastMilestoneKg=140,this.closeCount=0,this.pigX=-2.25,this.pigY=1.48,this.pigZ=4.75,this.latVel=0,this.vertVel=0,this.steerInput=0,this.touchTargetX=null,this.isAirborne=!1,this.isInPuddle=!1,this.puddleDrag=0,this.slideTimer=0,this.slideBlend=0,this.slideHeld=!1,this.truckX=-2.25,this.truckZ=9.2,this.tailgateAngle=0,this.truckBumpOffset=0,this.orbitAngle=0,this.currentSpeed=19.5,this.worldScrollSpeed=-19.5,this.spawnTimer=1.05)}forcePlaying(e=140,t=0){this.events.onClearObstacles?.(),this.phase=`playing`,this.meters=t,this.weightKg=Math.max(52,Math.min(140,e)),this.lastMilestoneKg=Math.ceil(this.weightKg/20)*20,this.pigX=-1.6,this.pigY=0,this.pigZ=0,this.latVel=0,this.vertVel=0,this.steerInput=0,this.touchTargetX=null,this.isAirborne=!1,this.slideTimer=0,this.slideBlend=0,this.truckZ=280,this.orbitAngle=Math.PI,this.currentSpeed=this.physics.forwardSpeed,this.worldScrollSpeed=this.currentSpeed,this.spawnTimer=.25}setSteerInput(e){this.steerInput=Math.max(-1,Math.min(1,e))}setTouchTargetX(e){this.touchTargetX=e}jump(){this.phase!==`playing`||this.isAirborne||(this.vertVel=this.physics.jumpVelocity,this.isAirborne=!0,this.slideTimer=0,this.events.onJump?.())}triggerSlide(){this.phase===`playing`&&(this.isAirborne&&(this.vertVel=Math.min(this.vertVel,-18.5)),this.slideTimer=this.physics.slideDurationSec,this.events.onSlide?.())}setSlideHeld(e){this.slideHeld=e,e&&this.phase===`playing`&&this.slideTimer<=.05&&(this.slideTimer=.22,this.events.onSlide?.())}triggerCrash(){if(this.phase!==`playing`)return;this.phase=`gameover`,this.screenShake=.85,this.flashAlpha=.55,this.steerInput=0,this.touchTargetX=null;let e=Math.round(this.meters);e>this.best.bestMeters&&(this.best.bestMeters=e),this.weightKg<this.best.lightestKg&&(this.best.lightestKg=Math.round(this.weightKg)),this.closeCount>this.best.bestClose&&(this.best.bestClose=this.closeCount),function(e){try{localStorage.setItem(rr,JSON.stringify(e))}catch{}}(this.best),this.events.onCrash?.()}registerCloseCall(e,t,n){let r=e===`under_semi`||e===`vault`,i=Math.round((r?10:5)*this.weatherMods.closeCallBonusMult),a=r?un:ln;this.closeCount+=i,this.burnWeight(a),this.screenShake=Math.max(this.screenShake,r?.25:.14),this.hitstopTimer=Math.max(this.hitstopTimer,r?.04:.022),this.events.onCloseCall?.(i,e,a,t,n)}burnWeight(e){let t=this.weightKg,n=e*this.weatherMods.burnRateMult;this.weightKg=Math.max(52,this.weightKg-n);for(let e of[{kg:120,label:`120 KG · LIGHTER`},{kg:105,label:`105 KG · HURDLE UNLOCKED`},{kg:90,label:`90 KG · GRIP UP`},{kg:75,label:`75 KG · VAULT UNLOCKED`},{kg:55,label:`55 KG · TURBO HOG`}])t>e.kg&&this.weightKg<=e.kg&&this.lastMilestoneKg>e.kg&&(this.lastMilestoneKg=e.kg,this.events.onMilestone?.(e.kg,e.label))}step(e){if(this.phase===`paused`)return 0;let t=Math.min(e,.05);if(this.simTime+=t,this.screenShake=Math.max(0,this.screenShake-t*2.2),this.flashAlpha=Math.max(0,this.flashAlpha-t*2.4),this.hitstopTimer>0)return this.hitstopTimer-=t,t*.15;if(this.phase===`title`)return this.currentSpeed=19.5,this.worldScrollSpeed=-19.5,this.truckX=-2.25,this.truckZ=9.2,this.tailgateAngle=0,this.truckBumpOffset=0,this.orbitAngle=0,this.pigX=this.truckX,this.pigY=1.48,this.pigZ=this.truckZ-4.45,this.idleOinkTimer-=t,this.idleOinkTimer<=0&&(this.idleOinkTimer=3.2+Math.random()*2.6,this.events.onIdleOink?.()),t;if(this.phase===`intro_drop`){let e=this.introTime>.56&&this.introTime<.94?t*.44:t;this.introTime+=e;let n=this.introTime;if(n<.34){let e=n/dn;this.truckBumpOffset=Math.sin(e*Math.PI*2.2)*.22*(1-e*.3),this.pigY=1.48+this.truckBumpOffset*1.3,this.pigZ=this.truckZ-4.45,this.tailgateAngle=0,this.orbitAngle=0,this.worldScrollSpeed=-19.5}else{this.introBumpFired||(this.introBumpFired=!0,this.screenShake=.34,this.events.onBump?.());let e=Math.min(1,(n-dn)/.2);this.tailgateAngle=1.68*(1-(1-e)**3),this.truckBumpOffset*=.85;let t=n-dn;if(this.truckZ=9.2+t*t*21,n<1.08){let e=(n-dn)/(er-dn);this.pigZ=4.75*(1-e),this.pigY=1.48*(1-e)+Math.sin(e*Math.PI)*1.95,this.pigX=-2.25,this.orbitAngle=e*.52,this.worldScrollSpeed=-19.5*(1-e*.65)}else if(n<1.48){this.introSplashFired||(this.introSplashFired=!0,this.screenShake=.48,this.flashAlpha=.16,this.events.onSplashImpact?.(this.pigX,0,1.15,!0));let e=(n-er)/(R-er);this.pigY=0,this.pigZ=0,this.pigX=-2.25+e*.65,this.orbitAngle=.42+e*.84,this.worldScrollSpeed=-6.8*(1-e)}else{this.introRevealSeeded||(this.introRevealSeeded=!0,this.events.onSeedOncomingReveal?.());let e=1-(1-Math.min(1,(n-R)/(tr-R)))**3;this.orbitAngle=1.26+e*(Math.PI-1.26),this.pigY=0,this.pigZ=0,this.worldScrollSpeed=this.physics.baseForwardSpeed*e,this.currentSpeed=Math.max(4,Math.abs(this.worldScrollSpeed))}}return n>=2.52&&(this.phase=`playing`,this.orbitAngle=Math.PI,this.pigX=-1.6,this.pigY=0,this.pigZ=0,this.currentSpeed=this.physics.forwardSpeed,this.worldScrollSpeed=this.currentSpeed,this.spawnTimer=.72),e}if(this.phase===`gameover`)return this.currentSpeed=Math.max(0,this.currentSpeed-t*26),this.worldScrollSpeed=this.currentSpeed,t;let n=this.physics,r=this.weatherMods,i=this.isAirborne?0:function(e,t,n,r){if(n<.25)return 0;let i=e*.21,a=-t*.075,o=.5+.5*(Math.sin(i*2.7+a*1.9)*.35+Math.sin(i*5.3-a*3.1+1.4)*.25+Math.cos(i*1.4+a*4.2+2.7)*.4);return o<=r?0:Math.min(1,(o-r)/.18*n)}(this.pigX,this.puddleScrollAccum,r.wetness,r.puddleThreshold);this.isInPuddle=i>.28&&r.puddleDragFactor>0,this.puddleDrag=i*r.puddleDragFactor,this.currentSpeed=n.forwardSpeed*(1-this.puddleDrag),this.worldScrollSpeed=this.currentSpeed;let a=this.currentSpeed*t;this.puddleScrollAccum+=a,this.meters+=a,this.burnWeight(a*cn),this.truckZ<280&&(this.truckZ+=t*36);let o=function(e,t,n,r,i,a){let o=t;if(r!==null){let n=Math.max(-7.2,Math.min(en,r)),s=8.5+i.leanness**1.5*18,c=Math.max(-i.lateralMaxSpeed*1.35,Math.min(i.lateralMaxSpeed*1.35,(n-e)*s)),l=Math.min(1,a*(6.5+i.leanness**1.4*14));o=t+(c-t)*l}else{let e=Math.max(-1,Math.min(1,n));if(Math.abs(e)>.01){let n=Math.sign(e)!==Math.sign(t)&&Math.abs(t)>.8?.85+i.leanness*.65:1;o+=e*i.lateralAccel*n*a,o=Math.max(-i.lateralMaxSpeed,Math.min(i.lateralMaxSpeed,o))}else o*=Math.exp(-i.lateralGrip*a),Math.abs(o)<.04&&(o=0)}let s=e+o*a,c=!1,l=en-i.standHalfW*.6;s>l?(s=l,o>2.2&&(c=!0),o=-o*.28):s<-l&&(s=-l,o<-2.2&&(c=!0),o=-o*.28);let u=Math.abs(o)>i.lateralMaxSpeed*i.driftSkidThreshold;return{x:s,vel:o,hitGuardrail:c,isSkidding:u}}(this.pigX,this.latVel,this.steerInput,this.touchTargetX,n,t);this.pigX=o.x,this.latVel=o.vel,this.isSkidding=o.isSkidding&&!this.isAirborne,o.hitGuardrail&&(this.screenShake=Math.max(this.screenShake,.22),this.events.onGuardrailScrape?.(this.pigX)),(this.isAirborne||this.pigY>0)&&(this.vertVel-=n.gravity*t,this.pigY+=this.vertVel*t,this.pigY<=0&&(this.pigY=0,this.vertVel=0,this.isAirborne=!1,this.events.onSplashImpact?.(this.pigX,0,.62,!1))),this.slideTimer>0&&(this.slideTimer=Math.max(0,this.slideTimer-t));let s=this.isSliding&&!this.isAirborne?1:0;return this.slideBlend+=(s-this.slideBlend)*Math.min(1,t*n.slideTransitionRate),this.spawnTimer-=t,this.spawnTimer<=0&&(this.spawnWave(n),this.spawnTimer=1.68/n.trafficIntensity+Math.random()*.28),t}spawnWave(e){let t=-118,n=()=>(this.spawnSeed=this.spawnSeed*1664525+0x3c6ef35f>>>0,(this.spawnSeed>>>8)/16777216),r=[...an];for(let e=r.length-1;e>0;e--){let t=Math.floor(n()*(e+1));[r[e],r[t]]=[r[t],r[e]]}let i=()=>(n()-.5)*.52,a=n();if(a<.36){this.events.onSpawn?.({kind:`semi`,x:r[0]+i()*.4,z:t,seed:this.spawnSeed++});let a=e.trafficIntensity>1.25?2:1;for(let e=1;e<=a;e++){let a=n()<.36?`van`:`sedan`;this.events.onSpawn?.({kind:a,x:r[e]+i(),z:t-e*8.5,seed:this.spawnSeed++})}return}if(a<.48){this.events.onSpawn?.({kind:`livestock`,x:r[0]+i()*.3,z:t,seed:this.spawnSeed++}),this.events.onSpawn?.({kind:`sedan`,x:r[2]+i(),z:-129,seed:this.spawnSeed++});return}if(a<.505){let e=n()<.5?-5.8:5.8;this.events.onSpawn?.({kind:`barrier`,x:e,z:t,seed:this.spawnSeed++}),this.events.onSpawn?.({kind:`van`,x:r[1]+i(),z:-127,seed:this.spawnSeed++});return}let o=e.trafficIntensity>1.32?3:2;for(let e=0;e<o;e++){let a=n()<.64?`sedan`:`van`;this.events.onSpawn?.({kind:a,x:r[e]+i(),z:t-e*7.5,seed:this.spawnSeed+e})}}},z={uLightDir:{value:new O(.45,.72,-.52).normalize()},uKeyColor:{value:new D(0xfff1dc)},uMidTint:{value:new D(8150438)},uShadowTint:{value:new D(2627655)},uRimColor:{value:new D(0xffb87a)},uRimStrength:{value:.75},uInkColor:{value:new D(1117212)},uFogColor:{value:new D(3810398)},uFogDensity:{value:.0068},uDotScale:{value:5.5},uDotStrength:{value:.42},uLightning:{value:0},uResolution:{value:new oe(1366,820)}};function ti(e){z.uLightning.value=e}function ni(e,t){z.uResolution.value.set(Math.max(1,e),Math.max(1,t))}var ri=`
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
`,ii=`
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

  // Procedural painterly brush-stroke grain (*The Witness* 3D×2D hand-painted oil/gouache feel!)
  float brushHash(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 41.3);
    return fract(p.x * p.y);
  }

  float brushNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(brushHash(i), brushHash(i + vec2(1.0, 0.0)), f.x),
      mix(brushHash(i + vec2(0.0, 1.0)), brushHash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float painterlyStroke(vec2 wp, vec2 uv) {
    vec2 p = mat2(0.86, -0.51, 0.51, 0.86) * (uv * vec2(18.0, 5.5) + wp * 0.45);
    return brushNoise(p) * 0.62 + brushNoise(p * 2.3 + 4.1) * 0.38;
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

      // Broad painterly gouache strokes + dry-brush flecks (*The Witness* ref 03/04 surface feel!)
      float stroke = painterlyStroke(vWorldPos.xz + vWorldPos.yy, vUv);
      float ndl = dot(N, L) * 0.5 + 0.5 + uShadowOffset + (stroke - 0.5) * 0.16;

      // Crisp 3-band stepped Cel shading with grounded watercolor pigment pooling
      float litBand = smoothstep(0.57, 0.66, ndl);
      float midBand = smoothstep(0.30, 0.39, ndl);
      float pigment = 0.88 + stroke * 0.22;

      vec3 shadowCol = mix(base * uShadowTint * 1.45, uShadowTint, 0.42) * pigment;
      vec3 midCol    = mix(base * mix(vec3(1.0), uMidTint, 0.34), base * 0.88, 0.20) * pigment;
      vec3 litCol    = base * mix(vec3(1.0), uKeyColor, 0.20) * (0.96 + stroke * 0.12);

      col = mix(shadowCol, midCol, midBand);
      col = mix(col, litCol, litBand);

      // Subtle dry-brush paint fleck accent on vertical planes (inspired by witness-ref-02/04!)
      float fleck = smoothstep(0.86, 0.94, brushNoise(vWorldPos.xy * 1.9 + vWorldPos.yz * 1.7 + 11.3));
      col = mix(col, mix(uRimColor, vec3(0.98, 0.14, 0.55), step(0.5, fract(vWorldPos.z * 0.37))), fleck * 0.08 * uHalftoneBoost * (1.0 - litBand * 0.5));

      // Subtle magenta/cyan edge bleed on shadow terminator (inkwell Misregister feel)
      float termBand = (midBand - midBand * midBand) * 4.0;
      col += vec3(0.42, 0.05, 0.24) * termBand * 0.09 * uHalftoneBoost;

      // Ben-Day halftone dots strictly inside shadow & low-mid comic band!
      float inShadow = (1.0 - midBand) * 0.85 + (midBand - litBand) * 0.30;
      if (inShadow > 0.02 && uDotStrength * uHalftoneBoost > 0.01) {
        float dotRadius = mix(0.16, 0.32, 1.0 - clamp(ndl, 0.0, 1.0));
        float dots = bendayDot(gl_FragCoord.xy, dotRadius);
        vec3 dotInk = uShadowTint * 0.36;
        col = mix(col, dotInk, dots * inShadow * uDotStrength * uHalftoneBoost);
      }

      // Crisp stepped graphic specular cel highlight (never blow out to bloom white!)
      float specVal = max(dot(N, H), 0.0) + (stroke - 0.5) * 0.06;
      float specBand = smoothstep(uSpecSize, uSpecSize + 0.03, specVal);
      col += mix(uKeyColor, vec3(1.0), 0.35) * specBand * min(uSpecIntensity, 0.26);

      // Surgical colored Fresnel rim-light (tight crisp edge — never floods the whole mesh!)
      float fres = 1.0 - max(dot(N, V), 0.0);
      float rimMask = smoothstep(0.66, 0.74, fres) * (0.45 + 0.55 * clamp(dot(N, L) + 0.45, 0.0, 1.0));
      col += uRimColor * rimMask * uRimStrength * uRimBoost * 0.56;

      // Subtle opposite-side magenta rim bounce on silhouettes
      float oppRim = smoothstep(0.72, 0.80, fres) * smoothstep(0.1, -0.5, dot(N, L));
      col += vec3(0.95, 0.10, 0.50) * oppRim * uRimBoost * 0.18 * uHalftoneBoost;

      // Storm lightning rim flash (crisp highlight, zero nuclear whiteout!)
      col += vec3(0.32, 0.88, 1.0) * uLightning * (0.12 + 0.34 * fres);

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
`;function ai(e={}){let t=e.color instanceof D?e.color.clone():new D(e.color??0xffffff),n=e.emissive instanceof D?e.emissive.clone():new D(e.emissive??0);return new Y({transparent:e.transparent??!1,depthWrite:e.depthWrite??!(e.transparent??!1),side:e.doubleSide?2:0,uniforms:{uBaseColor:{value:t},uMap:{value:e.map??null},uHasMap:{value:+!!e.map},uEmissive:{value:n},uEmissiveInt:{value:e.emissiveIntensity??0},uEmissiveMap:{value:e.emissiveMap??null},uHasEmissiveMap:{value:+!!e.emissiveMap},uRimBoost:{value:e.rimBoost??1},uSpecIntensity:{value:e.specIntensity??.18},uSpecSize:{value:e.specSize??.9},uShadowOffset:{value:e.shadowOffset??0},uHalftoneBoost:{value:e.halftoneBoost??1},uUnlit:{value:+!!e.unlit},uUseFog:{value:e.fog??!0?1:0},uOpacity:{value:e.opacity??1},uLightDir:z.uLightDir,uKeyColor:z.uKeyColor,uMidTint:z.uMidTint,uShadowTint:z.uShadowTint,uRimColor:z.uRimColor,uRimStrength:z.uRimStrength,uFogColor:z.uFogColor,uFogDensity:z.uFogDensity,uDotScale:z.uDotScale,uDotStrength:z.uDotStrength,uLightning:z.uLightning},vertexShader:ri,fragmentShader:ii})}var oi=`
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
`,si=`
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
`,ci=new WeakMap,li=new Map;function ui(e=.028,t=.085,n=115){let r=`${e.toFixed(4)}|${t.toFixed(4)}|${n}`,i=li.get(r);return i||(i=new Y({side:1,uniforms:{uThickness:{value:e},uMinDist:{value:1.5},uMaxThickness:{value:t},uFadeDist:{value:n},uInkColor:z.uInkColor,uFogColor:z.uFogColor,uFogDensity:z.uFogDensity},vertexShader:oi,fragmentShader:si}),li.set(r,i)),i}function di(e,t=.028,n=.085,r=115){let i=function(e){let t=ci.get(e);if(t)return t;let n=e.clone(),r=n.attributes.position,i=n.attributes.normal;if(!r||!i)return ci.set(e,n),n;let a=new Map;for(let e=0;e<r.count;e++){let t=`${Math.round(r.getX(e)*1e3)},${Math.round(r.getY(e)*1e3)},${Math.round(r.getZ(e)*1e3)}`,n=a.get(t);n||(n=[0,0,0],a.set(t,n)),n[0]+=i.getX(e),n[1]+=i.getY(e),n[2]+=i.getZ(e)}let o=new Float32Array(r.count*3);for(let e=0;e<r.count;e++){let t=`${Math.round(r.getX(e)*1e3)},${Math.round(r.getY(e)*1e3)},${Math.round(r.getZ(e)*1e3)}`,n=a.get(t),i=Math.hypot(n[0],n[1],n[2])||1;o[e*3]=n[0]/i,o[e*3+1]=n[1]/i,o[e*3+2]=n[2]/i}return n.setAttribute(`aSmoothNormal`,new ue(o,3)),ci.set(e,n),n}(e.geometry),a=ui(t,n,r),s;if(e.isSkinnedMesh&&e.parent){let t=new _(i,a);t.bind(e.skeleton,e.bindMatrix),t.frustumCulled=e.frustumCulled,t.position.copy(e.position),t.quaternion.copy(e.quaternion),t.scale.copy(e.scale),t.castShadow=!1,t.receiveShadow=!1,t.raycast=()=>{},e.parent.add(t),s=t}else s=new o(i,a),s.castShadow=!1,s.receiveShadow=!1,s.raycast=()=>{},e.add(s);return s}var ea=`real`,ta=[],na=new WeakSet,ra=new WeakSet,ia=new WeakMap;function aa(e,t){let n=`${+!!t.unlit}|${t.rimBoost??1}|${t.specIntensity??.18}|${t.specSize??.9}|${t.shadowOffset??0}|${t.halftoneBoost??1}|${t.emissiveBoost??1}|${t.comicColorHex??-1}`,r=ia.get(e);r||(r=new Map,ia.set(e,r));let i=r.get(n);if(i)return i;let a=(e.name||``).toLowerCase(),o=e.color?e.color.clone():new D(0xffffff);t.comicColorHex!==void 0&&(o=new D(t.comicColorHex));let s=e.emissive?e.emissive.clone():new D(0),c=(e.emissiveIntensity??0)*(t.emissiveBoost??1),l=t.unlit??!1,u=t.halftoneBoost??1,d=t.specIntensity??.18,f=t.specSize??.9;if(a.includes(`light_front`)||a===`lamp`)s=new D(0xffe97a),c=Math.max(c,1.35),l=!0;else if(a.includes(`lamp_red`)||a.includes(`light_rear`)||a===`red`)s=new D(0xff2f4a),c=Math.max(c,1.25),l=!0;else if(a.includes(`amber`)||a.includes(`beacon`))s=new D(0xffaa20),c=Math.max(c,1.15),l=!0;else if(a.includes(`glass`)&&!a.includes(`mirror`))o=new D(2045532),d=.26,f=.84,u=.4;else if(a.includes(`tire`)||a.includes(`rubber`))o=new D(1842216),d=.06;else if(a.includes(`paint`)){let e={h:0,s:0,l:0};o.getHSL(e),o.setHSL(e.h,Math.min(1,e.s*1.32+.08),Math.min(.76,e.l*1.22+.05)),d=.24,f=.88}else e.emissiveMap&&(c=Math.min(Math.max(c,.35),.72),l=!0,u=0);!l&&!e.emissiveMap&&c>0&&s.r+s.g+s.b>.2&&(c=Math.min(c,.55));let p=ai({color:o,map:e.map??null,emissive:s,emissiveIntensity:c,emissiveMap:e.emissiveMap??null,rimBoost:t.rimBoost??1,specIntensity:d,specSize:f,shadowOffset:t.shadowOffset??0,halftoneBoost:u,unlit:l,fog:e.fog??!0,transparent:e.transparent??!1,opacity:e.opacity??1,doubleSide:e.side===2,depthWrite:e.depthWrite??!(e.transparent??!1)});return r.set(n,p),p}function oa(e,t={}){if(ra.has(e)||na.has(e)||e.isSprite)return null;ra.add(e);let n=e.material,r=Array.isArray(n)?n.some(e=>e.transparent):n.transparent,i=Array.isArray(n)?n.map(e=>aa(e,t)):aa(n,t),a=null;return(t.outline??!r)&&(a=di(e,t.outlineThickness??.026,t.outlineMaxThickness??.08,t.outlineFadeDist??115),na.add(a),a.visible=ea===`comic`),ea===`comic`&&(e.material=i),ta.push({mesh:e,realMat:n,comicMat:i,outline:a,comicColorOverride:t.comicColorHex}),Array.isArray(i)?i[0]:i}function F(e,t={}){let n=[];e.traverse(e=>{e.isMesh&&!na.has(e)&&!ra.has(e)&&n.push(e)});for(let e of n){let n=Array.isArray(e.material)?e.material[0]:e.material;if(n&&n.transparent&&!n.depthWrite)continue;let r=(e.name||``).toLowerCase(),i=(n&&n.name||``).toLowerCase();oa(e,r.includes(`glass`)||r.includes(`window`)||r.includes(`mirror`)||r.includes(`grille`)||r.includes(`lamp`)||r.includes(`light`)||i.includes(`glass`)||i.includes(`mirror`)||i.includes(`grille`)||i.includes(`lamp`)||i.includes(`light`)||i.includes(`interior`)?{...t,outline:!1}:t)}}var sa=class{root=new b;bodyPivot=new b;fpvRig=new b;modelHolder=new b;mixer;idleAction=null;walkAction=null;headbandGroup=new b;activeClip=null;baseScale=1;baseCenterY=.4;trotPhase=0;constructor(e){this.root.add(this.bodyPivot);let t=e.scene;t.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0,(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>{e.roughness=Math.min(e.roughness??.65,.54),e.emissive.setHex(2624788),e.emissiveIntensity=.06}))});let n=new re().setFromObject(t),r=new O,i=new O;n.getSize(r),n.getCenter(i),this.baseScale=.92/Math.max(r.y,.1),t.scale.setScalar(this.baseScale),t.position.set(-i.x*this.baseScale,-n.min.y*this.baseScale,-i.z*this.baseScale),t.rotation.y=Math.PI,this.baseCenterY=r.y*this.baseScale*.5,this.modelHolder.add(t),this.modelHolder.position.y=-this.baseCenterY,this.bodyPivot.add(this.modelHolder);let a=new f({color:0xe6294b,roughness:.44,emissive:7015197,emissiveIntensity:.35}),s=new o(new it(.115,.016,8,24),a);s.rotation.x=Math.PI/2-.18;let c=new o(new I(.008,.015,.22,6),a);c.position.set(-.04,.02,-.18),c.rotation.x=Math.PI/2+.18,c.rotation.z=.24;let l=new o(new I(.008,.015,.2,6),a);l.position.set(.04,.01,-.17),l.rotation.x=Math.PI/2+.22,l.rotation.z=-.26,this.headbandGroup.add(s,c,l),this.headbandGroup.position.set(0,.06,.02);let u=t.getObjectByName(`head`);u?u.add(this.headbandGroup):(this.headbandGroup.position.set(0,.65,-.58),this.modelHolder.add(this.headbandGroup)),this.headbandGroup.visible=!1,this.mixer=new A(t);let d=t=>e.animations.find(e=>e.name.toLowerCase()===t),p=d(`idle`),h=d(`walk`);p&&(this.idleAction=this.mixer.clipAction(p),this.idleAction.setLoop(m,1/0)),h&&(this.walkAction=this.mixer.clipAction(h),this.walkAction.setLoop(m,1/0)),this.setClip(`idle`,1);let P=new f({color:0xe6849c,roughness:.42}),_=new f({color:1380627,roughness:.14}),v=new I(.18,.21,.19,20);v.rotateX(Math.PI/2);let S=new o(v,P);S.scale.set(1.26,.85,1),S.position.set(0,-.32,-.72);for(let e of[-1,1]){let t=new o(new ut(.042,10,8),_);t.position.set(e*.08,-.28,-.82),t.scale.set(.85,1.1,.42),this.fpvRig.add(t)}this.fpvRig.add(S),this.fpvRig.visible=!1,F(t,{outline:!0,outlineThickness:.022,outlineMaxThickness:.065,rimBoost:1.35,specIntensity:.16,specSize:.9,halftoneBoost:.72}),F(this.headbandGroup,{outline:!0,outlineThickness:.012,outlineMaxThickness:.032}),F(this.fpvRig,{outline:!0,outlineThickness:.016,outlineMaxThickness:.04})}setClip(e,t){let n=e===`walk`?this.walkAction:this.idleAction;n&&(this.activeClip!==e&&((this.activeClip===`walk`?this.walkAction:this.idleAction)?.fadeOut(.16),n.reset().fadeIn(.16).play(),this.activeClip=e),n.timeScale=t)}update(e,t){let n=t.fatness,r=t.slideBlend,i=.86+n*.54,a=.9+n*.26,o=1.02+n*.08;if(this.headbandGroup.visible=n<.72,this.trotPhase+=e*(t.mode===`running`?12.8*t.trotCadence:6),t.mode===`running`&&!t.isAirborne&&r<.35?this.setClip(`walk`,1.8+(1-n)*1.4*t.trotCadence):t.mode===`tumble`?this.setClip(`walk`,3.4):this.setClip(`idle`,1),this.mixer.update(e),this.bodyPivot.rotation.set(0,0,0),this.bodyPivot.position.set(0,this.baseCenterY*a,0),this.bodyPivot.scale.set(i,a,o),t.mode===`truck_idle`){let e=Math.abs(Math.sin(t.time*9.5))*.05+Math.sin(t.time*3.1)*.02;this.bodyPivot.position.y+=e-.34,this.bodyPivot.rotation.y=.28+Math.sin(t.time*1.4)*.16;return}if(t.mode===`tumble`){let e=t.tumbleProgress;this.bodyPivot.rotation.x=e*Math.PI*3.1,this.bodyPivot.rotation.z=Math.sin(e*Math.PI*3)*.78,this.bodyPivot.rotation.y=Math.sin(e*Math.PI*2)*.52;return}if(t.mode===`belly_slide`){this.bodyPivot.scale.set(i*1.06,a*.72,o*1.12),this.bodyPivot.position.y=this.baseCenterY*a*.72,this.bodyPivot.rotation.x=-.14,this.bodyPivot.rotation.y=Math.sin(t.time*10)*.08;return}if(t.mode===`crashed`){this.bodyPivot.position.y=this.baseCenterY*.75,this.bodyPivot.rotation.z=1.32,this.bodyPivot.rotation.y=.35;return}let s=(.045+n*.042)*(1-r),c=t.isAirborne?0:Math.abs(Math.sin(this.trotPhase))*s,l=Math.sin(this.trotPhase*.5)*(.03+n*.07)*(1-r),u=Math.max(-t.leanMaxRad,Math.min(t.leanMaxRad,-t.latVel*.032));this.bodyPivot.scale.set(i*(1+r*.08),a*(1-r*.28),o*(1+r*.1)),this.bodyPivot.position.y=this.baseCenterY*a*(1-r*.28)+c,this.bodyPivot.rotation.z=l+u,this.bodyPivot.rotation.x=(t.isAirborne?-.18:0)+r*.12,this.bodyPivot.rotation.y=Math.max(-.3,Math.min(.3,-t.latVel*.022)),this.fpvRig.visible&&(this.fpvRig.position.y=Math.abs(Math.sin(this.trotPhase))*.026-r*.04,this.fpvRig.rotation.z=u*.3)}},ca=new Map,la=class{scene;active=[];enabled=!1;constructor(e){this.scene=e}pop(e,t,n,r,i=`white`,a=3.2,o=.72){if(!this.enabled)return;let s=e.toUpperCase(),c=i===`flash`||s.includes(`BOOM`)||s.includes(`CRASH`)||s.includes(`SPLAT`)||s.includes(`UNDER`),l=function(e,t,n){let r=`${e}|${t}|${+!!n}`,i=ca.get(r);if(i)return i;let a=document.createElement(`canvas`);a.width=640,a.height=360;let o=a.getContext(`2d`),s=function(e){let t=e||1;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296}(function(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}(r));if(n){o.save(),o.translate(320,180),o.beginPath();for(let e=0;e<20;e++){let t=e/20*Math.PI*2+(s()-.5)*.24,n=e%2==0,r=n?190+s()*115:32+s()*48,i=n?105+s()*68:22+s()*34,a=Math.cos(t)*r,c=Math.sin(t)*i;e===0?o.moveTo(a,c):o.lineTo(a,c)}o.closePath(),o.fillStyle=`rgba(255, 254, 248, 0.94)`,o.fill(),o.restore()}let c=n?9:6;for(let e=0;e<c;e++){let t=e/c*Math.PI*2+(s()-.5)*.45,n=135+s()*165,r=8+s()*28,i=320+Math.cos(t)*r,a=180+Math.sin(t)*r*.6,l=320+Math.cos(t+(s()-.5)*.35)*n*.55,u=180+Math.sin(t+(s()-.5)*.35)*n*.4,d=320+Math.cos(t+(s()-.5)*.25)*n,f=180+Math.sin(t+(s()-.5)*.25)*n*.62;o.beginPath(),o.moveTo(i,a),o.lineTo(l,u),o.lineTo(d,f),o.strokeStyle=e%3==0?`#18ff76`:e%3==1?`#0e301d`:`#09090d`,o.lineWidth=e%2==0?2.4:3.4,o.lineJoin=`miter`,o.lineCap=`square`,o.stroke()}let l=[`#ff2aa6`,`#1ff0ff`,`#28ff86`,`#fffef8`,`#0c0c12`],u=n?14:8;for(let e=0;e<u;e++){let t=s()*Math.PI*2,n=60+s()*195,r=320+Math.cos(t)*n,i=180+Math.sin(t)*n*.58,a=9+s()*16,c=s()*Math.PI*2;o.save(),o.translate(r,i),o.rotate(c),o.beginPath(),o.moveTo(a,0),o.lineTo(-a*.65,-a*.55),o.lineTo(-a*.55,a*.62),o.closePath(),o.fillStyle=l[e%l.length],o.fill(),o.restore()}let d=e.replace(/!+$/g,``).trim().toUpperCase(),f=t===`dark`||t===`#0b110d`||t===`#110c1c`,p=d.length>8?78:d.length>5?96:118;o.save(),o.translate(320,184),o.rotate((s()-.5)*.14),o.font=`900 ${p}px "Inter", "Helvetica Neue", Arial, sans-serif`,o.textAlign=`center`,o.textBaseline=`middle`,o.fillStyle=f?`rgba(24, 255, 118, 0.55)`:`rgba(255, 42, 166, 0.45)`,o.fillText(d,-5,3),o.fillStyle=f?`rgba(31, 240, 255, 0.45)`:`rgba(12, 14, 18, 0.65)`,o.fillText(d,5,-2),o.fillStyle=f?`#0d1a12`:`#fffef8`,o.fillText(d,0,0),o.globalCompositeOperation=`destination-out`;for(let e=0;e<16;e++){let e=(s()-.5)*320,t=(s()-.5)*84;o.fillStyle=`rgba(0,0,0,${.35+s()*.5})`,o.fillRect(e,t,2+s()*14,1.5+s()*4)}o.restore();let m=new g(a);return m.needsUpdate=!0,ca.set(r,m),m}(e,i===`dark`||i===`#eaff24`?`dark`:`white`,c),u=new j({map:l,transparent:!0,depthWrite:!1,depthTest:!1}),d=new ne(u);if(d.renderOrder=22,d.position.set(t,n,r),d.scale.set(.01,.01,1),this.scene.add(d),this.active.push({sprite:d,age:0,maxAge:o,baseScale:a,vy:1.85,vx:(Math.random()-.5)*.8,hasShard:c}),this.active.length>10){let e=this.active.shift();this.scene.remove(e.sprite),e.sprite.material.dispose()}}update(e){for(let t=this.active.length-1;t>=0;t--){let n=this.active[t];if(n.age+=e,n.age>=n.maxAge){this.scene.remove(n.sprite),n.sprite.material.dispose(),this.active.splice(t,1);continue}let r=n.age/n.maxAge,i=r<.09?.55+r/.09*.65:r<.2?1.2-(r-.09)/.11*.18:1.02+r*.12;n.sprite.position.y+=n.vy*e,n.sprite.position.x+=n.vx*e,n.vy*=Math.exp(-3.6*e),n.sprite.scale.set(n.baseScale*i,n.baseScale*.56*i,1),n.sprite.material.opacity=r>.62?(1-r)/.38:1}}clear(){for(let e of this.active)this.scene.remove(e.sprite),e.sprite.material.dispose();this.active.length=0}},ua={uniforms:{tDiffuse:{value:null},uSplit:{value:0},uPosterize:{value:0},uEdgeInk:{value:0},uComicMode:{value:0},uTime:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uSplit;
    uniform float uPosterize;
    uniform float uEdgeInk;
    uniform float uComicMode;
    uniform float uTime;
    varying vec2 vUv;

    float h21(vec2 p) {
      p = fract(p * vec2(127.1, 311.7));
      p += dot(p, p + 34.23);
      return fract(p.x * p.y);
    }

    // Signed distance to a single sharp triangular wedge (NO radial sin/daisy petals!)
    float triMask(vec2 p, vec2 a, vec2 b, vec2 c) {
      vec2 ab = b - a, bc = c - b, ca = a - c;
      vec2 ap = p - a, bp = p - b, cp = p - c;
      float s1 = ab.x * ap.y - ab.y * ap.x;
      float s2 = bc.x * bp.y - bc.y * bp.x;
      float s3 = ca.x * cp.y - ca.y * cp.x;
      float inside = step(0.0, s1) * step(0.0, s2) * step(0.0, s3)
                   + step(s1, 0.0) * step(s2, 0.0) * step(s3, 0.0);
      return clamp(inside, 0.0, 1.0);
    }

    // Compact asymmetrical 4-spike white diagonal tear echoing witness-vfx-05!
    float witnessWhiteTear(vec2 uv) {
      vec2 c = vec2(0.50, 0.77);
      vec2 p = uv - c;
      float w1 = triMask(p, vec2(-0.27, -0.02), vec2( 0.25,  0.09), vec2(-0.02, -0.07));
      float w2 = triMask(p, vec2(-0.18,  0.08), vec2( 0.14,  0.01), vec2(-0.08, -0.10));
      float w3 = triMask(p, vec2( 0.02,  0.07), vec2( 0.22, -0.08), vec2(-0.05, -0.01));
      float w4 = triMask(p, vec2(-0.23,  0.04), vec2(-0.04,  0.11), vec2( 0.04, -0.04));
      return clamp(w1 + w2 + w3 + w4, 0.0, 1.0);
    }

    void main() {
      vec2 centered = vUv - 0.5;
      float r2 = dot(centered, centered);

      float activeSplit = uSplit + uComicMode * 0.0012;
      if (activeSplit < 0.0002 && uPosterize < 0.005 && uEdgeInk < 0.005 && uComicMode < 0.5) {
        gl_FragColor = texture2D(tDiffuse, vUv);
        return;
      }

      // Silkscreen RGB Misregister bleed
      vec2 dir = centered * (0.45 + uComicMode * 0.75) + vec2(0.55, 0.0);
      vec2 off = dir * activeSplit;
      float cr = texture2D(tDiffuse, clamp(vUv + off, vec2(0.001), vec2(0.999))).r;
      vec4 base = texture2D(tDiffuse, vUv);
      float cb = texture2D(tDiffuse, clamp(vUv - off, vec2(0.001), vec2(0.999))).b;
      vec3 col = vec3(cr, base.g, cb);

      if (uComicMode > 0.5 && uPosterize <= 0.005) {
        float fineGrain = (h21(gl_FragCoord.xy + floor(uTime * 12.0) * 19.3) - 0.5) * 0.030;
        col += fineGrain;
      }

      // TRUE witness-vfx-05 grainy hot-magenta 2D impact flash!
      if (uPosterize > 0.005 && uComicMode > 0.5) {
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        float g1 = h21(floor(gl_FragCoord.xy) + floor(uTime * 24.0) * 43.7);
        float g2 = h21(floor(gl_FragCoord.xy * 0.5) + floor(uTime * 18.0) * 17.1);
        float heavyGrain = ((g1 * 0.65 + g2 * 0.35) - 0.5) * 0.24;

        vec3 hotPink   = vec3(0.96, 0.14, 0.56); // dominant witness-vfx-05 background!
        vec3 deepPlum  = vec3(0.16, 0.03, 0.12); // stark silhouette blacks
        vec3 acidGreen = vec3(0.14, 0.60, 0.22); // surgical accent silhouette
        vec3 crimson   = vec3(0.82, 0.08, 0.20); // high-gradient silhouette edge
        vec3 starkWht  = vec3(0.99, 0.99, 0.96);

        float edge = abs(dFdx(lum)) + abs(dFdy(lum));
        // Background flats (sky/road/midtones) ALL flood blazing grainy hot-magenta!
        vec3 graphic = hotPink;
        if (lum < 0.075) {
          graphic = deepPlum;
        } else if (edge > 0.042) {
          graphic = lum < 0.32 ? crimson : acidGreen;
        } else if (lum > 0.78) {
          graphic = mix(hotPink * 1.15, starkWht, smoothstep(0.82, 0.96, lum));
        }

        // Compact asymmetrical 4-spike white diagonal tear directly behind the upper impact word
        float tear = witnessWhiteTear(vUv);
        graphic = mix(graphic, starkWht, tear * 0.94);
        graphic += heavyGrain;

        col = mix(col, graphic, clamp(uPosterize * 0.90, 0.0, 0.90));
      }

      if (uEdgeInk > 0.005) {
        float vig = smoothstep(0.22, 0.78, r2 * 2.4);
        vec3 vigCol = mix(vec3(0.02, 0.02, 0.04), vec3(0.18, 0.02, 0.14), uComicMode);
        col = mix(col, vigCol, vig * uEdgeInk * (0.22 + uComicMode * 0.24));
      }

      gl_FragColor = vec4(col, base.a);
    }
  `},da=[0xff2aa6,2093311,2555784,0xfffef8,789266],eo=class{rainLines;rainPos;rainCount;burstPoints;burstMat;realDotTex;comicDotTex;burstPos;burstCol;bursts=[];maxBursts;shardMesh;shards=[];maxShards=120;tmpMat=new P;tmpPos=new O;tmpQuat=new x;tmpScale=new O;tmpEuler=new lt;isComicStyle=!1;splashRing;splashRingLife=0;precipMode=`rain`;rainWindX=.22;rainSpeed=24;splashColor=[.72,.88,1];constructor(e,t,n){this.rainCount=t,this.maxBursts=n,this.rainPos=new Float32Array(t*6);for(let e=0;e<t;e++)this.resetRainDrop(e,!0);let r=new ie;r.setAttribute(`position`,new ue(this.rainPos,3));let i=new ce({color:0xaec4db,transparent:!0,opacity:.28,depthWrite:!1});this.rainLines=new a(r,i),this.rainLines.frustumCulled=!1,e.add(this.rainLines),this.burstPos=new Float32Array(n*3),this.burstCol=new Float32Array(n*3);let s=new ie;s.setAttribute(`position`,new ue(this.burstPos,3)),s.setAttribute(`color`,new ue(this.burstCol,3)),this.realDotTex=function(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#000`,t.fillRect(0,0,128,128),t.globalCompositeOperation=`lighter`;for(let e=0;e<65;e++){let n=e*2.399%(Math.PI*2),r=(e*.37%1)**.78*34,i=64+Math.cos(n)*r,a=64+Math.sin(n)*r,o=12+e%16,s=.055*(1-r/52),c=t.createRadialGradient(i,a,0,i,a,o);c.addColorStop(0,`rgba(255,255,255,${s})`),c.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=c,t.fillRect(i-o,a-o,o*2,o*2)}t.globalCompositeOperation=`multiply`;let n=t.createRadialGradient(64,64,8,64,64,62);n.addColorStop(0,`#fff`),n.addColorStop(.55,`#888`),n.addColorStop(1,`#000`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new g(e);return r.needsUpdate=!0,r}(),this.comicDotTex=function(){let e=document.createElement(`canvas`);e.width=64,e.height=64;let t=e.getContext(`2d`);t.clearRect(0,0,64,64),t.fillStyle=`#ffffff`,t.beginPath(),t.moveTo(10,26),t.lineTo(38,8),t.lineTo(54,24),t.lineTo(42,52),t.lineTo(14,46),t.closePath(),t.fill(),t.strokeStyle=`rgba(18,12,24,0.65)`,t.lineWidth=2,t.stroke();let n=new g(e);return n.needsUpdate=!0,n}();let u=new c({size:.17,map:this.realDotTex,vertexColors:!0,transparent:!0,opacity:.48,blending:2,depthWrite:!1,sizeAttenuation:!0});this.burstMat=u,this.burstPoints=new V(s,u),this.burstPoints.frustumCulled=!1,e.add(this.burstPoints);let f=new d(.1,1,32);f.rotateX(-Math.PI/2);let p=new l({map:function(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,34,64,64,64);n.addColorStop(0,`rgba(200,235,255,0.0)`),n.addColorStop(.45,`rgba(210,238,255,0.0)`),n.addColorStop(.68,`rgba(225,244,255,0.72)`),n.addColorStop(.84,`rgba(180,225,255,0.22)`),n.addColorStop(1,`rgba(180,225,255,0.0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new g(e);return r.needsUpdate=!0,r}(),color:0xdff2ff,transparent:!0,opacity:0,side:2,depthWrite:!1,blending:2});this.splashRing=new o(f,p),this.splashRing.position.y=.03,e.add(this.splashRing);let m=new ie;m.setAttribute(`position`,new ue(new Float32Array([.14,0,0,-.1,-.09,0,-.08,.1,0]),3));let P=new l({color:0xffffff,side:2,fog:!1,transparent:!0,opacity:.94});this.shardMesh=new h(m,P,this.maxShards),this.shardMesh.instanceMatrix.setUsage(k),this.shardMesh.frustumCulled=!1,this.shardMesh.count=0,this.shardMesh.visible=!1;let _=new D;for(let e=0;e<this.maxShards;e++)_.setHex(da[e%da.length]),this.shardMesh.setColorAt(e,_);this.shardMesh.instanceColor&&(this.shardMesh.instanceColor.needsUpdate=!0),e.add(this.shardMesh)}applyWeather(e,t,n,r,i,a,o=`real`){let s=this.precipMode!==e;this.precipMode=e,this.rainWindX=n,this.rainSpeed=r,this.splashColor=i;let c=o===`comic`;if(this.isComicStyle=c,this.shardMesh.visible=c,c||(this.shards.length=0,this.shardMesh.count=0),this.rainLines.visible=e!==`dust`,s){for(let e=0;e<this.rainCount;e++)this.resetRainDrop(e,!0);this.rainLines.geometry.attributes.position.needsUpdate=!0}let l=this.rainLines.material;l.opacity=t,l.color.setHex(a??(e===`dust`?0xffe8b8:e===`mist`?0xd8e4ea:0xaec4db)),this.burstMat.map=c?this.comicDotTex:this.realDotTex,this.burstMat.blending=c?1:2,this.burstMat.size=c?.16:.17,this.burstMat.opacity=c?.85:.48,this.burstMat.needsUpdate=!0}resetRainDrop(e,t){let n=(Math.random()-.5)*34,r=t?Math.random()*18:16+Math.random()*4,i=-65+Math.random()*88,a=this.precipMode===`rain`?.75+Math.random()*.72:this.precipMode===`dust`?.14:.28,o=e*6;this.rainPos[o]=n,this.rainPos[o+1]=r,this.rainPos[o+2]=i,this.rainPos[o+3]=n+this.rainWindX*.16,this.rainPos[o+4]=r-a,this.rainPos[o+5]=i+(this.precipMode===`rain`?.45:.08)}emitSplash(e,t,n,r,i=1,a=!1){for(let a=0;a<r&&!(this.bursts.length>=this.maxBursts);a++){let r=Math.random()*Math.PI*2,a=(1.6+Math.random()*4.8)*i;this.bursts.push({x:e+(Math.random()-.5)*.5,y:t+.08,z:n+(Math.random()-.5)*.4,vx:Math.cos(r)*a+this.rainWindX*.45,vy:(2.2+Math.random()*5.2)*i,vz:Math.sin(r)*a+3.2,r:this.splashColor[0],g:this.splashColor[1],b:this.splashColor[2],life:0,maxLife:.35+Math.random()*.42,gravity:this.precipMode===`dust`?9.5:15.5})}a&&(this.splashRing.position.set(e,.035,n),this.splashRing.scale.setScalar(1),this.splashRingLife=.62),this.isComicStyle&&this.emitShards(e,t+.15,n,Math.max(2,Math.round(r*.45)),i)}emitShards(e,t,n,r,i=1){if(this.isComicStyle)for(let a=0;a<r;a++){this.shards.length>=this.maxShards&&this.shards.shift();let r=Math.random()*Math.PI*2,a=(2.2+Math.random()*5.8)*i;this.shards.push({x:e+(Math.random()-.5)*.9,y:t+Math.random()*.5,z:n+(Math.random()-.5)*.6,vx:Math.cos(r)*a,vy:(1.8+Math.random()*4.8)*i,vz:Math.sin(r)*a+1.8,rx:Math.random()*Math.PI*2,ry:Math.random()*Math.PI*2,rz:Math.random()*Math.PI*2,vrx:(Math.random()-.5)*14,vry:(Math.random()-.5)*14,vrz:(Math.random()-.5)*14,scale:.65+Math.random()*1.15,life:0,maxLife:.42+Math.random()*.55})}}emitSparks(e,t,n,r){for(let i=0;i<r&&!(this.bursts.length>=this.maxBursts);i++){let r=Math.random()*Math.PI*2,i=2.8+Math.random()*6.5;this.bursts.push({x:e,y:t,z:n,vx:Math.cos(r)*i,vy:1.8+Math.random()*4.8,vz:Math.sin(r)*i+4.5,r:1,g:.65+Math.random()*.3,b:.16,life:0,maxLife:.25+Math.random()*.35,gravity:18})}}emitSweat(e,t,n,r){for(let i=0;i<r&&!(this.bursts.length>=this.maxBursts);i++)this.bursts.push({x:e+(Math.random()-.5)*.55,y:t+.3+Math.random()*.25,z:n+(Math.random()-.5)*.4,vx:(Math.random()-.5)*3.8,vy:1.6+Math.random()*3,vz:4.5+Math.random()*3.5,r:1,g:.58,b:.78,life:0,maxLife:.3+Math.random()*.25,gravity:13})}update(e,t){if(this.rainLines.visible){let n=this.rainSpeed,r=t*(this.precipMode===`rain`?.65:.25),i=this.rainWindX;for(let t=0;t<this.rainCount;t++){let a=t*6;this.rainPos[a]+=i*e,this.rainPos[a+3]+=i*e,this.rainPos[a+1]-=n*e,this.rainPos[a+4]-=n*e,this.rainPos[a+2]+=r*e,this.rainPos[a+5]+=r*e,(this.rainPos[a+1]<0||this.rainPos[a+2]>24||this.rainPos[a+2]<-72||Math.abs(this.rainPos[a])>22)&&this.resetRainDrop(t,!1)}this.rainLines.geometry.attributes.position.needsUpdate=!0}for(let n=this.bursts.length-1;n>=0;n--){let r=this.bursts[n];r.life+=e,r.life>=r.maxLife?this.bursts.splice(n,1):(r.vy-=r.gravity*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=(r.vz+t*.35)*e,r.y<.02&&(r.y=.02,r.vy*=-.2))}for(let e=0;e<this.maxBursts;e++){let t=e*3;if(e<this.bursts.length){let n=this.bursts[e],r=1-n.life/n.maxLife;this.burstPos[t]=n.x,this.burstPos[t+1]=n.y,this.burstPos[t+2]=n.z,this.burstCol[t]=n.r*r,this.burstCol[t+1]=n.g*r,this.burstCol[t+2]=n.b*r}else this.burstPos[t+1]=-999}if(this.burstPoints.geometry.attributes.position.needsUpdate=!0,this.burstPoints.geometry.attributes.color.needsUpdate=!0,this.splashRingLife>0){this.splashRingLife-=e;let t=1-Math.max(0,this.splashRingLife/.62);this.splashRing.scale.setScalar(.9+t*3.8),this.splashRing.material.opacity=(1-t)*.42}else this.splashRing.material.opacity=0;if(this.isComicStyle&&this.shards.length>0){for(let n=this.shards.length-1;n>=0;n--){let r=this.shards[n];r.life+=e,r.life>=r.maxLife?this.shards.splice(n,1):(r.vy-=10.5*e,r.x+=r.vx*e,r.y=Math.max(.05,r.y+r.vy*e),r.z+=(r.vz+t*.25)*e,r.rx+=r.vrx*e,r.ry+=r.vry*e,r.rz+=r.vrz*e)}this.shardMesh.count=this.shards.length;for(let e=0;e<this.shards.length;e++){let t=this.shards[e],n=Math.max(.01,1-(t.life/t.maxLife)**2);this.tmpPos.set(t.x,t.y,t.z),this.tmpEuler.set(t.rx,t.ry,t.rz),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpScale.setScalar(t.scale*n),this.tmpMat.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.shardMesh.setMatrixAt(e,this.tmpMat)}this.shardMesh.instanceMatrix.needsUpdate=!0}else this.shardMesh.count=0}clearBursts(){this.bursts.length=0,this.shards.length=0,this.shardMesh.count=0,this.splashRingLife=0,this.splashRing.material.opacity=0}},to=new P().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),no=class{mesh;material;reflectRT=null;reflectCam=null;textureMatrix=new P;clipPlane=new dt(new O(0,1,0),.03);tmpDir=new O;tmpTarget=new O;lightPosInt;lightColors;tireWakes;planarEnabled;reflectionScale;lastW=0;lastH=0;scrollDist=0;constructor(e,t,n,r,i){this.planarEnabled=t.enablePlanarReflection,this.reflectionScale=t.reflectionScale,this.lightPosInt=Array.from({length:12},()=>new M(0,-100,0,0)),this.lightColors=Array.from({length:12},()=>new O(1,1,1)),this.tireWakes=Array.from({length:8},()=>new M(0,0,0,-1));let a=new B(sn+6,460,1,1);a.rotateX(-Math.PI/2),this.material=new Y({glslVersion:ct,uniforms:{uReflectTex:{value:null},uAsphaltTex:{value:i.diff},uAsphaltNor:{value:i.nor},uAsphaltRough:{value:i.rough},uHasReflection:{value:0},uTextureMatrix:{value:this.textureMatrix},uTime:{value:0},uScroll:{value:0},uCarriageWidth:{value:on},uLaneWidth:{value:L},uFogColor:{value:new D(n)},uFogDensity:{value:r},uCamPos:{value:new O(0,2.2,4.4)},uLightsPosInt:{value:this.lightPosInt},uLightsCol:{value:this.lightColors},uTireWakes:{value:this.tireWakes},uPigPos:{value:new O(0,0,0)},uWetness:{value:.8},uRoadLightMult:{value:1},uBaseBright:{value:1},uPuddleThresh:{value:.45},uComicMode:{value:0},uRoadBase:{value:new D(2431813)},uRoadShade:{value:new D(1511472)},uRoadShoulder:{value:new D(3876444)},uDashColor:{value:new D(0xfff3df)},uCenterColor:{value:new D(0xffb830)},uReflectTint:{value:new D(0xff8254)},uInkColor:{value:new D(1313572)}},vertexShader:`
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
      `}),this.mesh=new o(a,this.material),this.mesh.position.set(0,0,0),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,e.add(this.mesh),this.planarEnabled&&(this.reflectCam=new v)}ensureRenderTarget(e,t){if(!this.planarEnabled)return;let n=Math.max(128,Math.floor(e*this.reflectionScale)),r=Math.max(128,Math.floor(t*this.reflectionScale));this.reflectRT&&n===this.lastW&&r===this.lastH||(this.reflectRT&&this.reflectRT.dispose(),this.reflectRT=new ot(n,r,{minFilter:p,magFilter:se,generateMipmaps:!0,format:W,depthBuffer:!0}),this.lastW=n,this.lastH=r,this.material.uniforms.uReflectTex.value=this.reflectRT.texture)}setLight(e,t,n,r,i,a,o,s){e<0||e>=12||(this.lightPosInt[e].set(t,n,r,i),this.lightColors[e].set(a,o,s))}clearLights(){for(let e=0;e<12;e++)this.lightPosInt[e].w=0}setTireWake(e,t,n,r){e<0||e>=8||this.tireWakes[e].set(t,n,r,1)}clearTireWakes(){for(let e=0;e<8;e++)this.tireWakes[e].w=-1}applyWeather(e,t,n,r,i,a,o,s=`real`){this.material.uniforms.uFogColor.value.setHex(e),this.material.uniforms.uFogDensity.value=t,this.material.uniforms.uWetness.value=n,this.material.uniforms.uRoadLightMult.value=r,this.material.uniforms.uBaseBright.value=i,this.material.uniforms.uPuddleThresh.value=a,this.material.uniforms.uComicMode.value=+(s===`comic`),o&&(this.material.uniforms.uRoadBase.value.setHex(o.roadBaseColor),this.material.uniforms.uRoadShade.value.setHex(o.roadShadeColor),this.material.uniforms.uRoadShoulder.value.setHex(o.roadShoulderColor),this.material.uniforms.uDashColor.value.setHex(o.roadDashColor),this.material.uniforms.uCenterColor.value.setHex(o.roadCenterColor),this.material.uniforms.uReflectTint.value.setHex(o.roadReflectTint),this.material.uniforms.uInkColor.value.setHex(o.toonInkColor))}setPbrMaps(e){this.material.uniforms.uAsphaltTex.value=e.diff,this.material.uniforms.uAsphaltNor.value=e.nor,this.material.uniforms.uAsphaltRough.value=e.rough}update(e,t,n,r){this.scrollDist+=t*e,this.material.uniforms.uTime.value+=e,this.material.uniforms.uScroll.value=this.scrollDist,this.material.uniforms.uCamPos.value.copy(n),this.material.uniforms.uPigPos.value.copy(r)}renderReflection(e,t,n,r,i){if(!this.planarEnabled||!this.reflectCam||this.material.uniforms.uWetness.value<.12){this.material.uniforms.uHasReflection.value=0;return}if(this.ensureRenderTarget(r,i),!this.reflectRT)return;let a=this.reflectCam;a.fov=n.fov,a.aspect=n.aspect,a.near=n.near,a.far=n.far,a.updateProjectionMatrix(),n.getWorldDirection(this.tmpDir),this.tmpTarget.copy(n.position).addScaledVector(this.tmpDir,20),a.position.set(n.position.x,-n.position.y,n.position.z),a.up.set(0,1,0),a.lookAt(this.tmpTarget.x,-this.tmpTarget.y,this.tmpTarget.z),a.updateMatrixWorld(!0),this.textureMatrix.copy(to),this.textureMatrix.multiply(a.projectionMatrix),this.textureMatrix.multiply(a.matrixWorldInverse);let o=this.mesh.visible,s=e.getRenderTarget(),c=e.clippingPlanes,l=e.shadowMap.autoUpdate;this.mesh.visible=!1,e.clippingPlanes=[this.clipPlane],e.shadowMap.autoUpdate=!1,e.setRenderTarget(this.reflectRT),e.clear(),e.render(t,a),e.setRenderTarget(s),e.clippingPlanes=c,e.shadowMap.autoUpdate=l,this.mesh.visible=o,this.material.uniforms.uHasReflection.value=1}};function y(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function ro(e,t=1,n=1){let r=new g(e);return r.colorSpace=nt,r.minFilter=p,r.magFilter=se,r.generateMipmaps=!0,r.anisotropy=4,(t!==1||n!==1)&&(r.wrapS=s,r.wrapT=s,r.repeat.set(t,n)),r.needsUpdate=!0,r}function io(e=`#e3a620`,t=`#18181a`){let[n,r]=y(256,64);r.fillStyle=e,r.fillRect(0,0,n.width,n.height),r.fillStyle=t;for(let e=-64;e<n.width+64;e+=64)r.beginPath(),r.moveTo(e,0),r.lineTo(e+32,0),r.lineTo(e+32-32,n.height),r.lineTo(e-32,n.height),r.closePath(),r.fill();return ro(n,2,1)}function ao(e,t=`#ece9df`){let[n,r]=y(256,80);return r.fillStyle=t,r.fillRect(0,0,n.width,n.height),r.strokeStyle=`#1d2228`,r.lineWidth=6,r.strokeRect(4,4,n.width-8,n.height-8),r.fillStyle=`#162030`,r.font=`900 42px "Inter", monospace`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,n.width/2,n.height/2+2),ro(n)}var oo=class{postsGroup=new b;lampGroups=[];gantryGroups=[];bridgeGroups=[];billboardGroups=[];sortedLampScratch=[];lampResults=[];comicVergeMats=[];comicHillNearMats=[];comicHillFarMats=[];townLightsGroup=new b;concreteMat;bridgeConcreteMat;totalLampSpan=336;constructor(e,t){let n=new f({map:t.diff,normalMap:t.nor,roughnessMap:t.rough,color:8028296,roughness:.92,metalness:.04}),r=new f({map:t.diff,normalMap:t.nor,roughnessMap:t.rough,color:5527904,roughness:.88,metalness:.06});this.concreteMat=n,this.bridgeConcreteMat=r;let i=new f({color:5857900,roughness:.42,metalness:.78}),a=new f({color:2238512,roughness:.52,metalness:.68}),s=new f({color:592912,roughness:.96,metalness:.02}),c=new f({color:0xffe4ad,emissive:0xffa638,emissiveIntensity:3.1,roughness:.12}),l=new f({color:0xff4433,emissive:0xff3322,emissiveIntensity:2}),u=new X;u.moveTo(-.36,0),u.lineTo(.36,0),u.lineTo(.32,.24),u.lineTo(.16,.54),u.lineTo(.11,.96),u.lineTo(-.11,.96),u.lineTo(-.16,.54),u.lineTo(-.32,.24),u.closePath();let d=new S(u,{depth:460,bevelEnabled:!1});d.translate(0,0,-230);for(let t of[-1,1]){let r=new o(new N(160,.4,520),s);r.position.set(t*89.5,-.22,0),e.add(r);let a=oa(r,{outline:!1,halftoneBoost:.75,specIntensity:.02});a&&this.comicVergeMats.push(a);let c=new o(d,n);c.position.set(t*9.18,0,0),c.receiveShadow=!0,e.add(c),oa(c,{outline:!0,outlineThickness:.026,outlineMaxThickness:.075});let l=new o(new N(.14,.26,460),i);l.position.set(t*8.82,.72,0),e.add(l),oa(l,{outline:!0,outlineThickness:.02,outlineMaxThickness:.06})}let p=new N(.11,.92,.11),m=new N(.07,.13,.05);for(let e=0;e<42;e++){let t=140-e*8;for(let e of[-1,1]){let n=new o(p,a);n.position.set(e*8.75,.46,t);let r=new o(m,e===1?c:l);r.position.set(-e*.06,.3,.03),n.add(r),this.postsGroup.add(n)}}e.add(this.postsGroup),F(this.postsGroup,{outline:!0,outlineThickness:.018,outlineMaxThickness:.05});let h=new I(.085,.135,8.8,8),P=new N(2.7,.1,.11),_=new N(.76,.13,.34),v=new N(.58,.06,.24);for(let t=0;t<12;t++){let n=new b;n.position.z=54-t*28;for(let e of[-1,1]){let t=new o(h,a);t.position.set(e*9.55,4.4,0);let r=new o(P,i);r.position.set(e*8.28,8.75,0);let s=new o(_,a);s.position.set(e*7.1,8.68,0);let l=new o(v,c);l.position.set(e*7.1,8.59,0),n.add(t,r,s,l)}this.lampGroups.push(n),this.sortedLampScratch.push(n),e.add(n),F(n,{outline:!0,outlineThickness:.022,outlineMaxThickness:.065})}let x=function(e,t,n){let[r,i]=y(1024,340),a=i.createLinearGradient(0,0,0,r.height);a.addColorStop(0,`#096342`),a.addColorStop(.55,`#075236`),a.addColorStop(1,`#043c27`),i.fillStyle=a,i.fillRect(0,0,r.width,r.height);for(let e=0;e<42;e++){let t=(e*29+11)%r.width,n=4+e%7*3,a=i.createLinearGradient(0,0,0,r.height);a.addColorStop(0,`rgba(0,0,0,0.16)`),a.addColorStop(.5,`rgba(0,0,0,0.03)`),a.addColorStop(1,`rgba(0,0,0,0.12)`),i.fillStyle=a,i.fillRect(t,0,n,r.height)}i.fillStyle=`rgba(255,255,255,0.035)`;for(let e=0;e<720;e++)i.fillRect(e*197%r.width,e*89%r.height,2,2);return i.strokeStyle=`#ecebe0`,i.lineWidth=13,i.beginPath(),i.roundRect(16,16,r.width-32,r.height-32,22),i.stroke(),i.fillStyle=`#e8b326`,i.beginPath(),i.roundRect(r.width-285,36,240,56,10),i.fill(),i.fillStyle=`#141414`,i.font=`900 30px "Inter", "Arial Black", sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(n,r.width-165,65),i.fillStyle=`#f7f6ee`,i.shadowColor=`rgba(0,0,0,0.48)`,i.shadowBlur=10,i.shadowOffsetY=4,i.font=`900 120px "Inter", "Arial Black", sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(e,r.width*.5,166),i.shadowBlur=6,i.fillStyle=`#f5d061`,i.font=`800 44px "Inter", "Arial", sans-serif`,i.fillText(t,r.width*.5,266),ro(r)}(`I-95 NORTH`,`WATCH FOR LIVESTOCK ↑`,`EXIT 52`),V=new f({map:x,emissiveMap:x,emissive:0xffffff,emissiveIntensity:.32,roughness:.44});for(let t=0;t<3;t++){let n=new b;n.position.z=-58-t*96;for(let e of[-1,1]){let t=new o(new N(.62,8.6,.62),a);t.position.set(e*9.8,4.3,0),n.add(t)}let r=new o(new N(20.4,.28,.45),i);r.position.set(0,7.6,0);let s=new o(new N(20.4,.28,.45),i);s.position.set(0,8.6,0),n.add(r,s);let l=new o(new N(7.2,2.35,.18),a);l.position.set(0,8.15,.24);let u=new o(new B(7,2.2),V);u.position.set(0,8.15,.35),n.add(l,u);for(let e of[-4.8,-1.6,1.6,4.8]){let t=new o(new N(.32,.12,.08),c);t.position.set(e,7.42,.22),n.add(t)}this.gantryGroups.push(n),e.add(n),F(n,{outline:!0,outlineThickness:.028,outlineMaxThickness:.085})}for(let t=0;t<2;t++){let i=new b;i.position.z=-96-t*144;let a=new o(new N(52,1.8,9.5),r);a.position.set(0,9.8,0);let s=new o(new N(52,.85,.42),n);s.position.set(0,11,4.65);let l=s.clone();l.position.z=-4.65,i.add(a,s,l);for(let e of[-1,1]){let t=new o(new N(3.2,10.2,10.2),r);t.position.set(e*11.8,4.9,0),i.add(t)}for(let e of[-4.8,0,4.8]){let t=new o(new N(1.4,.12,.4),c);t.position.set(e,8.86,0),i.add(t)}this.bridgeGroups.push(i),e.add(i),F(i,{outline:!0,outlineThickness:.03,outlineMaxThickness:.095})}nr.forEach((t,n)=>{let r=n%2==0?1:-1,i=new b;i.position.set(r*15,0,-28-n*72);let s=new o(new I(.18,.22,6.2,8),a);s.position.set(-2.2,3.1,0);let c=new o(new I(.18,.22,6.2,8),a);c.position.set(2.2,3.1,0);let l=function(e,t,n,r){let[i,a]=y(768,320),o=a.createLinearGradient(0,0,i.width,i.height);return o.addColorStop(0,r),o.addColorStop(1,`#090c12`),a.fillStyle=o,a.fillRect(0,0,i.width,i.height),a.fillStyle=n,a.globalAlpha=.12,a.beginPath(),a.moveTo(0,i.height),a.lineTo(i.width*.42,0),a.lineTo(i.width*.62,0),a.lineTo(i.width*.2,i.height),a.closePath(),a.fill(),a.globalAlpha=1,a.strokeStyle=n,a.lineWidth=11,a.strokeRect(10,10,i.width-20,i.height-20),a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=`#f5f4ec`,a.font=`900 84px "Inter", "Arial Black", sans-serif`,a.fillText(e,i.width/2,118),a.fillStyle=n,a.font=`900 58px "Inter", "Arial Black", sans-serif`,a.fillText(t,i.width/2,224),ro(i)}(t.line1,t.line2,t.accent,t.bg),u=new f({map:l,emissiveMap:l,emissive:0xffffff,emissiveIntensity:.78,roughness:.38}),d=new o(new N(7.6,3.2,.3),a);d.position.set(0,6.4,0);let p=new o(new B(7.35,3),u);p.position.set(0,6.4,.18),i.rotation.y=r===1?-.22:.22,i.add(s,c,d,p),this.billboardGroups.push(i),e.add(i),F(i,{outline:!0,outlineThickness:.026,outlineMaxThickness:.085})});let W=(e,t,n,r,i,a)=>{let s=new X;s.moveTo(0,-1);for(let e=0;e<=64;e++){let t=e/64,a=t*n,o=Math.sin(t*Math.PI*6+i)*.32+Math.sin(t*Math.PI*15+i*1.7)*.18+Math.sin(t*Math.PI*33+i*2.9)*.1+Math.cos(t*Math.PI*4+i*.5)*.25,c=Math.max(1.8,r*(.58+o*.45));s.lineTo(a,c)}s.lineTo(n,-1),s.closePath();let c=new S(s,{depth:2.2,bevelEnabled:!1});c.rotateY(Math.PI/2);let l=new f({color:a,roughness:.98,metalness:0}),u=new o(c,l);return u.position.set(t,0,e+n*.5),u};for(let t of[-1,1]){let n=W(0,t*27,460,12.5,t===1?1.3:4.2,922392);e.add(n);let r=oa(n,{outline:!0,outlineThickness:.08,outlineMaxThickness:.25,outlineFadeDist:280,halftoneBoost:.55,specIntensity:0});r&&this.comicHillNearMats.push(r);let i=W(0,t*55,480,26,t===1?2.7:5.9,1251618);e.add(i);let a=oa(i,{outline:!1,halftoneBoost:.35,specIntensity:0});a&&this.comicHillFarMats.push(a)}let Y=new f({color:0xffd596,emissive:0xffad42,emissiveIntensity:2.2}),E=new f({color:0xd0e6ff,emissive:9419519,emissiveIntensity:1.8}),D=new N(.45,.32,.45);for(let e=0;e<64;e++){let t=(e%2==0?-1:1)*(33+e*19%34),n=2+e*13%14*.65,r=180-e*29%360,i=new o(D,e%4==0?E:Y);i.position.set(t,n,r),this.townLightsGroup.add(i)}e.add(this.townLightsGroup)}setConcretePbr(e){for(let t of[this.concreteMat,this.bridgeConcreteMat])t.map=e.diff,t.normalMap=e.nor,t.roughnessMap=e.rough,t.needsUpdate=!0}applyWeather(e,t){this.townLightsGroup.visible=t!==`sunny`;for(let t of this.comicVergeMats)t.uniforms.uBaseColor.value.setHex(e.vergeColor);for(let t of this.comicHillNearMats)t.uniforms.uBaseColor.value.setHex(e.hillNearColor);for(let t of this.comicHillFarMats)t.uniforms.uBaseColor.value.setHex(e.hillFarColor)}update(e,t){let n=t*e;for(this.postsGroup.position.z+=n;this.postsGroup.position.z>=8;)this.postsGroup.position.z-=8;for(;this.postsGroup.position.z<-8;)this.postsGroup.position.z+=8;for(let e of this.lampGroups)e.position.z+=n,e.position.z>64?e.position.z-=this.totalLampSpan:e.position.z<64-this.totalLampSpan&&(e.position.z+=this.totalLampSpan);let r=96*this.gantryGroups.length;for(let e of this.gantryGroups)e.position.z+=n,e.position.z>32?e.position.z-=r:e.position.z<32-r&&(e.position.z+=r);for(let e of this.bridgeGroups)e.position.z+=n,e.position.z>42?e.position.z-=288:e.position.z<-246&&(e.position.z+=288);let i=72*this.billboardGroups.length;for(let e of this.billboardGroups)e.position.z+=n,e.position.z>34?e.position.z-=i:e.position.z<34-i&&(e.position.z+=i)}getNearestStreetlights(e){this.sortedLampScratch.sort((e,t)=>Math.abs(e.position.z+18)-Math.abs(t.position.z+18)),this.lampResults.length=0;for(let t=0;t<Math.min(e,this.sortedLampScratch.length);t++){let n=this.sortedLampScratch[t].position.z;if(n<20&&n>-110&&(this.lampResults.push({x:-7.1,y:8.5,z:n}),this.lampResults.length>=e||(this.lampResults.push({x:7.1,y:8.5,z:n}),this.lampResults.length>=e)))break}return this.lampResults}},so=class{mesh;material;comicMesh;comicMaterial;sunDir=new O(-.35,.14,-1).normalize();pmrem;envCache=new Map;cloudGroup=new b;cloudLitMat;sunbeamGroup=new b;sunbeamMats=[];lightningBoltGroup=new b;lightningBoltTimer=0;style=`real`;activePreset;constructor(e,t,n){this.activePreset=n,this.pmrem=new le(t),this.pmrem.compileEquirectangularShader();let r=new ut(380,48,28);this.material=new Y({side:1,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uSunDir:{value:this.sunDir.clone()},uZenith:{value:new D(n.skyZenith)},uMidSky:{value:new D(n.skyMid)},uHorizon:{value:new D(n.skyHorizon)},uAmberGlow:{value:new D(n.skySunGlow)},uCloudCoverage:{value:n.cloudCoverage},uCloudDark:{value:new O(...n.cloudDarkColor)},uCloudLit:{value:new O(...n.cloudLitColor)},uTownHaze:{value:new O(.22,.1,.035)},uLightning:{value:0}},vertexShader:`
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
      `}),this.mesh=new o(r,this.material),this.mesh.frustumCulled=!1,e.add(this.mesh);let a=n.comic;this.comicMaterial=new Y({side:1,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uSunDir:{value:this.sunDir.clone()},uZenith:{value:new D(a.skyZenith)},uMidSky:{value:new D(a.skyMid)},uHorizon:{value:new D(a.skyHorizon)},uAmberGlow:{value:new D(a.skySunGlow)},uSunDisc:{value:new D(a.skySunDisc)},uCloudCoverage:{value:a.cloudCoverage},uCloudDark:{value:new D(...a.cloudDarkColor)},uCloudLit:{value:new D(...a.cloudLitColor)},uLightning:{value:0},uStripedSun:{value:1},uShowSun:{value:1}},vertexShader:`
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
      `}),this.comicMesh=new o(r,this.comicMaterial),this.comicMesh.frustumCulled=!1,this.comicMesh.visible=!1,e.add(this.comicMesh),this.cloudLitMat=ai({color:0xffffff,fog:!1,rimBoost:.9,specIntensity:.08,halftoneBoost:.65,shadowOffset:.14});let s=new i(1,1),c=(e,t)=>{let n=new b;return[[0,0,0,5.2],[-4.2,-.9,.4,3.8],[4.5,-.7,-.3,4.1],[-1.8,2.2,.2,3.4],[2,1.7,-.2,3.2]].forEach(([e,r,i,a],c)=>{let l=new o(s,this.cloudLitMat);l.position.set(e+Math.sin(t+c)*.6,r,i),l.scale.set(a*1.15,a*.72,a*.8),n.add(l)}),n.scale.setScalar(e),n};[[-55,36,-155,3.2],[48,32,-165,3],[-10,44,-195,3.8],[-82,24,-125,2.4],[76,27,-210,3.6],[-28,28,125,2.8],[24,32,150,3.1],[-6,36,178,3.4],[42,24,105,2.2]].forEach(([e,t,n,r],i)=>{let a=c(r,i*2.1);a.position.set(e,t,n),this.cloudGroup.add(a)}),this.cloudGroup.visible=!1,e.add(this.cloudGroup);let u=new B(14,140);for(let e=0;e<4;e++){let t=new l({color:0xfff8c4,transparent:!0,opacity:.14,blending:2,side:2,depthWrite:!1,fog:!1}),n=new o(u,t);n.position.set(-48+e*32,42,-125-e%2*35),n.rotation.z=-.48,this.sunbeamMats.push(t),this.sunbeamGroup.add(n)}this.sunbeamGroup.visible=!1,e.add(this.sunbeamGroup);let d=new l({color:0xffe938,side:2,fog:!1}),f=new l({color:0xffffff,side:2,fog:!1}),p=(e,t,n)=>{let r=new b,i=e=>{let t=new X,n=[[2,48],[-3.8,28],[1.8,25],[-4.8,6],[.4,3],[-6.2,-16]];t.moveTo(n[0][0]-e,n[0][1]);for(let r=1;r<n.length;r++)t.lineTo(n[r][0]-e*(1-r*.12),n[r][1]);for(let r=n.length-1;r>=0;r--)t.lineTo(n[r][0]+e*(1-r*.12),n[r][1]);return t.closePath(),t},a=new o(new E(i(2.1)),d),s=new o(new E(i(.8)),f);return s.position.z=.2,r.add(a,s),r.position.set(e,6,t),r.scale.setScalar(n),r};this.lightningBoltGroup.add(p(-32,-120,1.25)),this.lightningBoltGroup.add(p(36,-145,1.1)),this.lightningBoltGroup.add(p(6,-180,1.45)),this.lightningBoltGroup.visible=!1,e.add(this.lightningBoltGroup),this.applyWeather(e,n,`real`)}applyWeather(e,t,n=this.style){this.activePreset=t,this.style=n;let r=n===`comic`;this.sunDir.set(...t.sunDir).normalize(),this.material.uniforms.uSunDir.value.copy(this.sunDir),this.material.uniforms.uZenith.value.setHex(t.skyZenith),this.material.uniforms.uMidSky.value.setHex(t.skyMid),this.material.uniforms.uHorizon.value.setHex(t.skyHorizon),this.material.uniforms.uAmberGlow.value.setHex(t.skySunGlow),this.material.uniforms.uCloudCoverage.value=t.cloudCoverage,this.material.uniforms.uCloudDark.value.set(...t.cloudDarkColor),this.material.uniforms.uCloudLit.value.set(...t.cloudLitColor),this.material.uniforms.uLightning.value=0,t.id===`sunny`?this.material.uniforms.uTownHaze.value.set(.08,.1,.12):t.id===`storm`?this.material.uniforms.uTownHaze.value.set(.16,.085,.032):t.id===`fog`?this.material.uniforms.uTownHaze.value.set(.24,.19,.12):this.material.uniforms.uTownHaze.value.set(.24,.11,.038);let i=t.comic;if(this.comicMaterial.uniforms.uSunDir.value.copy(this.sunDir),this.comicMaterial.uniforms.uZenith.value.setHex(i.skyZenith),this.comicMaterial.uniforms.uMidSky.value.setHex(i.skyMid),this.comicMaterial.uniforms.uHorizon.value.setHex(i.skyHorizon),this.comicMaterial.uniforms.uAmberGlow.value.setHex(i.skySunGlow),this.comicMaterial.uniforms.uSunDisc.value.setHex(i.skySunDisc),this.comicMaterial.uniforms.uCloudCoverage.value=i.cloudCoverage,this.comicMaterial.uniforms.uCloudDark.value.setRGB(...i.cloudDarkColor),this.comicMaterial.uniforms.uCloudLit.value.setRGB(...i.cloudLitColor),this.comicMaterial.uniforms.uLightning.value=0,this.comicMaterial.uniforms.uStripedSun.value=+(t.id===`twilight`),this.comicMaterial.uniforms.uShowSun.value=t.id===`storm`?0:1,this.cloudLitMat.uniforms.uBaseColor.value.setHex(i.cloudHex),this.mesh.visible=!r,this.comicMesh.visible=r,this.cloudGroup.visible=r,this.sunbeamGroup.visible=r&&i.hasSunbeams,this.lightningBoltGroup.visible=!1,r){e.environment=null;return}let a=this.envCache.get(t.id);if(!a){let e=new u,n=new ut(12,24,16),r=new o(n,this.material);e.add(r),a=this.pmrem.fromScene(e,.03),this.envCache.set(t.id,a),n.dispose()}e.environment=a.texture,e.environmentIntensity=t.envIntensity}setStyle(e,t){this.applyWeather(e,this.activePreset,t)}setLightning(e){this.material.uniforms.uLightning.value=e,this.comicMaterial.uniforms.uLightning.value=e,this.style===`comic`&&e>.25?(this.lightningBoltGroup.visible=!0,this.lightningBoltTimer=.14):(this.lightningBoltTimer<=0||this.style!==`comic`)&&(this.lightningBoltGroup.visible=!1)}update(e,t){let n=this.material.uniforms.uTime.value+=e;this.comicMaterial.uniforms.uTime.value=n,this.mesh.position.set(t.x,0,t.z),this.comicMesh.position.set(t.x,0,t.z),this.cloudGroup.position.x=Math.sin(n*.06)*6,this.lightningBoltTimer>0&&(this.lightningBoltTimer-=e,this.lightningBoltTimer<=0&&(this.lightningBoltGroup.visible=!1)),this.sunbeamGroup.visible&&this.sunbeamMats.forEach((e,t)=>{e.opacity=.11+Math.sin(n*1.4+t*1.7)*.04})}},H=(()=>{let e=new f({color:2237996,roughness:.56,metalness:.62}),t=new f({color:9278878,roughness:.36,metalness:.78}),n=new f({color:1579551,roughness:.88,metalness:.06}),r=new f({color:0xff5a1f,roughness:.52}),i=new f({color:0xfff5dc,emissive:0xffe8be,emissiveIntensity:2.5,roughness:.1}),a=new f({color:0xff3b2f,emissive:0xff281a,emissiveIntensity:2.8,roughness:.15}),o=new f({color:0xffa620,emissive:0xff9100,emissiveIntensity:2.4,roughness:.15}),s=new j({map:function(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`rgba(255,248,232,1.0)`),n.addColorStop(.18,`rgba(255,228,175,0.72)`),n.addColorStop(.45,`rgba(255,198,125,0.20)`),n.addColorStop(1,`rgba(255,180,95,0.0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new g(e);return r.needsUpdate=!0,r}(),color:0xffe4b8,transparent:!0,opacity:.62,blending:2,depthWrite:!1}),c=new l({map:function(){let[e,t]=y(128,128),n=t.createRadialGradient(64,64,14,64,64,64);n.addColorStop(0,`rgba(0,0,0,0.82)`),n.addColorStop(.55,`rgba(0,0,0,0.52)`),n.addColorStop(.85,`rgba(0,0,0,0.14)`),n.addColorStop(1,`rgba(0,0,0,0.0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new g(e);return r.needsUpdate=!0,r}(),transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),u=new f({map:io(),roughness:.52}),d=function(){let[e,t]=y(512,96);t.fillStyle=`#15120f`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#f5b629`;for(let n=0;n<3;n++){let r=26+n*24;t.fillRect(r,12,10,e.height-24),t.fillRect(e.width-r-10,12,10,e.height-24)}return t.fillStyle=`#ffd15c`,t.font=`900 50px "Inter", "Arial Black", sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`↓ SLIDE ↓`,e.width/2,e.height/2+2),ro(e)}(),p=new f({map:d,emissiveMap:d,emissive:0xffbe33,emissiveIntensity:1.5,roughness:.35}),m=new f({map:function(){let[e,t]=y(256,256);t.fillStyle=`#65442d`,t.fillRect(0,0,256,256);for(let e=0;e<256;e+=2){let n=Math.sin(e*.17)*14+Math.cos(e*.43)*6+e*37%13-6;t.fillStyle=`rgb(${Math.round(104+n)}, ${Math.round(70+n*.68)}, ${Math.round(45+n*.5)})`,t.fillRect(0,e,256,2)}for(let e=0;e<6;e++){let n=(e*53+20)%230,r=(e*71+15)%230;t.fillStyle=`rgba(32,18,10,0.28)`,t.beginPath(),t.ellipse(n,r,14,5,.1,0,Math.PI*2),t.fill()}return ro(e,1,1)}(),roughness:.84}),h=new f({map:function(){let[e,t]=y(512,128);t.fillStyle=`#734c30`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#573720`;for(let n=0;n<e.height;n+=16)t.fillRect(0,n,e.width,3);return t.fillStyle=`#f4ead2`,t.globalAlpha=.88,t.font=`900 42px "Inter", "Arial Black", sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`OINK EXPRESS · 140 KG`,e.width/2,e.height/2+2),ro(e)}(),roughness:.72}),P=new f({map:ao(`OINK 140`),roughness:.45}),_=new f({color:9343640,roughness:.9}),v=new X;v.moveTo(-.34,0),v.lineTo(.34,0),v.lineTo(.28,.28),v.lineTo(.14,.72),v.lineTo(.11,1.02),v.lineTo(-.11,1.02),v.lineTo(-.14,.72),v.lineTo(-.28,.28),v.closePath();let b=new S(v,{depth:2.35,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:2});b.translate(0,0,-1.175),b.rotateY(Math.PI/2);let x=new B(1,1);x.rotateX(-Math.PI/2);let V=new N(1,1,1),W=new B(1,1),Y=new I(1,1,1,10),E=new I(.48,.48,.34,14);return E.rotateZ(Math.PI/2),{darkMetal:e,alumMetal:t,tireMat:n,coneMat:r,headlightMat:i,taillightMat:a,amberMat:o,beamMat:s,shadowMat:c,hazardMat:u,slideBannerMat:p,woodMat:m,stencilMat:h,heroPlateMat:P,concreteMat:_,hurdleGeo:b,shadowGeo:x,unitBox:V,unitPlane:W,unitCyl:Y,wheelGeo:E,coneGeo:new I(.05,.22,.68,10)}})(),co=[2374485,7020585,2501169,0xa2aab2,1916726,6047282],lo=[0xd4d8dc,2767694,5397090,0xa2a9b0],U={pig:null,semi:null,sedan:null,suv:null,van:null};function uo(e){let t=Math.min(.62,e*6.2);H.beamMat.opacity=t,H.beamMat.visible=t>.01}function es(e,t,n){let r=new o(H.shadowGeo,H.shadowMat);r.position.set(0,.02,0),r.scale.set(t,1,n),e.add(r)}function ts(e,t,n,r,i){let a=new ne(H.beamMat);a.position.set(t,n,r+.14);let o=i*1.38;a.scale.set(o*1.25,o*.78,1),e.add(a)}function ns(e,t,n=!0){let r=new b,i=e.scene.clone(!0),a=[],o=t===null?null:new D(t);i.traverse(e=>{let t=e.name.toLowerCase();if(t.includes(`wheel`)&&!t.includes(`mesh`)&&!t.includes(`steering`)&&a.push(e),e.isMesh){e.castShadow=!0,e.receiveShadow=!0;let t=(Array.isArray(e.material)?e.material:[e.material]).map(e=>{let t=e.clone(),r=(t.name||``).toLowerCase();return o&&r.includes(`paint`)&&(t.color.copy(o),t.roughness=.34,t.metalness=Math.max(t.metalness,.3),`clearcoat`in t&&(t.clearcoat=.65,t.clearcoatRoughness=.14)),r.includes(`glass`)&&!r.includes(`mirror`)&&(t.roughness=.08,t.metalness=.22),n&&(r.includes(`light_front`)||r===`lamp`?(t.emissive=new D(0xffe8b8),t.emissiveIntensity=3.2):r.includes(`lamp_red`)||r.includes(`light_rear`)||r===`red`?(t.emissive=new D(0xff2818),t.emissiveIntensity=2.8):(r.includes(`amber`)||r.includes(`beacon`))&&(t.emissive=new D(0xff9b18),t.emissiveIntensity=2.6)),t});e.material=Array.isArray(e.material)?t:t[0]}});let s=new re().setFromObject(i),c=new O,l=new O;return s.getCenter(c),s.getSize(l),i.position.set(-c.x,-s.min.y,-c.z),r.add(i),{root:r,size:l,wheels:a}}var rs=class{root=new b;bodyGroup=new b;tailgatePivot=new b;wheels=[];latchSparkAnchor=new b;herdMixers=[];constructor(){if(this.root.add(this.bodyGroup),es(this.root,3.6,11.4),U.semi){let{root:e,size:t,wheels:n}=ns(U.semi,7020580,!0);e.scale.set(.95,.96,.56),e.rotation.y=Math.PI,e.position.set(0,0,-2.55),this.bodyGroup.add(e),this.wheels.push(...n)}let e=2.1750000000000003,t=1.26,n=(e,t,n,r,i,a,s)=>{let c=new o(H.unitBox,e);c.position.set(t,n,r),c.scale.set(i,a,s),c.castShadow=!0,c.receiveShadow=!0,this.bodyGroup.add(c)};n(H.darkMetal,0,1.06,e,t*2,.24,5.55),n(H.woodMat,0,1.2,e,t*1.96,.08,5.47),n(H.hazardMat,0,.58,5.01,t*2.02,.2,.12);let r=new o(H.unitPlane,H.heroPlateMat);r.position.set(0,.58,5.08),r.scale.set(.56,.18,1),this.bodyGroup.add(r);for(let e of[-1,1]){for(let t of[3.35,4.35]){let n=new o(H.wheelGeo,H.tireMat);n.position.set(e*1.08,.48,t),this.bodyGroup.add(n),this.wheels.push(n)}let t=new o(H.unitBox,H.taillightMat);t.position.set(e*1.04,.92,5.0200000000000005),t.scale.set(.32,.14,.06),this.bodyGroup.add(t);let n=new ne(new j({map:H.beamMat.map,color:0xff2c1a,transparent:!0,opacity:.78,blending:2,depthWrite:!1}));n.position.set(e*1.04,.92,5.13),n.scale.set(.95,.72,1),this.bodyGroup.add(n);let r=new o(H.unitBox,H.amberMat);r.position.set(e*1.18,3.66,4.99),r.scale.set(.14,.1,.05),this.bodyGroup.add(r)}for(let e of[-.24,0,.24]){let t=new o(H.unitBox,H.taillightMat);t.position.set(e,3.66,5),t.scale.set(.12,.09,.05),this.bodyGroup.add(t)}for(let r of[-1,1]){let i=r*t;for(let e of[-.6,.78,2.16,3.55,4.95])n(H.alumMetal,i,2.45,e,.1,2.54,.12);for(let t of[1.46,1.92,2.48,3.04,3.5])n(r===1?H.woodMat:H.alumMetal,i,t,e,.07,.22,5.55);let a=new o(H.unitPlane,H.stencilMat);a.position.set(i+r*.05,1.92,2.575),a.scale.set(3.2,.58,1),a.rotation.y=Math.PI/2*r,this.bodyGroup.add(a)}n(H.alumMetal,0,3.7800000000000002,e,2.64,.12,5.63),n(H.alumMetal,0,2.45,-.6,t*2,2.54,.12),this.tailgatePivot.position.set(0,1.18,4.95),this.bodyGroup.add(this.tailgatePivot);for(let e of[.22,.62,1.04]){let n=new o(H.unitBox,H.woodMat);n.position.set(0,e,0),n.scale.set(t*1.92,.21,.08),this.tailgatePivot.add(n)}for(let e of[-1.14,0,1.14]){let t=new o(H.unitBox,H.darkMetal);t.position.set(e,.64,0),t.scale.set(.08,1.28,.1),this.tailgatePivot.add(t)}if(n(H.alumMetal,0,3.6,4.95,t*2,.16,.12),U.pig){let e=new re().setFromObject(U.pig.scene),t=new O;e.getSize(t);let n=U.pig.animations.find(e=>e.name.toLowerCase()===`idle`);[[-.7,3.85,.96,.22,.4],[.72,3.72,1.04,-.3,1.7],[-.12,3.12,1.08,.08,2.9],[-.74,2.15,.98,.4,4.1],[.68,2.08,.95,-.35,5.2],[.02,1.15,1.06,.14,.9]].forEach(([r,i,a,o,s])=>{let c=rt(U.pig.scene),l=.94/Math.max(t.y,.1)*a;c.scale.setScalar(l),c.rotation.y=o,c.position.set(0,-e.min.y*l,0);let u=new b;u.add(c),u.position.set(r,1.24,i),this.bodyGroup.add(u);let d=new A(c);if(n){let e=d.clipAction(n);e.setLoop(m,1/0),e.time=s*.4,e.timeScale=.85+s%3*.18,e.play()}this.herdMixers.push({mixer:d,root:u,baseY:1.24,phase:s})})}this.latchSparkAnchor.position.set(1.18,2.36,5.01),this.bodyGroup.add(this.latchSparkAnchor),F(this.bodyGroup,{outline:!0,outlineThickness:.028,outlineMaxThickness:.088,rimBoost:1.15})}update(e,t,n,r,i){this.bodyGroup.position.y=i+Math.sin(n*7.8)*.02,this.bodyGroup.rotation.z=Math.sin(n*5.2)*.007,this.tailgatePivot.rotation.x=r;let a=t/.48*e;for(let e of this.wheels)e.rotation.x-=a;for(let t=0;t<this.herdMixers.length;t++){let r=this.herdMixers[t];r.mixer.update(e),r.root.position.y=r.baseY+Math.abs(Math.sin(n*8.6+r.phase))*.035,r.root.rotation.y=Math.sin(n*1.6+r.phase)*.12}}},is=new Map;function C(e,t,n,r){var i;let a=is.get(e),s=a&&a.length>0?a.pop():(i=function(e,t){let n=new b,r=[];if(e===`sedan`&&!U.sedan&&(e=U.semi?`semi`:`barrier`),e===`van`&&!U.van&&(e=U.semi?`semi`:`barrier`),e===`sedan`&&U.sedan){let e=Math.abs(t)%3==1&&U.suv!==null,{root:i,size:a,wheels:o}=ns(e?U.suv:U.sedan,co[Math.abs(t)%co.length],!0);r.push(...o),n.add(i),es(n,a.x*1.32,a.z*1.14);let s=a.z*.5,c=e?.86:.68;for(let e of[-1,1])ts(n,e*a.x*.34,c,s-.06,1.25);return{kind:`sedan`,mesh:n,lane:0,x:0,z:0,ownSpeed:20+t%5*1.5,halfW:a.x*.49,halfLen:a.z*.49,topY:a.y,clearanceY:0,jumpable:!e,nearMissed:!1,underSlid:!1,vaulted:!1,headlightZ:s,lightColor:[1,.94,.82],lightIntensity:20,wheels:r}}if(e===`van`&&U.van){let e=lo[Math.abs(t)%lo.length],{root:i,size:a,wheels:o}=ns(U.van,e,!0);r.push(...o),n.add(i),es(n,a.x*1.32,a.z*1.12);let s=a.z*.5;for(let e of[-1,1])ts(n,e*a.x*.36,.92,s-.06,1.35);return{kind:`van`,mesh:n,lane:0,x:0,z:0,ownSpeed:16.5+t%4*1.2,halfW:a.x*.48,halfLen:a.z*.48,topY:a.y,clearanceY:0,jumpable:!1,nearMissed:!1,underSlid:!1,vaulted:!1,headlightZ:s,lightColor:[1,.86,.62],lightIntensity:24,wheels:r}}if(e===`semi`&&U.semi){let{root:e,size:i,wheels:a}=ns(U.semi,null,!0);e.scale.set(.92,.94,.58),r.push(...a),n.add(e);let s=i.x*.92,c=i.y*.94,l=i.z*.58,u=l*.5;es(n,s*1.18,l*1.05);for(let e of[-1,1])ts(n,e*.96,1.25,u-.1,1.65);let d=new o(H.unitPlane,H.slideBannerMat);d.scale.set(1.88,.34,1),d.position.set(0,.78,u+.06),n.add(d);let f=new o(H.unitBox,H.hazardMat);return f.scale.set(2.38,.12,.08),f.position.set(0,.54,u+.04),n.add(f),{kind:`semi`,mesh:n,lane:0,x:0,z:0,ownSpeed:14.5+t%3*1.2,halfW:Math.min(1.32,s*.44),halfLen:Math.min(5.8,l*.48),topY:c,clearanceY:1.18,jumpable:!1,nearMissed:!1,underSlid:!1,vaulted:!1,headlightZ:u,lightColor:[1,.8,.48],lightIntensity:34,wheels:r}}if(e===`livestock`&&U.semi){let e=new rs;return e.root.rotation.y=Math.PI,n.add(e.root),{kind:`livestock`,mesh:n,lane:0,x:0,z:0,ownSpeed:14,halfW:1.32,halfLen:5.2,topY:3.7,clearanceY:0,jumpable:!1,nearMissed:!1,underSlid:!1,vaulted:!1,headlightZ:4.8,lightColor:[1,.88,.65],lightIntensity:28,wheels:e.wheels}}if(e===`barrier`){es(n,2.9,1.3);let e=new o(H.hurdleGeo,H.concreteMat);e.castShadow=!0,e.receiveShadow=!0,n.add(e);let t=new o(H.unitBox,H.hazardMat);t.position.set(0,1.18,0),t.scale.set(2.42,.24,.14),n.add(t);for(let e of[-.92,.92]){let t=new o(H.unitCyl,H.amberMat);t.scale.set(.085,.14,.085),t.position.set(e,1.36,0),n.add(t)}return{kind:`barrier`,mesh:n,lane:0,x:0,z:0,ownSpeed:0,halfW:1.22,halfLen:.48,topY:1.32,clearanceY:0,jumpable:!0,nearMissed:!1,underSlid:!1,vaulted:!1,headlightZ:0,lightColor:[1,.65,.18],lightIntensity:11,wheels:r}}es(n,2.7,1.1);let i=new o(H.unitBox,H.hazardMat);i.position.set(0,.56,0),i.scale.set(2.2,.22,.12),n.add(i);for(let e of[-.82,0,.82]){let t=new o(H.coneGeo,H.coneMat);t.position.set(e,.34,.18),n.add(t)}return{kind:`cones`,mesh:n,lane:0,x:0,z:0,ownSpeed:0,halfW:1.12,halfLen:.42,topY:.72,clearanceY:0,jumpable:!0,nearMissed:!1,underSlid:!1,vaulted:!1,headlightZ:0,lightColor:[1,.62,.15],lightIntensity:9,wheels:r}}(e,r),F(i.mesh,{outline:!0,outlineThickness:i.kind===`semi`?.032:i.kind===`cones`?.018:.026,outlineMaxThickness:i.kind===`semi`?.095:.075,rimBoost:i.kind===`semi`?1.2:1.05}),i);return s.x=t,s.z=n,s.nearMissed=!1,s.underSlid=!1,s.vaulted=!1,s.mesh.position.set(t,0,n),s.mesh.visible=!0,s}function as(e){e.mesh.visible=!1;let t=is.get(e.kind);t||(t=[],is.set(e.kind,t)),t.push(e)}var os=[`twilight`,`storm`,`sunny`,`fog`],ss={twilight:{id:`twilight`,label:`WET TWILIGHT`,shortLabel:`TWILIGHT`,skyZenith:791330,skyMid:2304574,skyHorizon:6046008,skySunGlow:0xff8e3c,sunDir:[.08,.14,-1],cloudCoverage:.72,cloudDarkColor:[.06,.08,.13],cloudLitColor:[.36,.28,.34],roseBandStrength:.55,fogColor:856605,fogDensity:.0086,hemiSky:6124184,hemiGround:1578267,hemiIntensity:.62,keyColor:0xffa85c,keyIntensity:1.65,keyPos:[14,18,-42],rimColor:0xffcca8,rimIntensity:.72,envIntensity:.5,exposure:.86,wetness:.8,roadLightMult:1,roadBaseBrightness:1,puddleThreshold:.45,bloomStrength:.2,bloomThreshold:1.32,beamOpacity:.044,precipMode:`rain`,rainOpacity:.28,rainWindX:.22,rainSpeed:24,hasLightning:!1,splashColor:[.72,.88,1],comic:{label:`NEON TWILIGHT`,skyZenith:1709358,skyMid:4532300,skyHorizon:0x9c4666,skySunGlow:0xf0c969,skySunDisc:0xffe678,cloudCoverage:.48,cloudDarkColor:[.16,.11,.22],cloudLitColor:[.76,.42,.5],cloudHex:0xd9a8b8,toonKeyColor:0xffe8c2,toonMidTint:6049646,toonShadowTint:1840937,toonRimColor:2550002,toonRimStrength:.72,toonInkColor:1182999,dotScale:6.2,dotStrength:.42,fogColor:2826808,fogDensity:.0068,hemiSky:9403038,hemiGround:2366766,hemiIntensity:1.05,keyColor:0xffdfb0,keyIntensity:1.95,keyPos:[14,22,-40],rimColor:0xff3b9a,rimIntensity:.85,exposure:1,wetness:.88,roadLightMult:1.15,roadBaseColor:1907758,roadShadeColor:1052444,roadShoulderColor:2893885,roadDashColor:0xf2ebd9,roadCenterColor:0xe6c835,roadReflectTint:0xff2b8e,puddleThreshold:.44,hillNearColor:1974830,hillFarColor:3550535,vergeColor:2434870,bloomStrength:.13,bloomThreshold:1.38,beamOpacity:.036,rainColor:0xe6d8e3,rainOpacity:.42,rainWindX:.65,rainSpeed:24,hasSunbeams:!1,splashColor:[.35,.92,.96]}},storm:{id:`storm`,label:`TORRENTIAL STORM`,shortLabel:`STORM`,skyZenith:330002,skyMid:1054760,skyHorizon:1977406,skySunGlow:6326456,sunDir:[-.25,.22,-1],cloudCoverage:.94,cloudDarkColor:[.025,.035,.06],cloudLitColor:[.15,.21,.31],roseBandStrength:.06,fogColor:527640,fogDensity:.0112,hemiSky:3887989,hemiGround:922136,hemiIntensity:.54,keyColor:9483488,keyIntensity:1.25,keyPos:[-16,22,-36],rimColor:7379148,rimIntensity:.72,envIntensity:.44,exposure:.94,wetness:.98,roadLightMult:1.35,roadBaseBrightness:.86,puddleThreshold:.3,bloomStrength:.26,bloomThreshold:1.18,beamOpacity:.068,precipMode:`rain`,rainOpacity:.46,rainWindX:2.35,rainSpeed:31,hasLightning:!0,splashColor:[.76,.9,1],comic:{label:`ELECTRIC STORM`,skyZenith:1187115,skyMid:2374477,skyHorizon:5208202,skySunGlow:0xeef24b,skySunDisc:5436159,cloudCoverage:.78,cloudDarkColor:[.09,.13,.21],cloudLitColor:[.3,.46,.56],cloudHex:6455444,toonKeyColor:0xcbe8eb,toonMidTint:3886435,toonShadowTint:1054244,toonRimColor:0xff268e,toonRimStrength:.78,toonInkColor:724500,dotScale:6.2,dotStrength:.44,fogColor:1977405,fogDensity:.0086,hemiSky:6852259,hemiGround:1579814,hemiIntensity:1,keyColor:0xc7e6ed,keyIntensity:1.75,keyPos:[-16,26,-34],rimColor:2418421,rimIntensity:.92,exposure:1,wetness:.96,roadLightMult:1.38,roadBaseColor:1449259,roadShadeColor:724762,roadShoulderColor:2370107,roadDashColor:0xeaf2f0,roadCenterColor:0xe8da38,roadReflectTint:2808299,puddleThreshold:.34,hillNearColor:1318182,hillFarColor:2371646,vergeColor:1515561,bloomStrength:.12,bloomThreshold:1.42,beamOpacity:.028,rainColor:0xd8eaed,rainOpacity:.72,rainWindX:5.2,rainSpeed:34,hasSunbeams:!1,splashColor:[.95,.32,.65]}},sunny:{id:`sunny`,label:`BLAZING SUNNY`,shortLabel:`SUNNY`,skyZenith:1861048,skyMid:5216998,skyHorizon:0xcbe4f7,skySunGlow:0xfff0b8,sunDir:[.42,.56,-.71],cloudCoverage:.34,cloudDarkColor:[.76,.82,.88],cloudLitColor:[1,.99,.96],roseBandStrength:0,fogColor:0xb7d4ea,fogDensity:.0044,hemiSky:0x9cd2ff,hemiGround:8153170,hemiIntensity:1.25,keyColor:0xfff4d6,keyIntensity:3.1,keyPos:[26,36,-28],rimColor:0xdff0ff,rimIntensity:.72,envIntensity:.88,exposure:.94,wetness:.05,roadLightMult:.28,roadBaseBrightness:2.15,puddleThreshold:.92,bloomStrength:.12,bloomThreshold:1.65,beamOpacity:0,precipMode:`dust`,rainOpacity:.28,rainWindX:.65,rainSpeed:3.2,hasLightning:!1,splashColor:[.92,.82,.66],comic:{label:`ANIME SUNNY`,skyZenith:35030,skyMid:2015989,skyHorizon:0xaef3ff,skySunGlow:0xfff5a8,skySunDisc:0xfff578,cloudCoverage:.34,cloudDarkColor:[.58,.78,.96],cloudLitColor:[1,.99,.94],cloudHex:0xffffff,toonKeyColor:0xfff6cf,toonMidTint:5023462,toonShadowTint:2514078,toonRimColor:0xfff28a,toonRimStrength:.65,toonInkColor:1250859,dotScale:6.2,dotStrength:.34,fogColor:9168127,fogDensity:.0042,hemiSky:0xa8e8ff,hemiGround:8022108,hemiIntensity:1.35,keyColor:0xfff4c4,keyIntensity:2.8,keyPos:[26,36,-24],rimColor:0xfff6b0,rimIntensity:.9,exposure:1,wetness:.06,roadLightMult:.35,roadBaseColor:4409958,roadShadeColor:2962253,roadShoulderColor:6055042,roadDashColor:0xffffff,roadCenterColor:0xffc824,roadReflectTint:0xa8ecff,puddleThreshold:.92,hillNearColor:2729579,hillFarColor:4440032,vergeColor:5819480,bloomStrength:.08,bloomThreshold:1.42,beamOpacity:0,rainColor:0xfff3a8,rainOpacity:.45,rainWindX:.75,rainSpeed:3.6,hasSunbeams:!0,splashColor:[1,.94,.76]}},fog:{id:`fog`,label:`FOGGY DAWN`,shortLabel:`FOG`,skyZenith:3885400,skyMid:7307148,skyHorizon:0xb6bec2,skySunGlow:0xf0d2a8,sunDir:[.12,.16,-1],cloudCoverage:.88,cloudDarkColor:[.36,.4,.44],cloudLitColor:[.72,.74,.72],roseBandStrength:.12,fogColor:9279388,fogDensity:.0245,hemiSky:0xc2cdd1,hemiGround:4541005,hemiIntensity:1.28,keyColor:0xffdfc0,keyIntensity:1.45,keyPos:[10,16,-45],rimColor:0xcad6d8,rimIntensity:.8,envIntensity:.65,exposure:1,wetness:.36,roadLightMult:.92,roadBaseBrightness:1.35,puddleThreshold:.62,bloomStrength:.24,bloomThreshold:1.15,beamOpacity:.068,precipMode:`mist`,rainOpacity:.16,rainWindX:.45,rainSpeed:5.5,hasLightning:!1,splashColor:[.84,.89,.92],comic:{label:`PASTEL MIST`,skyZenith:7252152,skyMid:0xb1a4d9,skyHorizon:0xf2d9eb,skySunGlow:0xffcf88,skySunDisc:0xffe09c,cloudCoverage:.58,cloudDarkColor:[.64,.58,.78],cloudLitColor:[.98,.9,.96],cloudHex:0xf5e8f8,toonKeyColor:0xffe8c2,toonMidTint:9274042,toonShadowTint:4999288,toonRimColor:0xffba52,toonRimStrength:.85,toonInkColor:2498624,dotScale:6.2,dotStrength:.36,fogColor:0xc2b8df,fogDensity:.0175,hemiSky:0xdad0f2,hemiGround:6052738,hemiIntensity:1.3,keyColor:0xffd79e,keyIntensity:1.5,keyPos:[10,18,-42],rimColor:0xffc05e,rimIntensity:1,exposure:1,wetness:.42,roadLightMult:1.05,roadBaseColor:4869232,roadShadeColor:3487575,roadShoulderColor:6579340,roadDashColor:0xf7f2ff,roadCenterColor:0xffb83d,roadReflectTint:0xffca7a,puddleThreshold:.58,hillNearColor:7769264,hillFarColor:0xa29cc9,vergeColor:6919321,bloomStrength:.14,bloomThreshold:1.36,beamOpacity:.072,rainColor:0xf5ecff,rainOpacity:.38,rainWindX:.55,rainSpeed:4.8,hasSunbeams:!1,splashColor:[.92,.86,1]}}},cs=document.getElementById(`app`),ls=document.getElementById(`title-overlay`),us=document.getElementById(`btn-start`),ds=document.getElementById(`btn-retry`),ec=document.getElementById(`btn-share`),tc=document.getElementById(`btn-go-title`),nc=document.getElementById(`btn-top-action`),rc=document.getElementById(`btn-drawer-close`),ic=document.getElementById(`ico-gear`),ac=document.getElementById(`ico-pause`),oc=document.getElementById(`pause-overlay`),sc=document.getElementById(`drawer-tag`),cc=document.getElementById(`pause-stats`),lc=document.getElementById(`pause-run-actions`),uc=document.getElementById(`btn-resume`),dc=document.getElementById(`btn-pause-restart`),el=document.getElementById(`btn-pause-title`),tl=document.getElementById(`p-wx`),nl=document.getElementById(`p-cam`),rl=document.getElementById(`p-sfx`),il=document.getElementById(`p-art-real`),al=document.getElementById(`p-art-comic`),ol=document.getElementById(`hud`),sl=document.getElementById(`hud-meters`),cl=document.getElementById(`hud-weight`),ll=document.getElementById(`hud-close`),G=document.getElementById(`callout`),ul=document.getElementById(`impact-stamp`),dl=document.getElementById(`tier-badge`),eu=document.getElementById(`flash`),tu=document.getElementById(`gameover`),nu=document.getElementById(`go-tag`),ru=document.getElementById(`go-title`),iu=document.getElementById(`go-meters`),au=document.getElementById(`go-lost`),ou=document.getElementById(`go-best`),su=document.getElementById(`go-lightest`),cu=document.getElementById(`go-sub`);function lu(e){cu.textContent=e?`Tap DROP AGAIN to run`:`Space / Enter to restart`}lu(window.matchMedia?.(`(pointer: coarse)`).matches??!1);var K=function(){let e=typeof window<`u`&&(`ontouchstart`in window||navigator.maxTouchPoints>0),t=typeof window<`u`?window.innerWidth:1280,n=typeof navigator<`u`?navigator.deviceMemory??8:8,r=typeof navigator<`u`?navigator.hardwareConcurrency??8:8,i=typeof window<`u`&&window.devicePixelRatio||1;return n<=2||r<=2?{tier:`low`,pixelRatio:Math.min(i,1.25),enablePlanarReflection:!1,reflectionScale:.25,enableBloom:!1,shadowMapSize:512,rainCount:380,sprayMaxParticles:240}:e||t<820||n<=4?{tier:`medium`,pixelRatio:Math.min(i,1.5),enablePlanarReflection:!0,reflectionScale:.35,enableBloom:!1,shadowMapSize:512,rainCount:550,sprayMaxParticles:360}:{tier:`high`,pixelRatio:Math.min(i,2),enablePlanarReflection:!0,reflectionScale:.5,enableBloom:!0,shadowMapSize:2048,rainCount:1100,sprayMaxParticles:650}}(),q=`twilight`,J=ss[q],T=function(){try{return window.localStorage.getItem(`pig-highway-style`)===`comic`?`comic`:`real`}catch{return`real`}}();document.body.dataset.style=T;var w=new n({antialias:K.tier!==`low`,powerPreference:`high-performance`});w.setPixelRatio(K.pixelRatio),w.setSize(window.innerWidth,window.innerHeight),w.outputColorSpace=nt,w.toneMapping=T===`comic`?0:6,w.toneMappingExposure=T===`comic`?J.comic.exposure:J.exposure,w.shadowMap.enabled=K.tier!==`low`,w.localClippingEnabled=!1,cs.appendChild(w.domElement),ni(window.innerWidth,window.innerHeight);var Z=new u,uu=new e(J.fogColor,J.fogDensity);Z.fog=uu;var Q=new v(56,window.innerWidth/window.innerHeight,.12,460);Q.position.set(1.05,2.75,-4.6),Q.lookAt(-.35,1.95,16.5),Z.add(Q);var du=new t(J.hemiSky,J.hemiGround,J.hemiIntensity);Z.add(du);var $=new r(J.keyColor,J.keyIntensity);$.position.set(...J.keyPos),$.castShadow=K.tier!==`low`,$.shadow.mapSize.set(K.shadowMapSize,K.shadowMapSize),$.shadow.camera.near=2,$.shadow.camera.far=110,$.shadow.camera.left=-22,$.shadow.camera.right=22,$.shadow.camera.top=22,$.shadow.camera.bottom=-22,Z.add($);var ed=new r(J.rimColor,J.rimIntensity);ed.position.set(-10,9,18),Z.add(ed),async function(){let e=ar(`#2e3136`),t=ar(`#767b82`),n=new so(Z,w,J),r=new no(Z,K,J.fogColor,J.fogDensity,e),i=new oo(Z,t),a=new eo(Z,K.rainCount,K.sprayMaxParticles),o=new la(Z);us.textContent=`LOADING…`,us.disabled=!0;let s=await lr();U.pig=s.pig,U.semi=s.semi;let c=new rs;c.root.rotation.y=Math.PI,Z.add(c.root);let l=new sa(s.pig);Z.add(l.root),Q.add(l.fpvRig),us.textContent=`PLAY`,us.disabled=!1;for(let e of[`semi`,`barrier`])as(C(e,0,-200,1));ur().then(e=>{(function(e){U.sedan=e.sedan,U.suv=e.suv,U.van=e.van;let t=e.concrete;H.concreteMat.map=t.diff,H.concreteMat.normalMap=t.nor,H.concreteMat.roughnessMap=t.rough,H.concreteMat.needsUpdate=!0})(e),r.setPbrMaps(e.asphalt),i.setConcretePbr(e.concrete);for(let e of[`sedan`,`van`])as(C(e,0,-200,1));w.compile(Z,Q)}).catch(e=>console.warn(`Background vehicle/PBR stream skipped:`,e));let u=null,d=null,f=null;K.tier!==`low`&&((u=new at(w)).addPass(new tt(Z,Q)),K.enableBloom&&(d=new ee(new oe(window.innerWidth*.5,window.innerHeight*.5),J.bloomStrength,.34,J.bloomThreshold),u.addPass(d)),f=new te(ua),u.addPass(f),u.addPass(new ae));let p=0,m=0,h=.18,P=0,_=0;function v(e,t=.17,n){e<=0?(p=0,m=0,P=0,_=0,ul.classList.remove(`show`)):(p=Math.max(p,e),h=Math.max(.1,t),m=Math.max(m,h),P=Math.max(P,e*(T===`comic`?7.5:3.2)),T===`comic`&&n&&(ul.textContent=n.toUpperCase(),ul.classList.add(`show`),_=Math.max(_,t+.18),G.classList.remove(`show`),A=0))}let S=!1,b=4.5,x=0;function V(){let e=T===`comic`;il.classList.toggle(`is-active`,!e),il.setAttribute(`aria-selected`,String(!e)),al.classList.toggle(`is-active`,e),al.setAttribute(`aria-selected`,String(e)),tl.textContent=J.shortLabel,nl.textContent=S?`1P SNOUT`:`3P CHASE`,rl.textContent=D.isMuted()?`OFF`:`ON`}function W(e,t=!1){q=e,J=ss[e],k.activeWeather=e;let s=T===`comic`,c=J.comic;document.body.dataset.style=T,w.toneMapping=s?0:6,w.toneMappingExposure=s?c.exposure:J.exposure,function(e){z.uLightDir.value.set(...e.keyDir).normalize(),z.uKeyColor.value.setHex(e.keyColor),z.uMidTint.value.setHex(e.midTint),z.uShadowTint.value.setHex(e.shadowTint),z.uRimColor.value.setHex(e.rimColor),z.uRimStrength.value=e.rimStrength,z.uInkColor.value.setHex(e.inkColor),z.uFogColor.value.setHex(e.fogColor),z.uFogDensity.value=e.fogDensity,z.uDotScale.value=e.dotScale,z.uDotStrength.value=e.dotStrength,z.uLightning.value=e.lightning}({keyDir:c.keyPos,keyColor:c.toonKeyColor,midTint:c.toonMidTint,shadowTint:c.toonShadowTint,rimColor:c.toonRimColor,rimStrength:c.toonRimStrength,inkColor:c.toonInkColor,fogColor:c.fogColor,fogDensity:c.fogDensity,dotScale:c.dotScale,dotStrength:c.dotStrength,lightning:x*.85}),uu.color.setHex(s?c.fogColor:J.fogColor),uu.density=s?c.fogDensity:J.fogDensity,du.color.setHex(s?c.hemiSky:J.hemiSky),du.groundColor.setHex(s?c.hemiGround:J.hemiGround),du.intensity=s?c.hemiIntensity:J.hemiIntensity,$.color.setHex(s?c.keyColor:J.keyColor),$.intensity=s?c.keyIntensity:J.keyIntensity,$.position.set(...s?c.keyPos:J.keyPos),ed.color.setHex(s?c.rimColor:J.rimColor),ed.intensity=s?c.rimIntensity:J.rimIntensity,n.applyWeather(Z,J,T),i.applyWeather(c,q),r.applyWeather(s?c.fogColor:J.fogColor,s?c.fogDensity:J.fogDensity,s?c.wetness:J.wetness,s?c.roadLightMult:J.roadLightMult,J.roadBaseBrightness,s?c.puddleThreshold:J.puddleThreshold,c,T),a.applyWeather(J.precipMode,s?c.rainOpacity:J.rainOpacity,s?c.rainWindX:J.rainWindX,s?c.rainSpeed:J.rainSpeed,s?c.splashColor:J.splashColor,s?c.rainColor:void 0,T),uo(S?0:s?c.beamOpacity:J.beamOpacity),d&&(d.strength=s?c.bloomStrength:J.bloomStrength,d.threshold=s?c.bloomThreshold:J.bloomThreshold),function(e){ea=e;let t=e===`comic`;for(let e=0;e<ta.length;e++){let n=ta[e];n.mesh.material=t?n.comicMat:n.realMat,n.outline&&(n.outline.visible=t)}}(T),o.enabled=s,f&&(f.uniforms.uComicMode.value=+!!s),s||(o.clear(),ul.classList.remove(`show`),_=0,document.documentElement.style.setProperty(`--speedline-opacity`,`0`)),V(),t&&ce(s?c.label:J.label)}function X(e,t=!0,n=!1){T=e,t&&function(e){try{window.localStorage.setItem(`pig-highway-style`,e)}catch{}}(e),W(q,!1),n&&ce(e===`comic`?`COMIC`:`REALISTIC`)}let Y=[],E=[],D=new dr,k=new ei;W(q,!1);let A=0,ne=0,re=0,g=new O(1.05,2.75,-4.6),ie=new O(-.35,1.95,16.5);function se(){for(let e of Y)Z.remove(e.mesh),as(e);Y.length=0}function ce(e){G.textContent=e,G.classList.add(`show`),A=.92}function le(){if(Y.length>0)return;let e=C(`semi`,an[1],-36,2),t=C(`sedan`,an[3],-28,1),n=C(`van`,an[0],-50,3);Y.push(e,t,n),Z.add(e.mesh,t.mesh,n.mesh)}function ue(){se();let e=C(`sedan`,an[0],46,0);Y.push(e),Z.add(e.mesh)}k.events={onBump:()=>{D.playLatchClang(),D.playSqueal(.62);let e=new O;c.latchSparkAnchor.getWorldPosition(e),a.emitSparks(e.x,e.y,e.z,28),a.emitShards(e.x,e.y,e.z,22,1.15),o.pop(`BOOM`,e.x,e.y+.8,e.z,`dark`,3.4,.72),v(.75,.14,`BOOM`)},onSplashImpact:(e,t,n,r)=>{D.playSplash(n),r&&(D.playOink(1.18),a.emitShards(e,.5,t,28,1.25),o.pop(`BOOM`,e,1.55,t,`dark`,3.6,.78),v(.95,.15,`BOOM`)),a.emitSplash(e,.05,t,Math.round(28*n),n,r&&J.wetness>.2)},onGuardrailScrape:e=>{D.playLatchClang(),a.emitSparks(e+Math.sign(e)*.4,.5,0,10),a.emitShards(e,.6,0,12,.9),o.pop(`SKRRR`,e,1.3,0,`white`,2.8,.56)},onJump:()=>{D.playJump(),D.playOink(1.15+k.physics.jumpTier*.12),a.emitSplash(k.pigX,.05,k.pigZ,10,.45,!1),o.pop(k.physics.jumpTier>=3?`CRASH`:`OINK`,k.pigX,k.pigY+1.55,k.pigZ,`white`,2.8,.58)},onSlide:()=>{D.playSlide(),a.emitSplash(k.pigX,.05,k.pigZ,12,.45,!1),a.emitShards(k.pigX,.25,k.pigZ,14,.95),o.pop(`SKRRR`,k.pigX,1.15,k.pigZ,`white`,2.8,.58)},onCloseCall:(e,t,n,r,i)=>{D.playCloseCallHorn(t===`under_semi`),a.emitSweat(r,i+.4,k.pigZ,t===`close`?12:20),a.emitShards(r,i+.7,k.pigZ-.5,t===`under_semi`?26:16,1.2);let s=t===`under_semi`?`UNDER IT +${e}  -${n.toFixed(1)}KG`:t===`vault`?`OVER IT +${e}  -${n.toFixed(1)}KG`:`CLOSE +${e}  -${n.toFixed(1)}KG`,c=t===`under_semi`?`UNDER IT`:t===`vault`?`WOOSH`:`CLOSE`;o.pop(c,r+.6,i+1.65,k.pigZ-.5,t===`under_semi`?`flash`:`white`,3.4,.74),o.pop(`-${n.toFixed(1)} KG`,r-.65,i+2.35,k.pigZ-.8,`white`,2.6,.7),ce(s),v(t===`under_semi`?.95:.68,t===`under_semi`?.16:.12,c)},onMilestone:(e,t)=>{D.playWeightMilestone(),D.playOink(1.36),a.emitSweat(k.pigX,k.pigY+.6,k.pigZ,22),a.emitShards(k.pigX,k.pigY+.8,k.pigZ,24,1.2),o.pop(`${e} KG`,k.pigX,k.pigY+2.1,k.pigZ-1,`flash`,3.5,.82),ce(t),v(.85,.15,`${e} KG`)},onCrash:()=>{A=0,G.classList.remove(`show`),D.playCrash(),a.emitSparks(k.pigX,.6,k.pigZ,20),a.emitSplash(k.pigX,.05,k.pigZ,22,.85,J.wetness>.2),a.emitShards(k.pigX,.8,k.pigZ,36,1.45),o.pop(`CRASH`,k.pigX,1.85,k.pigZ,`flash`,4,.92),v(1,.16,`CRASH`),function(){let e=Math.max(0,Math.round(140-k.weightKg)),t=Math.round(k.weightKg);nu.textContent=t<=60?`TURBO HOG LEGEND`:e>=35?`SHREDDED ESCAPE`:`BACK ON THE SEMI`,ru.textContent=`140 KG → ${t} KG`,iu.textContent=`${Math.round(k.meters)} m`,au.textContent=`-${e} kg`,ou.textContent=`${k.best.bestMeters} m`,su.textContent=`${Math.round(k.best.lightestKg)} kg`,v(0),G.classList.remove(`show`),A=0,tu.classList.add(`visible`),M(!1),de()}()},onIdleOink:()=>D.playOink(.95),onSpawn:e=>{let t=C(e.kind,e.x,e.z,e.seed);Y.push(t),Z.add(t.mesh)},onClearObstacles:()=>{se(),a.clearBursts(),o.clear()},onSeedOncomingReveal:()=>le()},ue();function de(){document.body.className=`state-${k.phase===`intro_drop`?`intro`:k.phase}`}let et=!1;function M(e){et=e;let t=k.phase===`paused`;sc.textContent=t?`PAUSED`:`SETTINGS`,cc.textContent=t?`${Math.round(k.meters)} m · ${Math.round(k.weightKg)} KG`:`HIGHWAY PIG`,uc.textContent=`RESUME`,uc.style.display=t?`inline-flex`:`none`,lc.style.display=t?`flex`:`none`,oc.classList.toggle(`visible`,e)}function N(e=!0){D.unlock(),(k.phase===`title`||k.phase===`gameover`||k.phase===`paused`)&&(e&&k.phase===`gameover`&&W(function(e){let t=e?os.filter(t=>t!==e):[...os];return t[Math.floor(Math.random()*t.length)]}(q),!1),g.copy(Q.position),ie.copy(R),tu.classList.remove(`visible`),M(!1),ls.classList.add(`hidden`),A=0,G.classList.remove(`show`),k.startIntroDrop(),de(),D.playOink(.92))}function nt(){tu.classList.remove(`visible`),M(!1),ls.classList.remove(`hidden`),A=0,G.classList.remove(`show`),v(0),k.returnToTitle(),ue(),Q.position.set(1.9,3.15,-7.8),R.set(-1.35,2.25,11.5),de()}function rt(){k.phase===`playing`?(k.setPaused(!0),M(!0),D.setRumble(0,46),de()):k.phase===`paused`?(k.setPaused(!1),M(!1),D.setRumble(.06,46+k.currentSpeed*1.15),de()):M(!et)}function it(){S=!S,l.fpvRig.visible=S&&k.phase===`playing`,l.root.visible=!(S&&k.phase===`playing`),uo(S?0:T===`comic`?J.comic.beamOpacity:J.beamOpacity),V()}function ot(){W(function(e){return os[(os.indexOf(e)+1)%os.length]}(q),!0)}function st(){D.unlock(),D.toggleMute(),V()}us.addEventListener(`click`,e=>{e.stopPropagation(),N(!1)}),ds.addEventListener(`click`,e=>{e.stopPropagation(),N(!0)}),ec.addEventListener(`click`,e=>{e.stopPropagation(),function(){let e=Math.round(k.meters),t=Math.round(k.weightKg),n=Math.max(0,140-t),r=`Fell off a livestock truck at 140 kg → ran ${e}m in ${J.shortLabel} → shredded down to ${t} kg (-${n} kg) 🐷🔥`;window.open(`https://x.com/intent/post?text=${encodeURIComponent(r)}&url=https%3A%2F%2Fbrainrush.run%2Fpig-highway%2F`,`_blank`,`noopener,noreferrer`)}()}),tc.addEventListener(`click`,e=>{e.stopPropagation(),nt()}),nc.addEventListener(`click`,e=>{e.stopPropagation(),rt()}),rc.addEventListener(`click`,e=>{e.stopPropagation(),rt()}),oc.addEventListener(`click`,e=>{e.target===oc&&et&&rt()}),uc.addEventListener(`click`,e=>{e.stopPropagation(),rt()}),dc.addEventListener(`click`,e=>{e.stopPropagation(),N(!0)}),el.addEventListener(`click`,e=>{e.stopPropagation(),nt()}),il.addEventListener(`click`,e=>{e.stopPropagation(),X(`real`,!0,!1)}),al.addEventListener(`click`,e=>{e.stopPropagation(),X(`comic`,!0,!1)}),tl.addEventListener(`click`,e=>{e.stopPropagation(),ot()}),nl.addEventListener(`click`,e=>{e.stopPropagation(),it()}),rl.addEventListener(`click`,e=>{e.stopPropagation(),st()}),w.domElement.addEventListener(`pointerdown`,()=>{k.phase===`title`&&N(!1)}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&k.phase===`playing`&&rt()});let j={left:!1,right:!1};function B(){let e=+!!j.right-!!j.left;k.setSteerInput(e)}window.addEventListener(`keydown`,e=>{let t=e.code;if([`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Space`].includes(t)&&e.preventDefault(),D.unlock(),lu(!1),t===`KeyT`)X(T===`real`?`comic`:`real`,!0,!0);else if(t===`KeyV`)it();else if(t===`KeyM`)st();else if(t===`Escape`||t===`KeyP`)k.phase===`playing`||k.phase===`paused`?rt():k.phase===`gameover`&&t===`Escape`&&nt();else if(k.phase===`title`||k.phase===`gameover`){if(t===`KeyW`){ot();return}(t===`Space`||t===`Enter`)&&N(k.phase===`gameover`)}else(t===`KeyA`||t===`ArrowLeft`)&&(j.left=!0,B()),(t===`KeyD`||t===`ArrowRight`)&&(j.right=!0,B()),k.phase===`playing`&&((t===`KeyW`||t===`ArrowUp`||t===`Space`)&&k.jump(),t===`KeyS`||t===`ArrowDown`||t===`ShiftLeft`||t===`ShiftRight`)&&k.setSlideHeld(!0)}),window.addEventListener(`blur`,()=>{j.left=!1,j.right=!1,B(),k.setSlideHeld(!1)}),window.addEventListener(`touchcancel`,()=>{dt=!1,L=!1,k.setTouchTargetX(null),k.setSlideHeld(!1)},{passive:!0}),window.addEventListener(`keyup`,e=>{(e.code===`KeyA`||e.code===`ArrowLeft`)&&(j.left=!1,B()),(e.code===`KeyD`||e.code===`ArrowRight`)&&(j.right=!1,B()),[`KeyS`,`ArrowDown`,`ShiftLeft`,`ShiftRight`].includes(e.code)&&k.setSlideHeld(!1)});let I=0,ct=0,lt=0,ut=0,dt=!1,nn=!1,L=!1,on=null;function sn(){let e=Math.max(1,cs.clientWidth||window.innerWidth),t=Math.max(1,cs.clientHeight||window.innerHeight);Q.aspect=e/t,Q.updateProjectionMatrix(),w.setSize(e,t),ni(e,t),u&&u.setSize(e,t),d&&d.resolution.set(e*.5,t*.5)}window.addEventListener(`touchstart`,e=>{var t=e.target;if(t&&(t.closest(`button, a, input, select`)||et&&t.closest(`#pause-overlay`)||k.phase===`gameover`&&t.closest(`#gameover`)))return;if(k.phase===`title`){N(!1);return}if(e.touches.length>=2&&k.phase===`playing`){e.preventDefault(),k.setSlideHeld(!0),L=!0;return}if(e.touches.length===0)return;e.preventDefault(),lu(!0);let n=e.touches[0];on=n.identifier,dt=!0,nn=!1,L=!1,I=n.clientX,ct=n.clientY,lt=k.pigX,ut=performance.now()},{passive:!1}),window.addEventListener(`touchmove`,e=>{if(!dt||e.touches.length===0||k.phase!==`playing`&&k.phase!==`intro_drop`)return;e.preventDefault();let t=e.touches[0];for(let n=0;n<e.touches.length;n++)if(e.touches[n].identifier===on){t=e.touches[n];break}if(k.phase!==`playing`){I=t.clientX,ct=t.clientY,lt=k.pigX;return}let n=t.clientX-I,r=t.clientY-ct;Math.hypot(n,r)>8&&(nn=!0);let i=en*2/Math.min(window.innerWidth,420);k.setTouchTargetX(lt+n*i),r>30&&Math.abs(r)>Math.abs(n)*.72?L||(L=!0,k.setSlideHeld(!0)):L&&r<14&&(L=!1,k.setSlideHeld(!1))},{passive:!1}),window.addEventListener(`touchend`,e=>{if(e.touches.length>0)return;if(!dt){L&&(L=!1,k.setSlideHeld(!1));return}let t=e.changedTouches[0],n=t?t.clientY-ct:0,r=performance.now()-ut;dt=!1,on=null,k.setTouchTargetX(null),L&&(L=!1,k.setSlideHeld(!1)),k.phase===`playing`&&(n<-28&&r<360||!nn&&r<240)&&k.jump()},{passive:!0}),new ResizeObserver(sn).observe(cs),window.visualViewport?.addEventListener(`resize`,sn);function cn(e){let t=Math.max(.42,Q.aspect);if(t>=1)return e;let n=2*Math.atan(Math.tan(66*Math.PI/180/2)/t)*180/Math.PI;return Math.min(86,Math.max(e,n))}let ln=new O(1.05,2.75,-4.6),un=new O(-.35,1.95,16.5),R=new O(-.35,1.95,16.5),tr=new O,nr=new O,rr=performance.now();function ir(e){requestAnimationFrame(ir);let t=Math.min(.05,(e-rr)*.001);if(rr=e,k.phase===`paused`){u?u.render():w.render(Z,Q);return}let s=k.step(t),d=k.worldScrollSpeed,v=k.currentSpeed,V=k.physics;if(J.hasLightning?((b-=t)<=0&&(b=4.2+Math.random()*5.8,x=1),x=Math.max(0,x-t*3.8),n.setLightning(x),ti(x*.85)):(x=0,ti(0)),c.root.position.set(k.truckX,0,k.truckZ),c.root.visible=k.truckZ<240&&k.truckZ>-30,c.update(s,v,k.simTime,k.tailgateAngle,k.truckBumpOffset),l.root.position.set(k.pigX,k.pigY,k.pigZ),k.phase===`title`)l.root.rotation.y=Math.PI;else if(k.phase===`intro_drop`){let e=Math.max(0,Math.min(1,(k.orbitAngle-.5)/1.4));l.root.rotation.y=Math.PI*(1-e)}else l.root.rotation.y=0;let W=k.phase===`title`?`truck_idle`:k.phase===`gameover`?`crashed`:k.phase===`intro_drop`?k.introTime<.34?`truck_idle`:k.introTime<1.08?`tumble`:k.introTime<1.48?`belly_slide`:`running`:`running`;if(l.update(s,{fatness:V.fatness,trotCadence:V.trotCadence,leanMaxRad:V.leanMaxRad,time:k.simTime,speed:v,y:k.pigY,latVel:k.latVel,isSliding:k.isSliding,slideBlend:k.slideBlend,isAirborne:k.isAirborne,mode:W,tumbleProgress:Math.max(0,Math.min(1,(k.introTime-dn)/(er-dn)))}),k.phase===`playing`&&!k.isAirborne){if((re-=t)<=0){re=k.isInPuddle?.022:k.slideBlend>.3||k.isSkidding?.032:.095;let e=k.isInPuddle?8:k.slideBlend>.3||k.isSkidding?5:2;a.emitSplash(k.pigX,.04,k.pigZ+.35,e,k.isInPuddle?.56:.28,!1)}(ne-=t)<=0&&(ne=q===`sunny`?.11:.24,a.emitSweat(k.pigX,k.pigY+.45,k.pigZ,q===`sunny`?4:2))}i.update(s,d),function(e){let t=k.worldScrollSpeed,n=k.physics;for(let r=Y.length-1;r>=0;r--){let i=Y[r];if(k.phase===`title`){i.z-=12*e,i.z<-26&&(i.z=78),i.mesh.position.set(i.x,0,i.z);continue}let a=t+i.ownSpeed;if(i.z+=a*e,i.mesh.position.set(i.x,0,i.z),i.wheels.length>0&&i.ownSpeed>0){let t=i.ownSpeed/.42*e;for(let e of i.wheels)e.rotation.x+=t}if(i.z>28&&k.phase===`playing`){Z.remove(i.mesh),as(i),Y.splice(r,1);continue}if(k.phase!==`playing`)continue;let o=n.standHalfW,s=k.slideBlend>.35?n.slideHeight:n.standHeight,c=Math.abs(k.pigX-i.x),l=Math.abs(k.pigZ-i.z),u=l<i.halfLen+.3,d=c<i.halfW+o-.12;u&&d?i.jumpable?rn(k.pigY,i.topY,.1)?i.vaulted||(i.vaulted=!0,i.nearMissed=!0,k.registerCloseCall(i.kind===`sedan`?`vault`:`close`,k.pigX,k.pigY)):k.triggerCrash():i.clearanceY>0?c+o*.65>.92?(c>.88&&k.pigY<1||k.pigY+s>i.clearanceY+.08)&&k.triggerCrash():k.pigY+s>i.clearanceY+.08?k.triggerCrash():!i.underSlid&&l<1.3&&(i.underSlid=!0,k.registerCloseCall(`under_semi`,k.pigX,k.pigY)):k.triggerCrash():!i.nearMissed&&i.z>-.6&&i.z<i.halfLen+1.3&&c<i.halfW+o+.9&&(i.nearMissed=!0,k.registerCloseCall(`close`,k.pigX,k.pigY))}}(s),a.update(s,d),o.update(s),function(e){let t=k.simTime,n=(Math.random()-.5)*k.screenShake*.52,r=(Math.random()-.5)*k.screenShake*.52,i=Q.aspect<.85;if(k.phase===`title`){let n=i?-8.2:-3.4,r=i?-.9:1.15;ln.set(r+Math.sin(t*.45)*.14,(i?3.2:2.75)+Math.sin(t*.72)*.04,n),un.set(i?-1.8:-1.55,i?2.15:2.05,8.8),Q.fov+=(cn(56)-Q.fov)*Math.min(1,e*5),Q.updateProjectionMatrix(),Q.position.lerp(ln,Math.min(1,e*6)),R.lerp(un,Math.min(1,e*6)),Q.lookAt(R),l.fpvRig.visible=!1,l.root.visible=!0}else if(k.phase===`intro_drop`){let t=k.orbitAngle,a=(i?6.4:4.9)+Math.sin(t)*1.1;tr.set(k.pigX+Math.sin(t)*a,2.35+Math.sin(t)*.42,k.pigZ-Math.cos(t)*a),nr.set(k.pigX*.55,k.pigY*.35+1.05+(1-Math.sin(t*.5))*.5,k.pigZ+Math.cos(t)*16);let o=Math.max(0,Math.min(1,k.introTime/.62)),s=o*o*(3-2*o);Q.position.lerpVectors(g,tr,s),Q.position.x+=n,Q.position.y+=r,R.lerpVectors(ie,nr,s),Q.fov+=(cn(62)-Q.fov)*Math.min(1,e*5),Q.updateProjectionMatrix(),Q.lookAt(R)}else S&&k.phase===`playing`?(l.fpvRig.visible=!0,l.root.visible=!1,Q.position.set(k.pigX+n*.5,k.pigY+.92-k.slideBlend*.42+r*.5,-.35),Q.lookAt(k.pigX*.72,.78-k.slideBlend*.22,-24),Q.fov+=(cn(66+k.physics.leanness*14+P)-Q.fov)*Math.min(1,e*8),Q.updateProjectionMatrix()):(l.fpvRig.visible=!1,l.root.visible=!0,Q.fov+=(cn(60+k.physics.leanness*13+P)-Q.fov)*Math.min(1,e*7),Q.updateProjectionMatrix(),k.phase===`gameover`?(ln.set(k.pigX+Math.sin(t*.6)*2+2.4,2.85,i?7.6:5.8),un.set(k.pigX,.65,-2.5)):(ln.set(k.pigX*(i?.62:.8),(i?2.55:2.1)-k.slideBlend*.3+k.pigY*.26,(i?6:4.55)-k.physics.leanness*.3),un.set(k.pigX*.52,.98+k.pigY*.22,-16.5)),Q.position.lerp(ln,Math.min(1,e*9)),Q.position.x+=n,Q.position.y+=r,R.lerp(un,Math.min(1,e*11)),Q.lookAt(R))}(t),n.update(s,Q.position),r.update(s,d,Q.position,l.root.position),function(){r.clearLights(),r.clearTireWakes();let e=0;k.truckZ<68&&k.truckZ>-30&&(r.setLight(e++,k.truckX-.96,1,k.truckZ-2.8,18,1,.22,.16),r.setLight(e++,k.truckX+.96,1,k.truckZ-2.8,18,1,.22,.16)),E.length=0;for(let e=0;e<Y.length;e++){let t=Y[e];t.z<20&&t.z>-95&&E.push(t)}E.sort((e,t)=>Math.abs(e.z)-Math.abs(t.z));let t=0;for(let n=0;n<E.length&&e<8;n++){let i=E[n];if(r.setLight(e++,i.x,i.kind===`semi`?1.55:.85,i.z+i.headlightZ,i.lightIntensity,i.lightColor[0],i.lightColor[1],i.lightColor[2]),i.ownSpeed>0&&t<8){let e=i.kind===`semi`?1.18:i.kind===`van`?1.04:.92;r.setTireWake(t++,i.x,i.z,e)}}let n=i.getNearestStreetlights(12-e);for(let t=0;t<n.length&&e<12;t++){let i=n[t];r.setLight(e++,i.x,i.y,i.z,26,1,.68,.28)}}(),D.setRumble(k.phase===`gameover`?.01:k.phase===`title`?.045:.06,46+v*1.15),r.renderReflection(w,Z,Q,cs.clientWidth||window.innerWidth,cs.clientHeight||window.innerHeight),u&&(K.enableBloom||T===`comic`||m>0)?u.render():w.render(Z,Q),function(e){let t=k.phase===`playing`||k.phase===`intro_drop`&&k.orbitAngle>Math.PI*.78;ol.classList.toggle(`visible`,t);let n=k.phase===`playing`;if(ic.style.display=n?`none`:`block`,ac.style.display=n?`block`:`none`,nc.setAttribute(`aria-label`,n?`Pause game`:`Settings`),t){let e=k.physics,t=Math.round(k.weightKg);sl.textContent=`${Math.round(k.meters)} m`,cl.textContent=`${t} KG`,cl.classList.toggle(`lean`,t<=85),ll.textContent=`CLOSE ${k.closeCount}`;let n=q===`sunny`?` · 1.35× BURN`:q===`fog`?` · 1.5× CLOSE`:k.isInPuddle?` · PUDDLE DRAG`:``;dl.textContent=`${function(e){let t=tn(e);return t>=122?`HEAVY BOAR`:t>=105?`CHONK DRIFT`:t>=82?`HURDLE TRIM`:t>=64?`VAULT SPRINTER`:`TURBO HOG`}(k.weightKg)} · ${e.jumpTierLabel}${n}`}A>0&&(A-=e)<=0&&G.classList.remove(`show`);let r=Math.max(k.flashAlpha,x*.24);eu.style.opacity=r>.01?r.toFixed(3):`0`;let i=T===`comic`&&k.phase===`playing`?Math.max(0,Math.min(.48,.08+k.physics.leanness*.34+(k.slideBlend>.25?.14:0)+(m>0?.2:0))):0;document.documentElement.style.setProperty(`--speedline-opacity`,i.toFixed(3)),_>0&&(_-=e)<=0&&ul.classList.remove(`show`),P>.01?P*=Math.exp(-11*e):P=0,m>0&&(m=Math.max(0,m-e));let a=T===`comic`&&k.phase===`playing`&&k.weightKg<75?.0022+Math.sin(k.simTime*14)*8e-4:0;if(f){let e=m>0?Math.max(0,m/h):0,t=T===`comic`;f.uniforms.uTime.value=k.simTime,f.uniforms.uComicMode.value=+!!t,f.uniforms.uSplit.value=a+e*p*(t?.016:.0048),f.uniforms.uPosterize.value=t?e**1.35*p:0,f.uniforms.uEdgeInk.value=e*p+(t&&k.weightKg<75?.22:0)}m<=0&&(p=0)}(t)}requestAnimationFrame(ir),window.__PIG_DEBUG__={getState:()=>({phase:k.phase,style:T,weather:q,meters:Math.round(k.meters),weightKg:Number(k.weightKg.toFixed(1)),pigX:Number(k.pigX.toFixed(2)),orbitAngle:Number(k.orbitAngle.toFixed(2)),jumpTier:k.physics.jumpTier,quality:K.tier}),setStyle:e=>{X(e,!1,!1)},setWeather:(e,t=!1)=>{W(e,!1),t&&(x=.85,n.setLightning(.85),ti(.7))},setIntroOrbit:(e,t,n=.4)=>{a.clearBursts(),ls.classList.add(`hidden`),tu.classList.remove(`visible`),k.phase=`intro_drop`,k.introTime=e,k.orbitAngle=t,k.tailgateAngle=1.68,k.truckZ=14.5,k.pigX=-1.6,k.pigY=n,k.pigZ=0,de(),le()},stageGameplay:(e,t,n,r=-1.6,i=!1)=>{a.clearBursts(),tu.classList.remove(`visible`),M(!1),ls.classList.add(`hidden`),k.forcePlaying(e,t),k.closeCount=n,k.pigX=r,k.slideTimer=i?.8:0,k.slideBlend=+!!i,se();let s=C(`semi`,-1.55,-17,2),c=C(`sedan`,1.85,-12,1),l=C(`van`,-4.9,-26,3),u=C(`sedan`,5,-21,4);Y.push(s,c,l,u),Z.add(s.mesh,c.mesh,l.mesh,u.mesh),de(),n>0?(ce(`UNDER IT +10  -4.6KG`),a.emitShards(r,.8,-1.8,32,1.25),o.pop(`CRASH`,r+1.55,2.05,-2.2,`flash`,3.8,2.4),o.pop(`-4.6 KG`,r-1.65,2.5,-2.4,`white`,2.8,2.4),o.pop(`SKRRR`,r+.4,1.25,-1.2,`dark`,2.9,2.4)):e>=120&&(a.emitShards(r,.7,-1.8,18,1),o.pop(`BOOM`,r+1.65,2,-2.2,`dark`,3.4,2.4))},triggerImpact:(e=.9,t=.18,n)=>{v(e,t,n)},stageGameOver:(e,t,n)=>{ls.classList.add(`hidden`),k.forcePlaying(t,e),k.closeCount=n,k.triggerCrash()}}}().catch(e=>{console.error(`HIGHWAY PIG boot failed:`,e),us.textContent=`TAP TO RETRY`,us.disabled=!1,us.addEventListener(`click`,()=>window.location.reload(),{once:!0})});