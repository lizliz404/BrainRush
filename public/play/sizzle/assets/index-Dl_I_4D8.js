(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const js=[{id:"steak",labelZh:"厚切牛排",labelEn:"Ribeye Steak",shortZh:"牛排",hintZh:"走油匀火，两面金黄焦壳",faceALabelZh:"正面 · 底面",faceBLabelZh:"反面 · 翻面"},{id:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",shortZh:"煎饺",hintZh:"四颗齐煎，冰花脆底金黄起酥",faceALabelZh:"正面 · 脆底",faceBLabelZh:"反面 · 褶皱面"},{id:"phone",labelZh:"煎手机",labelEn:"Smartphone",shortZh:"手机",hintZh:"油煎钢化屏，焦香脆壳（保修失效）",faceALabelZh:"正面 · 锁屏玻璃",faceBLabelZh:"反面 · 三摄背壳"},{id:"tv",labelZh:"复古小电视",labelEn:"Retro CRT TV",shortZh:"小电视",hintZh:"彩条变雪花，显像管焦脆出锅",faceALabelZh:"正面 · 显像管屏",faceBLabelZh:"反面 · 散热背壳"},{id:"mini-pan",labelZh:"锅中锅",labelEn:"Pan-in-a-Pan",shortZh:"锅中锅",hintZh:"以锅煎锅，双倍铸铁锅气套娃",faceALabelZh:"正面 · 小锅内胆",faceBLabelZh:"反面 · 小锅锅底"},{id:"photo",labelZh:"自选照片",labelEn:"Custom Photo",shortZh:"自选图",hintZh:"本地选图零上传，煎出焦香金黄自画像",faceALabelZh:"正面 · 照片面",faceBLabelZh:"反面 · 脆壳背"}];function Xn(i){return js.find(e=>e.id===i)??js[0]}function Fn(i){const e=i.cols*i.rows;return{id:i.id,kind:i.kind,labelZh:i.labelZh,labelEn:i.labelEn,x:i.x,y:i.y,z:0,vx:0,vy:0,vz:0,halfW:i.halfW,halfH:i.halfH,thickness:i.thickness,radius:i.radius,yaw:i.yaw,yawVel:0,flipAngle:i.initialFlipAngle??0,flipVel:0,airTime:0,squash:0,heatCapacity:i.heatCapacity,cols:i.cols,rows:i.rows,faceA:new Float32Array(e),faceB:new Float32Array(e),seed:i.seed,rimClimb:0,escaped:!1,escapedTime:0}}function kd(i){switch(i){case"steak":return[Fn({id:"steak-0",kind:"steak",labelZh:"厚切肉眼",labelEn:"Ribeye Steak",x:.02,y:-.02,halfW:.42,halfH:.27,thickness:.095,radius:.35,yaw:-.14,cols:8,rows:5,heatCapacity:1,seed:101})];case"gyoza":return[Fn({id:"gyoza-0",kind:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",x:-.25,y:-.2,halfW:.215,halfH:.125,thickness:.096,radius:.175,yaw:.38,cols:5,rows:3,heatCapacity:.86,seed:201}),Fn({id:"gyoza-1",kind:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",x:.25,y:-.18,halfW:.215,halfH:.125,thickness:.096,radius:.175,yaw:-.44,cols:5,rows:3,heatCapacity:.86,seed:202}),Fn({id:"gyoza-2",kind:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",x:-.23,y:.21,halfW:.215,halfH:.125,thickness:.096,radius:.175,yaw:-.26,cols:5,rows:3,heatCapacity:.86,seed:203}),Fn({id:"gyoza-3",kind:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",x:.25,y:.2,halfW:.215,halfH:.125,thickness:.096,radius:.175,yaw:.52,cols:5,rows:3,heatCapacity:.86,seed:204})];case"phone":return[Fn({id:"phone-0",kind:"phone",labelZh:"煎手机",labelEn:"Smartphone",x:0,y:.01,halfW:.235,halfH:.435,thickness:.048,radius:.34,yaw:-.16,initialFlipAngle:Math.PI,cols:6,rows:9,heatCapacity:.92,seed:501})];case"tv":return[Fn({id:"tv-0",kind:"tv",labelZh:"复古小电视",labelEn:"Retro CRT TV",x:0,y:.03,halfW:.365,halfH:.315,thickness:.135,radius:.36,yaw:.09,initialFlipAngle:Math.PI,cols:6,rows:6,heatCapacity:1.02,seed:601})];case"mini-pan":return[Fn({id:"mini-pan-0",kind:"mini-pan",labelZh:"锅中锅",labelEn:"Mini Skillet",x:-.05,y:.01,halfW:.315,halfH:.315,thickness:.088,radius:.36,yaw:-.22,initialFlipAngle:Math.PI,cols:6,rows:6,heatCapacity:1.08,seed:701})];case"photo":return[Fn({id:"photo-0",kind:"photo",labelZh:"自选照片",labelEn:"Custom Photo",x:0,y:.02,halfW:.36,halfH:.36,thickness:.094,radius:.38,yaw:.14,initialFlipAngle:Math.PI,cols:6,rows:6,heatCapacity:.96,seed:801})]}}const bi=1/60,$t=1,Mn=.24,ut=.42,cu=.72,Fd=1.08,Ao=1.18,uc=1.5,Ea=9.4,dc=4.9,fc=6.2,pc=.01,zd=.106,hu={low:.54,medium:1,high:1.32};function Ct(i,e,t){return i<e?e:i>t?t:i}function Bd(i,e){const t=Math.sin(i*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)}function Al(i="steak",e="medium"){return{presetId:i,tick:0,time:0,phase:"cooking",flame:e,panHeat:hu[e],tiltX:0,tiltY:0,panKickZ:0,panKickVz:0,oil:{x:.08,y:.06,vx:0,vy:0,radius:.54,volume:.85},bodies:kd(i),flipCount:0,events:{flipLaunched:0,launchStrength:0,landedImpact:0,rimImpact:0,escapedNow:0,sizzleIntensity:0,sizzlePanX:0,burnIntensity:0,airborneRatio:0,activeOilCoverage:.75}}}function uu(i,e,t){const n=e-i.x,s=t-i.y,r=Math.hypot(n,s),a=i.radius;if(r<=a*.62)return Ct(i.volume,0,1);if(r>=a*1.18)return .06*i.volume;const o=(r-a*.62)/(a*.56),l=1-o*o*(3-2*o);return Ct((.06+.94*l)*i.volume,0,1)}function Ud(i,e,t){const n=i*i+e*e;return(.28+.72*Math.exp(-n/.34))*t}function Nd(i){return Math.cos(i.flipAngle)>=0?i.faceA:i.faceB}function Od(i,e,t,n){const s=fc*Math.sin(e),r=fc*Math.sin(t);i.vx=(i.vx+s*n)*Math.exp(-2.8*n),i.vy=(i.vy+r*n)*Math.exp(-2.8*n),i.x+=i.vx*n,i.y+=i.vy*n;const a=Math.max(.05,$t-i.radius*.74),o=Math.hypot(i.x,i.y);if(o>a){const l=i.x/o,c=i.y/o;i.x=l*a,i.y=c*a;const h=i.vx*l+i.vy*c;h>0&&(i.vx-=h*l*1.15,i.vy-=h*c*1.15)}}function Gd(i){for(let e=0;e<i.length;e+=1){const t=i[e];if(!t.escaped)for(let n=e+1;n<i.length;n+=1){const s=i[n];if(s.escaped||Math.abs(t.z-s.z)>.14)continue;const r=s.x-t.x,a=s.y-t.y,o=Math.hypot(r,a),l=(t.radius+s.radius)*.92;if(o>0&&o<l){const c=r/o,h=a/o,u=(l-o)*.5;t.x-=c*u,t.y-=h*u,s.x+=c*u,s.y+=h*u;const d=s.vx-t.vx,f=s.vy-t.vy,g=d*c+f*h;if(g<0){const v=-g*.62;t.vx-=c*v,t.vy-=h*v,s.vx+=c*v,s.vy+=h*v}}else o===0&&(t.x-=.01,s.x+=.01)}}}function Hd(i,e,t,n){const s=Nd(i),r=Math.cos(i.yaw),a=Math.sin(i.yaw),o=i.cols,l=i.rows,c=o*l;let h=0,u=0,d=0;const f=Math.hypot(e.vx,e.vy),g=Math.hypot(i.vx,i.vy),v=Ct(g*.75+f*.55,0,1),m=.58*v;for(let y=0;y<l;y+=1){const E=(l>1?y/(l-1)*2-1:0)*i.halfH*.88;for(let b=0;b<o;b+=1){const M=-((o>1?b/(o-1)*2-1:0)*i.halfW*.88),_=i.x+M*r-E*a,A=i.y+M*a+E*r,I=y*o+b,k=s[I],R=uu(e,_,A),N=Ud(_,A,t),U=R*m,W=N*(1-U)+t*.82*U;let z;k<cu?z=.86+.28*R:z=1.44-(.48+.14*v)*R;const Z=zd*W*z,K=n*Z/i.heatCapacity,se=Math.min(uc,k+K);s[I]=se,h+=W*(.55+.45*R),d+=R,se>Ao&&(u+=Math.min(1,(se-Ao)/.22))}}const p=c>0?d/c:0,S=n*(.03+p*v*.95);if(S>0&&c>1){const y=s.slice();for(let x=0;x<l;x+=1)for(let E=0;E<o;E+=1){const b=x*o+E;let T=0,L=0;if(E>0&&(T+=y[b-1],L+=1),E+1<o&&(T+=y[b+1],L+=1),x>0&&(T+=y[b-o],L+=1),x+1<l&&(T+=y[b+o],L+=1),L>0){const M=T/L;s[b]=Ct(y[b]+(M-y[b])*Math.min(.28,S),0,uc)}}}return{sizzleSum:c>0?h/c:0,burnSum:c>0?u/c:0,oilSum:p}}function Vd(i,e,t=bi){if(i.phase!=="cooking"){i.events={flipLaunched:0,launchStrength:0,landedImpact:0,rimImpact:0,escapedNow:0,sizzleIntensity:0,sizzlePanX:0,burnIntensity:0,airborneRatio:0,activeOilCoverage:0};return}i.tick+=1,i.time+=t,i.flame=e.flame;const n=hu[e.flame];i.panHeat+=(n-i.panHeat)*Math.min(1,t*3.8);const s=Ct(e.tiltX,-ut,ut),r=Ct(e.tiltY,-ut,ut),a=e.flipImpulse>.05?1:Math.min(1,t*16);i.tiltX+=(s-i.tiltX)*a,i.tiltY+=(r-i.tiltY)*a,Od(i.oil,i.tiltX,i.tiltY,t);const o=Ct(e.flipImpulse,0,1);let l=0,c=0,h=0,u=0;if(o>.05&&(i.panKickVz=Math.max(i.panKickVz,1.9+o*1.25)),i.panKickVz+=(-72*i.panKickZ-14*i.panKickVz)*t,i.panKickZ+=i.panKickVz*t,Math.abs(i.panKickZ)<5e-4&&Math.abs(i.panKickVz)<.005&&(i.panKickZ=0,i.panKickVz=0),o>.05){const k=Math.hypot(i.tiltX,i.tiltY);for(let R=0;R<i.bodies.length;R+=1){const N=i.bodies[R];if(N.escaped||N.z>pc)continue;const U=Bd(N.seed,i.tick),W=(2.65+o*.72)*(.95+U*.1),z=2*W/Ea;N.vz=W,N.z=.015,N.airTime=0,N.squash=0;const Z=Math.PI*(.98+U*.08)/z;N.flipVel=Z,N.yawVel+=(U-.5)*1.4;const K=1.95+(k>.24?(k-.24)*5.8:0);N.vx+=Math.sin(i.tiltX)*K*(.85+o*.45),N.vy+=Math.sin(i.tiltY)*K*(.85+o*.45),l+=1}l>0&&(i.flipCount+=1)}const d=dc*Math.sin(i.tiltX),f=dc*Math.sin(i.tiltY);let g=0,v=0,m=0,p=0,S=0,y=0,x=0;for(let k=0;k<i.bodies.length;k+=1){const R=i.bodies[k];if(R.escaped){R.escapedTime+=t,R.vz-=Ea*t,R.x+=R.vx*t,R.y+=R.vy*t,R.z=Math.max(-2.2,R.z+R.vz*t),R.flipAngle+=R.flipVel*t;continue}if(g+=1,R.squash=Math.max(0,R.squash-t*4.2),R.z>pc||R.vz>0){R.rimClimb=Math.max(0,R.rimClimb-t*5),v+=1,R.airTime+=t,R.vz-=Ea*t,R.x+=R.vx*t,R.y+=R.vy*t,R.z+=R.vz*t,R.flipAngle+=R.flipVel*t,R.yaw+=R.yawVel*t,R.yawVel*=Math.exp(-1.5*t);const U=Math.hypot(R.x,R.y);if(R.z>Mn*.68&&U>$t+R.radius*.15){R.escaped=!0,R.escapedTime=0,u+=1;continue}if(R.z<=Mn*.72){const W=Math.max(.05,$t-R.radius);if(U>W){const z=R.x/U,Z=R.y/U;R.x=z*W,R.y=Z*W;const K=R.vx*z+R.vy*Z;K>0&&(K>.14&&(h=Math.max(h,Ct((K-.14)/1.65,0,1))),R.vx-=K*z*1.45,R.vy-=K*Z*1.45)}}if(R.z<=0){const W=Math.abs(R.vz);c=Math.max(c,W),R.z=0,R.vz=0,R.airTime=0,R.squash=Ct(W/3.8,.25,.85);const z=Math.round(R.flipAngle/Math.PI)*Math.PI;R.flipAngle=z,R.flipVel=0,R.vx*=.68,R.vy*=.68}}else{const W=2.95-uu(i.oil,R.x,R.y)*1.35;R.vx=(R.vx+d*t)*Math.exp(-W*t),R.vy=(R.vy+f*t)*Math.exp(-W*t),Math.hypot(i.tiltX,i.tiltY)<.015&&Math.hypot(R.vx,R.vy)<.012&&(R.vx=0,R.vy=0),R.x+=R.vx*t,R.y+=R.vy*t,R.yaw+=R.yawVel*t,R.yawVel*=Math.exp(-6.5*t);const z=Math.max(.05,$t-R.radius),Z=Math.hypot(R.x,R.y);if(Z>z){const me=R.x/Z,q=R.y/Z,ee=R.vx*me+R.vy*q,le=Math.sin(i.tiltX)*me+Math.sin(i.tiltY)*q,ie=.315;if(le>ie){ee>.14&&(h=Math.max(h,Ct((ee-.14)/1.5,0,1)));const de=le-ie,Te=Math.max(0,ee)*.95;if(R.rimClimb=Math.min(1.05,R.rimClimb+t*(de*18+Te*1.85)),R.rimClimb>=1){R.escaped=!0,R.escapedTime=0,R.x=me*($t+R.radius*.22),R.y=q*($t+R.radius*.22),R.z=Mn+.04;const ye=Math.max(1.25,Math.max(0,ee)+.95);R.vx=me*ye,R.vy=q*ye,R.vz=.95,R.flipVel=(me>=0?-1:1)*7.2,u+=1;continue}R.x=me*z,R.y=q*z,ee>0&&(R.vx-=ee*me*.92,R.vy-=ee*q*.92)}else R.rimClimb=Math.max(0,R.rimClimb-t*4),R.x=me*z,R.y=q*z,ee>0&&(ee>.14&&(h=Math.max(h,Ct((ee-.14)/1.5,0,1))),R.vx-=ee*me*1.32,R.vy-=ee*q*1.32)}else R.rimClimb=Math.max(0,R.rimClimb-t*4);const K=Hd(R,i.oil,i.panHeat,t),se=R.halfW*R.halfH,pe=K.sizzleSum*se;m+=pe,p+=R.x*pe,S+=K.burnSum*se,y+=K.oilSum*se,x+=se}}Gd(i.bodies);for(let k=0;k<i.bodies.length;k+=1){const R=i.bodies[k];if(R.escaped||R.z>Mn*.72)continue;const N=Math.max(.05,$t-R.radius),U=Math.hypot(R.x,R.y);if(U>N){const W=R.x/U,z=R.y/U;R.x=W*N,R.y=z*N}}const E=i.bodies.reduce((k,R)=>R.escaped?k:k+R.halfW*R.halfH,0),b=E>0?x/E:0,T=x>0?m/x:0,L=x>0?S/x:0,M=x>0?y/x:0,_=m>1e-6?Ct(p/m/$t,-1,1):0,A=Ct(i.oil.x/$t,-1,1),I=x>0?Ct(_*.78+A*.22,-1,1):Ct(A*.45,-1,1);i.events={flipLaunched:l,launchStrength:o,landedImpact:c,rimImpact:Ct(h,0,1),escapedNow:u,sizzleIntensity:Ct(T*b*.95,0,1),sizzlePanX:I,burnIntensity:Ct(L*1.6,0,1),airborneRatio:g>0?v/g:0,activeOilCoverage:Ct(M,0,1)}}function Wd(i){return i.phase="plated",Xd(i)}function mc(i,e,t){if(t.allEscaped||e==="SPILLED")switch(i){case"phone":return{zh:"手机直接飞出锅外，碎屏警告！",en:"Phone launched out of the pan. Screen repair time!"};case"tv":return{zh:"小电视直接掀翻出锅，没信号了！",en:"CRT TV yeeted onto the floor. No signal!"};case"mini-pan":return{zh:"连锅带锅一起颠飞，厨房灾难！",en:"You tossed a pan out of a pan. Total kitchen chaos!"};case"photo":return{zh:"照片直接飞出相册，地板喜提新壁纸！",en:"Your photo flew right out of the pan. The floor got a new wallpaper!"};case"gyoza":return{zh:"一锅煎饺全军覆没，地板吃饱了！",en:"Every single gyoza fled the pan. The floor eats well tonight!"};default:return{zh:"牛排直接飞去喂地板了！0 分！",en:"Straight onto the kitchen floor! 0 points!"}}if(i==="phone")switch(e){case"CHARCOAL":return{zh:"电池鼓包，彻底变砖。",en:"Bricked & barbecued."};case"S+":return{zh:"外酥里嫩，果香四溢，但保修已失效。",en:"Golden crispy glass. Warranty voided."};case"S":return{zh:"屏香四溢！焦糖镀膜比原厂钢化膜还匀。",en:"Factory-fresh caramel screen. AppleCare denied."};case"A":return{zh:"触控微焦，勉强还能开机点个外卖。",en:"Toasty glass — still boots, barely."};case"B":return t.sideDiff>=35?{zh:"一面烫手一面冰凉，散热全靠颠勺翻面！",en:"Thermal throttling on one side — flip sooner!"}:{zh:"机身微微发烫，再走点油就出果香脆壳。",en:"Running warm — swirl oil for full golden glass."};case"C":return t.rawPct>=75?{zh:"电量还剩 98%，根本没煎透！",en:"Still at 98% battery. Let it sizzle!"}:{zh:"屏幕半生半糊，建议中火双面均匀油煎。",en:"Uneven thermal load — steady medium heat works best."}}if(i==="tv")switch(e){case"CHARCOAL":return{zh:"显像管炸糊，全频道永久黑屏。",en:"CRT melted into permanent off-air charcoal."};case"S+":return{zh:"滋滋雪花屏，复古焦香。",en:"Crispy static, prime-time crust."};case"S":return{zh:"黄金档火候！彩条烤得油亮酥脆。",en:"Prime-time Maillard. Color bars cooked to perfection."};case"A":return{zh:"信号略飘，但复古焦香已经锁定频道。",en:"Slight static, solid golden broadcast."};case"B":return t.sideDiff>=35?{zh:"背面散热孔还没上色，拍两下翻个面！",en:"Give the bunny ears a flip for two-sided reception."}:{zh:"雪花刚起，再多煎几秒就进黄金档。",en:"Tuning in — a few more seconds for crispy static."};case"C":return t.rawPct>=75?{zh:"还在播测试彩条，赶紧开火调台！",en:"Still on test pattern. Crank the heat!"}:{zh:"频道串台，火候生熟混杂。",en:"Patchy signal — keep it sizzling evenly in oil."}}if(i==="mini-pan")switch(e){case"CHARCOAL":return{zh:"两口铸铁锅彻底焊死在一起了。",en:"Fused both cast-iron skillets into pure slag."};case"S+":return{zh:"锅气套娃，双倍铸铁风味。",en:"Pan-seared pan. Peak iron."};case"S":return{zh:"以锅煎锅，开锅养油达到宗师境界！",en:"Double-seasoned cast-iron mastery."};case"A":return{zh:"小锅油润发亮，离铁锅套娃巅峰只差一甩。",en:"Glossy mini-skillet — one more toss for peak iron."};case"B":return t.sideDiff>=35?{zh:"小锅只养了一面油，赶紧翻面双修！",en:"Only seasoned one side of the pan — flip it!"}:{zh:"锅气初成，再晃几下让热油裹满小锅底。",en:"Building wok hei — swirl oil around the mini-skillet."};case"C":return t.rawPct>=75?{zh:"两口冷锅大眼瞪小眼，先听滋啦声！",en:"Two cold pans staring at each other. Heat it up!"}:{zh:"小锅受热不均，稳住中火继续养锅。",en:"Patchy seasoning — steady heat coats the iron evenly."}}if(i==="photo")switch(e){case"CHARCOAL":return{zh:"焦到连亲妈都认不出来了。",en:"Charred beyond recognition. Even the camera gave up."};case"S+":return{zh:"黄金脆壳自画像，香到能直接当头像！",en:"Golden crispy self-portrait. Avatar perfection!"};case"S":return{zh:"色泽匀亮，连表情都煎得清清楚楚。",en:"Rich glossy sear — every expression crisp and clear."};case"A":return{zh:"外酥里嫩，照片线条焦香立体。",en:"Crisp edges — a tasty portrait with real depth."};case"B":return t.sideDiff>=35?{zh:"一面焦香一面还嫩，记得早点翻面！",en:"One side crispy, one still pale — flip earlier!"}:{zh:"火候刚起，再煎几秒照片更香脆。",en:"Coming along — a few more seconds for golden crunch."};case"C":return t.rawPct>=75?{zh:"还白白净净的，根本还没煎上色！",en:"Still pale and raw — let it sizzle!"}:t.escapedCount>0?{zh:"颠得太猛把照片甩出锅了一角，轻点晃。",en:"Flipped too hard! A gentler wrist keeps the photo in the pan."}:{zh:"半生半焦，中火走油更均匀。",en:"Uneven sear — steady medium heat and a little oil."}}if(i==="gyoza")switch(e){case"CHARCOAL":return{zh:"冰花脆底变炭底，只剩锅巴味了！",en:"Charred gyoza bottoms. Too much heat!"};case"S+":return{zh:"冰花脆底金黄起酥，一口爆汁！",en:"Lacy golden skirt, crisp & juicy gyoza perfection."};case"S":return{zh:"底脆皮弹，居酒屋大将都要点头！",en:"Izakaya-grade crispy sear on every crescent."};case"A":return t.escapedCount>0?{zh:"留在锅里的煎饺超香，就是飞出去了一颗。",en:"Crispy sear on the survivors — lost one over the rim!"}:{zh:"焦香酥脆，边角再走点油就出完美冰花。",en:"Crisp crust — swirl oil for full lacy golden crunch."};case"B":return t.sideDiff>=35?{zh:"脆底快好了，记得翻面把褶皱脊也煎香！",en:"Crisp bottoms ready — flip to toast the pleated tops!"}:{zh:"四颗熟度不一，多晃锅让油匀到每颗饺底。",en:"Uneven batch — tilt oil across all four gyoza."};case"C":return t.rawPct>=75?{zh:"面皮还白着呢，听完滋啦声再出锅！",en:"Pale dough! Wait for that crispy golden skirt."}:{zh:"有的焦了有的生，控住中火晃锅最稳。",en:"Mixed batch — medium flame and gentle swirls win."}}switch(e){case"CHARCOAL":return{zh:"黑暗料理：焦炭风味，快开抽油烟机！",en:"Pure charcoal. Turn on the range hood and try again."};case"S+":return{zh:"米其林级焦糖壳，两面无死角金黄！",en:"Michelin-grade Maillard crust on every square inch."};case"S":return{zh:"火候老道！色泽油亮，香气直接拉满。",en:"Locked-in heat control. Rich amber sear all around."};case"A":return t.escapedCount>0?{zh:"锅里这几块火候很棒，就是飞出去了一点。",en:"Great sear on what stayed in the pan!"}:{zh:"外焦里嫩，边角再走一遍油就封神。",en:"Tasty sear — tilt oil into the corners for S+."};case"B":return t.sideDiff>=35?{zh:"两面熟度不均，早一点颠勺翻面！",en:"Uneven sides — flip earlier for balanced crust."}:t.burntPct>t.rawPct?{zh:"火有点猛，局部过焦，多晃锅走油。",en:"A bit too hot — swirl oil to guard hot spots."}:{zh:"差一口火候，再多滋几秒就能出焦香。",en:"Almost there — give it a few more seconds of sizzle."};case"C":return t.rawPct>=75?{zh:"还是生的！回锅听完滋啦声再出盘。",en:"Still raw! Let it sizzle before plating."}:t.escapedCount>0?{zh:"颠得太猛飞出锅了，轻抖手腕就好。",en:"Wild toss! A gentler flick keeps dinner in the skillet."}:{zh:"生熟混杂，控住中火走油最稳。",en:"Patchy heat — tilt gently to coat every edge in oil."}}}function gc(i){let e=0,t=0,n=0;for(const s of i)s<cu?t++:s<=Fd?e++:n++;return{count:i.length,golden:e,raw:t,burnt:n,quality:(e-n)/i.length}}function Xd(i){const e=i.bodies.length;let t=0,n=0,s=0,r=0,a=0,o=0,l=0,c=0,h=0,u=0;for(const M of i.bodies){if(M.escaped){t+=1;continue}const _=gc(M.faceA),A=gc(M.faceB);l+=_.golden,h+=A.golden,o+=M.faceA.length,c+=M.faceB.length;const[I,k]=_.quality>=A.quality?[_,A]:[A,_];u+=Math.max(0,90*I.quality+10*k.quality),n+=_.count+A.count,s+=_.golden+A.golden,r+=_.raw+A.raw,a+=_.burnt+A.burnt}if(n===0||e>0&&t===e){const M=mc(i.presetId,"SPILLED",{escapedCount:t,allEscaped:!0,rawPct:0,burntPct:0,sideDiff:0});return{goldenPct:0,rawPct:0,burntPct:0,escapedCount:t,totalCount:e,score:0,grade:"SPILLED",chefLineZh:M.zh,chefLineEn:M.en,faceAGoldenPct:0,faceBGoldenPct:0}}const d=s/n,f=r/n,g=a/n,v=o>0?l/o:0,m=c>0?h/c:0,p=Math.round(d*100),S=Math.round(f*100),y=Math.round(g*100),x=Math.round(v*100),E=Math.round(m*100),b=Math.round(Ct(u/e,0,100));let T;b<48&&(y>=32||y>=20&&b<25)?T="CHARCOAL":b>=93&&y<=2&&t===0?T="S+":b>=84&&y<=7&&t===0?T="S":b>=70?T="A":b>=48?T="B":T="C";const L=mc(i.presetId,T,{escapedCount:t,allEscaped:!1,rawPct:S,burntPct:y,sideDiff:Math.abs(x-E)});return{goldenPct:p,rawPct:S,burntPct:y,escapedCount:t,totalCount:e,score:b,grade:T,chefLineZh:L.zh,chefLineEn:L.en,faceAGoldenPct:x,faceBGoldenPct:E}}const hr=Math.PI/180,vc=180/Math.PI,qd=15,Yd=1.1,du=520;function zt(i,e,t){return i<e?e:i>t?t:i}function Co(i){const e=Math.hypot(i.w,i.x,i.y,i.z);if(e<=1e-12)return{w:1,x:0,y:0,z:0};const t=1/e;return{w:i.w*t,x:i.x*t,y:i.y*t,z:i.z*t}}function $d(i){return{w:i.w,x:-i.x,y:-i.y,z:-i.z}}function fu(i,e){return{w:i.w*e.w-i.x*e.x-i.y*e.y-i.z*e.z,x:i.w*e.x+i.x*e.w+i.y*e.z-i.z*e.y,y:i.w*e.y-i.x*e.z+i.y*e.w+i.z*e.x,z:i.w*e.z+i.x*e.y-i.y*e.x+i.z*e.w}}function Zd(i,e,t,n=0){const s=i*hr,r=e*hr,a=t*hr,o=Math.cos(s*.5),l=Math.sin(s*.5),c=Math.cos(r*.5),h=Math.sin(r*.5),u=Math.cos(a*.5),d=Math.sin(a*.5),f={w:o*c*u-l*h*d,x:o*h*u-l*c*d,y:o*c*d+l*h*u,z:l*c*u+o*h*d};if(n===0)return Co(f);const g=-n*hr*.5,v={w:Math.cos(g),x:0,y:0,z:Math.sin(g)};return Co(fu(f,v))}function xc(i,e,t){const n=Math.abs(i);if(n<=e)return 0;const s=Math.max(.5,t-e),r=zt((n-e)/s,0,1);return i>=0?r:-r}function Kd(i,e,t=qd,n=Yd){const s=Co(fu($d(i),e)),r=zt(2*(s.x*s.z+s.w*s.y),-1,1),a=zt(2*(s.y*s.z-s.w*s.x),-1,1),o=Math.asin(r)*vc,l=Math.asin(-a)*vc,c=xc(o,n,t),h=xc(l,n,t);return{normX:c,normY:h,tiltX:c*ut,tiltY:h*ut,rollDeg:o,pitchDeg:l}}function ws(){return{prevLinear:null,prevTotal:null,lastFlickAtMs:-1/0}}function yc(i){if(!i||i.x===null&&i.y===null&&i.z===null)return null;const e=i.x??0,t=i.y??0,n=i.z??0;return!Number.isFinite(e)||!Number.isFinite(t)||!Number.isFinite(n)?null:{x:e,y:t,z:n}}function jd(i,e,t,n=du){const s=yc(e.acceleration),r=yc(e.accelerationIncludingGravity);let a=0;s&&(i.prevLinear&&(a=Math.hypot(s.x-i.prevLinear.x,s.y-i.prevLinear.y,s.z-i.prevLinear.z)),i.prevLinear=s);let o=0;r&&(i.prevTotal&&(o=Math.hypot(r.x-i.prevTotal.x,r.y-i.prevTotal.y,r.z-i.prevTotal.z)),i.prevTotal=r);const l=s?a:o,c=s?Math.hypot(s.x,s.y,s.z):0,h=e.rotationRate?.beta,u=typeof h=="number"&&Number.isFinite(h)?h:0,d=Math.max(0,u);if(t-i.lastFlickAtMs<n)return{triggered:!1,strength:0,jerkMag:l,upwardRotBeta:d};const f=l>=6.4,g=d>=185&&(l>=2.2||c>=3.2),v=d>=290;if(!f&&!g&&!v)return{triggered:!1,strength:0,jerkMag:l,upwardRotBeta:d};i.lastFlickAtMs=t;const m=zt((l-5.2)/9,0,1),p=zt((d-165)/220,0,1);return{triggered:!0,strength:zt(.72+Math.max(m,p)*.28,.72,1),jerkMag:l,upwardRotBeta:d}}function Jd(i,e,t,n=du){const r={x:e.x*9.81,y:e.y*9.81,z:e.z*9.81};let a=0;if(i.prevTotal&&(a=Math.hypot(r.x-i.prevTotal.x,r.y-i.prevTotal.y,r.z-i.prevTotal.z)),i.prevTotal=r,t-i.lastFlickAtMs<n)return{triggered:!1,strength:0,jerkMag:a,upwardRotBeta:0};const o=Math.hypot(e.x,e.y,e.z),l=Math.abs(o-1);return a>=6.4||l>=.75&&a>=3?(i.lastFlickAtMs=t,{triggered:!0,strength:zt(.72+Math.max((a-5.5)/9,(l-.65)*.6)*.28,.72,1),jerkMag:a,upwardRotBeta:0}):{triggered:!1,strength:0,jerkMag:a,upwardRotBeta:0}}function Qd(){if(typeof window>"u")return 0;if(typeof window.screen?.orientation?.angle=="number")return window.screen.orientation.angle;const i=window.orientation;return typeof i=="number"?i:0}class ef{targetEl;callbacks;mode="TOUCH";flame="medium";activePointerId=null;dragStartX=0;dragStartY=0;pointerTiltX=0;pointerTiltY=0;lastSamples=[];keysDown=new Set;keyTiltX=0;keyTiltY=0;gyroListening=!1;zeroQuat=null;latestOrientationQuat=null;gyroTiltX=0;gyroTiltY=0;flickState=ws();wxFlickState=ws();pendingFlipImpulse=0;hasTriggeredGesture=!1;wxApi=null;gyroPermission="prompt";constructor(e,t={}){this.targetEl=e,this.callbacks=t,this.gyroPermission=this.detectInitialGyroPermission(),this.bindEvents()}getMode(){return this.mode}getGyroPermission(){return this.gyroPermission}hasLikelyGyroHardware(){if(this.wxApi)return!0;if(typeof window>"u"||typeof navigator>"u")return!1;const e="DeviceOrientationEvent"in window,t="DeviceMotionEvent"in window;if(!e&&!t)return!1;const n=navigator.maxTouchPoints||0,s=/Mobi|Android|iPhone|iPad|iPod|HarmonyOS|MicroMessenger/i.test(navigator.userAgent||"");return n>0||s}detectInitialGyroPermission(){if(typeof window>"u"||!this.hasLikelyGyroHardware())return"unsupported";const e=window.DeviceOrientationEvent,t=window.DeviceMotionEvent;return typeof e?.requestPermission=="function"||typeof t?.requestPermission=="function"?"prompt":"granted"}getFlame(){return this.flame}setFlame(e){this.flame=e,this.callbacks.onFlameChange?.(e)}triggerFlip(e=.92){this.notifyGesture(),this.pendingFlipImpulse=Math.max(this.pendingFlipImpulse,zt(e,.25,1))}recalibrateGyro(){this.zeroQuat=this.latestOrientationQuat,this.gyroTiltX=0,this.gyroTiltY=0}async enableGyro(){if(this.notifyGesture(),typeof window>"u")return{ok:!1,reason:"No browser environment"};if(!this.hasLikelyGyroHardware())return this.gyroPermission="unsupported",this.callbacks.onModeChange?.("TOUCH","当前设备不支持陀螺仪，保持触控模式"),{ok:!1,reason:"Device sensors unavailable"};try{const e=window.DeviceOrientationEvent,t=window.DeviceMotionEvent,[n,s]=await Promise.all([e?.requestPermission?.()??"granted",t?.requestPermission?.()??"granted"]);if(n!=="granted"||s!=="granted")return this.gyroPermission="denied",this.callbacks.onModeChange?.("TOUCH","未授予体感权限，保持触控模式"),{ok:!1,reason:"Sensor permission denied"}}catch{return this.gyroPermission="denied",this.callbacks.onModeChange?.("TOUCH","体感权限请求失败（需安全连接）"),{ok:!1,reason:"Sensor permission request failed"}}return this.zeroQuat=null,this.latestOrientationQuat=null,this.flickState=ws(),this.wxFlickState=ws(),this.gyroTiltX=0,this.gyroTiltY=0,this.gyroPermission="granted",this.mode="GYRO",this.attachSensorListeners(),this.callbacks.onModeChange?.("GYRO","体感已开启 · 已自动校平"),{ok:!0}}disableGyro(){this.mode="TOUCH",this.detachSensorListeners(),this.zeroQuat=null,this.latestOrientationQuat=null,this.gyroTiltX=0,this.gyroTiltY=0,this.callbacks.onModeChange?.("TOUCH")}async toggleGyro(){return this.mode==="GYRO"?(this.disableGyro(),!1):(await this.enableGyro()).ok}attachWeChatAccelerometer(e){this.wxApi=e,this.gyroPermission="granted",this.wxFlickState=ws(),e.startAccelerometer({interval:"game"}),e.onAccelerometerChange(t=>{if(this.mode!=="GYRO")return;const n=ut/.28,s=zt(t.x*n,-ut,ut),r=zt(-t.y*n,-ut,ut);this.gyroTiltX+=(s-this.gyroTiltX)*.22,this.gyroTiltY+=(r-this.gyroTiltY)*.22;const a=typeof performance<"u"?performance.now():Date.now(),o=Jd(this.wxFlickState,t,a);o.triggered&&this.triggerFlip(o.strength)})}sample(e){const t=this.keysDown.has("ArrowLeft")||this.keysDown.has("KeyA"),n=this.keysDown.has("ArrowRight")||this.keysDown.has("KeyD"),s=this.keysDown.has("ArrowUp")||this.keysDown.has("KeyW"),r=this.keysDown.has("ArrowDown")||this.keysDown.has("KeyS"),a=(n?1:0)-(t?1:0),o=(r?1:0)-(s?1:0),l=Math.min(1,e*12);if(this.keyTiltX+=(a*ut-this.keyTiltX)*l,this.keyTiltY+=(o*ut-this.keyTiltY)*l,this.activePointerId===null){const d=Math.exp(-8.5*e);this.pointerTiltX*=d,this.pointerTiltY*=d,Math.abs(this.pointerTiltX)<.002&&(this.pointerTiltX=0),Math.abs(this.pointerTiltY)<.002&&(this.pointerTiltY=0)}let c,h;this.mode==="GYRO"?(c=zt(this.gyroTiltX+this.keyTiltX,-ut,ut),h=zt(this.gyroTiltY+this.keyTiltY,-ut,ut)):(c=zt(this.pointerTiltX+this.keyTiltX,-ut,ut),h=zt(this.pointerTiltY+this.keyTiltY,-ut,ut));const u=this.pendingFlipImpulse;return this.pendingFlipImpulse=0,{tiltX:c,tiltY:h,flame:this.flame,flipImpulse:u}}dispose(){this.detachSensorListeners(),this.targetEl.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp)}notifyGesture(){this.hasTriggeredGesture||(this.hasTriggeredGesture=!0,this.callbacks.onFirstGesture?.())}bindEvents(){this.targetEl.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp)}attachSensorListeners(){this.gyroListening||(this.gyroListening=!0,window.addEventListener("deviceorientation",this.onDeviceOrientation),window.addEventListener("devicemotion",this.onDeviceMotion))}detachSensorListeners(){this.gyroListening&&(this.gyroListening=!1,window.removeEventListener("deviceorientation",this.onDeviceOrientation),window.removeEventListener("devicemotion",this.onDeviceMotion))}onPointerDown=e=>{if(e.target===this.targetEl){this.notifyGesture(),this.activePointerId=e.pointerId,this.dragStartX=e.clientX,this.dragStartY=e.clientY,this.lastSamples=[{t:performance.now(),x:e.clientX,y:e.clientY}];try{this.targetEl.setPointerCapture(e.pointerId)}catch{}}};onPointerMove=e=>{if(this.activePointerId!==e.pointerId)return;const t=performance.now();for(this.lastSamples.push({t,x:e.clientX,y:e.clientY});this.lastSamples.length>1&&t-this.lastSamples[0].t>120;)this.lastSamples.shift();if(this.mode==="TOUCH"){const n=Math.min(window.innerWidth,window.innerHeight)*.24,s=Math.max(95,Math.min(185,n)),r=e.clientX-this.dragStartX,a=e.clientY-this.dragStartY;this.pointerTiltX=zt(r/s*ut,-ut,ut),this.pointerTiltY=zt(a/s*ut,-ut,ut)}};onPointerUp=e=>{if(this.activePointerId===e.pointerId){if(this.activePointerId=null,e.type!=="pointercancel"&&this.lastSamples.length>=2){const t=this.lastSamples[0],n={t:performance.now(),y:e.clientY,x:e.clientX},s=Math.max(.016,(n.t-t.t)/1e3),r=n.y-t.y,a=n.x-t.x,o=r/s;if((r<-44&&o<-520||r>68&&o>1250)&&Math.abs(r)>Math.abs(a)*1.15){const c=zt(Math.abs(o)/1450,.72,1);this.triggerFlip(c)}}this.lastSamples=[]}};onKeyDown=e=>{if(this.notifyGesture(),!(e.defaultPrevented||e.target instanceof Element&&e.target.closest('[role="dialog"]')))if(this.keysDown.add(e.code),e.code==="Space")e.preventDefault(),e.repeat||this.triggerFlip(.92);else if(e.code==="Digit1")this.setFlame("low");else if(e.code==="Digit2")this.setFlame("medium");else if(e.code==="Digit3")this.setFlame("high");else if(e.code==="KeyF"&&!e.repeat){const t=["low","medium","high"],n=t[(t.indexOf(this.flame)+1)%t.length];this.setFlame(n)}else e.code==="KeyR"&&!e.repeat?this.callbacks.onQuickReset?.():e.code==="Enter"&&!e.repeat&&this.callbacks.onQuickPlate?.()};onKeyUp=e=>{this.keysDown.delete(e.code)};onDeviceOrientation=e=>{if(this.mode!=="GYRO"||e.beta===null||e.gamma===null)return;const t=e.alpha??0,n=Qd(),s=Zd(t,e.beta,e.gamma,n);this.latestOrientationQuat=s,this.zeroQuat||(this.zeroQuat=s);const{tiltX:r,tiltY:a}=Kd(this.zeroQuat,s);this.gyroTiltX+=(r-this.gyroTiltX)*.24,this.gyroTiltY+=(a-this.gyroTiltY)*.24};onDeviceMotion=e=>{if(this.mode!=="GYRO")return;const t=typeof performance<"u"?performance.now():Date.now(),n=jd(this.flickState,e,t);n.triggered&&this.triggerFlip(n.strength)}}function _c(){try{if(typeof navigator>"u")return;const i=navigator;i.audioSession&&i.audioSession.type!=="playback"&&(i.audioSession.type="playback")}catch{}}function tf(i=800,e=8e3){const t=i*2,n=new ArrayBuffer(44+t),s=new DataView(n),r=(a,o)=>{for(let l=0;l<o.length;l+=1)s.setUint8(a+l,o.charCodeAt(l))};return r(0,"RIFF"),s.setUint32(4,36+t,!0),r(8,"WAVE"),r(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,1,!0),s.setUint32(24,e,!0),s.setUint32(28,e*2,!0),s.setUint16(32,2,!0),s.setUint16(34,16,!0),r(36,"data"),s.setUint32(40,t,!0),new Uint8Array(n)}let Es=null;function nf(){if(Es)return Es;const i=tf(400,8e3);if(typeof btoa=="function"){let e="";for(let t=0;t<i.length;t+=1)e+=String.fromCharCode(i[t]);Es=`data:audio/wav;base64,${btoa(e)}`}else Es="";return Es}function As(){const i=globalThis.wx;return i&&typeof i=="object"?i:null}function sf(i){if(!i)return!1;try{const e=i.getDeviceInfo?.()??i.getSystemInfoSync?.();if(!e||String(e.platform??"").toLowerCase()!=="ios")return!1;const n=String(e.system??"").match(/(\d+)(?:\.(\d+))?/);if(!n)return!1;const s=Number(n[1]),r=Number(n[2]??"0");return s>17||s===17&&r>=5}catch{return!1}}class rf{ctx=null;silentAudioEl=null;rawBuffers=new Map;callbacks;lifecycleBound=!1;hidden=!1;iosUnmuted=!1;constructor(e={}){this.callbacks=e,_c()}getContext(){return this.ctx}isHidden(){return this.hidden}hasRawBuffer(e){return this.rawBuffers.has(e)}unmuteIOS(){if(_c(),this.iosUnmuted||typeof document>"u")return;const e=nf();if(e)try{const t=document.createElement("audio");t.setAttribute("playsinline",""),t.setAttribute("webkit-playsinline",""),t.preload="auto",t.loop=!1,t.muted=!1,t.src=e,this.silentAudioEl=t;const n=t.play?.();n&&typeof n.catch=="function"&&n.catch(()=>{}),this.iosUnmuted=!0}catch{}}ensureContext(){return this.unmuteIOS(),this.bindLifecycle(),this.ctx||(this.ctx=this.createRawContext()),this.ctx&&this.ctx.state==="suspended"&&!this.hidden&&this.ctx.resume?.().catch(()=>{}),this.ctx}async loadAndDecode(e,t=this.ctx){if(!t||typeof t.decodeAudioData!="function")return null;let n=this.rawBuffers.get(e);if(!n){const s=await this.fetchRawArrayBuffer(e);if(!s||s.byteLength===0)return null;n=s,this.rawBuffers.set(e,n)}try{const s=n.slice(0);return await t.decodeAudioData(s)}catch{return null}}rebuildContext(){if(this.ctx){try{this.ctx.close?.().catch(()=>{})}catch{}this.ctx=null}const e=this.createRawContext();return this.ctx=e,e&&(e.state==="suspended"&&!this.hidden&&e.resume?.().catch(()=>{}),this.callbacks.onContextRebuilt?.(e)),e}dispose(){if(this.unbindLifecycle(),this.silentAudioEl){try{this.silentAudioEl.pause?.(),this.silentAudioEl.src=""}catch{}this.silentAudioEl=null}if(this.ctx){try{this.ctx.close?.().catch(()=>{})}catch{}this.ctx=null}this.rawBuffers.clear()}createRawContext(){const e=As();if(e&&typeof e.createWebAudioContext=="function")try{return e.createWebAudioContext()}catch{}if(typeof window>"u")return null;const t=window.AudioContext||window.webkitAudioContext;return t?new t:null}async fetchRawArrayBuffer(e){const t=As();if(t&&typeof t.getFileSystemManager=="function"){const n=t.getFileSystemManager(),s=e.replace(/^\.\//,""),r=await new Promise(a=>{try{n.readFile({filePath:s,success:o=>{a(o.data instanceof ArrayBuffer?o.data:null)},fail:()=>a(null)})}catch{a(null)}});if(r)return r}if(typeof fetch!="function")return null;try{const n=await fetch(e);return n.ok?await n.arrayBuffer():null}catch{return null}}handleVisibilityChange=()=>{const e=typeof document<"u"?!!document.hidden:!1;this.setHiddenState(e)};handlePageHide=()=>{this.setHiddenState(!0)};handlePageShow=()=>{this.setHiddenState(!1)};handleWeChatHide=()=>{this.setHiddenState(!0)};handleWeChatShow=()=>{this.hidden=!1;const e=As();if(this.ctx&&sf(e)){this.rebuildContext(),this.callbacks.onVisibilityChange?.(!0);return}this.setHiddenState(!1)};setHiddenState(e){if(this.hidden=e,e){this.callbacks.onVisibilityChange?.(!1),this.ctx&&this.ctx.state==="running"&&typeof this.ctx.suspend=="function"&&this.ctx.suspend().catch(()=>{});try{this.silentAudioEl?.pause?.()}catch{}}else this.ctx&&this.ctx.state==="suspended"&&typeof this.ctx.resume=="function"&&this.ctx.resume().catch(()=>{}),this.callbacks.onVisibilityChange?.(!0)}bindLifecycle(){if(this.lifecycleBound)return;this.lifecycleBound=!0,typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.handlePageHide),window.addEventListener("pageshow",this.handlePageShow));const e=As();e&&(e.onHide?.(this.handleWeChatHide),e.onShow?.(this.handleWeChatShow),e.onAudioInterruptionBegin?.(this.handleWeChatHide),e.onAudioInterruptionEnd?.(this.handleWeChatShow))}unbindLifecycle(){if(!this.lifecycleBound)return;this.lifecycleBound=!1,typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.handlePageHide),window.removeEventListener("pageshow",this.handlePageShow));const e=As();e&&(e.offHide?.(this.handleWeChatHide),e.offShow?.(this.handleWeChatShow),e.offAudioInterruptionBegin?.(this.handleWeChatHide),e.offAudioInterruptionEnd?.(this.handleWeChatShow))}}const af=55,of=1500,lf={"flip-launch":"light","land-light":"light","land-medium":"medium","land-heavy":"heavy","rim-clink":"light","burn-warn":"light","flame-click":"light","plate-clink":"medium","ui-tap":"light"},cf={"flip-launch":12,"land-light":16,"land-medium":24,"land-heavy":32,"rim-clink":[10,26,12],"burn-warn":[10,45,10],"flame-click":10,"plate-clink":[12,32,20],"ui-tap":10};function pu(){const i=globalThis.wx;return i&&typeof i.vibrateShort=="function"?i:null}function hf(){if(typeof navigator>"u"||typeof document>"u")return!1;const i=navigator.userAgent||"";return/iPad|iPhone|iPod/i.test(i)?!0:navigator.platform==="MacIntel"&&(navigator.maxTouchPoints??0)>1}function uf(){return pu()?"wechat":typeof navigator<"u"&&typeof navigator.vibrate=="function"?"android-vibrate":hf()?"ios-switch":"noop"}function df(){return typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now()}function ff(i={}){const e=i.backend??uf(),t=i.nowMs??df,n=i.isMuted??(()=>!1);let s=-1/0,r=-1/0;const a=(l,c=!1)=>{if(c||n()||e==="ios-switch"||e==="noop")return!1;const h=t();if(h-s<af||l==="burn-warn"&&h-r<of)return!1;if(e==="wechat"){const u=pu();if(!u)return!1;const d=lf[l];try{u.vibrateShort({type:d,fail:f=>{const g=String(f?.errMsg??"");if(g.includes("style is not support")||g.includes("not support"))try{u.vibrateShort({})}catch{}}})}catch{try{u.vibrateShort({})}catch{return!1}}return s=h,l==="burn-warn"&&(r=h),!0}if(e==="android-vibrate"){if(typeof navigator>"u"||typeof navigator.vibrate!="function")return!1;try{const u=!!navigator.vibrate(cf[l]);return u&&(s=h,l==="burn-warn"&&(r=h)),u}catch{return!1}}return!1};return{backend:e,trigger:a,attachButton:(l,c="ui-tap")=>{if(e==="ios-switch"&&typeof document<"u"){const h=l.style.position,u=l.style.overflow;l.style.position||(l.style.position="relative"),l.style.overflow="hidden";const d=document.createElement("input");d.type="checkbox",d.setAttribute("switch",""),d.setAttribute("aria-hidden","true"),d.tabIndex=-1,d.dataset.iosHapticSwitch="1",d.style.position="absolute",d.style.inset="0",d.style.width="100%",d.style.height="100%",d.style.margin="0",d.style.padding="0",d.style.opacity="0",d.style.cursor="pointer",d.style.zIndex="2";let f=!1;const g=m=>{m.stopPropagation()},v=()=>{if(!(f||l.disabled)){f=!0;try{l.click()}finally{f=!1}}};return d.addEventListener("click",g),d.addEventListener("change",v),l.appendChild(d),()=>{d.removeEventListener("click",g),d.removeEventListener("change",v),d.parentElement===l&&l.removeChild(d),l.style.position=h,l.style.overflow=u}}if(e==="wechat"||e==="android-vibrate"){const h=()=>{a(c)};return l.addEventListener("click",h),()=>{l.removeEventListener("click",h)}}return()=>{}}}}const pf=.5;function sn(i,e,t){return i<e?e:i>t?t:i}function mf(i){return i.seed=i.seed*16807%2147483647,(i.seed-1)/2147483646}function gf(i,e=1337){const t={seed:e};let n=0;for(let s=0;s<i.length;s+=1){const r=mf(t)*2-1,a=r*.72+n*.28;n=r,i[s]=a*.65}}const ur={sizzleBed:"./audio/sizzle-bed.mp3",crustCrackle:"./audio/crust-crackle.mp3",searDrop:"./audio/sear-drop.mp3",ironClang:"./audio/iron-clang.mp3"},Aa=.5,vf=4,xf=2.5,yf=6,Ca=.85;class _f{adapter;haptics;disableAssetFetch;ctx=null;fallbackNoiseBuffer=null;sizzleBedBuffer=null;crustCrackleBuffer=null;searDropBuffer=null;ironClangBuffer=null;masterGain=null;compressor=null;sizzlePanner=null;bedSource=null;bedFilter=null;bedGain=null;crackleSource=null;crackleFilter=null;crackleGain=null;persistentNodeCount=0;coreLoopNodeCount=0;activeVoices=0;assetsLoading=!1;assetsLoadedForCtx=null;lastRimAudioTime=-1/0;muted=!1;unlocked=!1;disposed=!1;constructor(e={}){this.disableAssetFetch=e.disableAssetFetch??!1,this.haptics=e.haptics??ff({isMuted:()=>this.muted}),this.adapter=new rf({onVisibilityChange:t=>this.handleVisibilityChange(t),onContextRebuilt:t=>this.handleContextRebuilt(t)})}getHaptics(){return this.haptics}getGraphStats(){const e=[this.fallbackNoiseBuffer,this.sizzleBedBuffer,this.crustCrackleBuffer,this.searDropBuffer,this.ironClangBuffer];let t=0;for(const n of e)n&&(t+=n.length*n.numberOfChannels*4);return{persistentNodes:this.persistentNodeCount,coreLoopNodes:this.coreLoopNodeCount,activeVoices:this.activeVoices,decodedPcmBytes:t,usingRealBeds:!!(this.sizzleBedBuffer&&this.crustCrackleBuffer)}}unlock(){if(this.disposed)return;const e=this.adapter.ensureContext();e&&(this.ctx!==e&&(this.ctx=e,this.setupGraph(e)),e.state==="suspended"&&!this.adapter.isHidden()&&e.resume?.().catch(()=>{}),this.unlocked=!0,!this.disableAssetFetch&&!this.assetsLoading&&this.assetsLoadedForCtx!==e&&this.loadRealAssets(e))}isMuted(){return this.muted}setMuted(e){this.muted=e,this.applyMasterGain()}toggleMute(){return this.setMuted(!this.muted),this.muted}update(e,t,n="steak"){if(!this.ctx||!this.unlocked||this.ctx.state!=="running"||this.adapter.isHidden())return;const s=this.ctx.currentTime,r=sn(e.sizzleIntensity,0,1.5),a=sn(e.activeOilCoverage,0,1),o=sn(e.burnIntensity,0,1.5),l=Math.max(0,1-e.airborneRatio*1.15),c=r*l,u=l<.05||c<.02?.018:.045;if(this.bedGain&&this.bedFilter&&this.bedSource){const m=this.sizzleBedBuffer?1:.42,p=c*(.28+a*.24)*m,S=860+c*980+a*320,y=sn(.9+c*.2+(1-a)*.04,.88,1.16);this.bedGain.gain.setTargetAtTime(p,s,u),this.bedFilter.frequency.setTargetAtTime(S,s,.06),this.bedSource.playbackRate.setTargetAtTime(y,s,.08)}const d=1-a,f=c>.28?sn((c-.28)*d*1.35,0,1):0,g=o>.1?sn((o-.08)*1.15,0,1):0,v=Math.max(c*(.46+a*.28),f*.85,g)*l;if(this.crackleGain&&this.crackleFilter&&this.crackleSource){const m=this.crustCrackleBuffer?1:.32,p=v*.44*m,S=g>.15||d>.72?5e3+g*2200+f*900:2600+c*1600+a*500,y=sn(.92+c*.16+g*.08,.88,1.18);this.crackleGain.gain.setTargetAtTime(p,s,u),this.crackleFilter.frequency.setTargetAtTime(S,s,.05),this.crackleSource.playbackRate.setTargetAtTime(y,s,.08)}if(this.sizzlePanner){const m=sn(e.sizzlePanX*.65,-.65,.65);this.sizzlePanner.pan.setTargetAtTime(m,s,.06)}if(o>.75&&l>.5&&this.haptics.trigger("burn-warn",this.muted),e.flipLaunched>0&&(this.playFlipSwoosh(),this.haptics.trigger("flip-launch",this.muted)),e.landedImpact>.35){const m=sn(e.landedImpact/3.2,.2,1);this.playLandingSearBurst(m,a,n);const p=n==="mini-pan"||e.landedImpact>2.2?"land-heavy":n==="gyoza"||e.landedImpact<1.1?"land-light":"land-medium";this.haptics.trigger(p,this.muted)}e.rimImpact>.12&&s-this.lastRimAudioTime>=.11&&(this.lastRimAudioTime=s,this.playRimImpact(sn(e.rimImpact,.12,1),n),this.haptics.trigger("rim-clink",this.muted)),e.escapedNow>0&&this.playEscapedFlyOut()}playDropIn(e="steak"){!this.ctx||!this.unlocked||this.muted||this.adapter.isHidden()||(this.ctx.state==="suspended"&&this.ctx.resume?.().catch(()=>{}),this.playLandingSearBurst(.45,.72,e))}playFlameClick(e="medium"){if(this.haptics.trigger("flame-click",this.muted),!this.ctx||!this.unlocked||this.muted||this.adapter.isHidden())return;this.ctx.state==="suspended"&&this.ctx.resume?.().catch(()=>{});const t=this.ctx.currentTime,n=this.getOneShotDestination();if(!n)return;const s=this.ctx.createOscillator(),r=this.ctx.createGain();if(this.acquireVoice(s,[s,r])){const a=e==="high"?1950:e==="low"?1320:1620;s.type="triangle",s.frequency.setValueAtTime(a,t),s.frequency.exponentialRampToValueAtTime(a*.45,t+.018),r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.16,t+.002),r.gain.exponentialRampToValueAtTime(1e-4,t+.022),s.connect(r),r.connect(n),s.start(t),s.stop(t+.026)}if(this.fallbackNoiseBuffer){const a=this.ctx.createBufferSource();a.buffer=this.fallbackNoiseBuffer;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.Q.value=1.4;const l=e==="high"?680:e==="low"?320:480;o.frequency.setValueAtTime(l,t+.008),o.frequency.exponentialRampToValueAtTime(140,t+.12);const c=this.ctx.createGain(),h=e==="high"?.2:e==="low"?.09:.14;c.gain.setValueAtTime(1e-4,t+.008),c.gain.linearRampToValueAtTime(h,t+.024),c.gain.exponentialRampToValueAtTime(1e-4,t+.13),this.acquireVoice(a,[a,o,c])&&(a.connect(o),o.connect(c),c.connect(n),a.start(t+.008,.04,.14))}}playPlateClink(e){if(this.haptics.trigger("plate-clink",this.muted),!this.ctx||!this.masterGain||this.muted||this.adapter.isHidden())return;this.ctx.state==="suspended"&&this.ctx.resume?.().catch(()=>{});const t=this.ctx.currentTime,n=this.getOneShotDestination();if(!n)return;const s=[{freq:2140,gain:.19,decay:.22},{freq:3420,gain:.12,decay:.16},{freq:5280,gain:.06,decay:.1}];for(const r of s){const a=this.ctx.createOscillator(),o=this.ctx.createGain();if(!this.acquireVoice(a,[a,o]))break;a.type="sine",a.frequency.setValueAtTime(r.freq,t),a.frequency.exponentialRampToValueAtTime(r.freq*.985,t+r.decay),o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(r.gain,t+.004),o.gain.exponentialRampToValueAtTime(1e-4,t+r.decay),a.connect(o),o.connect(n),a.start(t),a.stop(t+r.decay+.02)}if(e==="S+"||e==="S"){const r=this.ctx.createOscillator(),a=this.ctx.createGain();this.acquireVoice(r,[r,a])&&(r.type="sine",r.frequency.setValueAtTime(e==="S+"?880:784,t+.06),r.frequency.exponentialRampToValueAtTime(e==="S+"?1318.5:1046.5,t+.18),a.gain.setValueAtTime(1e-4,t+.06),a.gain.linearRampToValueAtTime(.09,t+.08),a.gain.exponentialRampToValueAtTime(1e-4,t+.36),r.connect(a),a.connect(n),r.start(t+.06),r.stop(t+.38))}else if(e==="CHARCOAL"||e==="SPILLED"){const r=this.ctx.createOscillator(),a=this.ctx.createGain();this.acquireVoice(r,[r,a])&&(r.type="triangle",r.frequency.setValueAtTime(e==="SPILLED"?210:165,t+.07),r.frequency.exponentialRampToValueAtTime(e==="SPILLED"?72:82,t+.3),a.gain.setValueAtTime(1e-4,t+.07),a.gain.linearRampToValueAtTime(.14,t+.09),a.gain.exponentialRampToValueAtTime(1e-4,t+.32),r.connect(a),a.connect(n),r.start(t+.07),r.stop(t+.34))}}dispose(){this.disposed=!0,this.stopBedSources(),this.ctx=null,this.masterGain=null,this.compressor=null,this.sizzlePanner=null,this.bedFilter=null,this.bedGain=null,this.crackleFilter=null,this.crackleGain=null,this.fallbackNoiseBuffer=null,this.sizzleBedBuffer=null,this.crustCrackleBuffer=null,this.searDropBuffer=null,this.ironClangBuffer=null,this.persistentNodeCount=0,this.coreLoopNodeCount=0,this.activeVoices=0,this.adapter.dispose()}handleVisibilityChange(e){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t);const n=e&&!this.muted?Ca:0;this.masterGain.gain.setTargetAtTime(n,t,.015)}handleContextRebuilt(e){this.disposed||(this.stopBedSources(),this.ctx=e,this.sizzleBedBuffer=null,this.crustCrackleBuffer=null,this.searDropBuffer=null,this.ironClangBuffer=null,this.assetsLoadedForCtx=null,this.setupGraph(e),this.disableAssetFetch||this.loadRealAssets(e))}applyMasterGain(){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(e);const t=this.muted||this.adapter.isHidden()?0:Ca;this.masterGain.gain.setTargetAtTime(t,e,.02)}getOneShotDestination(){return this.compressor??this.masterGain}acquireVoice(e,t){if(this.activeVoices>=yf)return!1;this.activeVoices+=1;let n=!1;const s=()=>{if(!n){n=!0,this.activeVoices=Math.max(0,this.activeVoices-1);for(const r of t)try{r.disconnect?.()}catch{}}};return e.onended=s,!0}stopBedSources(){for(const e of[this.bedSource,this.crackleSource])if(e){try{e.stop()}catch{}try{e.disconnect?.()}catch{}}this.bedSource=null,this.crackleSource=null}setupGraph(e){const t=Math.min(e.sampleRate||32e3,32e3),n=Math.max(512,Math.round(t*pf)),s=e.createBuffer(1,n,t);gf(s.getChannelData(0),1337),this.fallbackNoiseBuffer=s;let r=0;const a=e.createGain();a.gain.value=this.muted||this.adapter.isHidden()?0:Ca,a.connect(e.destination),this.masterGain=a,r+=1;let o=a;if(typeof e.createDynamicsCompressor=="function"){const m=e.createDynamicsCompressor();m.threshold.value=-14,m.knee.value=12,m.ratio.value=6,m.attack.value=.003,m.release.value=.12,m.connect(a),this.compressor=m,o=m,r+=1}else this.compressor=null;let l=o;if(typeof e.createStereoPanner=="function"){const m=e.createStereoPanner();m.pan.value=0,m.connect(o),this.sizzlePanner=m,l=m,r+=1}else this.sizzlePanner=null;const c=e.createBiquadFilter();c.type="bandpass",c.frequency.value=1250,c.Q.value=.72;const h=e.createGain();h.gain.value=0,c.connect(h),h.connect(l),this.bedFilter=c,this.bedGain=h;const u=e.createBiquadFilter();u.type="highpass",u.frequency.value=3200,u.Q.value=.7;const d=e.createGain();d.gain.value=0,u.connect(d),d.connect(l),this.crackleFilter=u,this.crackleGain=d;const f=e.currentTime,g=this.createBedSource(e,s,!1,0,f);g.connect(c),this.bedSource=g;const v=this.createBedSource(e,s,!1,0,f);v.connect(u),this.crackleSource=v,this.coreLoopNodeCount=6,this.persistentNodeCount=r+this.coreLoopNodeCount}createBedSource(e,t,n,s,r){const a=e.createBufferSource();if(a.buffer=t,a.loop=!0,n){const o=s+Aa;(typeof t.duration=="number"&&t.duration>0?t.duration:t.length/Math.max(1,e.sampleRate||32e3))>=o-.05?(a.loopStart=Aa,a.loopEnd=o,a.start(r,Aa)):a.start(r,0)}else a.start(r,0);return a}async loadRealAssets(e){this.assetsLoading=!0;try{const[t,n,s,r]=await Promise.all([this.adapter.loadAndDecode(ur.sizzleBed,e),this.adapter.loadAndDecode(ur.crustCrackle,e),this.adapter.loadAndDecode(ur.searDrop,e),this.adapter.loadAndDecode(ur.ironClang,e)]);if(this.disposed||this.ctx!==e)return;this.assetsLoadedForCtx=e,s&&(this.searDropBuffer=s),r&&(this.ironClangBuffer=r);const a=e.currentTime+.01;if(t&&this.bedFilter){this.sizzleBedBuffer=t;const o=this.bedSource,l=this.createBedSource(e,t,!0,vf,a);l.connect(this.bedFilter),this.bedSource=l;try{o?.stop(a),o?.disconnect?.()}catch{}}if(n&&this.crackleFilter){this.crustCrackleBuffer=n;const o=this.crackleSource,l=this.createBedSource(e,n,!0,xf,a);l.connect(this.crackleFilter),this.crackleSource=l;try{o?.stop(a),o?.disconnect?.()}catch{}}}finally{this.assetsLoading=!1}}playFlipSwoosh(){if(!this.ctx||!this.fallbackNoiseBuffer||this.muted)return;const e=this.getOneShotDestination();if(!e)return;const t=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.fallbackNoiseBuffer;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.Q.value=2.4,s.frequency.setValueAtTime(280,t),s.frequency.exponentialRampToValueAtTime(1240,t+.1),s.frequency.exponentialRampToValueAtTime(340,t+.23);const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.24,t+.05),r.gain.exponentialRampToValueAtTime(1e-4,t+.24),this.acquireVoice(n,[n,s,r])&&(n.connect(s),s.connect(r),r.connect(e),n.start(t,0,.26))}playLandingSearBurst(e,t,n){if(!this.ctx||this.muted)return;const s=this.getOneShotDestination();if(!s)return;const r=this.ctx.currentTime;if(this.searDropBuffer){const u=this.ctx.createBufferSource();u.buffer=this.searDropBuffer,u.playbackRate.value=sn(.94+e*.14,.9,1.12);const d=this.ctx.createGain(),f=(.58+e*.42)*(.76+t*.24);d.gain.setValueAtTime(1e-4,r),d.gain.linearRampToValueAtTime(f,r+.008),d.gain.exponentialRampToValueAtTime(1e-4,r+.72),this.acquireVoice(u,[u,d])&&(u.connect(d),d.connect(s),u.start(r,0,.76))}else if(this.fallbackNoiseBuffer){const u=this.ctx.createBufferSource();u.buffer=this.fallbackNoiseBuffer;const d=this.ctx.createBiquadFilter();d.type="bandpass",d.Q.value=.72,d.frequency.setValueAtTime(1450,r),d.frequency.exponentialRampToValueAtTime(4800+t*1200,r+.045),d.frequency.exponentialRampToValueAtTime(2500,r+.34);const f=this.ctx.createGain(),g=(.34+e*.28)*(.7+t*.3);f.gain.setValueAtTime(1e-4,r),f.gain.linearRampToValueAtTime(g,r+.01),f.gain.exponentialRampToValueAtTime(1e-4,r+.36),this.acquireVoice(u,[u,d,f])&&(u.connect(d),d.connect(f),f.connect(s),u.start(r,0,.38))}const a=n==="mini-pan"?1.15:n==="steak"||n==="tv"?1:n==="phone"?.78:.68,o=this.ctx.createOscillator(),l=this.ctx.createGain();this.acquireVoice(o,[o,l])&&(o.type="sine",o.frequency.setValueAtTime(82,r),o.frequency.exponentialRampToValueAtTime(58,r+.065),l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(.32*e*a,r+.005),l.gain.exponentialRampToValueAtTime(1e-4,r+.072),o.connect(l),l.connect(s),o.start(r),o.stop(r+.08));const c=this.ctx.createOscillator(),h=this.ctx.createGain();if(this.acquireVoice(c,[c,h])&&(c.type="triangle",c.frequency.setValueAtTime(190,r),c.frequency.exponentialRampToValueAtTime(95,r+.045),h.gain.setValueAtTime(1e-4,r),h.gain.linearRampToValueAtTime(.24*e*a,r+.004),h.gain.exponentialRampToValueAtTime(1e-4,r+.052),c.connect(h),h.connect(s),c.start(r),c.stop(r+.06)),n==="mini-pan")this.playCastIronClang(e*.78,.96);else if(n==="phone"||n==="tv"){const u=n==="phone"?2480:1220,d=n==="phone"?.048:.062,f=this.ctx.createOscillator(),g=this.ctx.createGain();this.acquireVoice(f,[f,g])&&(f.type="sine",f.frequency.setValueAtTime(u,r),f.frequency.exponentialRampToValueAtTime(u*.92,r+d),g.gain.setValueAtTime(1e-4,r),g.gain.linearRampToValueAtTime(.14*e,r+.002),g.gain.exponentialRampToValueAtTime(1e-4,r+d),f.connect(g),g.connect(s),f.start(r),f.stop(r+d+.015));const v=this.ctx.createOscillator(),m=this.ctx.createGain();this.acquireVoice(v,[v,m])&&(v.type="triangle",v.frequency.setValueAtTime(n==="phone"?310:215,r),v.frequency.exponentialRampToValueAtTime(105,r+.048),m.gain.setValueAtTime(1e-4,r),m.gain.linearRampToValueAtTime(.18*e,r+.003),m.gain.exponentialRampToValueAtTime(1e-4,r+.056),v.connect(m),m.connect(s),v.start(r),v.stop(r+.065))}else if(n==="gyoza"){const u=this.ctx.createOscillator(),d=this.ctx.createGain();this.acquireVoice(u,[u,d])&&(u.type="triangle",u.frequency.setValueAtTime(1480,r),u.frequency.exponentialRampToValueAtTime(620,r+.032),d.gain.setValueAtTime(1e-4,r),d.gain.linearRampToValueAtTime(.09*e,r+.002),d.gain.exponentialRampToValueAtTime(1e-4,r+.038),u.connect(d),d.connect(s),u.start(r),u.stop(r+.045))}}playRimImpact(e,t){const n=t==="mini-pan"?1.05:t==="phone"?1.32:1.18,s=t==="mini-pan"?.56:t==="phone"?.42:.34;this.playCastIronClang(e*s,n)}playCastIronClang(e,t){if(!this.ctx||this.muted)return;const n=this.getOneShotDestination();if(!n)return;const s=this.ctx.currentTime;if(this.ironClangBuffer){const o=this.ctx.createBufferSource();o.buffer=this.ironClangBuffer,o.playbackRate.value=t;const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(sn(e,.05,.85),s+.004),l.gain.exponentialRampToValueAtTime(1e-4,s+.44),this.acquireVoice(o,[o,l])&&(o.connect(l),l.connect(n),o.start(s,0,.46));return}const r=this.ctx.createOscillator(),a=this.ctx.createGain();this.acquireVoice(r,[r,a])&&(r.type="triangle",r.frequency.setValueAtTime(920*t,s),r.frequency.exponentialRampToValueAtTime(840*t,s+.16),a.gain.setValueAtTime(1e-4,s),a.gain.linearRampToValueAtTime(sn(e*.45,.04,.36),s+.003),a.gain.exponentialRampToValueAtTime(1e-4,s+.18),r.connect(a),a.connect(n),r.start(s),r.stop(s+.2))}playEscapedFlyOut(){if(!this.ctx||this.muted)return;const e=this.getOneShotDestination();if(!e)return;const t=this.ctx.currentTime;if(this.fallbackNoiseBuffer){const r=this.ctx.createBufferSource();r.buffer=this.fallbackNoiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.Q.value=3.2,a.frequency.setValueAtTime(420,t),a.frequency.exponentialRampToValueAtTime(1620,t+.13),a.frequency.exponentialRampToValueAtTime(260,t+.34);const o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(.22,t+.07),o.gain.exponentialRampToValueAtTime(1e-4,t+.36),this.acquireVoice(r,[r,a,o])&&(r.connect(a),a.connect(o),o.connect(e),r.start(t,0,.38))}const n=this.ctx.createOscillator(),s=this.ctx.createGain();this.acquireVoice(n,[n,s])&&(n.type="sine",n.frequency.setValueAtTime(132,t+.26),n.frequency.exponentialRampToValueAtTime(52,t+.36),s.gain.setValueAtTime(1e-4,t+.26),s.gain.linearRampToValueAtTime(.18,t+.27),s.gain.exponentialRampToValueAtTime(1e-4,t+.38),n.connect(s),s.connect(e),n.start(t+.26),n.stop(t+.4))}}const Mc=[{id:"pbr",labelZh:"写实",labelEn:"PBR",title:"写实 PBR · Tactile Photo"},{id:"cel",labelZh:"赛璐璐",labelEn:"Cel",title:"赛璐璐 · Storybook Toon"},{id:"pixel",labelZh:"3D像素",labelEn:"Pixel",title:"3D 像素 · Crisp Pixel 3D"}],mu="sizzle:art-style";function Sc(i){if(!i)return null;const e=i.trim().toLowerCase();return e==="pbr"||e==="cel"||e==="pixel"?e:null}function Mf(){try{const i=new URLSearchParams(window.location.search),e=Sc(i.get("art"));if(e)return e}catch{}try{const i=Sc(window.localStorage.getItem(mu));if(i)return i}catch{}return"pbr"}function Sf(i){try{window.localStorage.setItem(mu,i)}catch{}try{const e=new URL(window.location.href);e.searchParams.set("art",i),window.history.replaceState(null,"",e.toString())}catch{}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Cl="174",bf=0,bc=1,Tf=2,gu=1,vu=2,Gn=3,ei=0,Ut=1,Cn=2,ui=0,ls=1,aa=2,Tc=3,wc=4,wf=5,Ci=100,Ef=101,Af=102,Cf=103,Rf=104,Pf=200,Lf=201,Df=202,If=203,Ro=204,Po=205,kf=206,Ff=207,zf=208,Bf=209,Uf=210,Nf=211,Of=212,Gf=213,Hf=214,Lo=0,Do=1,Io=2,ps=3,ko=4,Fo=5,zo=6,Bo=7,xu=0,Vf=1,Wf=2,Pn=0,Xf=1,qf=2,Yf=3,Uo=4,$f=5,Zf=6,Kf=7,yu=300,ms=301,gs=302,No=303,Oo=304,ya=306,Bt=1e3,qn=1001,Go=1002,it=1003,jf=1004,dr=1005,Rt=1006,Ra=1007,bn=1008,cn=1009,_u=1010,Mu=1011,Js=1012,Rl=1013,ki=1014,Yn=1015,sr=1016,Pl=1017,Ll=1018,vs=1020,Su=35902,bu=1021,Tu=1022,Zt=1023,wu=1024,Eu=1025,cs=1026,xs=1027,Au=1028,Dl=1029,Cu=1030,Il=1031,kl=1033,jr=33776,Jr=33777,Qr=33778,ea=33779,Ho=35840,Vo=35841,Wo=35842,Xo=35843,qo=36196,Yo=37492,$o=37496,Zo=37808,Ko=37809,jo=37810,Jo=37811,Qo=37812,el=37813,tl=37814,nl=37815,il=37816,sl=37817,rl=37818,al=37819,ol=37820,ll=37821,ta=36492,cl=36494,hl=36495,Ru=36283,ul=36284,dl=36285,fl=36286,Jf=3200,Qf=3201,Fl=0,ep=1,pn="",mt="srgb",ys="srgb-linear",oa="linear",ct="srgb",Ni=7680,Ec=519,tp=512,np=513,ip=514,Pu=515,sp=516,rp=517,ap=518,op=519,pl=35044,Ac="300 es",$n=2e3,la=2001;class Ss{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Cc=1234567;const Gs=Math.PI/180,Qs=180/Math.PI;function Ln(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function zl(i,e){return(i%e+e)%e}function lp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function cp(i,e,t){return i!==e?(t-i)/(e-i):0}function Hs(i,e,t){return(1-t)*i+t*e}function hp(i,e,t,n){return Hs(i,e,1-Math.exp(-t*n))}function up(i,e=1){return e-Math.abs(zl(i,e*2)-e)}function dp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function fp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function pp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function mp(i,e){return i+Math.random()*(e-i)}function gp(i){return i*(.5-Math.random())}function vp(i){i!==void 0&&(Cc=i);let e=Cc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xp(i){return i*Gs}function yp(i){return i*Qs}function _p(i){return(i&i-1)===0&&i!==0}function Mp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Sp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bp(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Cs={DEG2RAD:Gs,RAD2DEG:Qs,generateUUID:Ln,clamp:Ye,euclideanModulo:zl,mapLinear:lp,inverseLerp:cp,lerp:Hs,damp:hp,pingpong:up,smoothstep:dp,smootherstep:fp,randInt:pp,randFloat:mp,randFloatSpread:gp,seededRandom:vp,degToRad:xp,radToDeg:yp,isPowerOfTwo:_p,ceilPowerOfTwo:Mp,floorPowerOfTwo:Sp,setQuaternionFromProperEuler:bp,normalize:lt,denormalize:Sn};class ne{constructor(e=0,t=0){ne.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class We{constructor(e,t,n,s,r,a,o,l,c){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],S=s[1],y=s[4],x=s[7],E=s[2],b=s[5],T=s[8];return r[0]=a*v+o*S+l*E,r[3]=a*m+o*y+l*b,r[6]=a*p+o*x+l*T,r[1]=c*v+h*S+u*E,r[4]=c*m+h*y+u*b,r[7]=c*p+h*x+u*T,r[2]=d*v+f*S+g*E,r[5]=d*m+f*y+g*b,r[8]=d*p+f*x+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Pa.makeScale(e,t)),this}rotate(e){return this.premultiply(Pa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Pa=new We;function Lu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tp(){const i=ca("canvas");return i.style.display="block",i}const Rc={};function Ti(i){i in Rc||(Rc[i]=!0,console.warn(i))}function wp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ep(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ap(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Pc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cp(){const i={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ct&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pn?oa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ys]:{primaries:e,whitePoint:n,transfer:oa,toXYZ:Pc,fromXYZ:Lc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:Pc,fromXYZ:Lc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),i}const tt=Cp();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Oi;class Rp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Oi===void 0&&(Oi=ca("canvas")),Oi.width=e.width,Oi.height=e.height;const n=Oi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Oi}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ca("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(jn(t[n]/255)*255):t[n]=jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Pp=0;class Bl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Ln(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(La(s[a].image)):r.push(La(s[a]))}else r=La(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function La(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Lp=0;class Vt extends Ss{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,n=qn,s=qn,r=Rt,a=bn,o=Zt,l=cn,c=Vt.DEFAULT_ANISOTROPY,h=pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Ln(),this.name="",this.source=new Bl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bt:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case Go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bt:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case Go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=yu;Vt.DEFAULT_ANISOTROPY=1;class nt{constructor(e=0,t=0,n=0,s=1){nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,x=(f+1)/2,E=(p+1)/2,b=(h+d)/4,T=(u+v)/4,L=(g+m)/4;return y>x&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=T/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=b/s,r=L/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=T/r,s=L/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-v)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Dp extends Ss{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Vt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Bl(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fi extends Dp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Du extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=it,this.minFilter=it,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ip extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=it,this.minFilter=it,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rr{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*v,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const E=Math.sqrt(y),b=Math.atan2(E,p*S);m=Math.sin(m*b)/E,o=Math.sin(o*b)/E}const x=o*S;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-o){const E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,n=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Da.copy(this).projectOnVector(e),this.sub(Da)}reflect(e){return this.sub(Da.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Da=new F,Dc=new rr;class ar{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fr.copy(n.boundingBox)),fr.applyMatrix4(e.matrixWorld),this.union(fr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rs),pr.subVectors(this.max,Rs),Gi.subVectors(e.a,Rs),Hi.subVectors(e.b,Rs),Vi.subVectors(e.c,Rs),ti.subVectors(Hi,Gi),ni.subVectors(Vi,Hi),vi.subVectors(Gi,Vi);let t=[0,-ti.z,ti.y,0,-ni.z,ni.y,0,-vi.z,vi.y,ti.z,0,-ti.x,ni.z,0,-ni.x,vi.z,0,-vi.x,-ti.y,ti.x,0,-ni.y,ni.x,0,-vi.y,vi.x,0];return!Ia(t,Gi,Hi,Vi,pr)||(t=[1,0,0,0,1,0,0,0,1],!Ia(t,Gi,Hi,Vi,pr))?!1:(mr.crossVectors(ti,ni),t=[mr.x,mr.y,mr.z],Ia(t,Gi,Hi,Vi,pr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const zn=[new F,new F,new F,new F,new F,new F,new F,new F],xn=new F,fr=new ar,Gi=new F,Hi=new F,Vi=new F,ti=new F,ni=new F,vi=new F,Rs=new F,pr=new F,mr=new F,xi=new F;function Ia(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xi.fromArray(i,r);const o=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),l=e.dot(xi),c=t.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const kp=new ar,Ps=new F,ka=new F;class Ul{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):kp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ps.subVectors(e,this.center);const t=Ps.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ps,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ps.copy(e.center).add(ka)),this.expandByPoint(Ps.copy(e.center).sub(ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new F,Fa=new F,gr=new F,ii=new F,za=new F,vr=new F,Ba=new F;class Fp{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fa.copy(e).add(t).multiplyScalar(.5),gr.copy(t).sub(e).normalize(),ii.copy(this.origin).sub(Fa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(gr),o=ii.dot(this.direction),l=-ii.dot(gr),c=ii.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fa).addScaledVector(gr,d),f}intersectSphere(e,t){Bn.subVectors(e.center,this.origin);const n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,n,s,r){za.subVectors(t,e),vr.subVectors(n,e),Ba.crossVectors(za,vr);let a=this.direction.dot(Ba),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ii.subVectors(this.origin,e);const l=o*this.direction.dot(vr.crossVectors(ii,vr));if(l<0)return null;const c=o*this.direction.dot(za.cross(ii));if(c<0||l+c>a)return null;const h=-o*ii.dot(Ba);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gt{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,g,v,m){gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,v,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Wi.setFromMatrixColumn(e,0).length(),r=1/Wi.setFromMatrixColumn(e,1).length(),a=1/Wi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){const d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zp,e,Bp)}lookAt(e,t,n){const s=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),si.crossVectors(n,rn),si.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),si.crossVectors(n,rn)),si.normalize(),xr.crossVectors(rn,si),s[0]=si.x,s[4]=xr.x,s[8]=rn.x,s[1]=si.y,s[5]=xr.y,s[9]=rn.y,s[2]=si.z,s[6]=xr.z,s[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],S=n[3],y=n[7],x=n[11],E=n[15],b=s[0],T=s[4],L=s[8],M=s[12],_=s[1],A=s[5],I=s[9],k=s[13],R=s[2],N=s[6],U=s[10],W=s[14],z=s[3],Z=s[7],K=s[11],se=s[15];return r[0]=a*b+o*_+l*R+c*z,r[4]=a*T+o*A+l*N+c*Z,r[8]=a*L+o*I+l*U+c*K,r[12]=a*M+o*k+l*W+c*se,r[1]=h*b+u*_+d*R+f*z,r[5]=h*T+u*A+d*N+f*Z,r[9]=h*L+u*I+d*U+f*K,r[13]=h*M+u*k+d*W+f*se,r[2]=g*b+v*_+m*R+p*z,r[6]=g*T+v*A+m*N+p*Z,r[10]=g*L+v*I+m*U+p*K,r[14]=g*M+v*k+m*W+p*se,r[3]=S*b+y*_+x*R+E*z,r[7]=S*T+y*A+x*N+E*Z,r[11]=S*L+y*I+x*U+E*K,r[15]=S*M+y*k+x*W+E*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+v*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],S=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,y=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,x=h*v*c-g*u*c+g*o*f-a*v*f-h*o*p+a*u*p,E=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,b=t*S+n*y+s*x+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return e[0]=S*T,e[1]=(v*d*r-u*m*r-v*s*f+n*m*f+u*s*p-n*d*p)*T,e[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*p+n*l*p)*T,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*T,e[4]=y*T,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*T,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*T,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*f+t*l*f)*T,e[8]=x*T,e[9]=(g*u*r-h*v*r-g*n*f+t*v*f+h*n*p-t*u*p)*T,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*p+t*o*p)*T,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*T,e[12]=E*T,e[13]=(h*v*s-g*u*s+g*n*d-t*v*d-h*n*m+t*u*m)*T,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*m-t*o*m)*T,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*T,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,S=l*c,y=l*h,x=l*u,E=n.x,b=n.y,T=n.z;return s[0]=(1-(v+p))*E,s[1]=(f+x)*E,s[2]=(g-y)*E,s[3]=0,s[4]=(f-x)*b,s[5]=(1-(d+p))*b,s[6]=(m+S)*b,s[7]=0,s[8]=(g+y)*T,s[9]=(m-S)*T,s[10]=(1-(d+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Wi.set(s[0],s[1],s[2]).length();const a=Wi.set(s[4],s[5],s[6]).length(),o=Wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],yn.copy(this);const c=1/r,h=1/a,u=1/o;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,t.setFromRotationMatrix(yn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=$n){const l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s);let f,g;if(o===$n)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===la)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=$n){const l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*c,f=(n+s)*h;let g,v;if(o===$n)g=(a+r)*u,v=-2*u;else if(o===la)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Wi=new F,yn=new gt,zp=new F(0,0,0),Bp=new F(1,1,1),si=new F,xr=new F,rn=new F,Ic=new gt,kc=new rr;class Dn{constructor(e=0,t=0,n=0,s=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ic.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ic,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kc.setFromEuler(this),this.setFromQuaternion(kc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class Iu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Up=0;const Fc=new F,Xi=new rr,Un=new gt,yr=new F,Ls=new F,Np=new F,Op=new rr,zc=new F(1,0,0),Bc=new F(0,1,0),Uc=new F(0,0,1),Nc={type:"added"},Gp={type:"removed"},qi={type:"childadded",child:null},Ua={type:"childremoved",child:null};class kt extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DEFAULT_UP.clone();const e=new F,t=new Dn,n=new rr,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new We}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Iu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xi.setFromAxisAngle(e,t),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(e,t){return Xi.setFromAxisAngle(e,t),this.quaternion.premultiply(Xi),this}rotateX(e){return this.rotateOnAxis(zc,e)}rotateY(e){return this.rotateOnAxis(Bc,e)}rotateZ(e){return this.rotateOnAxis(Uc,e)}translateOnAxis(e,t){return Fc.copy(e).applyQuaternion(this.quaternion),this.position.add(Fc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zc,e)}translateY(e){return this.translateOnAxis(Bc,e)}translateZ(e){return this.translateOnAxis(Uc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yr.copy(e):yr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Ls,yr,this.up):Un.lookAt(yr,Ls,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),Xi.setFromRotationMatrix(Un),this.quaternion.premultiply(Xi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nc),qi.child=e,this.dispatchEvent(qi),qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gp),Ua.child=e,this.dispatchEvent(Ua),Ua.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nc),qi.child=e,this.dispatchEvent(qi),qi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,e,Np),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,Op,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}kt.DEFAULT_UP=new F(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _n=new F,Nn=new F,Na=new F,On=new F,Yi=new F,$i=new F,Oc=new F,Oa=new F,Ga=new F,Ha=new F,Va=new nt,Wa=new nt,Xa=new nt;class mn{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_n.subVectors(e,t),s.cross(_n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_n.subVectors(s,t),Nn.subVectors(n,t),Na.subVectors(e,t);const a=_n.dot(_n),o=_n.dot(Nn),l=_n.dot(Na),c=Nn.dot(Nn),h=Nn.dot(Na),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,On.x),l.addScaledVector(a,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Va.setScalar(0),Wa.setScalar(0),Xa.setScalar(0),Va.fromBufferAttribute(e,t),Wa.fromBufferAttribute(e,n),Xa.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Va,r.x),a.addScaledVector(Wa,r.y),a.addScaledVector(Xa,r.z),a}static isFrontFacing(e,t,n,s){return _n.subVectors(n,t),Nn.subVectors(e,t),_n.cross(Nn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),_n.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return mn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Yi.subVectors(s,n),$i.subVectors(r,n),Oa.subVectors(e,n);const l=Yi.dot(Oa),c=$i.dot(Oa);if(l<=0&&c<=0)return t.copy(n);Ga.subVectors(e,s);const h=Yi.dot(Ga),u=$i.dot(Ga);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Yi,a);Ha.subVectors(e,r);const f=Yi.dot(Ha),g=$i.dot(Ha);if(g>=0&&f<=g)return t.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector($i,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Oc.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Oc,o);const p=1/(m+v+d);return a=v*p,o=d*p,t.copy(n).addScaledVector(Yi,a).addScaledVector($i,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},_r={h:0,s:0,l:0};function qa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ce{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=zl(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=qa(a,r,e+1/3),this.g=qa(a,r,e),this.b=qa(a,r,e-1/3)}return tt.toWorkingColorSpace(this,s),this}setStyle(e,t=mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){const n=ku[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}copyLinearToSRGB(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return tt.fromWorkingColorSpace(Gt.copy(this),e),Math.round(Ye(Gt.r*255,0,255))*65536+Math.round(Ye(Gt.g*255,0,255))*256+Math.round(Ye(Gt.b*255,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(Gt.copy(this),t);const n=Gt.r,s=Gt.g,r=Gt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=mt){tt.fromWorkingColorSpace(Gt.copy(this),e);const t=Gt.r,n=Gt.g,s=Gt.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(_r);const n=Hs(ri.h,_r.h,t),s=Hs(ri.s,_r.s,t),r=Hs(ri.l,_r.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gt=new Ce;Ce.NAMES=ku;let Hp=0;class Bi extends Ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Ln(),this.name="",this.type="Material",this.blending=ls,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ro,this.blendDst=Po,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ro&&(n.blendSrc=this.blendSrc),this.blendDst!==Po&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ec&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class li extends Bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new F,Mr=new ne;let Vp=0;class Kt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pl,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix3(e),this.setXY(t,Mr.x,Mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Sn(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Sn(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Sn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Sn(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pl&&(e.usage=this.usage),e}}class Fu extends Kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class zu extends Kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class yt extends Kt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Wp=0;const dn=new gt,Ya=new kt,Zi=new F,an=new ar,Ds=new ar,Dt=new F;class jt extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lu(e)?zu:Fu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return Ya.lookAt(e),Ya.updateMatrix(),this.applyMatrix4(Ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ar);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ul);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(an.min,Ds.min),an.expandByPoint(Dt),Dt.addVectors(an.max,Ds.max),an.expandByPoint(Dt)):(an.expandByPoint(Ds.min),an.expandByPoint(Ds.max))}an.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Dt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Dt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Dt.fromBufferAttribute(o,c),l&&(Zi.fromBufferAttribute(e,c),Dt.add(Zi)),s=Math.max(s,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new F,l[L]=new F;const c=new F,h=new F,u=new F,d=new ne,f=new ne,g=new ne,v=new F,m=new F;function p(L,M,_){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(A),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(A),o[L].add(v),o[M].add(v),o[_].add(v),l[L].add(m),l[M].add(m),l[_].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let L=0,M=S.length;L<M;++L){const _=S[L],A=_.start,I=_.count;for(let k=A,R=A+I;k<R;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const y=new F,x=new F,E=new F,b=new F;function T(L){E.fromBufferAttribute(s,L),b.copy(E);const M=o[L];y.copy(M),y.sub(E.multiplyScalar(E.dot(M))).normalize(),x.crossVectors(b,M);const A=x.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,A)}for(let L=0,M=S.length;L<M;++L){const _=S[L],A=_.start,I=_.count;for(let k=A,R=A+I;k<R;k+=3)T(e.getX(k+0)),T(e.getX(k+1)),T(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Kt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new jt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gc=new gt,yi=new Fp,Sr=new Ul,Hc=new F,br=new F,Tr=new F,wr=new F,$a=new F,Er=new F,Vc=new F,Ar=new F;class He extends kt{constructor(e=new jt,t=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Er.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&($a.fromBufferAttribute(u,e),a?Er.addScaledVector($a,h):Er.addScaledVector($a.sub(t),h))}t.add(Er)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(r),yi.copy(e.ray).recast(e.near),!(Sr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Sr,Hc)===null||yi.origin.distanceToSquared(Hc)>(e.far-e.near)**2))&&(Gc.copy(r).invert(),yi.copy(e.ray).applyMatrix4(Gc),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,E=y;x<E;x+=3){const b=o.getX(x),T=o.getX(x+1),L=o.getX(x+2);s=Cr(this,p,e,n,c,h,u,b,T,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const S=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);s=Cr(this,a,e,n,c,h,u,S,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,E=y;x<E;x+=3){const b=x,T=x+1,L=x+2;s=Cr(this,p,e,n,c,h,u,b,T,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const S=m,y=m+1,x=m+2;s=Cr(this,a,e,n,c,h,u,S,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Xp(i,e,t,n,s,r,a,o){let l;if(e.side===Ut?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ei,o),l===null)return null;Ar.copy(o),Ar.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ar);return c<t.near||c>t.far?null:{distance:c,point:Ar.clone(),object:i}}function Cr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,br),i.getVertexPosition(l,Tr),i.getVertexPosition(c,wr);const h=Xp(i,e,t,n,br,Tr,wr,Vc);if(h){const u=new F;mn.getBarycoord(Vc,br,Tr,wr,u),s&&(h.uv=mn.getInterpolatedAttribute(s,o,l,c,u,new ne)),r&&(h.uv1=mn.getInterpolatedAttribute(r,o,l,c,u,new ne)),a&&(h.normal=mn.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new F,materialIndex:0};mn.getNormal(br,Tr,wr,d.normal),h.face=d,h.barycoord=u}return h}class Jn extends jt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(u,2));function g(v,m,p,S,y,x,E,b,T,L,M){const _=x/T,A=E/L,I=x/2,k=E/2,R=b/2,N=T+1,U=L+1;let W=0,z=0;const Z=new F;for(let K=0;K<U;K++){const se=K*A-k;for(let pe=0;pe<N;pe++){const me=pe*_-I;Z[v]=me*S,Z[m]=se*y,Z[p]=R,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[p]=b>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(pe/T),u.push(1-K/L),W+=1}}for(let K=0;K<L;K++)for(let se=0;se<T;se++){const pe=d+se+N*K,me=d+se+N*(K+1),q=d+(se+1)+N*(K+1),ee=d+(se+1)+N*K;l.push(pe,me,ee),l.push(me,q,ee),z+=6}o.addGroup(f,z,M),f+=z,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function _s(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function qt(i){const e={};for(let t=0;t<i.length;t++){const n=_s(i[t]);for(const s in n)e[s]=n[s]}return e}function qp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const Yp={clone:_s,merge:qt};var $p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wn extends Bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=Zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=qp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Uu extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=$n}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ai=new F,Wc=new ne,Xc=new ne;class on extends Uu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ai.x,ai.y).multiplyScalar(-e/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-e/ai.z)}getViewSize(e,t){return this.getViewBounds(e,Wc,Xc),t.subVectors(Xc,Wc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Gs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ki=-90,ji=1;class Kp extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new on(Ki,ji,e,t);s.layers=this.layers,this.add(s);const r=new on(Ki,ji,e,t);r.layers=this.layers,this.add(r);const a=new on(Ki,ji,e,t);a.layers=this.layers,this.add(a);const o=new on(Ki,ji,e,t);o.layers=this.layers,this.add(o);const l=new on(Ki,ji,e,t);l.layers=this.layers,this.add(l);const c=new on(Ki,ji,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===la)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Nu extends Vt{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ms,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class jp extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Nu(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Rt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jn(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ut,blending:ui});r.uniforms.tEquirect.value=t;const a=new He(s,r),o=t.minFilter;return t.minFilter===bn&&(t.minFilter=Rt),new Kp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class En extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jp={type:"move"};class Za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new En;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class ml extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Qp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pl,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xt=new F;class ha{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Sn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Sn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Sn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Sn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ha(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ou extends Bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ji;const Is=new F,Qi=new F,es=new F,ts=new ne,ks=new ne,Gu=new gt,Rr=new F,Fs=new F,Pr=new F,qc=new ne,Ka=new ne,Yc=new ne;class e0 extends kt{constructor(e=new Ou){if(super(),this.isSprite=!0,this.type="Sprite",Ji===void 0){Ji=new jt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qp(t,5);Ji.setIndex([0,1,2,0,2,3]),Ji.setAttribute("position",new ha(n,3,0,!1)),Ji.setAttribute("uv",new ha(n,2,3,!1))}this.geometry=Ji,this.material=e,this.center=new ne(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qi.setFromMatrixScale(this.matrixWorld),Gu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),es.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qi.multiplyScalar(-es.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Lr(Rr.set(-.5,-.5,0),es,a,Qi,s,r),Lr(Fs.set(.5,-.5,0),es,a,Qi,s,r),Lr(Pr.set(.5,.5,0),es,a,Qi,s,r),qc.set(0,0),Ka.set(1,0),Yc.set(1,1);let o=e.ray.intersectTriangle(Rr,Fs,Pr,!1,Is);if(o===null&&(Lr(Fs.set(-.5,.5,0),es,a,Qi,s,r),Ka.set(0,1),o=e.ray.intersectTriangle(Rr,Pr,Fs,!1,Is),o===null))return;const l=e.ray.origin.distanceTo(Is);l<e.near||l>e.far||t.push({distance:l,point:Is.clone(),uv:mn.getInterpolation(Is,Rr,Fs,Pr,qc,Ka,Yc,new ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Lr(i,e,t,n,s,r){ts.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ks.x=r*ts.x-s*ts.y,ks.y=s*ts.x+r*ts.y):ks.copy(ts),i.copy(e),i.x+=ks.x,i.y+=ks.y,i.applyMatrix4(Gu)}class ua extends Vt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=it,h=it,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ja=new F,t0=new F,n0=new We;class wi{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ja.subVectors(n,t).cross(t0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ja),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||n0.getNormalMatrix(e),s=this.coplanarPoint(ja).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _i=new Ul,Dr=new F;class Nl{constructor(e=new wi,t=new wi,n=new wi,s=new wi,r=new wi,a=new wi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],S=s[13],y=s[14],x=s[15];if(n[0].setComponents(l-r,d-c,m-f,x-p).normalize(),n[1].setComponents(l+r,d+c,m+f,x+p).normalize(),n[2].setComponents(l+a,d+h,m+g,x+S).normalize(),n[3].setComponents(l-a,d-h,m-g,x-S).normalize(),n[4].setComponents(l-o,d-u,m-v,x-y).normalize(),t===$n)n[5].setComponents(l+o,d+u,m+v,x+y).normalize();else if(t===la)n[5].setComponents(o,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){return _i.center.set(0,0,0),_i.radius=.7071067811865476,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Dr.x=s.normal.x>0?e.max.x:e.min.x,Dr.y=s.normal.y>0?e.max.y:e.min.y,Dr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class It extends Vt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hu extends Vt{constructor(e,t,n,s,r,a,o,l,c,h=cs){if(h!==cs&&h!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===cs&&(n=ki),n===void 0&&h===xs&&(n=vs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:it,this.minFilter=l!==void 0?l:it,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class In{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ne:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new F,s=[],r=[],a=[],o=new F,l=new gt;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ye(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ol extends In{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ne){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class i0 extends Ol{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Gl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Ir=new F,Ja=new Gl,Qa=new Gl,eo=new Gl;class s0 extends In{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ir.subVectors(s[0],s[1]).add(s[0]),c=Ir);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ir.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ir),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Ja.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),Qa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),eo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Ja.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Qa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),eo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ja.calc(l),Qa.calc(l),eo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function $c(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function r0(i,e){const t=1-i;return t*t*e}function a0(i,e){return 2*(1-i)*i*e}function o0(i,e){return i*i*e}function Vs(i,e,t,n){return r0(i,e)+a0(i,t)+o0(i,n)}function l0(i,e){const t=1-i;return t*t*t*e}function c0(i,e){const t=1-i;return 3*t*t*i*e}function h0(i,e){return 3*(1-i)*i*i*e}function u0(i,e){return i*i*i*e}function Ws(i,e,t,n,s){return l0(i,e)+c0(i,t)+h0(i,n)+u0(i,s)}class Vu extends In{constructor(e=new ne,t=new ne,n=new ne,s=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ne){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ws(e,s.x,r.x,a.x,o.x),Ws(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class d0 extends In{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ws(e,s.x,r.x,a.x,o.x),Ws(e,s.y,r.y,a.y,o.y),Ws(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Wu extends In{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class f0 extends In{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xu extends In{constructor(e=new ne,t=new ne,n=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ne){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vs(e,s.x,r.x,a.x),Vs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class p0 extends In{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vs(e,s.x,r.x,a.x),Vs(e,s.y,r.y,a.y),Vs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qu extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set($c(o,l.x,c.x,h.x,u.x),$c(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ne().fromArray(s))}return this}}var gl=Object.freeze({__proto__:null,ArcCurve:i0,CatmullRomCurve3:s0,CubicBezierCurve:Vu,CubicBezierCurve3:d0,EllipseCurve:Ol,LineCurve:Wu,LineCurve3:f0,QuadraticBezierCurve:Xu,QuadraticBezierCurve3:p0,SplineCurve:qu});class m0 extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new gl[s.type]().fromJSON(s))}return this}}class da extends m0{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Wu(this.currentPoint.clone(),new ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Xu(this.currentPoint.clone(),new ne(e,t),new ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Vu(this.currentPoint.clone(),new ne(e,t),new ne(n,s),new ne(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new qu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new Ol(e,t,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Xs extends jt{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ye(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,u=new F,d=new ne,f=new F,g=new F,v=new F;let m=0,p=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let S=0;S<=t;S++){const y=n+S*h*s,x=Math.sin(y),E=Math.cos(y);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*x,u.y=e[b].y,u.z=e[b].x*E,a.push(u.x,u.y,u.z),d.x=S/t,d.y=b/(e.length-1),o.push(d.x,d.y);const T=l[3*b+0]*x,L=l[3*b+1],M=l[3*b+0]*E;c.push(T,L,M)}}for(let S=0;S<t;S++)for(let y=0;y<e.length-1;y++){const x=y+S*e.length,E=x,b=x+e.length,T=x+e.length+1,L=x+1;r.push(E,b,L),r.push(T,L,b)}this.setIndex(r),this.setAttribute("position",new yt(a,3)),this.setAttribute("uv",new yt(o,2)),this.setAttribute("normal",new yt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xs(e.points,e.segments,e.phiStart,e.phiLength)}}class qs extends jt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new F,h=new ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(o,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Vn extends jt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;S(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(d,3)),this.setAttribute("uv",new yt(f,2));function S(){const x=new F,E=new F;let b=0;const T=(t-e)/n;for(let L=0;L<=r;L++){const M=[],_=L/r,A=_*(t-e)+e;for(let I=0;I<=s;I++){const k=I/s,R=k*l+o,N=Math.sin(R),U=Math.cos(R);E.x=A*N,E.y=-_*n+m,E.z=A*U,u.push(E.x,E.y,E.z),x.set(N,T,U).normalize(),d.push(x.x,x.y,x.z),f.push(k,1-_),M.push(g++)}v.push(M)}for(let L=0;L<s;L++)for(let M=0;M<r;M++){const _=v[M][L],A=v[M+1][L],I=v[M+1][L+1],k=v[M][L+1];(e>0||M!==0)&&(h.push(_,A,k),b+=3),(t>0||M!==r-1)&&(h.push(A,I,k),b+=3)}c.addGroup(p,b,0),p+=b}function y(x){const E=g,b=new ne,T=new F;let L=0;const M=x===!0?e:t,_=x===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),g++;const A=g;for(let I=0;I<=s;I++){const R=I/s*l+o,N=Math.cos(R),U=Math.sin(R);T.x=M*U,T.y=m*_,T.z=M*N,u.push(T.x,T.y,T.z),d.push(0,_,0),b.x=N*.5+.5,b.y=U*.5*_+.5,f.push(b.x,b.y),g++}for(let I=0;I<s;I++){const k=E+I,R=A+I;x===!0?h.push(R,R+1,k):h.push(R+1,R,k),L+=3}c.addGroup(p,L,x===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ms extends da{constructor(e){super(e),this.uuid=Ln(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new da().fromJSON(s))}return this}}class g0{static triangulate(e,t,n=2){const s=t&&t.length,r=s?t[0]*n:e.length;let a=Yu(e,0,r,n,!0);const o=[];if(!a||a.next===a.prev)return o;let l,c,h,u,d,f,g;if(s&&(a=M0(e,t,a,n)),e.length>80*n){l=h=e[0],c=u=e[1];for(let v=n;v<r;v+=n)d=e[v],f=e[v+1],d<l&&(l=d),f<c&&(c=f),d>h&&(h=d),f>u&&(u=f);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return er(a,o,n,l,c,g,0),o}}function Yu(i,e,t,n,s){let r,a;if(s===D0(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Zc(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Zc(r,i[r],i[r+1],a);return a&&_a(a,a.next)&&(nr(a),a=a.next),a}function Fi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(_a(t,t.next)||_t(t.prev,t,t.next)===0)){if(nr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function er(i,e,t,n,s,r,a){if(!i)return;!a&&r&&E0(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?x0(i,n,s,r):v0(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),nr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=y0(Fi(i),e,t),er(i,e,t,n,s,r,2)):a===2&&_0(i,e,t,n,s,r):er(Fi(i),e,t,n,s,r,1);break}}}function v0(i){const e=i.prev,t=i,n=i.next;if(_t(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&rs(s,o,r,l,a,c,g.x,g.y)&&_t(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function x0(i,e,t,n){const s=i.prev,r=i,a=i.next;if(_t(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=vl(f,g,e,t,n),S=vl(v,m,e,t,n);let y=i.prevZ,x=i.nextZ;for(;y&&y.z>=p&&x&&x.z<=S;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&rs(o,h,l,u,c,d,y.x,y.y)&&_t(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&rs(o,h,l,u,c,d,x.x,x.y)&&_t(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&rs(o,h,l,u,c,d,y.x,y.y)&&_t(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=S;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&rs(o,h,l,u,c,d,x.x,x.y)&&_t(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function y0(i,e,t){let n=i;do{const s=n.prev,r=n.next.next;!_a(s,r)&&$u(s,n,n.next,r)&&tr(s,r)&&tr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),nr(n),nr(n.next),n=i=r),n=n.next}while(n!==i);return Fi(n)}function _0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&R0(a,o)){let l=Zu(a,o);a=Fi(a,a.next),l=Fi(l,l.next),er(a,e,t,n,s,r,0),er(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function M0(i,e,t,n){const s=[];let r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Yu(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(C0(c));for(s.sort(S0),r=0;r<s.length;r++)t=b0(s[r],t);return t}function S0(i,e){return i.x-e.x}function b0(i,e){const t=T0(i,e);if(!t)return e;const n=Zu(t,i);return Fi(n,n.next),Fi(t,t.next)}function T0(i,e){let t=e,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&rs(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),tr(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&w0(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function w0(i,e){return _t(i.prev,i,e.prev)<0&&_t(e.next,i,i.next)<0}function E0(i,e,t,n){let s=i;do s.z===0&&(s.z=vl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,A0(s)}function A0(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function vl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function C0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function rs(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function R0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!P0(i,e)&&(tr(i,e)&&tr(e,i)&&L0(i,e)&&(_t(i.prev,i,e.prev)||_t(i,e.prev,e))||_a(i,e)&&_t(i.prev,i,i.next)>0&&_t(e.prev,e,e.next)>0)}function _t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function _a(i,e){return i.x===e.x&&i.y===e.y}function $u(i,e,t,n){const s=Fr(_t(i,e,t)),r=Fr(_t(i,e,n)),a=Fr(_t(t,n,i)),o=Fr(_t(t,n,e));return!!(s!==r&&a!==o||s===0&&kr(i,t,e)||r===0&&kr(i,n,e)||a===0&&kr(t,i,n)||o===0&&kr(t,e,n))}function kr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Fr(i){return i>0?1:i<0?-1:0}function P0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&$u(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function tr(i,e){return _t(i.prev,i,i.next)<0?_t(i,e,i.next)>=0&&_t(i,i.prev,e)>=0:_t(i,e,i.prev)<0||_t(i,i.next,e)<0}function L0(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Zu(i,e){const t=new xl(i.i,i.x,i.y),n=new xl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Zc(i,e,t,n){const s=new xl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function nr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function D0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Ys{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Ys.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Kc(e),jc(n,e);let a=e.length;t.forEach(Kc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,jc(n,t[l]);const o=g0.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Kc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function jc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class us extends jt{constructor(e=new Ms([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new yt(s,3)),this.setAttribute("uv",new yt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:I0;let y,x=!1,E,b,T,L;p&&(y=p.getSpacedPoints(h),x=!0,d=!1,E=p.computeFrenetFrames(h,!1),b=new F,T=new F,L=new F),d||(m=0,f=0,g=0,v=0);const M=o.extractPoints(c);let _=M.shape;const A=M.holes;if(!Ys.isClockWise(_)){_=_.reverse();for(let X=0,B=A.length;X<B;X++){const D=A[X];Ys.isClockWise(D)&&(A[X]=D.reverse())}}const k=Ys.triangulateShape(_,A),R=_;for(let X=0,B=A.length;X<B;X++){const D=A[X];_=_.concat(D)}function N(X,B,D){return B||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(B,D)}const U=_.length,W=k.length;function z(X,B,D){let we,te,fe;const ae=X.x-B.x,De=X.y-B.y,ge=D.x-X.x,P=D.y-X.y,w=ae*ae+De*De,V=ae*P-De*ge;if(Math.abs(V)>Number.EPSILON){const J=Math.sqrt(w),re=Math.sqrt(ge*ge+P*P),Q=B.x-De/J,Ie=B.y+ae/J,ve=D.x-P/re,Ee=D.y+ge/re,$e=((ve-Q)*P-(Ee-Ie)*ge)/(ae*P-De*ge);we=Q+ae*$e-X.x,te=Ie+De*$e-X.y;const ce=we*we+te*te;if(ce<=2)return new ne(we,te);fe=Math.sqrt(ce/2)}else{let J=!1;ae>Number.EPSILON?ge>Number.EPSILON&&(J=!0):ae<-Number.EPSILON?ge<-Number.EPSILON&&(J=!0):Math.sign(De)===Math.sign(P)&&(J=!0),J?(we=-De,te=ae,fe=Math.sqrt(w)):(we=ae,te=De,fe=Math.sqrt(w/2))}return new ne(we/fe,te/fe)}const Z=[];for(let X=0,B=R.length,D=B-1,we=X+1;X<B;X++,D++,we++)D===B&&(D=0),we===B&&(we=0),Z[X]=z(R[X],R[D],R[we]);const K=[];let se,pe=Z.concat();for(let X=0,B=A.length;X<B;X++){const D=A[X];se=[];for(let we=0,te=D.length,fe=te-1,ae=we+1;we<te;we++,fe++,ae++)fe===te&&(fe=0),ae===te&&(ae=0),se[we]=z(D[we],D[fe],D[ae]);K.push(se),pe=pe.concat(se)}for(let X=0;X<m;X++){const B=X/m,D=f*Math.cos(B*Math.PI/2),we=g*Math.sin(B*Math.PI/2)+v;for(let te=0,fe=R.length;te<fe;te++){const ae=N(R[te],Z[te],we);ie(ae.x,ae.y,-D)}for(let te=0,fe=A.length;te<fe;te++){const ae=A[te];se=K[te];for(let De=0,ge=ae.length;De<ge;De++){const P=N(ae[De],se[De],we);ie(P.x,P.y,-D)}}}const me=g+v;for(let X=0;X<U;X++){const B=d?N(_[X],pe[X],me):_[X];x?(T.copy(E.normals[0]).multiplyScalar(B.x),b.copy(E.binormals[0]).multiplyScalar(B.y),L.copy(y[0]).add(T).add(b),ie(L.x,L.y,L.z)):ie(B.x,B.y,0)}for(let X=1;X<=h;X++)for(let B=0;B<U;B++){const D=d?N(_[B],pe[B],me):_[B];x?(T.copy(E.normals[X]).multiplyScalar(D.x),b.copy(E.binormals[X]).multiplyScalar(D.y),L.copy(y[X]).add(T).add(b),ie(L.x,L.y,L.z)):ie(D.x,D.y,u/h*X)}for(let X=m-1;X>=0;X--){const B=X/m,D=f*Math.cos(B*Math.PI/2),we=g*Math.sin(B*Math.PI/2)+v;for(let te=0,fe=R.length;te<fe;te++){const ae=N(R[te],Z[te],we);ie(ae.x,ae.y,u+D)}for(let te=0,fe=A.length;te<fe;te++){const ae=A[te];se=K[te];for(let De=0,ge=ae.length;De<ge;De++){const P=N(ae[De],se[De],we);x?ie(P.x,P.y+y[h-1].y,y[h-1].x+D):ie(P.x,P.y,u+D)}}}q(),ee();function q(){const X=s.length/3;if(d){let B=0,D=U*B;for(let we=0;we<W;we++){const te=k[we];de(te[2]+D,te[1]+D,te[0]+D)}B=h+m*2,D=U*B;for(let we=0;we<W;we++){const te=k[we];de(te[0]+D,te[1]+D,te[2]+D)}}else{for(let B=0;B<W;B++){const D=k[B];de(D[2],D[1],D[0])}for(let B=0;B<W;B++){const D=k[B];de(D[0]+U*h,D[1]+U*h,D[2]+U*h)}}n.addGroup(X,s.length/3-X,0)}function ee(){const X=s.length/3;let B=0;le(R,B),B+=R.length;for(let D=0,we=A.length;D<we;D++){const te=A[D];le(te,B),B+=te.length}n.addGroup(X,s.length/3-X,1)}function le(X,B){let D=X.length;for(;--D>=0;){const we=D;let te=D-1;te<0&&(te=X.length-1);for(let fe=0,ae=h+m*2;fe<ae;fe++){const De=U*fe,ge=U*(fe+1),P=B+we+De,w=B+te+De,V=B+te+ge,J=B+we+ge;Te(P,w,V,J)}}}function ie(X,B,D){l.push(X),l.push(B),l.push(D)}function de(X,B,D){ye(X),ye(B),ye(D);const we=s.length/3,te=S.generateTopUV(n,s,we-3,we-2,we-1);Ne(te[0]),Ne(te[1]),Ne(te[2])}function Te(X,B,D,we){ye(X),ye(B),ye(we),ye(B),ye(D),ye(we);const te=s.length/3,fe=S.generateSideWallUV(n,s,te-6,te-3,te-2,te-1);Ne(fe[0]),Ne(fe[1]),Ne(fe[3]),Ne(fe[1]),Ne(fe[2]),Ne(fe[3])}function ye(X){s.push(l[X*3+0]),s.push(l[X*3+1]),s.push(l[X*3+2])}function Ne(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return k0(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new gl[s.type]().fromJSON(s)),new us(n,e.options)}}const I0={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ne(r,a),new ne(o,l),new ne(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ne(a,1-l),new ne(c,1-u),new ne(d,1-g),new ne(v,1-p)]:[new ne(o,1-l),new ne(h,1-u),new ne(f,1-g),new ne(m,1-p)]}};function k0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Zn extends jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const S=p*d-a;for(let y=0;y<c;y++){const x=y*u-r;g.push(x,-S,0),v.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){const y=S+c*p,x=S+c*(p+1),E=S+1+c*(p+1),b=S+1+c*p;f.push(y,x,b),f.push(x,E,b)}this.setIndex(f),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.width,e.height,e.widthSegments,e.heightSegments)}}class fa extends jt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new F,d=new F,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const S=[],y=p/n;let x=0;p===0&&a===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){const b=E/t;u.x=-e*Math.cos(s+b*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+b*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(b+x,1-y),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){const y=h[p][S+1],x=h[p][S],E=h[p+1][S],b=h[p+1][S+1];(p!==0||a>0)&&f.push(y,x,b),(p!==n-1||l<Math.PI)&&f.push(x,E,b)}this.setIndex(f),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fa(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Wn extends jt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new F,u=new F,d=new F;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,S=(s+1)*f+g;a.push(v,m,S),a.push(m,p,S)}this.setIndex(a),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class fn extends Bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ku extends fn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class At extends Bi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ce(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class F0 extends Bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class z0 extends Bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Hl extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class B0 extends Hl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const to=new gt,Jc=new F,Qc=new F;class ju{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nl,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Jc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jc),Qc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qc),t.updateMatrixWorld(),to.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(to),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(to)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const eh=new gt,zs=new F,no=new F;class U0 extends ju{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ne(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),zs.setFromMatrixPosition(e.matrixWorld),n.position.copy(zs),no.copy(n.position),no.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(no),n.updateMatrixWorld(),s.makeTranslation(-zs.x,-zs.y,-zs.z),eh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eh)}}class Ju extends Hl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new U0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Vl extends Uu{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class N0 extends ju{constructor(){super(new Vl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class th extends Hl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new N0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class O0 extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}function nh(i,e,t,n){const s=G0(n);switch(t){case bu:return i*e;case wu:return i*e;case Eu:return i*e*2;case Au:return i*e/s.components*s.byteLength;case Dl:return i*e/s.components*s.byteLength;case Cu:return i*e*2/s.components*s.byteLength;case Il:return i*e*2/s.components*s.byteLength;case Tu:return i*e*3/s.components*s.byteLength;case Zt:return i*e*4/s.components*s.byteLength;case kl:return i*e*4/s.components*s.byteLength;case jr:case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qr:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vo:case Xo:return Math.max(i,16)*Math.max(e,8)/4;case Ho:case Wo:return Math.max(i,8)*Math.max(e,8)/2;case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ta:case cl:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ru:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*8;case dl:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function G0(i){switch(i){case cn:case _u:return{byteLength:1,components:1};case Js:case Mu:case sr:return{byteLength:2,components:1};case Pl:case Ll:return{byteLength:2,components:4};case ki:case Rl:case Yn:return{byteLength:4,components:1};case Su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function H0(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var V0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W0=`#ifdef USE_ALPHAHASH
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
#endif`,X0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z0=`#ifdef USE_AOMAP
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
#endif`,K0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,J0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nm=`#ifdef USE_IRIDESCENCE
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
#endif`,im=`#ifdef USE_BUMPMAP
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,dm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,fm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pm=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",_m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pm=`#ifdef USE_GRADIENTMAP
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
}`,Lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,km=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Fm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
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
#endif`,zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Om=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Gm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Hm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,Qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ng=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`#ifdef USE_MORPHTARGETS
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
#endif`,rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ug=`#ifdef USE_NORMALMAP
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
#endif`,dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,Ag=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zg=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vg=`uniform sampler2D t2D;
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`#include <common>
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
}`,Zg=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Kg=`#define DISTANCE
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
}`,jg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e1=`uniform float scale;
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
}`,t1=`uniform vec3 diffuse;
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
}`,n1=`#include <common>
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#define LAMBERT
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
}`,r1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,a1=`#define MATCAP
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
}`,o1=`#define MATCAP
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
}`,l1=`#define NORMAL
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
}`,c1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,h1=`#define PHONG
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
}`,u1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,d1=`#define STANDARD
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
}`,f1=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,p1=`#define TOON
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
}`,m1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,g1=`uniform float size;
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
}`,v1=`uniform vec3 diffuse;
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
}`,x1=`#include <common>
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
}`,y1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_1=`uniform float rotation;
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
}`,M1=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:V0,alphahash_pars_fragment:W0,alphamap_fragment:X0,alphamap_pars_fragment:q0,alphatest_fragment:Y0,alphatest_pars_fragment:$0,aomap_fragment:Z0,aomap_pars_fragment:K0,batching_pars_vertex:j0,batching_vertex:J0,begin_vertex:Q0,beginnormal_vertex:em,bsdfs:tm,iridescence_fragment:nm,bumpmap_pars_fragment:im,clipping_planes_fragment:sm,clipping_planes_pars_fragment:rm,clipping_planes_pars_vertex:am,clipping_planes_vertex:om,color_fragment:lm,color_pars_fragment:cm,color_pars_vertex:hm,color_vertex:um,common:dm,cube_uv_reflection_fragment:fm,defaultnormal_vertex:pm,displacementmap_pars_vertex:mm,displacementmap_vertex:gm,emissivemap_fragment:vm,emissivemap_pars_fragment:xm,colorspace_fragment:ym,colorspace_pars_fragment:_m,envmap_fragment:Mm,envmap_common_pars_fragment:Sm,envmap_pars_fragment:bm,envmap_pars_vertex:Tm,envmap_physical_pars_fragment:Fm,envmap_vertex:wm,fog_vertex:Em,fog_pars_vertex:Am,fog_fragment:Cm,fog_pars_fragment:Rm,gradientmap_pars_fragment:Pm,lightmap_pars_fragment:Lm,lights_lambert_fragment:Dm,lights_lambert_pars_fragment:Im,lights_pars_begin:km,lights_toon_fragment:zm,lights_toon_pars_fragment:Bm,lights_phong_fragment:Um,lights_phong_pars_fragment:Nm,lights_physical_fragment:Om,lights_physical_pars_fragment:Gm,lights_fragment_begin:Hm,lights_fragment_maps:Vm,lights_fragment_end:Wm,logdepthbuf_fragment:Xm,logdepthbuf_pars_fragment:qm,logdepthbuf_pars_vertex:Ym,logdepthbuf_vertex:$m,map_fragment:Zm,map_pars_fragment:Km,map_particle_fragment:jm,map_particle_pars_fragment:Jm,metalnessmap_fragment:Qm,metalnessmap_pars_fragment:eg,morphinstance_vertex:tg,morphcolor_vertex:ng,morphnormal_vertex:ig,morphtarget_pars_vertex:sg,morphtarget_vertex:rg,normal_fragment_begin:ag,normal_fragment_maps:og,normal_pars_fragment:lg,normal_pars_vertex:cg,normal_vertex:hg,normalmap_pars_fragment:ug,clearcoat_normal_fragment_begin:dg,clearcoat_normal_fragment_maps:fg,clearcoat_pars_fragment:pg,iridescence_pars_fragment:mg,opaque_fragment:gg,packing:vg,premultiplied_alpha_fragment:xg,project_vertex:yg,dithering_fragment:_g,dithering_pars_fragment:Mg,roughnessmap_fragment:Sg,roughnessmap_pars_fragment:bg,shadowmap_pars_fragment:Tg,shadowmap_pars_vertex:wg,shadowmap_vertex:Eg,shadowmask_pars_fragment:Ag,skinbase_vertex:Cg,skinning_pars_vertex:Rg,skinning_vertex:Pg,skinnormal_vertex:Lg,specularmap_fragment:Dg,specularmap_pars_fragment:Ig,tonemapping_fragment:kg,tonemapping_pars_fragment:Fg,transmission_fragment:zg,transmission_pars_fragment:Bg,uv_pars_fragment:Ug,uv_pars_vertex:Ng,uv_vertex:Og,worldpos_vertex:Gg,background_vert:Hg,background_frag:Vg,backgroundCube_vert:Wg,backgroundCube_frag:Xg,cube_vert:qg,cube_frag:Yg,depth_vert:$g,depth_frag:Zg,distanceRGBA_vert:Kg,distanceRGBA_frag:jg,equirect_vert:Jg,equirect_frag:Qg,linedashed_vert:e1,linedashed_frag:t1,meshbasic_vert:n1,meshbasic_frag:i1,meshlambert_vert:s1,meshlambert_frag:r1,meshmatcap_vert:a1,meshmatcap_frag:o1,meshnormal_vert:l1,meshnormal_frag:c1,meshphong_vert:h1,meshphong_frag:u1,meshphysical_vert:d1,meshphysical_frag:f1,meshtoon_vert:p1,meshtoon_frag:m1,points_vert:g1,points_frag:v1,shadow_vert:x1,shadow_frag:y1,sprite_vert:_1,sprite_frag:M1},xe={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},An={basic:{uniforms:qt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:qt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:qt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:qt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:qt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:qt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:qt([xe.points,xe.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:qt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:qt([xe.common,xe.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:qt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:qt([xe.sprite,xe.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:qt([xe.common,xe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:qt([xe.lights,xe.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};An.physical={uniforms:qt([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const zr={r:0,b:0,g:0},Mi=new Dn,S1=new gt;function b1(i,e,t,n,s,r,a){const o=new Ce(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1;const E=g(y);E===null?p(o,l):E&&E.isColor&&(p(E,1),x=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,x){const E=g(x);E&&(E.isCubeTexture||E.mapping===ya)?(h===void 0&&(h=new He(new Jn(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:_s(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Mi.copy(x.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(S1.makeRotationFromEuler(Mi)),h.material.toneMapped=tt.getTransfer(E.colorSpace)!==ct,(u!==E||d!==E.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new He(new Zn(2,2),new wn({name:"BackgroundMaterial",uniforms:_s(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=tt.getTransfer(E.colorSpace)!==ct,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(zr,Bu(i)),n.buffers.color.setClear(zr.r,zr.g,zr.b,x,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:v,addToRenderList:m,dispose:S}}function T1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(_,A,I,k,R){let N=!1;const U=u(k,I,A);r!==U&&(r=U,c(r.object)),N=f(_,k,I,R),N&&g(_,k,I,R),R!==null&&e.update(R,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,x(_,A,I,k),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,A,I){const k=I.wireframe===!0;let R=n[_.id];R===void 0&&(R={},n[_.id]=R);let N=R[A.id];N===void 0&&(N={},R[A.id]=N);let U=N[k];return U===void 0&&(U=d(l()),N[k]=U),U}function d(_){const A=[],I=[],k=[];for(let R=0;R<t;R++)A[R]=0,I[R]=0,k[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:k,object:_,attributes:{},index:null}}function f(_,A,I,k){const R=r.attributes,N=A.attributes;let U=0;const W=I.getAttributes();for(const z in W)if(W[z].location>=0){const K=R[z];let se=N[z];if(se===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(se=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(se=_.instanceColor)),K===void 0||K.attribute!==se||se&&K.data!==se.data)return!0;U++}return r.attributesNum!==U||r.index!==k}function g(_,A,I,k){const R={},N=A.attributes;let U=0;const W=I.getAttributes();for(const z in W)if(W[z].location>=0){let K=N[z];K===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(K=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(K=_.instanceColor));const se={};se.attribute=K,K&&K.data&&(se.data=K.data),R[z]=se,U++}r.attributes=R,r.attributesNum=U,r.index=k}function v(){const _=r.newAttributes;for(let A=0,I=_.length;A<I;A++)_[A]=0}function m(_){p(_,0)}function p(_,A){const I=r.newAttributes,k=r.enabledAttributes,R=r.attributeDivisors;I[_]=1,k[_]===0&&(i.enableVertexAttribArray(_),k[_]=1),R[_]!==A&&(i.vertexAttribDivisor(_,A),R[_]=A)}function S(){const _=r.newAttributes,A=r.enabledAttributes;for(let I=0,k=A.length;I<k;I++)A[I]!==_[I]&&(i.disableVertexAttribArray(I),A[I]=0)}function y(_,A,I,k,R,N,U){U===!0?i.vertexAttribIPointer(_,A,I,R,N):i.vertexAttribPointer(_,A,I,k,R,N)}function x(_,A,I,k){v();const R=k.attributes,N=I.getAttributes(),U=A.defaultAttributeValues;for(const W in N){const z=N[W];if(z.location>=0){let Z=R[W];if(Z===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor)),Z!==void 0){const K=Z.normalized,se=Z.itemSize,pe=e.get(Z);if(pe===void 0)continue;const me=pe.buffer,q=pe.type,ee=pe.bytesPerElement,le=q===i.INT||q===i.UNSIGNED_INT||Z.gpuType===Rl;if(Z.isInterleavedBufferAttribute){const ie=Z.data,de=ie.stride,Te=Z.offset;if(ie.isInstancedInterleavedBuffer){for(let ye=0;ye<z.locationSize;ye++)p(z.location+ye,ie.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ye=0;ye<z.locationSize;ye++)m(z.location+ye);i.bindBuffer(i.ARRAY_BUFFER,me);for(let ye=0;ye<z.locationSize;ye++)y(z.location+ye,se/z.locationSize,q,K,de*ee,(Te+se/z.locationSize*ye)*ee,le)}else{if(Z.isInstancedBufferAttribute){for(let ie=0;ie<z.locationSize;ie++)p(z.location+ie,Z.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ie=0;ie<z.locationSize;ie++)m(z.location+ie);i.bindBuffer(i.ARRAY_BUFFER,me);for(let ie=0;ie<z.locationSize;ie++)y(z.location+ie,se/z.locationSize,q,K,se*ee,se/z.locationSize*ie*ee,le)}}else if(U!==void 0){const K=U[W];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(z.location,K);break;case 3:i.vertexAttrib3fv(z.location,K);break;case 4:i.vertexAttrib4fv(z.location,K);break;default:i.vertexAttrib1fv(z.location,K)}}}}S()}function E(){L();for(const _ in n){const A=n[_];for(const I in A){const k=A[I];for(const R in k)h(k[R].object),delete k[R];delete A[I]}delete n[_]}}function b(_){if(n[_.id]===void 0)return;const A=n[_.id];for(const I in A){const k=A[I];for(const R in k)h(k[R].object),delete k[R];delete A[I]}delete n[_.id]}function T(_){for(const A in n){const I=n[A];if(I[_.id]===void 0)continue;const k=I[_.id];for(const R in k)h(k[R].object),delete k[R];delete I[_.id]}}function L(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function w1(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function E1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Zt&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const L=T===sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==cn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Yn&&!L)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:E,maxSamples:b}}function A1(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new wi,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const S=r?0:n,y=S*4;let x=p.clippingState||null;l.value=x,x=h(g,d,y,f);for(let E=0;E!==y;++E)x[E]=t[E];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==v;++y,x+=4)a.copy(u[y]).applyMatrix4(S,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function C1(i){let e=new WeakMap;function t(a,o){return o===No?a.mapping=ms:o===Oo&&(a.mapping=gs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===No||o===Oo)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new jp(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const as=4,ih=[.125,.215,.35,.446,.526,.582],Ri=20,io=new Vl,sh=new Ce;let so=null,ro=0,ao=0,oo=!1;const Ei=(1+Math.sqrt(5))/2,ns=1/Ei,rh=[new F(-Ei,ns,0),new F(Ei,ns,0),new F(-ns,0,Ei),new F(ns,0,Ei),new F(0,Ei,-ns),new F(0,Ei,ns),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],R1=new F;class yl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=R1}=r;so=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(so,ro,ao),this._renderer.xr.enabled=oo,e.scissorTest=!1,Br(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ms||e.mapping===gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),so=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:sr,format:Zt,colorSpace:ys,depthBuffer:!1},s=ah(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ah(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P1(r)),this._blurMaterial=L1(r,e,t)}return s}_compileMaterial(e){const t=new He(this._lodPlanes[0],e);this._renderer.compile(t,io)}_sceneToCubeUV(e,t,n,s,r){const l=new on(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(sh),u.toneMapping=Pn,u.autoClear=!1;const g=new li({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),v=new He(new Jn,g);let m=!1;const p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(sh),m=!0);for(let S=0;S<6;S++){const y=S%3;y===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):y===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));const x=this._cubeSize;Br(s,y*x,S>2?x:0,x,x),u.setRenderTarget(s),m&&u.render(v,l),u.render(e,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===ms||e.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=oh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new He(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Br(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,io)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=rh[(s-r-1)%rh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new He(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ri-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ri;m>Ri&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ri}`);const p=[];let S=0;for(let T=0;T<Ri;++T){const L=T/v,M=Math.exp(-L*L/2);p.push(M),T===0?S+=M:T<m&&(S+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const x=this._sizeLods[s],E=3*x*(s>y-as?s-y+as:0),b=4*(this._cubeSize-x);Br(t,E,b,3*x,2*x),l.setRenderTarget(t),l.render(u,io)}}function P1(i){const e=[],t=[],n=[];let s=i;const r=i-as+1+ih.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-as?l=ih[a-i+as-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,S=new Float32Array(v*g*f),y=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let b=0;b<f;b++){const T=b%3*2/3-1,L=b>2?0:-1,M=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];S.set(M,v*g*b),y.set(d,m*g*b);const _=[b,b,b,b,b,b];x.set(_,p*g*b)}const E=new jt;E.setAttribute("position",new Kt(S,v)),E.setAttribute("uv",new Kt(y,m)),E.setAttribute("faceIndex",new Kt(x,p)),e.push(E),s>as&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ah(i,e,t){const n=new fi(i,e,t);return n.texture.mapping=ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Br(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function L1(i,e,t){const n=new Float32Array(Ri),s=new F(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function oh(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function lh(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Wl(){return`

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
	`}function D1(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===No||l===Oo,h=l===ms||l===gs;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new yl(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new yl(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function I1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ti("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function k1(i,e,t,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const S=f.array;v=f.version;for(let y=0,x=S.length;y<x;y+=3){const E=S[y+0],b=S[y+1],T=S[y+2];d.push(E,b,b,T,T,E)}}else if(g!==void 0){const S=g.array;v=g.version;for(let y=0,x=S.length/3-1;y<x;y+=3){const E=y+0,b=y+1,T=y+2;d.push(E,b,b,T,T,E)}}else return;const m=new(Lu(d)?zu:Fu)(d,1);m.version=v;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function F1(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*v[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function z1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function B1(i,e,t){const n=new WeakMap,s=new nt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let _=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",_)};var f=_;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let E=o.attributes.position.count*x,b=1;E>e.maxTextureSize&&(b=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const T=new Float32Array(E*b*4*u),L=new Du(T,E,b,u);L.type=Yn,L.needsUpdate=!0;const M=x*4;for(let A=0;A<u;A++){const I=p[A],k=S[A],R=y[A],N=E*b*4*A;for(let U=0;U<I.count;U++){const W=U*M;g===!0&&(s.fromBufferAttribute(I,U),T[N+W+0]=s.x,T[N+W+1]=s.y,T[N+W+2]=s.z,T[N+W+3]=0),v===!0&&(s.fromBufferAttribute(k,U),T[N+W+4]=s.x,T[N+W+5]=s.y,T[N+W+6]=s.z,T[N+W+7]=0),m===!0&&(s.fromBufferAttribute(R,U),T[N+W+8]=s.x,T[N+W+9]=s.y,T[N+W+10]=s.z,T[N+W+11]=R.itemSize===4?s.w:1)}}d={count:u,texture:L,size:new ne(E,b)},n.set(o,d),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function U1(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const ed=new Vt,ch=new Hu(1,1),td=new Du,nd=new Ip,id=new Nu,hh=[],uh=[],dh=new Float32Array(16),fh=new Float32Array(9),ph=new Float32Array(4);function bs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=hh[s];if(r===void 0&&(r=new Float32Array(s),hh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ma(i,e){let t=uh[e];t===void 0&&(t=new Int32Array(e),uh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function N1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function O1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function G1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function H1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function V1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;ph.set(n),i.uniformMatrix2fv(this.addr,!1,ph),Lt(t,n)}}function W1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;fh.set(n),i.uniformMatrix3fv(this.addr,!1,fh),Lt(t,n)}}function X1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;dh.set(n),i.uniformMatrix4fv(this.addr,!1,dh),Lt(t,n)}}function q1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Y1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function $1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function Z1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function K1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function j1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function J1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function Q1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function ev(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ch.compareFunction=Pu,r=ch):r=ed,t.setTexture2D(e||r,s)}function tv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||nd,s)}function nv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||id,s)}function iv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||td,s)}function sv(i){switch(i){case 5126:return N1;case 35664:return O1;case 35665:return G1;case 35666:return H1;case 35674:return V1;case 35675:return W1;case 35676:return X1;case 5124:case 35670:return q1;case 35667:case 35671:return Y1;case 35668:case 35672:return $1;case 35669:case 35673:return Z1;case 5125:return K1;case 36294:return j1;case 36295:return J1;case 36296:return Q1;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}function rv(i,e){i.uniform1fv(this.addr,e)}function av(i,e){const t=bs(e,this.size,2);i.uniform2fv(this.addr,t)}function ov(i,e){const t=bs(e,this.size,3);i.uniform3fv(this.addr,t)}function lv(i,e){const t=bs(e,this.size,4);i.uniform4fv(this.addr,t)}function cv(i,e){const t=bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hv(i,e){const t=bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function uv(i,e){const t=bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dv(i,e){i.uniform1iv(this.addr,e)}function fv(i,e){i.uniform2iv(this.addr,e)}function pv(i,e){i.uniform3iv(this.addr,e)}function mv(i,e){i.uniform4iv(this.addr,e)}function gv(i,e){i.uniform1uiv(this.addr,e)}function vv(i,e){i.uniform2uiv(this.addr,e)}function xv(i,e){i.uniform3uiv(this.addr,e)}function yv(i,e){i.uniform4uiv(this.addr,e)}function _v(i,e,t){const n=this.cache,s=e.length,r=Ma(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||ed,r[a])}function Mv(i,e,t){const n=this.cache,s=e.length,r=Ma(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||nd,r[a])}function Sv(i,e,t){const n=this.cache,s=e.length,r=Ma(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||id,r[a])}function bv(i,e,t){const n=this.cache,s=e.length,r=Ma(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||td,r[a])}function Tv(i){switch(i){case 5126:return rv;case 35664:return av;case 35665:return ov;case 35666:return lv;case 35674:return cv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return dv;case 35667:case 35671:return fv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return vv;case 36295:return xv;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return bv}}class wv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sv(t.type)}}class Ev{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tv(t.type)}}class Av{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const lo=/(\w+)(\])?(\[|\.)?/g;function mh(i,e){i.seq.push(e),i.map[e.id]=e}function Cv(i,e,t){const n=i.name,s=n.length;for(lo.lastIndex=0;;){const r=lo.exec(n),a=lo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){mh(t,c===void 0?new wv(o,i,e):new Ev(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Av(o),mh(t,u)),t=u}}}class na{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Cv(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function gh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Rv=37297;let Pv=0;function Lv(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const vh=new We;function Dv(i){tt._getMatrix(vh,tt.workingColorSpace,i);const e=`mat3( ${vh.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case oa:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Lv(i.getShaderSource(e),a)}else return s}function Iv(i,e){const t=Dv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function kv(i,e){let t;switch(e){case Xf:t="Linear";break;case qf:t="Reinhard";break;case Yf:t="Cineon";break;case Uo:t="ACESFilmic";break;case Zf:t="AgX";break;case Kf:t="Neutral";break;case $f:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ur=new F;function Fv(){tt.getLuminanceCoefficients(Ur);const i=Ur.x.toFixed(4),e=Ur.y.toFixed(4),t=Ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ns).join(`
`)}function Bv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Uv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ns(i){return i!==""}function yh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _h(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function _l(i){return i.replace(Nv,Gv)}const Ov=new Map;function Gv(i,e){let t=qe[e];if(t===void 0){const n=Ov.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _l(t)}const Hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mh(i){return i.replace(Hv,Vv)}function Vv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Wv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===vu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gn&&(e="SHADOWMAP_TYPE_VSM"),e}function Xv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ms:case gs:e="ENVMAP_TYPE_CUBE";break;case ya:e="ENVMAP_TYPE_CUBE_UV";break}return e}function qv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case gs:e="ENVMAP_MODE_REFRACTION";break}return e}function Yv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case xu:e="ENVMAP_BLENDING_MULTIPLY";break;case Vf:e="ENVMAP_BLENDING_MIX";break;case Wf:e="ENVMAP_BLENDING_ADD";break}return e}function $v(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Zv(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Wv(t),c=Xv(t),h=qv(t),u=Yv(t),d=$v(t),f=zv(t),g=Bv(r),v=s.createProgram();let m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ns).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ns).join(`
`),p.length>0&&(p+=`
`)):(m=[Sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),p=[Sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pn?"#define TONE_MAPPING":"",t.toneMapping!==Pn?qe.tonemapping_pars_fragment:"",t.toneMapping!==Pn?kv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Iv("linearToOutputTexel",t.outputColorSpace),Fv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ns).join(`
`)),a=_l(a),a=yh(a,t),a=_h(a,t),o=_l(o),o=yh(o,t),o=_h(o,t),a=Mh(a),o=Mh(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=S+m+a,x=S+p+o,E=gh(s,s.VERTEX_SHADER,y),b=gh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,E),s.attachShader(v,b),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(A){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(E).trim(),R=s.getShaderInfoLog(b).trim();let N=!0,U=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,E,b);else{const W=xh(s,E,"vertex"),z=xh(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+W+`
`+z)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(k===""||R==="")&&(U=!1);U&&(A.diagnostics={runnable:N,programLog:I,vertexShader:{log:k,prefix:m},fragmentShader:{log:R,prefix:p}})}s.deleteShader(E),s.deleteShader(b),L=new na(s,v),M=Uv(s,v)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,Rv)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Pv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=b,this}let Kv=0;class jv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Jv(e),t.set(e,n)),n}}class Jv{constructor(e){this.id=Kv++,this.code=e,this.usedTimes=0}}function Qv(i,e,t,n,s,r,a){const o=new Iu,l=new jv,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,_,A,I,k){const R=I.fog,N=k.geometry,U=M.isMeshStandardMaterial?I.environment:null,W=(M.isMeshStandardMaterial?t:e).get(M.envMap||U),z=W&&W.mapping===ya?W.image.height:null,Z=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const K=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,se=K!==void 0?K.length:0;let pe=0;N.morphAttributes.position!==void 0&&(pe=1),N.morphAttributes.normal!==void 0&&(pe=2),N.morphAttributes.color!==void 0&&(pe=3);let me,q,ee,le;if(Z){const at=An[Z];me=at.vertexShader,q=at.fragmentShader}else me=M.vertexShader,q=M.fragmentShader,l.update(M),ee=l.getVertexShaderID(M),le=l.getFragmentShaderID(M);const ie=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),Te=k.isInstancedMesh===!0,ye=k.isBatchedMesh===!0,Ne=!!M.map,X=!!M.matcap,B=!!W,D=!!M.aoMap,we=!!M.lightMap,te=!!M.bumpMap,fe=!!M.normalMap,ae=!!M.displacementMap,De=!!M.emissiveMap,ge=!!M.metalnessMap,P=!!M.roughnessMap,w=M.anisotropy>0,V=M.clearcoat>0,J=M.dispersion>0,re=M.iridescence>0,Q=M.sheen>0,Ie=M.transmission>0,ve=w&&!!M.anisotropyMap,Ee=V&&!!M.clearcoatMap,$e=V&&!!M.clearcoatNormalMap,ce=V&&!!M.clearcoatRoughnessMap,Ae=re&&!!M.iridescenceMap,ke=re&&!!M.iridescenceThicknessMap,Be=Q&&!!M.sheenColorMap,Pe=Q&&!!M.sheenRoughnessMap,Ke=!!M.specularMap,Xe=!!M.specularColorMap,dt=!!M.specularIntensityMap,O=Ie&&!!M.transmissionMap,_e=Ie&&!!M.thicknessMap,j=!!M.gradientMap,oe=!!M.alphaMap,be=M.alphaTest>0,Se=!!M.alphaHash,Ve=!!M.extensions;let Mt=Pn;M.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Mt=i.toneMapping);const Nt={shaderID:Z,shaderType:M.type,shaderName:M.name,vertexShader:me,fragmentShader:q,defines:M.defines,customVertexShaderID:ee,customFragmentShaderID:le,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:ye,batchingColor:ye&&k._colorsTexture!==null,instancing:Te,instancingColor:Te&&k.instanceColor!==null,instancingMorph:Te&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:ys,alphaToCoverage:!!M.alphaToCoverage,map:Ne,matcap:X,envMap:B,envMapMode:B&&W.mapping,envMapCubeUVHeight:z,aoMap:D,lightMap:we,bumpMap:te,normalMap:fe,displacementMap:d&&ae,emissiveMap:De,normalMapObjectSpace:fe&&M.normalMapType===ep,normalMapTangentSpace:fe&&M.normalMapType===Fl,metalnessMap:ge,roughnessMap:P,anisotropy:w,anisotropyMap:ve,clearcoat:V,clearcoatMap:Ee,clearcoatNormalMap:$e,clearcoatRoughnessMap:ce,dispersion:J,iridescence:re,iridescenceMap:Ae,iridescenceThicknessMap:ke,sheen:Q,sheenColorMap:Be,sheenRoughnessMap:Pe,specularMap:Ke,specularColorMap:Xe,specularIntensityMap:dt,transmission:Ie,transmissionMap:O,thicknessMap:_e,gradientMap:j,opaque:M.transparent===!1&&M.blending===ls&&M.alphaToCoverage===!1,alphaMap:oe,alphaTest:be,alphaHash:Se,combine:M.combine,mapUv:Ne&&v(M.map.channel),aoMapUv:D&&v(M.aoMap.channel),lightMapUv:we&&v(M.lightMap.channel),bumpMapUv:te&&v(M.bumpMap.channel),normalMapUv:fe&&v(M.normalMap.channel),displacementMapUv:ae&&v(M.displacementMap.channel),emissiveMapUv:De&&v(M.emissiveMap.channel),metalnessMapUv:ge&&v(M.metalnessMap.channel),roughnessMapUv:P&&v(M.roughnessMap.channel),anisotropyMapUv:ve&&v(M.anisotropyMap.channel),clearcoatMapUv:Ee&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:$e&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&v(M.sheenRoughnessMap.channel),specularMapUv:Ke&&v(M.specularMap.channel),specularColorMapUv:Xe&&v(M.specularColorMap.channel),specularIntensityMapUv:dt&&v(M.specularIntensityMap.channel),transmissionMapUv:O&&v(M.transmissionMap.channel),thicknessMapUv:_e&&v(M.thicknessMap.channel),alphaMapUv:oe&&v(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(fe||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!N.attributes.uv&&(Ne||oe),fog:!!R,useFog:M.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:de,skinning:k.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:pe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:Ne&&M.map.isVideoTexture===!0&&tt.getTransfer(M.map.colorSpace)===ct,decodeVideoTextureEmissive:De&&M.emissiveMap.isVideoTexture===!0&&tt.getTransfer(M.emissiveMap.colorSpace)===ct,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Cn,flipSided:M.side===Ut,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ve&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&M.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Nt.vertexUv1s=c.has(1),Nt.vertexUv2s=c.has(2),Nt.vertexUv3s=c.has(3),c.clear(),Nt}function p(M){const _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(const A in M.defines)_.push(A),_.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(S(_,M),y(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function S(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function y(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){const _=g[M.type];let A;if(_){const I=An[_];A=Yp.clone(I.uniforms)}else A=M.uniforms;return A}function E(M,_){let A;for(let I=0,k=h.length;I<k;I++){const R=h[I];if(R.cacheKey===_){A=R,++A.usedTimes;break}}return A===void 0&&(A=new Zv(i,_,M,r),h.push(A)),A}function b(M){if(--M.usedTimes===0){const _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:E,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:L}}function e2(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function t2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function bh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Th(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,g,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||t2),n.length>1&&n.sort(d||bh),s.length>1&&s.sort(d||bh)}function h(){for(let u=e,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function n2(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Th,i.set(n,[a])):s>=r.length?(a=new Th,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function i2(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ce};break;case"SpotLight":t={position:new F,direction:new F,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function s2(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let r2=0;function a2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function o2(i){const e=new i2,t=s2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const s=new F,r=new gt,a=new gt;function o(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,S=0,y=0,x=0,E=0,b=0,T=0;c.sort(a2);for(let M=0,_=c.length;M<_;M++){const A=c[M],I=A.color,k=A.intensity,R=A.distance,N=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=I.r*k,u+=I.g*k,d+=I.b*k;else if(A.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(A.sh.coefficients[U],k);T++}else if(A.isDirectionalLight){const U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const W=A.shadow,z=t.get(A);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=A.shadow.matrix,S++}n.directional[f]=U,f++}else if(A.isSpotLight){const U=e.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(I).multiplyScalar(k),U.distance=R,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,n.spot[v]=U;const W=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,W.updateMatrices(A),A.castShadow&&b++),n.spotLightMatrix[v]=W.matrix,A.castShadow){const z=t.get(A);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=N,x++}v++}else if(A.isRectAreaLight){const U=e.get(A);U.color.copy(I).multiplyScalar(k),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=U,m++}else if(A.isPointLight){const U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){const W=A.shadow,z=t.get(A);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,z.shadowCameraNear=W.camera.near,z.shadowCameraFar=W.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=A.shadow.matrix,y++}n.point[g]=U,g++}else if(A.isHemisphereLight){const U=e.get(A);U.skyColor.copy(A.color).multiplyScalar(k),U.groundColor.copy(A.groundColor).multiplyScalar(k),n.hemi[p]=U,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==S||L.numPointShadows!==y||L.numSpotShadows!==x||L.numSpotMaps!==E||L.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+E-b,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,L.directionalLength=f,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=S,L.numPointShadows=y,L.numSpotShadows=x,L.numSpotMaps=E,L.numLightProbes=T,n.version=r2++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const y=c[p];if(y.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function wh(i){const e=new o2(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function l2(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new wh(i),e.set(s,[o])):r>=a.length?(o=new wh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const c2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function u2(i,e,t){let n=new Nl;const s=new ne,r=new ne,a=new nt,o=new F0({depthPacking:Qf}),l=new z0,c={},h=t.maxTextureSize,u={[ei]:Ut,[Ut]:ei,[Cn]:Cn},d=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:c2,fragmentShader:h2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new jt;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new He(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gu;let p=this.type;this.render=function(b,T,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const M=i.getRenderTarget(),_=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ui),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const k=p!==Gn&&this.type===Gn,R=p===Gn&&this.type!==Gn;for(let N=0,U=b.length;N<U;N++){const W=b[N],z=W.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const Z=z.getFrameExtents();if(s.multiply(Z),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,z.mapSize.y=r.y)),z.map===null||k===!0||R===!0){const se=this.type!==Gn?{minFilter:it,magFilter:it}:{};z.map!==null&&z.map.dispose(),z.map=new fi(s.x,s.y,se),z.map.texture.name=W.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const K=z.getViewportCount();for(let se=0;se<K;se++){const pe=z.getViewport(se);a.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),I.viewport(a),z.updateMatrices(W,se),n=z.getFrustum(),x(T,L,z.camera,W,this.type)}z.isPointLightShadow!==!0&&this.type===Gn&&S(z,L),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,_,A)};function S(b,T){const L=e.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new fi(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,L,d,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,L,f,v,null)}function y(b,T,L,M){let _=null;const A=L.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)_=A;else if(_=L.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const I=_.uuid,k=T.uuid;let R=c[I];R===void 0&&(R={},c[I]=R);let N=R[k];N===void 0&&(N=_.clone(),R[k]=N,T.addEventListener("dispose",E)),_=N}if(_.visible=T.visible,_.wireframe=T.wireframe,M===Gn?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:u[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,L.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const I=i.properties.get(_);I.light=L}return _}function x(b,T,L,M,_){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&_===Gn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,b.matrixWorld);const k=e.update(b),R=b.material;if(Array.isArray(R)){const N=k.groups;for(let U=0,W=N.length;U<W;U++){const z=N[U],Z=R[z.materialIndex];if(Z&&Z.visible){const K=y(b,Z,M,_);b.onBeforeShadow(i,b,T,L,k,K,z),i.renderBufferDirect(L,null,k,K,b,z),b.onAfterShadow(i,b,T,L,k,K,z)}}}else if(R.visible){const N=y(b,R,M,_);b.onBeforeShadow(i,b,T,L,k,N,null),i.renderBufferDirect(L,null,k,N,b,null),b.onAfterShadow(i,b,T,L,k,N,null)}}const I=b.children;for(let k=0,R=I.length;k<R;k++)x(I[k],T,L,M,_)}function E(b){b.target.removeEventListener("dispose",E);for(const L in c){const M=c[L],_=b.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}const d2={[Lo]:Do,[Io]:zo,[ko]:Bo,[ps]:Fo,[Do]:Lo,[zo]:Io,[Bo]:ko,[Fo]:ps};function f2(i,e){function t(){let O=!1;const _e=new nt;let j=null;const oe=new nt(0,0,0,0);return{setMask:function(be){j!==be&&!O&&(i.colorMask(be,be,be,be),j=be)},setLocked:function(be){O=be},setClear:function(be,Se,Ve,Mt,Nt){Nt===!0&&(be*=Mt,Se*=Mt,Ve*=Mt),_e.set(be,Se,Ve,Mt),oe.equals(_e)===!1&&(i.clearColor(be,Se,Ve,Mt),oe.copy(_e))},reset:function(){O=!1,j=null,oe.set(-1,0,0,0)}}}function n(){let O=!1,_e=!1,j=null,oe=null,be=null;return{setReversed:function(Se){if(_e!==Se){const Ve=e.get("EXT_clip_control");_e?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT);const Mt=be;be=null,this.setClear(Mt)}_e=Se},getReversed:function(){return _e},setTest:function(Se){Se?ie(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(Se){j!==Se&&!O&&(i.depthMask(Se),j=Se)},setFunc:function(Se){if(_e&&(Se=d2[Se]),oe!==Se){switch(Se){case Lo:i.depthFunc(i.NEVER);break;case Do:i.depthFunc(i.ALWAYS);break;case Io:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case ko:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case zo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=Se}},setLocked:function(Se){O=Se},setClear:function(Se){be!==Se&&(_e&&(Se=1-Se),i.clearDepth(Se),be=Se)},reset:function(){O=!1,j=null,oe=null,be=null,_e=!1}}}function s(){let O=!1,_e=null,j=null,oe=null,be=null,Se=null,Ve=null,Mt=null,Nt=null;return{setTest:function(at){O||(at?ie(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(at){_e!==at&&!O&&(i.stencilMask(at),_e=at)},setFunc:function(at,gn,kn){(j!==at||oe!==gn||be!==kn)&&(i.stencilFunc(at,gn,kn),j=at,oe=gn,be=kn)},setOp:function(at,gn,kn){(Se!==at||Ve!==gn||Mt!==kn)&&(i.stencilOp(at,gn,kn),Se=at,Ve=gn,Mt=kn)},setLocked:function(at){O=at},setClear:function(at){Nt!==at&&(i.clearStencil(at),Nt=at)},reset:function(){O=!1,_e=null,j=null,oe=null,be=null,Se=null,Ve=null,Mt=null,Nt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,S=null,y=null,x=null,E=null,b=null,T=new Ce(0,0,0),L=0,M=!1,_=null,A=null,I=null,k=null,R=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,W=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=W>=1):z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=W>=2);let Z=null,K={};const se=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),me=new nt().fromArray(se),q=new nt().fromArray(pe);function ee(O,_e,j,oe){const be=new Uint8Array(4),Se=i.createTexture();i.bindTexture(O,Se),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<j;Ve++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(_e+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return Se}const le={};le[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(ps),te(!1),fe(bc),ie(i.CULL_FACE),D(ui);function ie(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function de(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Te(O,_e){return u[O]!==_e?(i.bindFramebuffer(O,_e),u[O]=_e,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_e),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function ye(O,_e){let j=f,oe=!1;if(O){j=d.get(_e),j===void 0&&(j=[],d.set(_e,j));const be=O.textures;if(j.length!==be.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,Ve=be.length;Se<Ve;Se++)j[Se]=i.COLOR_ATTACHMENT0+Se;j.length=be.length,oe=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,oe=!0);oe&&i.drawBuffers(j)}function Ne(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const X={[Ci]:i.FUNC_ADD,[Ef]:i.FUNC_SUBTRACT,[Af]:i.FUNC_REVERSE_SUBTRACT};X[Cf]=i.MIN,X[Rf]=i.MAX;const B={[Pf]:i.ZERO,[Lf]:i.ONE,[Df]:i.SRC_COLOR,[Ro]:i.SRC_ALPHA,[Uf]:i.SRC_ALPHA_SATURATE,[zf]:i.DST_COLOR,[kf]:i.DST_ALPHA,[If]:i.ONE_MINUS_SRC_COLOR,[Po]:i.ONE_MINUS_SRC_ALPHA,[Bf]:i.ONE_MINUS_DST_COLOR,[Ff]:i.ONE_MINUS_DST_ALPHA,[Nf]:i.CONSTANT_COLOR,[Of]:i.ONE_MINUS_CONSTANT_COLOR,[Gf]:i.CONSTANT_ALPHA,[Hf]:i.ONE_MINUS_CONSTANT_ALPHA};function D(O,_e,j,oe,be,Se,Ve,Mt,Nt,at){if(O===ui){v===!0&&(de(i.BLEND),v=!1);return}if(v===!1&&(ie(i.BLEND),v=!0),O!==wf){if(O!==m||at!==M){if((p!==Ci||x!==Ci)&&(i.blendEquation(i.FUNC_ADD),p=Ci,x=Ci),at)switch(O){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case aa:i.blendFunc(i.ONE,i.ONE);break;case Tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case aa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}S=null,y=null,E=null,b=null,T.set(0,0,0),L=0,m=O,M=at}return}be=be||_e,Se=Se||j,Ve=Ve||oe,(_e!==p||be!==x)&&(i.blendEquationSeparate(X[_e],X[be]),p=_e,x=be),(j!==S||oe!==y||Se!==E||Ve!==b)&&(i.blendFuncSeparate(B[j],B[oe],B[Se],B[Ve]),S=j,y=oe,E=Se,b=Ve),(Mt.equals(T)===!1||Nt!==L)&&(i.blendColor(Mt.r,Mt.g,Mt.b,Nt),T.copy(Mt),L=Nt),m=O,M=!1}function we(O,_e){O.side===Cn?de(i.CULL_FACE):ie(i.CULL_FACE);let j=O.side===Ut;_e&&(j=!j),te(j),O.blending===ls&&O.transparent===!1?D(ui):D(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const oe=O.stencilWrite;o.setTest(oe),oe&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),De(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(O){_!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),_=O)}function fe(O){O!==bf?(ie(i.CULL_FACE),O!==A&&(O===bc?i.cullFace(i.BACK):O===Tf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),A=O}function ae(O){O!==I&&(U&&i.lineWidth(O),I=O)}function De(O,_e,j){O?(ie(i.POLYGON_OFFSET_FILL),(k!==_e||R!==j)&&(i.polygonOffset(_e,j),k=_e,R=j)):de(i.POLYGON_OFFSET_FILL)}function ge(O){O?ie(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function P(O){O===void 0&&(O=i.TEXTURE0+N-1),Z!==O&&(i.activeTexture(O),Z=O)}function w(O,_e,j){j===void 0&&(Z===null?j=i.TEXTURE0+N-1:j=Z);let oe=K[j];oe===void 0&&(oe={type:void 0,texture:void 0},K[j]=oe),(oe.type!==O||oe.texture!==_e)&&(Z!==j&&(i.activeTexture(j),Z=j),i.bindTexture(O,_e||le[O]),oe.type=O,oe.texture=_e)}function V(){const O=K[Z];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function J(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ie(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ve(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $e(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ce(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ae(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ke(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Be(O){me.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),me.copy(O))}function Pe(O){q.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),q.copy(O))}function Ke(O,_e){let j=c.get(_e);j===void 0&&(j=new WeakMap,c.set(_e,j));let oe=j.get(O);oe===void 0&&(oe=i.getUniformBlockIndex(_e,O.name),j.set(O,oe))}function Xe(O,_e){const oe=c.get(_e).get(O);l.get(_e)!==oe&&(i.uniformBlockBinding(_e,oe,O.__bindingPointIndex),l.set(_e,oe))}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Z=null,K={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,S=null,y=null,x=null,E=null,b=null,T=new Ce(0,0,0),L=0,M=!1,_=null,A=null,I=null,k=null,R=null,me.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:de,bindFramebuffer:Te,drawBuffers:ye,useProgram:Ne,setBlending:D,setMaterial:we,setFlipSided:te,setCullFace:fe,setLineWidth:ae,setPolygonOffset:De,setScissorTest:ge,activeTexture:P,bindTexture:w,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:re,texImage2D:Ae,texImage3D:ke,updateUBOMapping:Ke,uniformBlockBinding:Xe,texStorage2D:$e,texStorage3D:ce,texSubImage2D:Q,texSubImage3D:Ie,compressedTexSubImage2D:ve,compressedTexSubImage3D:Ee,scissor:Be,viewport:Pe,reset:dt}}function p2(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return f?new OffscreenCanvas(P,w):ca("canvas")}function v(P,w,V){let J=1;const re=ge(P);if((re.width>V||re.height>V)&&(J=V/Math.max(re.width,re.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Q=Math.floor(J*re.width),Ie=Math.floor(J*re.height);u===void 0&&(u=g(Q,Ie));const ve=w?g(Q,Ie):u;return ve.width=Q,ve.height=Ie,ve.getContext("2d").drawImage(P,0,0,Q,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Q+"x"+Ie+")."),ve}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,w,V,J,re=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=w;if(w===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),w===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),w===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),w===i.RGBA){const Ie=re?oa:tt.getTransfer(J);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=Ie===ct?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(P,w){let V;return P?w===null||w===ki||w===vs?V=i.DEPTH24_STENCIL8:w===Yn?V=i.DEPTH32F_STENCIL8:w===Js&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ki||w===vs?V=i.DEPTH_COMPONENT24:w===Yn?V=i.DEPTH_COMPONENT32F:w===Js&&(V=i.DEPTH_COMPONENT16),V}function E(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==it&&P.minFilter!==Rt?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function b(P){const w=P.target;w.removeEventListener("dispose",b),L(w),w.isVideoTexture&&h.delete(w)}function T(P){const w=P.target;w.removeEventListener("dispose",T),_(w)}function L(P){const w=n.get(P);if(w.__webglInit===void 0)return;const V=P.source,J=d.get(V);if(J){const re=J[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&M(P),Object.keys(J).length===0&&d.delete(V)}n.remove(P)}function M(P){const w=n.get(P);i.deleteTexture(w.__webglTexture);const V=P.source,J=d.get(V);delete J[w.__cacheKey],a.memory.textures--}function _(P){const w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let re=0;re<w.__webglFramebuffer[J].length;re++)i.deleteFramebuffer(w.__webglFramebuffer[J][re]);else i.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)i.deleteFramebuffer(w.__webglFramebuffer[J]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const V=P.textures;for(let J=0,re=V.length;J<re;J++){const Q=n.get(V[J]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(V[J])}n.remove(P)}let A=0;function I(){A=0}function k(){const P=A;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),A+=1,P}function R(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function N(P,w){const V=n.get(P);if(P.isVideoTexture&&ae(P),P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){const J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,P,w);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function U(P,w){const V=n.get(P);if(P.version>0&&V.__version!==P.version){q(V,P,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function W(P,w){const V=n.get(P);if(P.version>0&&V.__version!==P.version){q(V,P,w);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function z(P,w){const V=n.get(P);if(P.version>0&&V.__version!==P.version){ee(V,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}const Z={[Bt]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[Go]:i.MIRRORED_REPEAT},K={[it]:i.NEAREST,[jf]:i.NEAREST_MIPMAP_NEAREST,[dr]:i.NEAREST_MIPMAP_LINEAR,[Rt]:i.LINEAR,[Ra]:i.LINEAR_MIPMAP_NEAREST,[bn]:i.LINEAR_MIPMAP_LINEAR},se={[tp]:i.NEVER,[op]:i.ALWAYS,[np]:i.LESS,[Pu]:i.LEQUAL,[ip]:i.EQUAL,[ap]:i.GEQUAL,[sp]:i.GREATER,[rp]:i.NOTEQUAL};function pe(P,w){if(w.type===Yn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Rt||w.magFilter===Ra||w.magFilter===dr||w.magFilter===bn||w.minFilter===Rt||w.minFilter===Ra||w.minFilter===dr||w.minFilter===bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Z[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Z[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Z[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,K[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,K[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,se[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===it||w.minFilter!==dr&&w.minFilter!==bn||w.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function me(P,w){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",b));const J=w.source;let re=d.get(J);re===void 0&&(re={},d.set(J,re));const Q=R(w);if(Q!==P.__cacheKey){re[Q]===void 0&&(re[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),re[Q].usedTimes++;const Ie=re[P.__cacheKey];Ie!==void 0&&(re[P.__cacheKey].usedTimes--,Ie.usedTimes===0&&M(w)),P.__cacheKey=Q,P.__webglTexture=re[Q].texture}return V}function q(P,w,V){let J=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=i.TEXTURE_3D);const re=me(P,w),Q=w.source;t.bindTexture(J,P.__webglTexture,i.TEXTURE0+V);const Ie=n.get(Q);if(Q.version!==Ie.__version||re===!0){t.activeTexture(i.TEXTURE0+V);const ve=tt.getPrimaries(tt.workingColorSpace),Ee=w.colorSpace===pn?null:tt.getPrimaries(w.colorSpace),$e=w.colorSpace===pn||ve===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let ce=v(w.image,!1,s.maxTextureSize);ce=De(w,ce);const Ae=r.convert(w.format,w.colorSpace),ke=r.convert(w.type);let Be=y(w.internalFormat,Ae,ke,w.colorSpace,w.isVideoTexture);pe(J,w);let Pe;const Ke=w.mipmaps,Xe=w.isVideoTexture!==!0,dt=Ie.__version===void 0||re===!0,O=Q.dataReady,_e=E(w,ce);if(w.isDepthTexture)Be=x(w.format===xs,w.type),dt&&(Xe?t.texStorage2D(i.TEXTURE_2D,1,Be,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Be,ce.width,ce.height,0,Ae,ke,null));else if(w.isDataTexture)if(Ke.length>0){Xe&&dt&&t.texStorage2D(i.TEXTURE_2D,_e,Be,Ke[0].width,Ke[0].height);for(let j=0,oe=Ke.length;j<oe;j++)Pe=Ke[j],Xe?O&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Pe.width,Pe.height,Ae,ke,Pe.data):t.texImage2D(i.TEXTURE_2D,j,Be,Pe.width,Pe.height,0,Ae,ke,Pe.data);w.generateMipmaps=!1}else Xe?(dt&&t.texStorage2D(i.TEXTURE_2D,_e,Be,ce.width,ce.height),O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce.width,ce.height,Ae,ke,ce.data)):t.texImage2D(i.TEXTURE_2D,0,Be,ce.width,ce.height,0,Ae,ke,ce.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Xe&&dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Be,Ke[0].width,Ke[0].height,ce.depth);for(let j=0,oe=Ke.length;j<oe;j++)if(Pe=Ke[j],w.format!==Zt)if(Ae!==null)if(Xe){if(O)if(w.layerUpdates.size>0){const be=nh(Pe.width,Pe.height,w.format,w.type);for(const Se of w.layerUpdates){const Ve=Pe.data.subarray(Se*be/Pe.data.BYTES_PER_ELEMENT,(Se+1)*be/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,Se,Pe.width,Pe.height,1,Ae,Ve)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Pe.width,Pe.height,ce.depth,Ae,Pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Be,Pe.width,Pe.height,ce.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Pe.width,Pe.height,ce.depth,Ae,ke,Pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,Be,Pe.width,Pe.height,ce.depth,0,Ae,ke,Pe.data)}else{Xe&&dt&&t.texStorage2D(i.TEXTURE_2D,_e,Be,Ke[0].width,Ke[0].height);for(let j=0,oe=Ke.length;j<oe;j++)Pe=Ke[j],w.format!==Zt?Ae!==null?Xe?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,Pe.width,Pe.height,Ae,Pe.data):t.compressedTexImage2D(i.TEXTURE_2D,j,Be,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?O&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Pe.width,Pe.height,Ae,ke,Pe.data):t.texImage2D(i.TEXTURE_2D,j,Be,Pe.width,Pe.height,0,Ae,ke,Pe.data)}else if(w.isDataArrayTexture)if(Xe){if(dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Be,ce.width,ce.height,ce.depth),O)if(w.layerUpdates.size>0){const j=nh(ce.width,ce.height,w.format,w.type);for(const oe of w.layerUpdates){const be=ce.data.subarray(oe*j/ce.data.BYTES_PER_ELEMENT,(oe+1)*j/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,ce.width,ce.height,1,Ae,ke,be)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ae,ke,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Be,ce.width,ce.height,ce.depth,0,Ae,ke,ce.data);else if(w.isData3DTexture)Xe?(dt&&t.texStorage3D(i.TEXTURE_3D,_e,Be,ce.width,ce.height,ce.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ae,ke,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Be,ce.width,ce.height,ce.depth,0,Ae,ke,ce.data);else if(w.isFramebufferTexture){if(dt)if(Xe)t.texStorage2D(i.TEXTURE_2D,_e,Be,ce.width,ce.height);else{let j=ce.width,oe=ce.height;for(let be=0;be<_e;be++)t.texImage2D(i.TEXTURE_2D,be,Be,j,oe,0,Ae,ke,null),j>>=1,oe>>=1}}else if(Ke.length>0){if(Xe&&dt){const j=ge(Ke[0]);t.texStorage2D(i.TEXTURE_2D,_e,Be,j.width,j.height)}for(let j=0,oe=Ke.length;j<oe;j++)Pe=Ke[j],Xe?O&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Ae,ke,Pe):t.texImage2D(i.TEXTURE_2D,j,Be,Ae,ke,Pe);w.generateMipmaps=!1}else if(Xe){if(dt){const j=ge(ce);t.texStorage2D(i.TEXTURE_2D,_e,Be,j.width,j.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,ke,ce)}else t.texImage2D(i.TEXTURE_2D,0,Be,Ae,ke,ce);m(w)&&p(J),Ie.__version=Q.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ee(P,w,V){if(w.image.length!==6)return;const J=me(P,w),re=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);const Q=n.get(re);if(re.version!==Q.__version||J===!0){t.activeTexture(i.TEXTURE0+V);const Ie=tt.getPrimaries(tt.workingColorSpace),ve=w.colorSpace===pn?null:tt.getPrimaries(w.colorSpace),Ee=w.colorSpace===pn||Ie===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const $e=w.isCompressedTexture||w.image[0].isCompressedTexture,ce=w.image[0]&&w.image[0].isDataTexture,Ae=[];for(let oe=0;oe<6;oe++)!$e&&!ce?Ae[oe]=v(w.image[oe],!0,s.maxCubemapSize):Ae[oe]=ce?w.image[oe].image:w.image[oe],Ae[oe]=De(w,Ae[oe]);const ke=Ae[0],Be=r.convert(w.format,w.colorSpace),Pe=r.convert(w.type),Ke=y(w.internalFormat,Be,Pe,w.colorSpace),Xe=w.isVideoTexture!==!0,dt=Q.__version===void 0||J===!0,O=re.dataReady;let _e=E(w,ke);pe(i.TEXTURE_CUBE_MAP,w);let j;if($e){Xe&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ke,ke.width,ke.height);for(let oe=0;oe<6;oe++){j=Ae[oe].mipmaps;for(let be=0;be<j.length;be++){const Se=j[be];w.format!==Zt?Be!==null?Xe?O&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be,0,0,Se.width,Se.height,Be,Se.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be,Ke,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be,0,0,Se.width,Se.height,Be,Pe,Se.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be,Ke,Se.width,Se.height,0,Be,Pe,Se.data)}}}else{if(j=w.mipmaps,Xe&&dt){j.length>0&&_e++;const oe=ge(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ke,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(ce){Xe?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ae[oe].width,Ae[oe].height,Be,Pe,Ae[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Ke,Ae[oe].width,Ae[oe].height,0,Be,Pe,Ae[oe].data);for(let be=0;be<j.length;be++){const Ve=j[be].image[oe].image;Xe?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be+1,0,0,Ve.width,Ve.height,Be,Pe,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be+1,Ke,Ve.width,Ve.height,0,Be,Pe,Ve.data)}}else{Xe?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Be,Pe,Ae[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Ke,Be,Pe,Ae[oe]);for(let be=0;be<j.length;be++){const Se=j[be];Xe?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be+1,0,0,Be,Pe,Se.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be+1,Ke,Be,Pe,Se.image[oe])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),Q.__version=re.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function le(P,w,V,J,re,Q){const Ie=r.convert(V.format,V.colorSpace),ve=r.convert(V.type),Ee=y(V.internalFormat,Ie,ve,V.colorSpace),$e=n.get(w),ce=n.get(V);if(ce.__renderTarget=w,!$e.__hasExternalTextures){const Ae=Math.max(1,w.width>>Q),ke=Math.max(1,w.height>>Q);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,Q,Ee,Ae,ke,w.depth,0,Ie,ve,null):t.texImage2D(re,Q,Ee,Ae,ke,0,Ie,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),fe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,re,ce.__webglTexture,0,te(w)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,re,ce.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(P,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){const J=w.depthTexture,re=J&&J.isDepthTexture?J.type:null,Q=x(w.stencilBuffer,re),Ie=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=te(w);fe(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,Q,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,Q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Q,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,P)}else{const J=w.textures;for(let re=0;re<J.length;re++){const Q=J[re],Ie=r.convert(Q.format,Q.colorSpace),ve=r.convert(Q.type),Ee=y(Q.internalFormat,Ie,ve,Q.colorSpace),$e=te(w);V&&fe(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,Ee,w.width,w.height):fe(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e,Ee,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),N(w.depthTexture,0);const re=J.__webglTexture,Q=te(w);if(w.depthTexture.format===cs)fe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0);else if(w.depthTexture.format===xs)fe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Te(P){const w=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const J=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){const re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",re)};J.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=J}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");de(w.__webglFramebuffer,P)}else if(V){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=i.createRenderbuffer(),ie(w.__webglDepthbuffer[J],P,!1);else{const re=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ie(w.__webglDepthbuffer,P,!1);else{const J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(P,w,V){const J=n.get(P);w!==void 0&&le(J.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Te(P)}function Ne(P){const w=P.texture,V=n.get(P),J=n.get(w);P.addEventListener("dispose",T);const re=P.textures,Q=P.isWebGLCubeRenderTarget===!0,Ie=re.length>1;if(Ie||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=w.version,a.memory.textures++),Q){V.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[ve]=[];for(let Ee=0;Ee<w.mipmaps.length;Ee++)V.__webglFramebuffer[ve][Ee]=i.createFramebuffer()}else V.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let ve=0;ve<w.mipmaps.length;ve++)V.__webglFramebuffer[ve]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ve=0,Ee=re.length;ve<Ee;ve++){const $e=n.get(re[ve]);$e.__webglTexture===void 0&&($e.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&fe(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ve=0;ve<re.length;ve++){const Ee=re[ve];V.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ve]);const $e=r.convert(Ee.format,Ee.colorSpace),ce=r.convert(Ee.type),Ae=y(Ee.internalFormat,$e,ce,Ee.colorSpace,P.isXRRenderTarget===!0),ke=te(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Ae,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,V.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),pe(i.TEXTURE_CUBE_MAP,w);for(let ve=0;ve<6;ve++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ee=0;Ee<w.mipmaps.length;Ee++)le(V.__webglFramebuffer[ve][Ee],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ee);else le(V.__webglFramebuffer[ve],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let ve=0,Ee=re.length;ve<Ee;ve++){const $e=re[ve],ce=n.get($e);t.bindTexture(i.TEXTURE_2D,ce.__webglTexture),pe(i.TEXTURE_2D,$e),le(V.__webglFramebuffer,P,$e,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,0),m($e)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ve=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,J.__webglTexture),pe(ve,w),w.mipmaps&&w.mipmaps.length>0)for(let Ee=0;Ee<w.mipmaps.length;Ee++)le(V.__webglFramebuffer[Ee],P,w,i.COLOR_ATTACHMENT0,ve,Ee);else le(V.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,ve,0);m(w)&&p(ve),t.unbindTexture()}P.depthBuffer&&Te(P)}function X(P){const w=P.textures;for(let V=0,J=w.length;V<J;V++){const re=w[V];if(m(re)){const Q=S(P),Ie=n.get(re).__webglTexture;t.bindTexture(Q,Ie),p(Q),t.unbindTexture()}}}const B=[],D=[];function we(P){if(P.samples>0){if(fe(P)===!1){const w=P.textures,V=P.width,J=P.height;let re=i.COLOR_BUFFER_BIT;const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(P),ve=w.length>1;if(ve)for(let Ee=0;Ee<w.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ee=0;Ee<w.length;Ee++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ee]);const $e=n.get(w[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$e,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,re,i.NEAREST),l===!0&&(B.length=0,D.length=0,B.push(i.COLOR_ATTACHMENT0+Ee),P.depthBuffer&&P.resolveDepthBuffer===!1&&(B.push(Q),D.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,B))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Ee=0;Ee<w.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ee]);const $e=n.get(w[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,$e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function te(P){return Math.min(s.maxSamples,P.samples)}function fe(P){const w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ae(P){const w=a.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function De(P,w){const V=P.colorSpace,J=P.format,re=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==ys&&V!==pn&&(tt.getTransfer(V)===ct?(J!==Zt||re!==cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function ge(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=I,this.setTexture2D=N,this.setTexture2DArray=U,this.setTexture3D=W,this.setTextureCube=z,this.rebindTextures=ye,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=le,this.useMultisampledRTT=fe}function m2(i,e){function t(n,s=pn){let r;const a=tt.getTransfer(s);if(n===cn)return i.UNSIGNED_BYTE;if(n===Pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_u)return i.BYTE;if(n===Mu)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===Rl)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===sr)return i.HALF_FLOAT;if(n===bu)return i.ALPHA;if(n===Tu)return i.RGB;if(n===Zt)return i.RGBA;if(n===wu)return i.LUMINANCE;if(n===Eu)return i.LUMINANCE_ALPHA;if(n===cs)return i.DEPTH_COMPONENT;if(n===xs)return i.DEPTH_STENCIL;if(n===Au)return i.RED;if(n===Dl)return i.RED_INTEGER;if(n===Cu)return i.RG;if(n===Il)return i.RG_INTEGER;if(n===kl)return i.RGBA_INTEGER;if(n===jr||n===Jr||n===Qr||n===ea)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ho||n===Vo||n===Wo||n===Xo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qo||n===Yo||n===$o)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qo||n===Yo)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$o)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zo||n===Ko||n===jo||n===Jo||n===Qo||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ko)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===el)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===il)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ta||n===cl||n===hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ta)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ru||n===ul||n===dl||n===fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ta)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const g2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v2=`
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

}`;class x2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Vt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new wn({vertexShader:g2,fragmentShader:v2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class y2 extends Ss{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=new x2,m=t.getContextAttributes();let p=null,S=null;const y=[],x=[],E=new ne;let b=null;const T=new on;T.viewport=new nt;const L=new on;L.viewport=new nt;const M=[T,L],_=new O0;let A=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ee=y[q];return ee===void 0&&(ee=new Za,y[q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(q){let ee=y[q];return ee===void 0&&(ee=new Za,y[q]=ee),ee.getGripSpace()},this.getHand=function(q){let ee=y[q];return ee===void 0&&(ee=new Za,y[q]=ee),ee.getHandSpace()};function k(q){const ee=x.indexOf(q.inputSource);if(ee===-1)return;const le=y[ee];le!==void 0&&(le.update(q.inputSource,q.frame,c||a),le.dispatchEvent({type:q.type,data:q.inputSource}))}function R(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",N);for(let q=0;q<y.length;q++){const ee=x[q];ee!==null&&(x[q]=null,y[q].disconnect(ee))}A=null,I=null,v.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,S=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",R),s.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,ie=null,de=null;m.depth&&(de=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=m.stencil?xs:cs,ie=m.stencil?vs:ki);const Te={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Te),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new fi(d.textureWidth,d.textureHeight,{format:Zt,type:cn,depthTexture:new Hu(d.textureWidth,d.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const le={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new fi(f.framebufferWidth,f.framebufferHeight,{format:Zt,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function N(q){for(let ee=0;ee<q.removed.length;ee++){const le=q.removed[ee],ie=x.indexOf(le);ie>=0&&(x[ie]=null,y[ie].disconnect(le))}for(let ee=0;ee<q.added.length;ee++){const le=q.added[ee];let ie=x.indexOf(le);if(ie===-1){for(let Te=0;Te<y.length;Te++)if(Te>=x.length){x.push(le),ie=Te;break}else if(x[Te]===null){x[Te]=le,ie=Te;break}if(ie===-1)break}const de=y[ie];de&&de.connect(le)}}const U=new F,W=new F;function z(q,ee,le){U.setFromMatrixPosition(ee.matrixWorld),W.setFromMatrixPosition(le.matrixWorld);const ie=U.distanceTo(W),de=ee.projectionMatrix.elements,Te=le.projectionMatrix.elements,ye=de[14]/(de[10]-1),Ne=de[14]/(de[10]+1),X=(de[9]+1)/de[5],B=(de[9]-1)/de[5],D=(de[8]-1)/de[0],we=(Te[8]+1)/Te[0],te=ye*D,fe=ye*we,ae=ie/(-D+we),De=ae*-D;if(ee.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(De),q.translateZ(ae),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),de[10]===-1)q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const ge=ye+ae,P=Ne+ae,w=te-De,V=fe+(ie-De),J=X*Ne/P*ge,re=B*Ne/P*ge;q.projectionMatrix.makePerspective(w,V,J,re,ge,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Z(q,ee){ee===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ee.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ee=q.near,le=q.far;v.texture!==null&&(v.depthNear>0&&(ee=v.depthNear),v.depthFar>0&&(le=v.depthFar)),_.near=L.near=T.near=ee,_.far=L.far=T.far=le,(A!==_.near||I!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),A=_.near,I=_.far),T.layers.mask=q.layers.mask|2,L.layers.mask=q.layers.mask|4,_.layers.mask=T.layers.mask|L.layers.mask;const ie=q.parent,de=_.cameras;Z(_,ie);for(let Te=0;Te<de.length;Te++)Z(de[Te],ie);de.length===2?z(_,T,L):_.projectionMatrix.copy(T.projectionMatrix),K(q,_,ie)};function K(q,ee,le){le===null?q.matrix.copy(ee.matrixWorld):(q.matrix.copy(le.matrixWorld),q.matrix.invert(),q.matrix.multiply(ee.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Qs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let se=null;function pe(q,ee){if(h=ee.getViewerPose(c||a),g=ee,h!==null){const le=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let ie=!1;le.length!==_.cameras.length&&(_.cameras.length=0,ie=!0);for(let ye=0;ye<le.length;ye++){const Ne=le[ye];let X=null;if(f!==null)X=f.getViewport(Ne);else{const D=u.getViewSubImage(d,Ne);X=D.viewport,ye===0&&(e.setRenderTargetTextures(S,D.colorTexture,d.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(S))}let B=M[ye];B===void 0&&(B=new on,B.layers.enable(ye),B.viewport=new nt,M[ye]=B),B.matrix.fromArray(Ne.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(Ne.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(X.x,X.y,X.width,X.height),ye===0&&(_.matrix.copy(B.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ie===!0&&_.cameras.push(B)}const de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const ye=u.getDepthInformation(le[0]);ye&&ye.isValid&&ye.texture&&v.init(e,ye,s.renderState)}}for(let le=0;le<y.length;le++){const ie=x[le],de=y[le];ie!==null&&de!==void 0&&de.update(ie,ee,c||a)}se&&se(q,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}const me=new Qu;me.setAnimationLoop(pe),this.setAnimationLoop=function(q){se=q},this.dispose=function(){}}}const Si=new Dn,_2=new gt;function M2(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Bu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ut&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ut&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=e.get(p),y=S.envMap,x=S.envMapRotation;y&&(m.envMap.value=y,Si.copy(x),Si.x*=-1,Si.y*=-1,Si.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),m.envMapRotation.value.setFromMatrix4(_2.makeRotationFromEuler(Si)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ut&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function S2(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){const x=y.program;n.uniformBlockBinding(S,x)}function c(S,y){let x=s[S.id];x===void 0&&(g(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",m));const E=y.program;n.updateUBOMapping(S,E);const b=e.render.frame;r[S.id]!==b&&(d(S),r[S.id]=b)}function h(S){const y=u();S.__bindingPointIndex=y;const x=i.createBuffer(),E=S.__size,b=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,E,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const y=s[S.id],x=S.uniforms,E=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,T=x.length;b<T;b++){const L=Array.isArray(x[b])?x[b]:[x[b]];for(let M=0,_=L.length;M<_;M++){const A=L[M];if(f(A,b,M,E)===!0){const I=A.__offset,k=Array.isArray(A.value)?A.value:[A.value];let R=0;for(let N=0;N<k.length;N++){const U=k[N],W=v(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,I+R,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,R),R+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,y,x,E){const b=S.value,T=y+"_"+x;if(E[T]===void 0)return typeof b=="number"||typeof b=="boolean"?E[T]=b:E[T]=b.clone(),!0;{const L=E[T];if(typeof b=="number"||typeof b=="boolean"){if(L!==b)return E[T]=b,!0}else if(L.equals(b)===!1)return L.copy(b),!0}return!1}function g(S){const y=S.uniforms;let x=0;const E=16;for(let T=0,L=y.length;T<L;T++){const M=Array.isArray(y[T])?y[T]:[y[T]];for(let _=0,A=M.length;_<A;_++){const I=M[_],k=Array.isArray(I.value)?I.value:[I.value];for(let R=0,N=k.length;R<N;R++){const U=k[R],W=v(U),z=x%E,Z=z%W.boundary,K=z+Z;x+=Z,K!==0&&E-K<W.storage&&(x+=E-K),I.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=W.storage}}}const b=x%E;return b>0&&(x+=E-b),S.__size=x,S.__cache={},this}function v(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){const y=S.target;y.removeEventListener("dispose",m);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class b2{constructor(e={}){const{canvas:t=Tp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const S=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mt,this.toneMapping=Pn,this.toneMappingExposure=1;const x=this;let E=!1,b=0,T=0,L=null,M=-1,_=null;const A=new nt,I=new nt;let k=null;const R=new Ce(0);let N=0,U=t.width,W=t.height,z=1,Z=null,K=null;const se=new nt(0,0,U,W),pe=new nt(0,0,U,W);let me=!1;const q=new Nl;let ee=!1,le=!1;this.transmissionResolutionScale=1;const ie=new gt,de=new gt,Te=new F,ye=new nt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let X=!1;function B(){return L===null?z:1}let D=n;function we(C,G){return t.getContext(C,G)}try{const C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Cl}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",Se,!1),D===null){const G="webgl2";if(D=we(G,C),D===null)throw we(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let te,fe,ae,De,ge,P,w,V,J,re,Q,Ie,ve,Ee,$e,ce,Ae,ke,Be,Pe,Ke,Xe,dt,O;function _e(){te=new I1(D),te.init(),Xe=new m2(D,te),fe=new E1(D,te,e,Xe),ae=new f2(D,te),fe.reverseDepthBuffer&&d&&ae.buffers.depth.setReversed(!0),De=new z1(D),ge=new e2,P=new p2(D,te,ae,ge,fe,Xe,De),w=new C1(x),V=new D1(x),J=new H0(D),dt=new T1(D,J),re=new k1(D,J,De,dt),Q=new U1(D,re,J,De),Be=new B1(D,fe,P),ce=new A1(ge),Ie=new Qv(x,w,V,te,fe,dt,ce),ve=new M2(x,ge),Ee=new n2,$e=new l2(te),ke=new b1(x,w,V,ae,Q,f,l),Ae=new u2(x,Q,fe),O=new S2(D,De,fe,ae),Pe=new w1(D,te,De),Ke=new F1(D,te,De),De.programs=Ie.programs,x.capabilities=fe,x.extensions=te,x.properties=ge,x.renderLists=Ee,x.shadowMap=Ae,x.state=ae,x.info=De}_e();const j=new y2(x,D);this.xr=j,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const C=te.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=te.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(C){C!==void 0&&(z=C,this.setSize(U,W,!1))},this.getSize=function(C){return C.set(U,W)},this.setSize=function(C,G,Y=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,W=G,t.width=Math.floor(C*z),t.height=Math.floor(G*z),Y===!0&&(t.style.width=C+"px",t.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(U*z,W*z).floor()},this.setDrawingBufferSize=function(C,G,Y){U=C,W=G,z=Y,t.width=Math.floor(C*Y),t.height=Math.floor(G*Y),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(se)},this.setViewport=function(C,G,Y,$){C.isVector4?se.set(C.x,C.y,C.z,C.w):se.set(C,G,Y,$),ae.viewport(A.copy(se).multiplyScalar(z).round())},this.getScissor=function(C){return C.copy(pe)},this.setScissor=function(C,G,Y,$){C.isVector4?pe.set(C.x,C.y,C.z,C.w):pe.set(C,G,Y,$),ae.scissor(I.copy(pe).multiplyScalar(z).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(C){ae.setScissorTest(me=C)},this.setOpaqueSort=function(C){Z=C},this.setTransparentSort=function(C){K=C},this.getClearColor=function(C){return C.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,Y=!0){let $=0;if(C){let H=!1;if(L!==null){const he=L.texture.format;H=he===kl||he===Il||he===Dl}if(H){const he=L.texture.type,Me=he===cn||he===ki||he===Js||he===vs||he===Pl||he===Ll,Re=ke.getClearColor(),Le=ke.getClearAlpha(),Oe=Re.r,Ge=Re.g,Fe=Re.b;Me?(g[0]=Oe,g[1]=Ge,g[2]=Fe,g[3]=Le,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Oe,v[1]=Ge,v[2]=Fe,v[3]=Le,D.clearBufferiv(D.COLOR,0,v))}else $|=D.COLOR_BUFFER_BIT}G&&($|=D.DEPTH_BUFFER_BIT),Y&&($|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),ke.dispose(),Ee.dispose(),$e.dispose(),ge.dispose(),w.dispose(),V.dispose(),Q.dispose(),dt.dispose(),O.dispose(),Ie.dispose(),j.dispose(),j.removeEventListener("sessionstart",sc),j.removeEventListener("sessionend",rc),mi.stop()};function oe(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const C=De.autoReset,G=Ae.enabled,Y=Ae.autoUpdate,$=Ae.needsUpdate,H=Ae.type;_e(),De.autoReset=C,Ae.enabled=G,Ae.autoUpdate=Y,Ae.needsUpdate=$,Ae.type=H}function Se(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ve(C){const G=C.target;G.removeEventListener("dispose",Ve),Mt(G)}function Mt(C){Nt(C),ge.remove(C)}function Nt(C){const G=ge.get(C).programs;G!==void 0&&(G.forEach(function(Y){Ie.releaseProgram(Y)}),C.isShaderMaterial&&Ie.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,Y,$,H,he){G===null&&(G=Ne);const Me=H.isMesh&&H.matrixWorld.determinant()<0,Re=Cd(C,G,Y,$,H);ae.setMaterial($,Me);let Le=Y.index,Oe=1;if($.wireframe===!0){if(Le=re.getWireframeAttribute(Y),Le===void 0)return;Oe=2}const Ge=Y.drawRange,Fe=Y.attributes.position;let je=Ge.start*Oe,st=(Ge.start+Ge.count)*Oe;he!==null&&(je=Math.max(je,he.start*Oe),st=Math.min(st,(he.start+he.count)*Oe)),Le!==null?(je=Math.max(je,0),st=Math.min(st,Le.count)):Fe!=null&&(je=Math.max(je,0),st=Math.min(st,Fe.count));const wt=st-je;if(wt<0||wt===1/0)return;dt.setup(H,$,Re,Y,Le);let St,Qe=Pe;if(Le!==null&&(St=J.get(Le),Qe=Ke,Qe.setIndex(St)),H.isMesh)$.wireframe===!0?(ae.setLineWidth($.wireframeLinewidth*B()),Qe.setMode(D.LINES)):Qe.setMode(D.TRIANGLES);else if(H.isLine){let ze=$.linewidth;ze===void 0&&(ze=1),ae.setLineWidth(ze*B()),H.isLineSegments?Qe.setMode(D.LINES):H.isLineLoop?Qe.setMode(D.LINE_LOOP):Qe.setMode(D.LINE_STRIP)}else H.isPoints?Qe.setMode(D.POINTS):H.isSprite&&Qe.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Ti("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))Qe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const ze=H._multiDrawStarts,Ft=H._multiDrawCounts,rt=H._multiDrawCount,vn=Le?J.get(Le).bytesPerElement:1,Ui=ge.get($).currentProgram.getUniforms();for(let nn=0;nn<rt;nn++)Ui.setValue(D,"_gl_DrawID",nn),Qe.render(ze[nn]/vn,Ft[nn])}else if(H.isInstancedMesh)Qe.renderInstances(je,wt,H.count);else if(Y.isInstancedBufferGeometry){const ze=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ft=Math.min(Y.instanceCount,ze);Qe.renderInstances(je,wt,Ft)}else Qe.render(je,wt)};function at(C,G,Y){C.transparent===!0&&C.side===Cn&&C.forceSinglePass===!1?(C.side=Ut,C.needsUpdate=!0,cr(C,G,Y),C.side=ei,C.needsUpdate=!0,cr(C,G,Y),C.side=Cn):cr(C,G,Y)}this.compile=function(C,G,Y=null){Y===null&&(Y=C),p=$e.get(Y),p.init(G),y.push(p),Y.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),C!==Y&&C.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const $=new Set;return C.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const he=H.material;if(he)if(Array.isArray(he))for(let Me=0;Me<he.length;Me++){const Re=he[Me];at(Re,Y,H),$.add(Re)}else at(he,Y,H),$.add(he)}),p=y.pop(),$},this.compileAsync=function(C,G,Y=null){const $=this.compile(C,G,Y);return new Promise(H=>{function he(){if($.forEach(function(Me){ge.get(Me).currentProgram.isReady()&&$.delete(Me)}),$.size===0){H(C);return}setTimeout(he,10)}te.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let gn=null;function kn(C){gn&&gn(C)}function sc(){mi.stop()}function rc(){mi.start()}const mi=new Qu;mi.setAnimationLoop(kn),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(C){gn=C,j.setAnimationLoop(C),C===null?mi.stop():mi.start()},j.addEventListener("sessionstart",sc),j.addEventListener("sessionend",rc),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(G),G=j.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,G,L),p=$e.get(C,y.length),p.init(G),y.push(p),de.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),q.setFromProjectionMatrix(de),le=this.localClippingEnabled,ee=ce.init(this.clippingPlanes,le),m=Ee.get(C,S.length),m.init(),S.push(m),j.enabled===!0&&j.isPresenting===!0){const he=x.xr.getDepthSensingMesh();he!==null&&Ta(he,G,-1/0,x.sortObjects)}Ta(C,G,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Z,K),X=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,X&&ke.addToRenderList(m,C),this.info.render.frame++,ee===!0&&ce.beginShadows();const Y=p.state.shadowsArray;Ae.render(Y,C,G),ee===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,H=m.transmissive;if(p.setupLights(),G.isArrayCamera){const he=G.cameras;if(H.length>0)for(let Me=0,Re=he.length;Me<Re;Me++){const Le=he[Me];oc($,H,C,Le)}X&&ke.render(C);for(let Me=0,Re=he.length;Me<Re;Me++){const Le=he[Me];ac(m,C,Le,Le.viewport)}}else H.length>0&&oc($,H,C,G),X&&ke.render(C),ac(m,C,G);L!==null&&T===0&&(P.updateMultisampleRenderTarget(L),P.updateRenderTargetMipmap(L)),C.isScene===!0&&C.onAfterRender(x,C,G),dt.resetDefaultState(),M=-1,_=null,y.pop(),y.length>0?(p=y[y.length-1],ee===!0&&ce.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Ta(C,G,Y,$){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)Y=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||q.intersectsSprite(C)){$&&ye.setFromMatrixPosition(C.matrixWorld).applyMatrix4(de);const Me=Q.update(C),Re=C.material;Re.visible&&m.push(C,Me,Re,Y,ye.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||q.intersectsObject(C))){const Me=Q.update(C),Re=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ye.copy(C.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ye.copy(Me.boundingSphere.center)),ye.applyMatrix4(C.matrixWorld).applyMatrix4(de)),Array.isArray(Re)){const Le=Me.groups;for(let Oe=0,Ge=Le.length;Oe<Ge;Oe++){const Fe=Le[Oe],je=Re[Fe.materialIndex];je&&je.visible&&m.push(C,Me,je,Y,ye.z,Fe)}}else Re.visible&&m.push(C,Me,Re,Y,ye.z,null)}}const he=C.children;for(let Me=0,Re=he.length;Me<Re;Me++)Ta(he[Me],G,Y,$)}function ac(C,G,Y,$){const H=C.opaque,he=C.transmissive,Me=C.transparent;p.setupLightsView(Y),ee===!0&&ce.setGlobalState(x.clippingPlanes,Y),$&&ae.viewport(A.copy($)),H.length>0&&lr(H,G,Y),he.length>0&&lr(he,G,Y),Me.length>0&&lr(Me,G,Y),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function oc(C,G,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new fi(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?sr:cn,minFilter:bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));const he=p.state.transmissionRenderTarget[$.id],Me=$.viewport||A;he.setSize(Me.z*x.transmissionResolutionScale,Me.w*x.transmissionResolutionScale);const Re=x.getRenderTarget();x.setRenderTarget(he),x.getClearColor(R),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear(),X&&ke.render(Y);const Le=x.toneMapping;x.toneMapping=Pn;const Oe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),ee===!0&&ce.setGlobalState(x.clippingPlanes,$),lr(C,Y,$),P.updateMultisampleRenderTarget(he),P.updateRenderTargetMipmap(he),te.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Fe=0,je=G.length;Fe<je;Fe++){const st=G[Fe],wt=st.object,St=st.geometry,Qe=st.material,ze=st.group;if(Qe.side===Cn&&wt.layers.test($.layers)){const Ft=Qe.side;Qe.side=Ut,Qe.needsUpdate=!0,lc(wt,Y,$,St,Qe,ze),Qe.side=Ft,Qe.needsUpdate=!0,Ge=!0}}Ge===!0&&(P.updateMultisampleRenderTarget(he),P.updateRenderTargetMipmap(he))}x.setRenderTarget(Re),x.setClearColor(R,N),Oe!==void 0&&($.viewport=Oe),x.toneMapping=Le}function lr(C,G,Y){const $=G.isScene===!0?G.overrideMaterial:null;for(let H=0,he=C.length;H<he;H++){const Me=C[H],Re=Me.object,Le=Me.geometry,Oe=$===null?Me.material:$,Ge=Me.group;Re.layers.test(Y.layers)&&lc(Re,G,Y,Le,Oe,Ge)}}function lc(C,G,Y,$,H,he){C.onBeforeRender(x,G,Y,$,H,he),C.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),H.onBeforeRender(x,G,Y,$,C,he),H.transparent===!0&&H.side===Cn&&H.forceSinglePass===!1?(H.side=Ut,H.needsUpdate=!0,x.renderBufferDirect(Y,G,$,H,C,he),H.side=ei,H.needsUpdate=!0,x.renderBufferDirect(Y,G,$,H,C,he),H.side=Cn):x.renderBufferDirect(Y,G,$,H,C,he),C.onAfterRender(x,G,Y,$,H,he)}function cr(C,G,Y){G.isScene!==!0&&(G=Ne);const $=ge.get(C),H=p.state.lights,he=p.state.shadowsArray,Me=H.state.version,Re=Ie.getParameters(C,H.state,he,G,Y),Le=Ie.getProgramCacheKey(Re);let Oe=$.programs;$.environment=C.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(C.isMeshStandardMaterial?V:w).get(C.envMap||$.environment),$.envMapRotation=$.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Oe===void 0&&(C.addEventListener("dispose",Ve),Oe=new Map,$.programs=Oe);let Ge=Oe.get(Le);if(Ge!==void 0){if($.currentProgram===Ge&&$.lightsStateVersion===Me)return hc(C,Re),Ge}else Re.uniforms=Ie.getUniforms(C),C.onBeforeCompile(Re,x),Ge=Ie.acquireProgram(Re,Le),Oe.set(Le,Ge),$.uniforms=Re.uniforms;const Fe=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Fe.clippingPlanes=ce.uniform),hc(C,Re),$.needsLights=Pd(C),$.lightsStateVersion=Me,$.needsLights&&(Fe.ambientLightColor.value=H.state.ambient,Fe.lightProbe.value=H.state.probe,Fe.directionalLights.value=H.state.directional,Fe.directionalLightShadows.value=H.state.directionalShadow,Fe.spotLights.value=H.state.spot,Fe.spotLightShadows.value=H.state.spotShadow,Fe.rectAreaLights.value=H.state.rectArea,Fe.ltc_1.value=H.state.rectAreaLTC1,Fe.ltc_2.value=H.state.rectAreaLTC2,Fe.pointLights.value=H.state.point,Fe.pointLightShadows.value=H.state.pointShadow,Fe.hemisphereLights.value=H.state.hemi,Fe.directionalShadowMap.value=H.state.directionalShadowMap,Fe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Fe.spotShadowMap.value=H.state.spotShadowMap,Fe.spotLightMatrix.value=H.state.spotLightMatrix,Fe.spotLightMap.value=H.state.spotLightMap,Fe.pointShadowMap.value=H.state.pointShadowMap,Fe.pointShadowMatrix.value=H.state.pointShadowMatrix),$.currentProgram=Ge,$.uniformsList=null,Ge}function cc(C){if(C.uniformsList===null){const G=C.currentProgram.getUniforms();C.uniformsList=na.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function hc(C,G){const Y=ge.get(C);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function Cd(C,G,Y,$,H){G.isScene!==!0&&(G=Ne),P.resetTextureUnits();const he=G.fog,Me=$.isMeshStandardMaterial?G.environment:null,Re=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ys,Le=($.isMeshStandardMaterial?V:w).get($.envMap||Me),Oe=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ge=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Fe=!!Y.morphAttributes.position,je=!!Y.morphAttributes.normal,st=!!Y.morphAttributes.color;let wt=Pn;$.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(wt=x.toneMapping);const St=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Qe=St!==void 0?St.length:0,ze=ge.get($),Ft=p.state.lights;if(ee===!0&&(le===!0||C!==_)){const Wt=C===_&&$.id===M;ce.setState($,C,Wt)}let rt=!1;$.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Ft.state.version||ze.outputColorSpace!==Re||H.isBatchedMesh&&ze.batching===!1||!H.isBatchedMesh&&ze.batching===!0||H.isBatchedMesh&&ze.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&ze.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&ze.instancing===!1||!H.isInstancedMesh&&ze.instancing===!0||H.isSkinnedMesh&&ze.skinning===!1||!H.isSkinnedMesh&&ze.skinning===!0||H.isInstancedMesh&&ze.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ze.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ze.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ze.instancingMorph===!1&&H.morphTexture!==null||ze.envMap!==Le||$.fog===!0&&ze.fog!==he||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ce.numPlanes||ze.numIntersection!==ce.numIntersection)||ze.vertexAlphas!==Oe||ze.vertexTangents!==Ge||ze.morphTargets!==Fe||ze.morphNormals!==je||ze.morphColors!==st||ze.toneMapping!==wt||ze.morphTargetsCount!==Qe)&&(rt=!0):(rt=!0,ze.__version=$.version);let vn=ze.currentProgram;rt===!0&&(vn=cr($,G,H));let Ui=!1,nn=!1,Ts=!1;const vt=vn.getUniforms(),hn=ze.uniforms;if(ae.useProgram(vn.program)&&(Ui=!0,nn=!0,Ts=!0),$.id!==M&&(M=$.id,nn=!0),Ui||_!==C){ae.buffers.depth.getReversed()?(ie.copy(C.projectionMatrix),Ep(ie),Ap(ie),vt.setValue(D,"projectionMatrix",ie)):vt.setValue(D,"projectionMatrix",C.projectionMatrix),vt.setValue(D,"viewMatrix",C.matrixWorldInverse);const Jt=vt.map.cameraPosition;Jt!==void 0&&Jt.setValue(D,Te.setFromMatrixPosition(C.matrixWorld)),fe.logarithmicDepthBuffer&&vt.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&vt.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),_!==C&&(_=C,nn=!0,Ts=!0)}if(H.isSkinnedMesh){vt.setOptional(D,H,"bindMatrix"),vt.setOptional(D,H,"bindMatrixInverse");const Wt=H.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),vt.setValue(D,"boneTexture",Wt.boneTexture,P))}H.isBatchedMesh&&(vt.setOptional(D,H,"batchingTexture"),vt.setValue(D,"batchingTexture",H._matricesTexture,P),vt.setOptional(D,H,"batchingIdTexture"),vt.setValue(D,"batchingIdTexture",H._indirectTexture,P),vt.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&vt.setValue(D,"batchingColorTexture",H._colorsTexture,P));const un=Y.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&Be.update(H,Y,vn),(nn||ze.receiveShadow!==H.receiveShadow)&&(ze.receiveShadow=H.receiveShadow,vt.setValue(D,"receiveShadow",H.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(hn.envMap.value=Le,hn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(hn.envMapIntensity.value=G.environmentIntensity),nn&&(vt.setValue(D,"toneMappingExposure",x.toneMappingExposure),ze.needsLights&&Rd(hn,Ts),he&&$.fog===!0&&ve.refreshFogUniforms(hn,he),ve.refreshMaterialUniforms(hn,$,z,W,p.state.transmissionRenderTarget[C.id]),na.upload(D,cc(ze),hn,P)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(na.upload(D,cc(ze),hn,P),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&vt.setValue(D,"center",H.center),vt.setValue(D,"modelViewMatrix",H.modelViewMatrix),vt.setValue(D,"normalMatrix",H.normalMatrix),vt.setValue(D,"modelMatrix",H.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Wt=$.uniformsGroups;for(let Jt=0,wa=Wt.length;Jt<wa;Jt++){const gi=Wt[Jt];O.update(gi,vn),O.bind(gi,vn)}}return vn}function Rd(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function Pd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(C,G,Y){ge.get(C.texture).__webglTexture=G,ge.get(C.depthTexture).__webglTexture=Y;const $=ge.get(C);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Y===void 0,$.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,G){const Y=ge.get(C);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0};const Ld=D.createFramebuffer();this.setRenderTarget=function(C,G=0,Y=0){L=C,b=G,T=Y;let $=!0,H=null,he=!1,Me=!1;if(C){const Le=ge.get(C);if(Le.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(D.FRAMEBUFFER,null),$=!1;else if(Le.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(Le.__hasExternalTextures)P.rebindTextures(C,ge.get(C.texture).__webglTexture,ge.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Fe=C.depthTexture;if(Le.__boundDepthTexture!==Fe){if(Fe!==null&&ge.has(Fe)&&(C.width!==Fe.image.width||C.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}const Oe=C.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Me=!0);const Ge=ge.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ge[G])?H=Ge[G][Y]:H=Ge[G],he=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?H=ge.get(C).__webglMultisampledFramebuffer:Array.isArray(Ge)?H=Ge[Y]:H=Ge,A.copy(C.viewport),I.copy(C.scissor),k=C.scissorTest}else A.copy(se).multiplyScalar(z).floor(),I.copy(pe).multiplyScalar(z).floor(),k=me;if(Y!==0&&(H=Ld),ae.bindFramebuffer(D.FRAMEBUFFER,H)&&$&&ae.drawBuffers(C,H),ae.viewport(A),ae.scissor(I),ae.setScissorTest(k),he){const Le=ge.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,Le.__webglTexture,Y)}else if(Me){const Le=ge.get(C.texture),Oe=G;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Le.__webglTexture,Y,Oe)}else if(C!==null&&Y!==0){const Le=ge.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Le.__webglTexture,Y)}M=-1},this.readRenderTargetPixels=function(C,G,Y,$,H,he,Me){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=ge.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Me!==void 0&&(Re=Re[Me]),Re){ae.bindFramebuffer(D.FRAMEBUFFER,Re);try{const Le=C.texture,Oe=Le.format,Ge=Le.type;if(!fe.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!fe.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-$&&Y>=0&&Y<=C.height-H&&D.readPixels(G,Y,$,H,Xe.convert(Oe),Xe.convert(Ge),he)}finally{const Le=L!==null?ge.get(L).__webglFramebuffer:null;ae.bindFramebuffer(D.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(C,G,Y,$,H,he,Me){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=ge.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Me!==void 0&&(Re=Re[Me]),Re){const Le=C.texture,Oe=Le.format,Ge=Le.type;if(!fe.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!fe.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=C.width-$&&Y>=0&&Y<=C.height-H){ae.bindFramebuffer(D.FRAMEBUFFER,Re);const Fe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Fe),D.bufferData(D.PIXEL_PACK_BUFFER,he.byteLength,D.STREAM_READ),D.readPixels(G,Y,$,H,Xe.convert(Oe),Xe.convert(Ge),0);const je=L!==null?ge.get(L).__webglFramebuffer:null;ae.bindFramebuffer(D.FRAMEBUFFER,je);const st=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await wp(D,st,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Fe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,he),D.deleteBuffer(Fe),D.deleteSync(st),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,G=null,Y=0){C.isTexture!==!0&&(Ti("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,C=arguments[1]);const $=Math.pow(2,-Y),H=Math.floor(C.image.width*$),he=Math.floor(C.image.height*$),Me=G!==null?G.x:0,Re=G!==null?G.y:0;P.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,Me,Re,H,he),ae.unbindTexture()};const Dd=D.createFramebuffer(),Id=D.createFramebuffer();this.copyTextureToTexture=function(C,G,Y=null,$=null,H=0,he=null){C.isTexture!==!0&&(Ti("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,C=arguments[1],G=arguments[2],he=arguments[3]||0,Y=null),he===null&&(H!==0?(Ti("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=H,H=0):he=0);let Me,Re,Le,Oe,Ge,Fe,je,st,wt;const St=C.isCompressedTexture?C.mipmaps[he]:C.image;if(Y!==null)Me=Y.max.x-Y.min.x,Re=Y.max.y-Y.min.y,Le=Y.isBox3?Y.max.z-Y.min.z:1,Oe=Y.min.x,Ge=Y.min.y,Fe=Y.isBox3?Y.min.z:0;else{const un=Math.pow(2,-H);Me=Math.floor(St.width*un),Re=Math.floor(St.height*un),C.isDataArrayTexture?Le=St.depth:C.isData3DTexture?Le=Math.floor(St.depth*un):Le=1,Oe=0,Ge=0,Fe=0}$!==null?(je=$.x,st=$.y,wt=$.z):(je=0,st=0,wt=0);const Qe=Xe.convert(G.format),ze=Xe.convert(G.type);let Ft;G.isData3DTexture?(P.setTexture3D(G,0),Ft=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(P.setTexture2DArray(G,0),Ft=D.TEXTURE_2D_ARRAY):(P.setTexture2D(G,0),Ft=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);const rt=D.getParameter(D.UNPACK_ROW_LENGTH),vn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ui=D.getParameter(D.UNPACK_SKIP_PIXELS),nn=D.getParameter(D.UNPACK_SKIP_ROWS),Ts=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,St.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,St.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Oe),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ge),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Fe);const vt=C.isDataArrayTexture||C.isData3DTexture,hn=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){const un=ge.get(C),Wt=ge.get(G),Jt=ge.get(un.__renderTarget),wa=ge.get(Wt.__renderTarget);ae.bindFramebuffer(D.READ_FRAMEBUFFER,Jt.__webglFramebuffer),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,wa.__webglFramebuffer);for(let gi=0;gi<Le;gi++)vt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ge.get(C).__webglTexture,H,Fe+gi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ge.get(G).__webglTexture,he,wt+gi)),D.blitFramebuffer(Oe,Ge,Me,Re,je,st,Me,Re,D.DEPTH_BUFFER_BIT,D.NEAREST);ae.bindFramebuffer(D.READ_FRAMEBUFFER,null),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||C.isRenderTargetTexture||ge.has(C)){const un=ge.get(C),Wt=ge.get(G);ae.bindFramebuffer(D.READ_FRAMEBUFFER,Dd),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,Id);for(let Jt=0;Jt<Le;Jt++)vt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,un.__webglTexture,H,Fe+Jt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,un.__webglTexture,H),hn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Wt.__webglTexture,he,wt+Jt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Wt.__webglTexture,he),H!==0?D.blitFramebuffer(Oe,Ge,Me,Re,je,st,Me,Re,D.COLOR_BUFFER_BIT,D.NEAREST):hn?D.copyTexSubImage3D(Ft,he,je,st,wt+Jt,Oe,Ge,Me,Re):D.copyTexSubImage2D(Ft,he,je,st,Oe,Ge,Me,Re);ae.bindFramebuffer(D.READ_FRAMEBUFFER,null),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else hn?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(Ft,he,je,st,wt,Me,Re,Le,Qe,ze,St.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(Ft,he,je,st,wt,Me,Re,Le,Qe,St.data):D.texSubImage3D(Ft,he,je,st,wt,Me,Re,Le,Qe,ze,St):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,he,je,st,Me,Re,Qe,ze,St.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,he,je,st,St.width,St.height,Qe,St.data):D.texSubImage2D(D.TEXTURE_2D,he,je,st,Me,Re,Qe,ze,St);D.pixelStorei(D.UNPACK_ROW_LENGTH,rt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,vn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ui),D.pixelStorei(D.UNPACK_SKIP_ROWS,nn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ts),he===0&&G.generateMipmaps&&D.generateMipmap(Ft),ae.unbindTexture()},this.copyTextureToTexture3D=function(C,G,Y=null,$=null,H=0){return C.isTexture!==!0&&(Ti("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,$=arguments[1]||null,C=arguments[2],G=arguments[3],H=arguments[4]||0),Ti('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,G,Y,$,H)},this.initRenderTarget=function(C){ge.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),ae.unbindTexture()},this.resetState=function(){b=0,T=0,L=null,ae.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}class T2 extends ml{constructor(){super();const e=new Jn;e.deleteAttribute("uv");const t=new fn({side:Ut}),n=new fn,s=new Ju(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new He(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new He(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new He(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new He(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new He(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new He(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new He(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new He(e,is(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new He(e,is(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new He(e,is(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new He(e,is(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new He(e,is(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new He(e,is(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function is(i){const e=new li;return e.color.setScalar(i),e}const Ht=512;function w2(i,e){if(!Number.isFinite(i)||!Number.isFinite(e)||i<=0||e<=0)return{sx:0,sy:0,sw:1,sh:1};const t=Math.max(1,Math.round(i)),n=Math.max(1,Math.round(e)),s=Math.min(t,n);return{sx:Math.floor((t-s)/2),sy:Math.floor((n-s)/2),sw:s,sh:s}}let ds=null,co=null;const Ml=new Set;function E2(){return ds||(typeof document>"u"?null:(co||(co=R2()),co))}function sd(){return ds!==null}function A2(i){if(i!==ds){ds=i;for(const e of[...Ml])e(ds)}}function C2(i){return Ml.add(i),()=>{Ml.delete(i)}}function Nr(i,e,t,n,s){i.save(),i.translate(e,t),i.fillStyle=s,i.beginPath(),i.moveTo(0,-n),i.quadraticCurveTo(n*.18,-n*.18,n,0),i.quadraticCurveTo(n*.18,n*.18,0,n),i.quadraticCurveTo(-n*.18,n*.18,-n,0),i.quadraticCurveTo(-n*.18,-n*.18,0,-n),i.fill(),i.restore()}function R2(){const i=document.createElement("canvas");i.width=Ht,i.height=Ht;const e=i.getContext("2d");if(!e)return i;const t=e.createLinearGradient(0,0,Ht,Ht);t.addColorStop(0,"#fff0be"),t.addColorStop(.55,"#ffc978"),t.addColorStop(1,"#f2925c"),e.fillStyle=t,e.fillRect(0,0,Ht,Ht),e.save(),e.translate(Ht/2,Ht*.5),e.fillStyle="rgba(255,255,255,0.18)";for(let o=0;o<12;o+=1)e.rotate(Math.PI/6),e.beginPath(),e.moveTo(0,0),e.lineTo(86,-620),e.lineTo(-86,-620),e.closePath(),e.fill();e.restore(),e.fillStyle="#fffaf0",e.beginPath(),e.ellipse(256,288,176,146,-.1,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(164,228,94,80,.28,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(362,244,84,70,-.32,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(300,412,98,64,.1,0,Math.PI*2),e.fill(),e.strokeStyle="#e9b25a",e.lineWidth=8,e.stroke();const n=e.createRadialGradient(228,236,14,256,278,112);n.addColorStop(0,"#ffe066"),n.addColorStop(.62,"#ffa726"),n.addColorStop(1,"#ee7d16"),e.fillStyle=n,e.beginPath(),e.ellipse(256,278,106,92,.06,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255,255,255,0.5)",e.beginPath(),e.ellipse(218,238,28,14,-.5,0,Math.PI*2),e.fill(),e.fillStyle="#5a2c0c";for(const o of[222,292])e.beginPath(),e.arc(o,274,12,0,Math.PI*2),e.fill();e.fillStyle="rgba(255,255,255,0.85)";for(const o of[227,297])e.beginPath(),e.arc(o,270,4,0,Math.PI*2),e.fill();e.fillStyle="rgba(255,112,67,0.5)";for(const o of[190,322])e.beginPath(),e.ellipse(o,308,20,13,0,0,Math.PI*2),e.fill();e.strokeStyle="#5a2c0c",e.lineWidth=11,e.lineCap="round",e.beginPath(),e.arc(256,292,42,.25*Math.PI,.75*Math.PI),e.stroke(),Nr(e,92,110,26,"#fff7df"),Nr(e,430,128,20,"#fff7df"),Nr(e,404,404,24,"#ffe0a3"),Nr(e,98,406,18,"#ffe0a3"),e.strokeStyle="rgba(90,44,12,0.36)",e.lineWidth=10,e.lineCap="round";const s=40,r=42,a=[[s,s,1,1],[Ht-s,s,-1,1],[s,Ht-s,1,-1],[Ht-s,Ht-s,-1,-1]];for(const[o,l,c,h]of a)e.beginPath(),e.moveTo(o+c*r,l),e.lineTo(o,l),e.lineTo(o,l+h*r),e.stroke();return i}function P2(i){return new Promise((e,t)=>{if(typeof FileReader>"u"||typeof Image>"u"){t(new Error("image-decode-unavailable"));return}const n=new FileReader;n.onerror=()=>t(new Error("photo-read-failed")),n.onload=()=>{const s=typeof n.result=="string"?n.result:"";if(!s){t(new Error("photo-read-failed"));return}const r=new Image;r.onload=()=>{const a=r.naturalWidth||r.width,o=r.naturalHeight||r.height;if(!a||!o){t(new Error("photo-empty"));return}e({source:r,width:a,height:o,cleanup:()=>{}})},r.onerror=()=>t(new Error("photo-decode-failed")),r.src=s},n.readAsDataURL(i)})}async function L2(i){if(typeof createImageBitmap=="function")try{const e=await createImageBitmap(i);if(e.width>0&&e.height>0)return{source:e,width:e.width,height:e.height,cleanup:()=>e.close()};e.close()}catch{}return P2(i)}function D2(i,e,t){const n=document.createElement("canvas");n.width=Ht,n.height=Ht;const s=n.getContext("2d");if(!s)return null;s.imageSmoothingEnabled=!0,s.imageSmoothingQuality="high";const r=w2(e,t);return s.drawImage(i,r.sx,r.sy,r.sw,r.sh,0,0,Ht,Ht),n}const I2=/\.(png|jpe?g|webp|gif|bmp|avif|heic|heif|svg)$/i;function k2(i){const e=typeof i.type=="string"?i.type.toLowerCase():"";if(e.startsWith("image/"))return!0;if(e!==""&&e!=="application/octet-stream")return!1;const t=typeof i.name=="string"?i.name:"";return I2.test(t)}async function F2(i){if(!i||typeof i!="object")return{ok:!1,reason:"invalid-type"};if(!k2(i))return{ok:!1,reason:"invalid-type"};if(typeof document>"u")return{ok:!1,reason:"decode-failed"};let e=null;try{e=await L2(i);const t=D2(e.source,e.width,e.height);return t?(A2(t),{ok:!0,canvas:t}):{ok:!1,reason:"decode-failed"}}catch{return{ok:!1,reason:"decode-failed"}}finally{e?.cleanup()}}const z2=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];function ln(i,e,t){return i+(e-i)*t}function ue(i,e,t){return i<e?e:i>t?t:i}function Je(i,e,t){const n=ue(t,0,1);return{r:ln(i.r,e.r,n),g:ln(i.g,e.g,n),b:ln(i.b,e.b,n)}}function Yt(i,e,t){const n=Math.sin(i*127.1+e*311.7+t*74.7)*43758.5453123;return n-Math.floor(n)}function Kn(i,e,t){const n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s,o=r*r*(3-2*r),l=a*a*(3-2*a),c=Yt(n,s,t),h=Yt(n+1,s,t),u=Yt(n,s+1,t),d=Yt(n+1,s+1,t);return ln(ln(c,h,o),ln(u,d,o),l)}function ia(i,e,t){let n=0,s=.54,r=1;for(let a=0;a<3;a+=1)n+=s*Kn(i*r,e*r,t+a*19.3),r*=2.08,s*=.48;return n}function Tt(i,e,t,n,s,r){const a=Math.min(r,n*.5,s*.5);i.beginPath(),i.moveTo(e+a,t),i.lineTo(e+n-a,t),i.quadraticCurveTo(e+n,t,e+n,t+a),i.lineTo(e+n,t+s-a),i.quadraticCurveTo(e+n,t+s,e+n-a,t+s),i.lineTo(e+a,t+s),i.quadraticCurveTo(e,t+s,e,t+s-a),i.lineTo(e,t+a),i.quadraticCurveTo(e,t,e+a,t),i.closePath()}const B2={steak:[{stop:0,color:{r:190,g:64,b:58}},{stop:.4,color:{r:162,g:82,b:62}},{stop:.72,color:{r:158,g:88,b:32}},{stop:.96,color:{r:114,g:54,b:18}},{stop:1.15,color:{r:62,g:29,b:14}},{stop:1.32,color:{r:24,g:20,b:18}}],gyoza:[{stop:0,color:{r:246,g:237,b:217}},{stop:.42,color:{r:238,g:212,b:152}},{stop:.74,color:{r:212,g:138,b:42}},{stop:.98,color:{r:158,g:82,b:20}},{stop:1.16,color:{r:82,g:38,b:14}},{stop:1.34,color:{r:24,g:19,b:17}}],phone:[{stop:0,color:{r:162,g:172,b:166}},{stop:.42,color:{r:196,g:168,b:120}},{stop:.76,color:{r:204,g:132,b:44}},{stop:1,color:{r:146,g:76,b:22}},{stop:1.16,color:{r:66,g:32,b:16}},{stop:1.34,color:{r:22,g:18,b:18}}],tv:[{stop:0,color:{r:214,g:198,b:168}},{stop:.42,color:{r:224,g:186,b:116}},{stop:.76,color:{r:206,g:132,b:42}},{stop:1,color:{r:146,g:74,b:22}},{stop:1.16,color:{r:72,g:34,b:15}},{stop:1.34,color:{r:24,g:19,b:17}}],"mini-pan":[{stop:0,color:{r:52,g:57,b:64}},{stop:.45,color:{r:112,g:82,b:48}},{stop:.78,color:{r:194,g:120,b:38}},{stop:1.02,color:{r:156,g:76,b:22}},{stop:1.18,color:{r:68,g:32,b:16}},{stop:1.34,color:{r:22,g:18,b:17}}],photo:[{stop:0,color:{r:246,g:238,b:218}},{stop:.42,color:{r:238,g:196,b:116}},{stop:.74,color:{r:206,g:136,b:44}},{stop:.98,color:{r:152,g:80,b:22}},{stop:1.16,color:{r:72,g:34,b:16}},{stop:1.34,color:{r:24,g:19,b:17}}]},U2={steak:[{maxCook:.35,color:{r:228,g:92,b:86}},{maxCook:.66,color:{r:204,g:116,b:68}},{maxCook:.95,color:{r:176,g:94,b:32}},{maxCook:1.14,color:{r:116,g:56,b:22}},{maxCook:9.9,color:{r:42,g:32,b:30}}],gyoza:[{maxCook:.36,color:{r:254,g:244,b:220}},{maxCook:.66,color:{r:248,g:214,b:132}},{maxCook:.98,color:{r:224,g:142,b:38}},{maxCook:1.16,color:{r:146,g:74,b:22}},{maxCook:9.9,color:{r:40,g:31,b:28}}],phone:[{maxCook:.36,color:{r:174,g:188,b:180}},{maxCook:.68,color:{r:234,g:188,b:108}},{maxCook:1,color:{r:218,g:136,b:42}},{maxCook:1.16,color:{r:126,g:64,b:24}},{maxCook:9.9,color:{r:36,g:28,b:28}}],tv:[{maxCook:.36,color:{r:232,g:216,b:184}},{maxCook:.68,color:{r:242,g:194,b:104}},{maxCook:1,color:{r:218,g:138,b:40}},{maxCook:1.16,color:{r:132,g:66,b:24}},{maxCook:9.9,color:{r:38,g:30,b:28}}],"mini-pan":[{maxCook:.38,color:{r:66,g:72,b:82}},{maxCook:.7,color:{r:158,g:112,b:56}},{maxCook:1.02,color:{r:216,g:134,b:42}},{maxCook:1.18,color:{r:118,g:58,b:24}},{maxCook:9.9,color:{r:34,g:28,b:26}}],photo:[{maxCook:.36,color:{r:252,g:244,b:222}},{maxCook:.68,color:{r:246,g:210,b:130}},{maxCook:.99,color:{r:224,g:144,b:40}},{maxCook:1.16,color:{r:148,g:74,b:22}},{maxCook:9.9,color:{r:40,g:31,b:28}}]},N2={steak:[{r:212,g:76,b:72},{r:184,g:100,b:64},{r:168,g:92,b:32},{r:112,g:52,b:20},{r:58,g:28,b:16},{r:28,g:22,b:22}],gyoza:[{r:250,g:240,b:214},{r:242,g:208,b:136},{r:218,g:140,b:40},{r:154,g:80,b:22},{r:82,g:40,b:16},{r:28,g:22,b:20}],phone:[{r:168,g:180,b:174},{r:220,g:178,b:104},{r:208,g:132,b:42},{r:142,g:72,b:22},{r:68,g:32,b:18},{r:24,g:20,b:20}],tv:[{r:222,g:206,b:174},{r:234,g:188,b:106},{r:212,g:134,b:40},{r:144,g:72,b:22},{r:72,g:34,b:16},{r:26,g:20,b:18}],"mini-pan":[{r:60,g:66,b:76},{r:140,g:98,b:50},{r:204,g:126,b:40},{r:144,g:70,b:22},{r:68,g:32,b:16},{r:24,g:20,b:18}],photo:[{r:250,g:242,b:220},{r:242,g:204,b:124},{r:218,g:140,b:40},{r:152,g:78,b:22},{r:74,g:36,b:16},{r:26,g:21,b:19}]};function Eh(i,e){const t=B2[i];if(e<=t[0].stop){const s=t[0].color;return{r:s.r,g:s.g,b:s.b}}for(let s=1;s<t.length;s+=1)if(e<=t[s].stop){const r=t[s-1],a=t[s],o=(e-r.stop)/Math.max(1e-4,a.stop-r.stop);return Je(r.color,a.color,o)}const n=t[t.length-1].color;return{r:n.r,g:n.g,b:n.b}}function Ah(i,e){const t=U2[i];for(let s=0;s<t.length;s+=1)if(e<=t[s].maxCook){const r=t[s].color;return{r:r.r,g:r.g,b:r.b}}const n=t[t.length-1].color;return{r:n.r,g:n.g,b:n.b}}function Ch(i,e,t,n){const s=N2[i],r=ue(e/1.34,0,1)*(s.length-1),a=Math.floor(r),o=Math.min(s.length-1,a+1),l=r-a,c=(z2[(n&3)*4+(t&3)]+.5)/16,h=l>c?s[o]:s[a];return{r:h.r,g:h.g,b:h.b}}function O2(i,e,t,n,s){const r=ue(n,0,1)*(e-1),a=ue(s,0,1)*(t-1),o=Math.floor(r),l=Math.floor(a),c=Math.min(e-1,o+1),h=Math.min(t-1,l+1),u=r-o,d=a-l,f=i[l*e+o],g=i[l*e+c],v=i[h*e+o],m=i[h*e+c];return ln(ln(f,g,u),ln(v,m,u),d)}function rd(i,e,t,n,s=0){if(i!=="phone"&&i!=="tv"&&i!=="mini-pan"&&i!=="gyoza"&&i!=="photo")return null;const r=document.createElement("canvas");r.width=t,r.height=n;const a=r.getContext("2d"),o=new Uint8Array(t*n);if(i==="gyoza"&&e==="B"){a.fillStyle="#F5EAD2",a.fillRect(0,0,t,n);const l=a.createRadialGradient(t*.5,n*.62,t*.04,t*.5,n*.62,t*.44);l.addColorStop(0,"rgba(232, 198, 152, 0.42)"),l.addColorStop(.55,"rgba(240, 218, 178, 0.22)"),l.addColorStop(1,"rgba(245, 234, 210, 0)"),a.fillStyle=l,a.fillRect(0,0,t,n),a.strokeStyle="#C9AE82",a.lineWidth=Math.max(3,n*.055),a.beginPath(),a.moveTo(t*.04,n*.66),a.quadraticCurveTo(t*.5,n*.04,t*.96,n*.66),a.stroke();const c=7;for(let u=0;u<c;u+=1){const f=.12+(u+.5)/c*.76,g=.14+Math.pow((f-.5)*2,2)*.36,v=t*f,m=n*g,p=(f-.5)*.14,S=t*(f-p),y=n*(g+.36);a.strokeStyle="rgba(154, 118, 72, 0.76)",a.lineWidth=Math.max(2.6,t*.025),a.lineCap="round",a.beginPath(),a.moveTo(v,m),a.quadraticCurveTo(v+t*.025,(m+y)*.52,S,y),a.stroke(),a.strokeStyle="rgba(255, 251, 240, 0.9)",a.lineWidth=Math.max(2,t*.018),a.beginPath(),a.moveTo(v+t*.024,m+1),a.quadraticCurveTo(v+t*.046,(m+y)*.52,S+t*.018,y-2),a.stroke()}return{baseCool:new Uint8ClampedArray(a.getImageData(0,0,t,n).data)}}if(i==="gyoza"&&e==="A"){a.fillStyle="#F3E7CC",a.fillRect(0,0,t,n);const l=a.createRadialGradient(t*.5,n*.52,t*.08,t*.5,n*.52,t*.44);l.addColorStop(0,"rgba(235, 214, 174, 0.55)"),l.addColorStop(.7,"rgba(240, 224, 188, 0.2)"),l.addColorStop(1,"rgba(210, 184, 138, 0.45)"),a.fillStyle=l,a.fillRect(0,0,t,n),a.strokeStyle="rgba(182, 146, 92, 0.42)",a.lineWidth=1.4;for(let h=0;h<14;h+=1){const u=h/14*Math.PI*2,d=t*(.5+Math.cos(u)*.36),f=n*(.54+Math.sin(u)*.28);a.beginPath(),a.arc(d,f,Math.max(2.5,t*.028),0,Math.PI*2),a.stroke()}return{baseCool:new Uint8ClampedArray(a.getImageData(0,0,t,n).data)}}if(i==="phone"&&e==="A"){const l=m=>{a.fillStyle="#181C22",a.fillRect(0,0,t,n);const p=Math.max(4,Math.round(t*.055)),S=Math.max(5,Math.round(n*.036)),y=t-p*2,x=n-S*2;Tt(a,p,S,y,x,Math.round(t*.12));const E=a.createLinearGradient(0,S,y,S+x);m?(E.addColorStop(0,"#2B1726"),E.addColorStop(.45,"#592338"),E.addColorStop(.8,"#9A3D2C"),E.addColorStop(1,"#261420")):(E.addColorStop(0,"#162447"),E.addColorStop(.45,"#26437A"),E.addColorStop(.78,"#C86D4A"),E.addColorStop(1,"#1E2544")),a.fillStyle=E,a.fill(),a.save(),Tt(a,p,S,y,x,Math.round(t*.12)),a.clip();const b=a.createRadialGradient(t*.28,n*.42,2,t*.28,n*.42,t*.42);b.addColorStop(0,m?"rgba(255, 118, 66, 0.55)":"rgba(110, 198, 255, 0.44)"),b.addColorStop(1,"rgba(0, 0, 0, 0)"),a.fillStyle=b,a.fillRect(p,S,y,x);const T=a.createRadialGradient(t*.78,n*.68,2,t*.78,n*.68,t*.44);T.addColorStop(0,"rgba(255, 186, 102, 0.42)"),T.addColorStop(1,"rgba(0, 0, 0, 0)"),a.fillStyle=T,a.fillRect(p,S,y,x);const L=y*.31,M=Math.max(6,x*.036);Tt(a,(t-L)*.5,S+x*.022,L,M,M*.5),a.fillStyle="#090B0E",a.fill();const _=S+x*.048,A=p+y*.075;a.fillStyle="#F5F8FF";for(let me=0;me<4;me+=1){const q=Math.max(2,Math.round((me+1)*x*.0065)),ee=Math.max(2,Math.round(y*.02));a.fillRect(A+me*(ee+1.5),_-q,ee,q)}const I=y*.145,k=Math.max(5,x*.028),R=p+y-I-y*.08,N=_-k+1;a.strokeStyle=m?"#FF5247":"#F2F6FF",a.lineWidth=Math.max(1.2,t*.01),Tt(a,R,N,I,k,2.5),a.stroke(),a.fillStyle=m?"#FF4136":"#57E37A";const U=m?.28:.82;if(a.fillRect(R+2,N+2,Math.max(2,(I-4)*U),Math.max(2,k-4)),a.fillStyle=m?"#FF5247":"#F2F6FF",a.fillRect(R+I+1,N+k*.26,2,k*.48),a.textAlign="center",a.textBaseline="middle",a.fillStyle="rgba(240, 245, 255, 0.88)",a.font=`600 ${Math.max(8,Math.round(t*.072))}px Inter, -apple-system, sans-serif`,a.fillText("FRI  DEC 18",t*.5,S+x*.145),a.fillStyle="#FFFFFF",a.font=`800 ${Math.max(18,Math.round(t*.255))}px Inter, -apple-system, sans-serif`,a.fillText("02:52",t*.5,S+x*.255),m){const me=p+y*.08,q=S+x*.355,ee=y*.84,le=x*.12;Tt(a,me,q,ee,le,10),a.fillStyle="rgba(224, 46, 36, 0.92)",a.fill(),a.strokeStyle="rgba(255, 214, 130, 0.9)",a.lineWidth=1.5,a.stroke(),a.fillStyle="#FFF9E8",a.font=`800 ${Math.max(8,Math.round(t*.075))}px Inter, sans-serif`,a.fillText("⚠ TEMP HIGH",t*.5,q+le*.42),a.fillStyle="#FFE4A8",a.font=`600 ${Math.max(6,Math.round(t*.056))}px Inter, sans-serif`,a.fillText("机身过热 · 195°C",t*.5,q+le*.76)}const W=m?.515:.465;[{accent:"#F29F38",title:"Sizzle",sub:"油温已就绪 · 翻面提醒"},{accent:"#48C774",title:"Battery",sub:m?"温度过高暂停充电":"98% · 正在待机"}].forEach((me,q)=>{const ee=S+x*(W+q*.155),le=p+y*.07,ie=y*.86,de=x*.13;Tt(a,le,ee,ie,de,10),a.fillStyle="rgba(255, 255, 255, 0.22)",a.fill(),a.strokeStyle="rgba(255, 255, 255, 0.28)",a.lineWidth=1,a.stroke();const Te=de*.56;Tt(a,le+8,ee+(de-Te)*.5,Te,Te,4),a.fillStyle=me.accent,a.fill(),a.textAlign="left",a.fillStyle="#FFFFFF",a.font=`700 ${Math.max(7,Math.round(t*.064))}px Inter, sans-serif`,a.fillText(me.title,le+Te+14,ee+de*.36),a.fillStyle="rgba(245, 248, 255, 0.84)",a.font=`500 ${Math.max(6,Math.round(t*.05))}px Inter, sans-serif`,a.fillText(me.sub,le+Te+14,ee+de*.72)});const Z=Math.max(5,y*.072),K=S+x*.885;for(const me of[p+y*.18,p+y*.82])a.beginPath(),a.arc(me,K,Z,0,Math.PI*2),a.fillStyle="rgba(15, 20, 32, 0.52)",a.fill(),a.strokeStyle="rgba(255, 255, 255, 0.28)",a.lineWidth=1,a.stroke(),a.beginPath(),a.arc(me,K,Z*.34,0,Math.PI*2),a.fillStyle="rgba(255, 255, 255, 0.82)",a.fill();const se=y*.36,pe=Math.max(2.5,x*.014);Tt(a,(t-se)*.5,S+x*.955,se,pe,pe*.5),a.fillStyle="rgba(255, 255, 255, 0.9)",a.fill(),a.restore()};l(!1);const c=new Uint8ClampedArray(a.getImageData(0,0,t,n).data);l(!0);const h=new Uint8ClampedArray(a.getImageData(0,0,t,n).data),u=document.createElement("canvas");u.width=t,u.height=n;const d=u.getContext("2d");d.fillStyle="#000000",d.fillRect(0,0,t,n);const f=[{cx:t*.42,cy:n*.38,rays:11,maxR:t*.65},{cx:t*.66,cy:n*.68,rays:9,maxR:t*.52}];d.strokeStyle="#FFFFFF";for(const m of f){for(let p=0;p<m.rays;p+=1){const S=p/m.rays*Math.PI*2+.21;d.lineWidth=p%3===0?1.8:1.1,d.beginPath(),d.moveTo(m.cx,m.cy);let y=m.cx,x=m.cy;for(let E=1;E<=6;E+=1){const b=(Yt(p*13+E,m.rays,91)-.5)*.36,T=m.maxR/6*(.75+Yt(E,p,44)*.5);y+=Math.cos(S+b)*T,x+=Math.sin(S+b)*T,d.lineTo(y,x)}d.stroke()}d.lineWidth=.95;for(const p of[m.maxR*.18,m.maxR*.36,m.maxR*.56]){d.beginPath();for(let S=0;S<=m.rays;S+=1){const y=S/m.rays*Math.PI*2+.21,x=.86+Yt(S,Math.round(p),77)*.28,E=m.cx+Math.cos(y)*p*x,b=m.cy+Math.sin(y)*p*x;S===0?d.moveTo(E,b):d.lineTo(E,b)}d.stroke()}}const g=d.getImageData(0,0,t,n).data,v=new Float32Array(t*n);for(let m=0;m<t*n;m+=1){v[m]=g[m*4]/255;const p=m%t,S=Math.floor(m/t);p>t*.05&&p<t*.95&&S>n*.035&&S<n*.965&&(o[m]=1)}return{baseCool:c,baseHot:h,crackMap:v,screenRegion:o}}if(i==="phone"&&e==="B"){const l=a.createLinearGradient(0,0,t,n);l.addColorStop(0,"#A9B5AE"),l.addColorStop(.5,"#9BA8A0"),l.addColorStop(1,"#8A9890"),a.fillStyle=l,a.fillRect(0,0,t,n),a.strokeStyle="rgba(54, 62, 58, 0.45)",a.lineWidth=Math.max(3,t*.025),Tt(a,4,4,t-8,n-8,t*.14),a.stroke();const c=t*.095,h=n*.055,u=t*.44,d=t*.46;Tt(a,c,h,u,d,t*.08),a.fillStyle="#87948C",a.fill(),a.strokeStyle="#55605A",a.lineWidth=2,a.stroke();const f=[[c+u*.29,h+d*.28],[c+u*.29,h+d*.72],[c+u*.72,h+d*.5]],g=u*.21;for(const[m,p]of f)a.beginPath(),a.arc(m,p,g+2.5,0,Math.PI*2),a.fillStyle="#626C66",a.fill(),a.beginPath(),a.arc(m,p,g,0,Math.PI*2),a.fillStyle="#141922",a.fill(),a.beginPath(),a.arc(m,p,g*.52,0,Math.PI*2),a.fillStyle="#203252",a.fill(),a.beginPath(),a.arc(m-g*.28,p-g*.28,g*.22,0,Math.PI*2),a.fillStyle="rgba(210, 232, 255, 0.78)",a.fill();return a.beginPath(),a.arc(c+u*.72,h+d*.22,g*.36,0,Math.PI*2),a.fillStyle="#F7E9C8",a.fill(),a.beginPath(),a.arc(c+u*.72,h+d*.78,g*.32,0,Math.PI*2),a.fillStyle="#20242A",a.fill(),a.strokeStyle="rgba(244, 248, 244, 0.36)",a.lineWidth=Math.max(3,t*.025),a.beginPath(),a.arc(t*.5,n*.52,t*.23,0,Math.PI*2),a.stroke(),a.beginPath(),a.moveTo(t*.5,n*.52+t*.29),a.lineTo(t*.5,n*.52+t*.42),a.stroke(),a.beginPath(),a.arc(t*.5,n*.52,t*.085,0,Math.PI*2),a.fillStyle="rgba(72, 82, 78, 0.45)",a.fill(),{baseCool:new Uint8ClampedArray(a.getImageData(0,0,t,n).data)}}if(i==="tv"&&e==="A"){a.fillStyle="#D4C3A3",a.fillRect(0,0,t,n),a.strokeStyle="#6B5C49",a.lineWidth=Math.max(3,t*.024),Tt(a,5,5,t-10,n-10,14),a.stroke();const l=Math.round(t*.085),c=Math.round(n*.11),h=Math.round(t*.635),u=Math.round(n*.78);Tt(a,l-5,c-5,h+10,u+10,16),a.fillStyle="#25262B",a.fill(),a.save(),Tt(a,l,c,h,u,13),a.clip();const d=["#EBEBEB","#F2DC38","#36DCE4","#40D450","#DE44D4","#E03B34","#2C52E2"],f=h/d.length,g=u*.72;d.forEach((A,I)=>{a.fillStyle=A,a.fillRect(l+I*f,c,Math.ceil(f)+1,g)});const v=["#2C52E2","#1D1E22","#DE44D4","#1D1E22","#36DCE4","#1D1E22","#EBEBEB"],m=u*.1;v.forEach((A,I)=>{a.fillStyle=A,a.fillRect(l+I*f,c+g,Math.ceil(f)+1,m)});const p=c+g+m,S=u-g-m,y=["#1A3868","#FFFFFF","#46267C","#1D1E22","#2E3036","#16171A"],x=h/y.length;y.forEach((A,I)=>{a.fillStyle=A,a.fillRect(l+I*x,p,Math.ceil(x)+1,S+1)}),a.fillStyle="rgba(0, 0, 0, 0.16)";for(let A=c;A<c+u;A+=3)a.fillRect(l,A,h,1);const E=a.createRadialGradient(l+h*.45,c+u*.45,h*.18,l+h*.5,c+u*.5,h*.68);E.addColorStop(0,"rgba(255, 255, 255, 0.10)"),E.addColorStop(.7,"rgba(0, 0, 0, 0.06)"),E.addColorStop(1,"rgba(10, 12, 16, 0.52)"),a.fillStyle=E,a.fillRect(l,c,h,u),a.fillStyle="rgba(255, 255, 255, 0.24)",a.beginPath(),a.ellipse(l+h*.25,c+u*.22,h*.18,u*.08,-.35,0,Math.PI*2),a.fill(),a.restore();const b=Math.round(t*.765),T=c-2,L=Math.round(t*.165),M=u+4;Tt(a,b,T,L,M,7),a.fillStyle="#3B3936",a.fill(),a.strokeStyle="#1E1D1B",a.lineWidth=1.5,a.stroke();for(const A of[T+M*.2,T+M*.44]){const I=b+L*.5,k=L*.34;a.beginPath(),a.arc(I,A,k+2.5,0,Math.PI*2),a.fillStyle="#C9BFA8",a.fill(),a.beginPath(),a.arc(I,A,k,0,Math.PI*2),a.fillStyle="#262523",a.fill(),a.strokeStyle="#F2EAD8",a.lineWidth=2,a.beginPath(),a.moveTo(I,A),a.lineTo(I+k*.68,A-k*.5),a.stroke()}a.beginPath(),a.arc(b+L*.5,T+M*.6,Math.max(2.5,L*.12),0,Math.PI*2),a.fillStyle="#FF4B3A",a.fill(),a.fillStyle="#181716";for(let A=0;A<6;A+=1){const I=T+M*.68+A*(M*.045);a.fillRect(b+L*.16,I,L*.68,Math.max(2,M*.022))}for(let A=c;A<c+u;A+=1)for(let I=l;I<l+h;I+=1)o[A*t+I]=1;return{baseCool:new Uint8ClampedArray(a.getImageData(0,0,t,n).data),screenRegion:o}}if(i==="tv"&&e==="B"){a.fillStyle="#B8AA92",a.fillRect(0,0,t,n),a.strokeStyle="#6D6150",a.lineWidth=Math.max(3,t*.022),Tt(a,6,6,t-12,n-12,12),a.stroke();const l=(h,u)=>{for(let d=0;d<u;d+=1){const f=h+d*Math.round(n*.055);for(const g of[.12,.53])Tt(a,t*g,f,t*.35,Math.max(3,n*.026),2),a.fillStyle="#36312C",a.fill()}};return l(n*.13,4),l(n*.68,4),Tt(a,t*.24,n*.39,t*.52,n*.23,8),a.fillStyle="#423E39",a.fill(),a.strokeStyle="#E8D9BA",a.lineWidth=1.5,a.stroke(),a.beginPath(),a.moveTo(t*.34,n*.44),a.lineTo(t*.39,n*.56),a.lineTo(t*.29,n*.56),a.closePath(),a.fillStyle="#F2C13A",a.fill(),a.fillStyle="#F2EAD8",a.font=`700 ${Math.max(8,Math.round(t*.058))}px Inter, monospace`,a.textAlign="left",a.textBaseline="middle",a.fillText("CRT-TV",t*.43,n*.48),a.font=`600 ${Math.max(7,Math.round(t*.044))}px Inter, monospace`,a.fillStyle="#D6C6A8",a.fillText("220V · SIZZLE",t*.43,n*.56),{baseCool:new Uint8ClampedArray(a.getImageData(0,0,t,n).data)}}if(i==="mini-pan"&&e==="A"){const l=t*.5,c=n*.5,h=Math.min(t,n)*.48;a.fillStyle="#23272D",a.fillRect(0,0,t,n);const u=a.createRadialGradient(l,c,h*.08,l,c,h);u.addColorStop(0,"#323740"),u.addColorStop(.68,"#23272E"),u.addColorStop(.88,"#171A1F"),u.addColorStop(1,"#3D434D"),a.fillStyle=u,a.beginPath(),a.arc(l,c,h,0,Math.PI*2),a.fill(),a.strokeStyle="rgba(255, 255, 255, 0.05)",a.lineWidth=1;for(let g=h*.16;g<h*.84;g+=h*.11)a.beginPath(),a.arc(l,c,g,0,Math.PI*2),a.stroke();a.strokeStyle="rgba(242, 184, 75, 0.72)",a.lineWidth=Math.max(3,h*.08),a.beginPath(),a.arc(l-h*.04,c+h*.03,h*.44,0,Math.PI*2),a.stroke();const d=a.createRadialGradient(l-h*.05,c,2,l,c,h*.48);return d.addColorStop(0,"rgba(242, 184, 75, 0.42)"),d.addColorStop(.75,"rgba(224, 148, 42, 0.24)"),d.addColorStop(1,"rgba(242, 184, 75, 0)"),a.fillStyle=d,a.beginPath(),a.arc(l,c,h*.5,0,Math.PI*2),a.fill(),a.strokeStyle="rgba(130, 140, 154, 0.55)",a.lineWidth=Math.max(2,h*.06),a.beginPath(),a.arc(l,c,h*.9,0,Math.PI*2),a.stroke(),{baseCool:new Uint8ClampedArray(a.getImageData(0,0,t,n).data)}}if(i==="mini-pan"&&e==="B"){const l=t*.5,c=n*.5,h=Math.min(t,n)*.48;a.fillStyle="#262A30",a.fillRect(0,0,t,n);const u=a.createRadialGradient(l,c,h*.1,l,c,h);u.addColorStop(0,"#363C45"),u.addColorStop(.72,"#282C33"),u.addColorStop(1,"#1D2026"),a.fillStyle=u,a.beginPath(),a.arc(l,c,h,0,Math.PI*2),a.fill();for(const f of[.84,.64,.42])a.strokeStyle="#15181C",a.lineWidth=Math.max(3,h*.06),a.beginPath(),a.arc(l,c,h*f,0,Math.PI*2),a.stroke(),a.strokeStyle="#525A66",a.lineWidth=Math.max(1.5,h*.028),a.beginPath(),a.arc(l,c,h*f-1.5,0,Math.PI*2),a.stroke();return a.textAlign="center",a.textBaseline="middle",a.fillStyle="#737D8B",a.font=`800 ${Math.max(12,Math.round(t*.15))}px Georgia, serif`,a.fillText("NO.3",l,c-h*.06),a.font=`700 ${Math.max(7,Math.round(t*.068))}px Inter, sans-serif`,a.fillStyle="#606976",a.fillText("CAST IRON",l,c+h*.18),{baseCool:new Uint8ClampedArray(a.getImageData(0,0,t,n).data)}}if(i==="photo"){const l=E2();if(e==="A")return l?a.drawImage(l,0,0,t,n):(a.fillStyle="#f6e3b8",a.fillRect(0,0,t,n)),{baseCool:new Uint8ClampedArray(a.getImageData(0,0,t,n).data)};const c=a.createLinearGradient(0,0,t,n);c.addColorStop(0,"#f9e9c0"),c.addColorStop(.5,"#f0d49a"),c.addColorStop(1,"#e4bb74"),a.fillStyle=c,a.fillRect(0,0,t,n),l&&(a.save(),a.globalAlpha=.17,a.translate(t,0),a.scale(-1,1),a.drawImage(l,t*.16,n*.16,t*.68,n*.68),a.restore());const h=Math.min(t,n);for(let v=0;v<88;v+=1){const m=Yt(v,7,s+11)*t,p=Yt(v,13,s+23)*n,S=h*(.012+Yt(v,19,s+31)*.05),y=a.createRadialGradient(m-S*.28,p-S*.3,S*.08,m,p,S);y.addColorStop(0,"rgba(255, 250, 228, 0.9)"),y.addColorStop(.55,"rgba(238, 204, 138, 0.5)"),y.addColorStop(1,"rgba(196, 146, 74, 0)"),a.fillStyle=y,a.beginPath(),a.arc(m,p,S,0,Math.PI*2),a.fill()}for(let v=0;v<130;v+=1){const m=Yt(v,29,s+41)*t,p=Yt(v,31,s+53)*n,S=.6+Yt(v,37,s+61)*h*.012;a.fillStyle=`rgba(150, 98, 40, ${.08+Yt(v,41,s+67)*.16})`,a.beginPath(),a.arc(m,p,S,0,Math.PI*2),a.fill()}const u=t*.5,d=n*.5,f=a.createRadialGradient(u,d,h*.3,u,d,Math.max(t,n)*.72);return f.addColorStop(0,"rgba(255, 240, 200, 0)"),f.addColorStop(1,"rgba(168, 108, 38, 0.38)"),a.fillStyle=f,a.fillRect(0,0,t,n),{baseCool:new Uint8ClampedArray(a.getImageData(0,0,t,n).data)}}return null}function G2(i,e,t=128,n=84,s="A"){const r=document.createElement("canvas");r.width=t,r.height=n;const a=r.getContext("2d"),o=a.createImageData(t,n),l=document.createElement("canvas");l.width=t,l.height=n;const c=l.getContext("2d"),h=c.createImageData(t,n),u=document.createElement("canvas");u.width=t,u.height=n;const d=u.getContext("2d"),f=d.createImageData(t,n),g=rd(i,s,t,n,e),v=t*n,m=new Float32Array(v),p=new Float32Array(v),S=new Float32Array(v),y=new Float32Array(v),x=new Float32Array(v),E=new Float32Array(v);for(let b=0;b<n;b+=1){const T=b/Math.max(1,n-1);for(let L=0;L<t;L+=1){const M=L/Math.max(1,t-1),_=b*t+L,A=ia(M*5,T*5,e),I=ia(M*13.5,T*13.5,e+51.2),k=Kn(M*30,T*30,e+113.7);if(m[_]=A*.62+I*.38-.5,p[_]=k-.5,i==="steak"){const W=ia(M*4.4,T*4.4,e+12)*1.45,z=Math.abs(Math.sin((M*8.4+T*4.8+W*3.1)*Math.PI)),Z=Math.abs(Math.sin((M*4.5-T*6.8+W*2.2)*Math.PI)),K=(z<.13?(.13-z)/.13:0)*.8+(Z<.08?(.08-Z)/.08:0)*.5,se=T<.16?ue((.16-T)/.16,0,1)*.9:0,pe=Math.sin((M*26+T*9+W*4)*Math.PI)*.5+.5;S[_]=ue(K*.78+se,0,1),y[_]=z<.045?(.045-z)/.045:0,x[_]=ue(.45+pe*.25+S[_]*.15+p[_]*.25,0,1)}else if(i==="gyoza")if(s==="A"){const W=Kn(M*22,T*18,e+29),z=Math.hypot((M-.5)*1.85,(T-.52)*1.95),Z=ue((z-.55)*2.4,0,1)*(W>.44?1:.35),K=Kn(M*14,T*12,e+88);S[_]=ue(Z*.72+K*.28,0,1),y[_]=ue(Z*(W<.42?.55:0),0,1),x[_]=ue(.48+K*.3+Z*.18+p[_]*.2,0,1)}else{const W=.2+Math.pow((M-.5)*2,2)*.34,z=T-W,Z=ue(1-Math.abs(z-.08)/.36,0,1)*(M>.1&&M<.9?1:.35),K=(M-.5)*7.2*Math.PI+z*3.2,se=Math.sin(K)*.5+.5,pe=Math.pow(Math.max(0,-Math.sin(K)),4.5)*Z,me=ue(1-Math.hypot((M-.5)*1.9,(T-.64)*2.3),0,1);S[_]=ue(se*Z*.65+me*.24,0,1),y[_]=ue(pe*.96,0,1),x[_]=ue(.42+se*Z*.42-pe*.32+me*.18,0,1)}else if(i==="phone")S[_]=0,y[_]=g?.crackMap?g.crackMap[_]:0,x[_]=s==="A"?.52+p[_]*.04:.5+p[_]*.1;else if(i==="tv"){const W=g?.screenRegion?g.screenRegion[_]===1:!1;S[_]=W?1:0,y[_]=0,x[_]=W?.38:.58+p[_]*.12}else if(i==="photo"){const W=Math.min(M,1-M,T,1-T),z=ue(1-W/.14,0,1),Z=Kn(M*18,T*18,e+44);S[_]=ue(z*.7+Z*.3,0,1),y[_]=0,x[_]=ue(.45+p[_]*.35+Z*.2,0,1)}else{const W=Math.hypot((M-.5)*2,(T-.5)*2),z=Math.sin(W*28)*.5+.5;S[_]=ue(z*.4,0,1),y[_]=0,x[_]=ue(.48+p[_]*.32+z*.18,0,1)}const R=(M-.5)*2,N=(T-.5)*2,U=Math.hypot(R,N);E[_]=ue(1-(U-.86)/.16,0,1)}}return{width:t,height:n,face:s,mottle:m,fineGrain:p,detail:S,crease:y,relief:x,mask:E,baseCool:g?.baseCool??null,baseHot:g?.baseHot??null,crackMap:g?.crackMap??null,screenRegion:g?.screenRegion??null,canvas:r,ctx:a,imageData:o,bumpCanvas:l,bumpCtx:c,bumpImageData:h,roughCanvas:u,roughCtx:d,roughImageData:f}}function Or(i,e,t=128,n=84,s="A"){const r=document.createElement("canvas");r.width=t,r.height=n;const a=r.getContext("2d"),o=a.createImageData(t,n),l=o.data,c=rd(i,s,t,n,e),h=new Uint8Array(t*n*4),u={r:190,g:64,b:58},d={r:246,g:232,b:216};for(let f=0;f<n;f+=1){const g=f/Math.max(1,n-1),v=n-1-f;for(let m=0;m<t;m+=1){const p=m/Math.max(1,t-1),S=f*t+m,y=(v*t+m)*4,x=Kn(p*30,g*30,e+113.7)-.5;let E=0,b=0,T=.5;if(i==="steak"){const M=ia(p*4.4,g*4.4,e+12)*1.45,_=Math.abs(Math.sin((p*8.4+g*4.8+M*3.1)*Math.PI)),A=Math.abs(Math.sin((p*4.5-g*6.8+M*2.2)*Math.PI)),I=(_<.13?(.13-_)/.13:0)*.8+(A<.08?(.08-A)/.08:0)*.5,k=g<.16?ue((.16-g)/.16,0,1)*.9:0,R=Math.sin((p*26+g*9+M*4)*Math.PI)*.5+.5;E=ue(I*.78+k,0,1),b=_<.045?(.045-_)/.045:0,T=ue(.45+R*.25+E*.15+x*.25,0,1);const N=Je(u,d,E*.84),U=S*4;l[U]=ue(Math.round(N.r+(R-.5)*12),0,255),l[U+1]=ue(Math.round(N.g+(R-.5)*8),0,255),l[U+2]=ue(Math.round(N.b+(R-.5)*8),0,255),l[U+3]=255}else if(i==="gyoza")if(s==="A"){const M=Kn(p*22,g*18,e+29),_=Math.hypot((p-.5)*1.85,(g-.52)*1.95),A=ue((_-.55)*2.4,0,1)*(M>.44?1:.35),I=Kn(p*14,g*12,e+88);E=ue(A*.72+I*.28,0,1),b=ue(A*(M<.42?.55:0),0,1),T=ue(.48+I*.3+A*.18+x*.2,0,1)}else{const M=.2+Math.pow((p-.5)*2,2)*.34,_=g-M,A=ue(1-Math.abs(_-.08)/.36,0,1)*(p>.1&&p<.9?1:.35),I=(p-.5)*7.2*Math.PI+_*3.2,k=Math.sin(I)*.5+.5,R=Math.pow(Math.max(0,-Math.sin(I)),4.5)*A,N=ue(1-Math.hypot((p-.5)*1.9,(g-.64)*2.3),0,1);E=ue(k*A*.65+N*.24,0,1),b=ue(R*.96,0,1),T=ue(.42+k*A*.42-R*.32+N*.18,0,1)}else if(i==="phone")E=0,b=0,T=s==="A"?.52+x*.04:.5+x*.1;else if(i==="tv"){const M=c?.screenRegion?c.screenRegion[S]===1:!1;E=M?1:0,b=0,T=M?.38:.58+x*.12}else if(i==="photo"){const M=Math.min(p,1-p,g,1-g),_=ue(1-M/.14,0,1),A=Kn(p*18,g*18,e+44);E=ue(_*.7+A*.3,0,1),b=0,T=ue(.45+x*.35+A*.2,0,1)}else{const M=Math.hypot((p-.5)*2,(g-.5)*2),_=Math.sin(M*28)*.5+.5;E=ue(_*.4,0,1),b=0,T=ue(.48+x*.32+_*.18,0,1)}if(c?.baseCool){const M=S*4;l[M]=c.baseCool[M],l[M+1]=c.baseCool[M+1],l[M+2]=c.baseCool[M+2],l[M+3]=255}const L=c?.screenRegion&&c.screenRegion[S]===1?255:0;h[y]=Math.round(ue(E,0,1)*255),h[y+1]=Math.round(ue(b,0,1)*255),h[y+2]=L,h[y+3]=Math.round(ue(T,0,1)*255)}}return a.putImageData(o,0,0),{width:t,height:n,baseCanvas:r,auxData:h}}function H2(i,e,t,n,s,r=.5,a=!1,o="pbr",l=0){const{width:c,height:h,face:u,mottle:d,fineGrain:f,detail:g,crease:v,relief:m,mask:p,baseCool:S,baseHot:y,crackMap:x,screenRegion:E,imageData:b,ctx:T,bumpImageData:L,bumpCtx:M,roughImageData:_,roughCtx:A}=i,I=b.data,k=L.data,R=_.data,N=o==="pbr"&&!a,U=o==="pixel"?3:1;let W=0;for(let K=0;K<t.length;K+=1)t[K]>W&&(W=t[K]);const Z=e==="phone"&&u==="A"&&Math.max(W,l)>.24&&y?y:S;for(let K=0;K<h;K+=1){const se=U>1?Math.floor(K/U)*U:K,pe=se/Math.max(1,h-1),me=U>1?Math.floor(K/U):K;for(let q=0;q<c;q+=1){const ee=U>1?Math.floor(q/U)*U:q,le=ee/Math.max(1,c-1),ie=U>1?Math.floor(q/U):q,de=K*c+q,Te=se*c+ee,ye=O2(t,n,s,le,pe),Ne=ue((ye-.18)/.54,0,1),X=ue(ye+d[Te]*(.11+Ne*.26)+f[Te]*Ne*.08,0,1.5);let B;const D=g[Te],we=v[Te];if(Z){const fe=Te*4,ae={r:Z[fe],g:Z[fe+1],b:Z[fe+2]},De=o==="cel"?Ah(e,X):o==="pixel"?Ch(e,X,ie,me):Eh(e,X),ge=E!==null&&E[Te]===1;if(e==="phone"&&u==="A"){const P=ue((X-.22)/.78,0,.76),w=o==="cel"?X<.72?{r:238,g:184,b:84}:X<1.08?{r:214,g:132,b:36}:{r:34,g:24,b:22}:Je({r:224,g:158,b:56},{r:148,g:76,b:20},ue((X-.45)/.62,0,1));if(B=Je(ae,w,P),X>1.02){const V=ue((X-1.02)/.24,0,1),J=ue(V*1.18+d[Te]*.5,0,1);J>.28&&(B=Je(B,{r:16,g:14,b:16},ue((J-.28)*1.45,0,.96))),ge&&J>.22&&J<.44&&Math.abs(f[Te])>.32&&(B=f[Te]>0?{r:64,g:255,b:142}:{r:255,g:64,b:168});const re=x?x[Te]:0;re>.16&&V>.08&&(B=Je(B,{r:242,g:246,b:255},ue(re*(.65+V*.55),0,.94)))}}else if(e==="tv"&&u==="A")if(ge){const P=Yt(ie+Math.round(ye*7),me,303),w=ue((X-.24)/.52,0,.72),V=P>.5?235:46,J=Je(ae,{r:V,g:V*.96,b:V*.88},w*.55),re=ue((X-.34)/.68,0,.78);if(B=Je(J,De,re),X>1.06){const Q=ue((X-1.06)/.24,0,1);B=Je(B,{r:20,g:18,b:18},Q*.92)}}else{const P=ue((X-.16)/.74,0,.88);B=Je(ae,De,P)}else if(e==="mini-pan"){const P=ue((X-.18)/.66,0,.82);B=Je(ae,De,P),X>.65&&X<1.12&&(B=Je(B,{r:224,g:146,b:44},D*.28))}else if(e==="gyoza"){const P=ue((X-.14)/.72,0,.88);if(B=Je(ae,De,P),we>.22){const w=X>.72?{r:102,g:48,b:14}:{r:162,g:128,b:82};B=Je(B,w,ue((we-.22)*.65,0,.5))}}else if(e==="photo")if(u==="A"){const P=ue((X-.2)/.92,0,.68);B=Je(ae,De,P);const w=Math.min(le,1-le,pe,1-pe),V=ue(1-w/.17,0,1);if(V>.02){const ke=X>.94?{r:84,g:40,b:16}:o==="cel"?{r:226,g:152,b:48}:{r:206,g:128,b:40},Be=V*ue((X-.1)/.52,0,.78);B=Je(B,ke,Be)}const J=1-ue((ye-1)/.16,0,1),re=ue(Ne*.3,0,.3)*J;B=Je(B,De,re*(.55+.45*ue(d[Te]+.5,0,1)));const Q={r:27,g:21,b:18},Ie=ue((ye-1.06)/.18,0,1),ve=ue((ye-1.18)/.2,0,1),Ee=ue(Ie*.9+ve*.95,0,1),$e=ue((W-1.1)/.24,0,1),ce=Math.max(Ee,$e*.9);B=Je(B,Q,ce);const Ae=Math.max(ue((ye-1.08)/.24,0,1),$e);if(Ae>0){const ke=B.r*.2126+B.g*.7152+B.b*.0722;B=Je(B,Je({r:ke,g:ke,b:ke},Q,.88),Ae)}}else{const P=ue((X-.14)/.7,0,.9);if(B=Je(ae,De,P),X>1.04){const w=ue((X-1.04)/.26,0,1);B=Je(B,{r:20,g:16,b:14},w*.9)}}else{const P=ue((X-.16)/.72,0,.84);B=Je(ae,De,P)}if(o==="cel"&&r>.1&&X<1.08)Math.exp(-Math.pow((le-.28)*9.5,2)-Math.pow((pe-.24)*11.5,2))+Math.exp(-Math.pow((le-.42)*15,2)-Math.pow((pe-.18)*15,2))*.65>.48&&(B=Je(B,{r:255,g:252,b:240},.52));else if(o==="pixel")B={r:Math.round(B.r/24)*24,g:Math.round(B.g/24)*24,b:Math.round(B.b/24)*24};else if(o==="pbr"){const P=f[Te]*Ne*18;if(B.r=ue(B.r+P,0,255),B.g=ue(B.g+P*.84,0,255),B.b=ue(B.b+P*.62,0,255),r>.05&&X<1.14){const w=Math.max(0,d[Te]+.14)*r*(1-ue((X-.9)/.28,0,1));B.r=Math.min(255,B.r+w*36),B.g=Math.min(255,B.g+w*26),B.b=Math.min(255,B.b+w*12)}}}else if(o==="cel"){if(B=Ah(e,X),e==="steak"&&D>.25){const fe=X<.7?{r:252,g:236,b:214}:X<1.15?{r:236,g:176,b:86}:{r:108,g:58,b:28};B=Je(B,fe,D>.48?.85:.45)}else if(e==="gyoza"&&D>.2){const fe=u==="A"?X>.56?{r:216,g:126,b:32}:{r:255,g:244,b:212}:X>.68?{r:204,g:112,b:28}:{r:255,g:250,b:236};B=Je(B,fe,.42)}we>.3&&(B=Je(B,e==="gyoza"?{r:96,g:64,b:38}:{r:58,g:38,b:26},ue((we-.3)*1.45,0,.76))),r>.1&&X<1.08&&Math.exp(-Math.pow((le-.32)*8.5,2)-Math.pow((pe-.32)*11,2))+Math.exp(-Math.pow((le-.46)*15,2)-Math.pow((pe-.26)*15,2))*.7>.42&&(B=Je(B,{r:255,g:252,b:238},.75))}else if(o==="pixel")B=Ch(e,X,ie,me),e==="steak"&&D>.38?B=X<.72?{r:244,g:226,b:204}:{r:218,g:158,b:74}:e==="gyoza"&&we>.42&&(B=X>.7?{r:126,g:64,b:20}:{r:194,g:176,b:142}),r>.15&&X<1.12&&d[Te]>.25&&(ie+me&3)===0&&(B={r:Math.min(255,B.r+42),g:Math.min(255,B.g+34),b:Math.min(255,B.b+16)});else{if(B=Eh(e,X),e==="steak"&&D>.01){const ae=X<.72?Je({r:246,g:232,b:216},{r:222,g:164,b:84},X/.72):Je({r:222,g:164,b:84},{r:86,g:42,b:16},(X-.72)/.6);B=Je(B,ae,D*(X>1.2?.32:.82))}else if(e==="gyoza"&&D>.01){const ae=u==="A"?X>.5?{r:194,g:108,b:26}:{r:252,g:242,b:216}:X>.65?{r:184,g:98,b:24}:{r:255,g:249,b:236};if(B=Je(B,ae,D*.48),we>.05){const De=X>.75?{r:106,g:50,b:16}:{r:178,g:158,b:126};B=Je(B,De,we*.64)}}const fe=f[Te]*Ne*26;if(B.r=ue(B.r+fe,0,255),B.g=ue(B.g+fe*.82,0,255),B.b=ue(B.b+fe*.58,0,255),r>.05&&X<1.16){const ae=Math.max(0,d[Te]+.16)*r*(1-ue((X-.92)/.28,0,1));B.r=Math.min(255,B.r+ae*44),B.g=Math.min(255,B.g+ae*32),B.b=Math.min(255,B.b+ae*14)}}const te=de*4;if(I[te]=B.r,I[te+1]=B.g,I[te+2]=B.b,I[te+3]=a?Math.round(p[de]*255):255,N){const fe=Ne*(.35+f[de]*.55+Math.abs(d[de])*.45),ae=X>1.12?ue((X-1.12)/.25,0,1)*(.28-f[de]*.4):0,De=x&&X>1.04?x[de]*.4:0,ge=ue(m[de]*.62+fe*.46-ae*.35-De,0,1),P=Math.round(ge*255);k[te]=P,k[te+1]=P,k[te+2]=P,k[te+3]=255;let w;e==="phone"&&u==="A"&&X<.4?w=ln(.1,.26,X/.4):X<.45?w=ln(.24,.34,X/.45):X<1.05?w=ln(.34,.52,(X-.45)/.6):w=ln(.52,.94,ue((X-1.05)/.26,0,1)),e==="steak"?w=ue(w-D*.12+f[de]*.08,.16,.96):e==="mini-pan"?w=ue(w+.16+f[de]*.1-r*.08,.28,.96):w=ue(w+f[de]*.08-r*.06,.08,.96);const V=Math.round(w*255);R[te]=V,R[te+1]=V,R[te+2]=V,R[te+3]=255}}}T.putImageData(b,0,0),N&&(M.putImageData(L,0,0),A.putImageData(_,0,0))}function pa(i,e,t,n="pbr"){const s=i.width,r=i.height,a=e.kind==="phone"?Math.max(s,120):e.kind==="photo"?Math.max(s,168):Math.max(s,128),o=e.kind==="phone"?Math.max(r,210):e.kind==="photo"?Math.max(r,168):Math.max(r,96),l=G2(e.kind,e.seed+(t==="B"?77:0),a,o,t),c=t==="A"?e.faceA:e.faceB,h=t==="A"?e.faceB:e.faceA;let u=0;for(let v=0;v<h.length;v+=1)h[v]>u&&(u=h[v]);H2(l,e.kind,c,e.cols,e.rows,.38,!1,n,u);const d=i.getContext("2d");if(!d)return;d.clearRect(0,0,s,r),d.imageSmoothingEnabled=n!=="pixel",d.save();const f=n==="cel"?"#1C1917":"rgba(28, 23, 21, 0.34)",g=n==="cel"?2.4:1.8;if(e.kind==="steak")d.beginPath(),d.moveTo(s*.12,r*.42),d.bezierCurveTo(s*.08,r*.14,s*.36,r*.05,s*.62,r*.12),d.bezierCurveTo(s*.88,r*.18,s*.96,r*.46,s*.88,r*.68),d.bezierCurveTo(s*.78,r*.92,s*.5,r*.88,s*.36,r*.82),d.bezierCurveTo(s*.18,r*.88,s*.06,r*.68,s*.12,r*.42),d.closePath(),d.clip(),d.drawImage(l.canvas,0,0,s,r),d.strokeStyle=f,d.lineWidth=g,d.stroke();else if(e.kind==="gyoza")d.beginPath(),d.moveTo(s*.04,r*.74),d.bezierCurveTo(s*.12,r*.18,s*.36,r*.06,s*.5,r*.08),d.bezierCurveTo(s*.64,r*.06,s*.88,r*.18,s*.96,r*.74),d.bezierCurveTo(s*.82,r*.88,s*.66,r*.64,s*.5,r*.64),d.bezierCurveTo(s*.34,r*.64,s*.18,r*.88,s*.04,r*.74),d.closePath(),d.clip(),d.drawImage(l.canvas,0,0,s,r),d.strokeStyle=f,d.lineWidth=g,d.stroke();else if(e.kind==="phone"){const v=Math.min(s*.58,r*.56),m=r*.92,p=(s-v)*.5,S=(r-m)*.5;Tt(d,p,S,v,m,v*.18),d.clip(),d.drawImage(l.canvas,p,S,v,m),d.strokeStyle=f,d.lineWidth=g,d.stroke()}else if(e.kind==="tv"){d.strokeStyle="#383532",d.lineWidth=2,d.beginPath(),d.moveTo(s*.5,r*.22),d.lineTo(s*.34,r*.05),d.moveTo(s*.5,r*.22),d.lineTo(s*.66,r*.05),d.stroke(),d.fillStyle="#383532",d.beginPath(),d.arc(s*.34,r*.05,2.2,0,Math.PI*2),d.arc(s*.66,r*.05,2.2,0,Math.PI*2),d.fill();const v=s*.14,m=r*.2,p=s*.72,S=r*.72;Tt(d,v,m,p,S,10),d.clip(),d.drawImage(l.canvas,v,m,p,S),d.strokeStyle=f,d.lineWidth=g,d.stroke()}else if(e.kind==="photo"){const v=Math.min(s,r)*.9,m=(s-v)*.5,p=(r-v)*.5;Tt(d,m,p,v,v,v*.16),d.clip(),d.drawImage(l.canvas,m,p,v,v),d.strokeStyle=f,d.lineWidth=g,d.stroke()}else{const v=Math.min(s*.34,r*.42),m=s*.4,p=r*.5;Tt(d,m+v*.76,p-v*.18,v*.92,v*.36,v*.16),d.fillStyle="#2B3037",d.fill(),d.strokeStyle=f,d.lineWidth=1.4,d.stroke(),d.beginPath(),d.ellipse(m+v*1.46,p,v*.11,v*.06,0,0,Math.PI*2),d.fillStyle="#ECE6DA",d.fill(),d.beginPath(),d.arc(m,p,v,0,Math.PI*2),d.clip(),d.drawImage(l.canvas,m-v,p-v,v*2,v*2),d.strokeStyle=f,d.lineWidth=g,d.stroke()}d.restore()}function V2(i){switch(i){case"steak":return 0;case"gyoza":return 1;case"phone":return 2;case"tv":return 3;case"mini-pan":return 4;case"photo":return 5}}function Rh(i,e){const t=new Uint8Array(i*e*4);for(let s=0;s<i*e;s+=1)t[s*4+3]=255;const n=new ua(t,i,e,Zt,cn);return n.minFilter=Rt,n.magFilter=Rt,n.wrapS=qn,n.wrapT=qn,n.generateMipmaps=!1,n.flipY=!1,n.colorSpace=pn,n.needsUpdate=!0,{texture:n,data:t}}function Gr(i,e){const{data:t,texture:n}=i,s=e.length;let r=0,a=0,o=!1;for(let l=0;l<s;l+=1){const c=e[l];a+=c,c>r&&(r=c);const h=c<=0?0:c>=1.5?1:c/1.5,u=Math.round(h*255),d=l*4;t[d]!==u&&(t[d]=u,t[d+1]=u,t[d+2]=u,o=!0)}return o&&(n.needsUpdate=!0),{maxCook:r,avgCook:s>0?a/s:0,changed:o}}const W2=`
uniform sampler2D uThermalMap;
uniform sampler2D uAuxMap;
uniform vec2 uGridSize;
uniform float uFoodKind;
uniform float uFaceIndex;
uniform float uSeed;
uniform float uTime;
uniform float uOilSheen;
uniform float uAmbientHeat;
uniform float uMaxCook;

varying vec2 vMaillardUv;

vec3 szSrgbToLinear(vec3 c) {
  return pow(max(c, vec3(0.0)), vec3(2.2));
}

vec3 szLinearToSrgb(vec3 c) {
  return pow(max(c, vec3(0.0)), vec3(1.0 / 2.2));
}

float szHash2(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// Ashima 2D Simplex Noise for infinite-resolution organic Maillard mottling & blisters.
vec3 szMod289_3(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 szMod289_2(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 szPermute(vec3 x) { return szMod289_3(((x * 34.0) + 1.0) * x); }

float szSnoise(vec2 v) {
  const vec4 C = vec4(
    0.211324865405187,
    0.366025403784439,
    -0.577350269189626,
    0.024390243902439
  );
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = szMod289_2(i);
  vec3 p = szPermute(szPermute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float szFbm(vec2 p) {
  float v = 0.0;
  float a = 0.55;
  for (int i = 0; i < 3; i++) {
    v += a * szSnoise(p);
    p = p * 2.07 + vec2(17.3, -11.9);
    a *= 0.48;
  }
  return v;
}

float szBayer4(vec2 coord) {
  vec2 m = mod(floor(coord), 4.0);
  int x = int(m.x);
  int y = int(m.y);
  int idx = y * 4 + x;
  if (idx == 0) return 0.0 / 16.0;
  if (idx == 1) return 8.0 / 16.0;
  if (idx == 2) return 2.0 / 16.0;
  if (idx == 3) return 10.0 / 16.0;
  if (idx == 4) return 12.0 / 16.0;
  if (idx == 5) return 4.0 / 16.0;
  if (idx == 6) return 14.0 / 16.0;
  if (idx == 7) return 6.0 / 16.0;
  if (idx == 8) return 3.0 / 16.0;
  if (idx == 9) return 11.0 / 16.0;
  if (idx == 10) return 1.0 / 16.0;
  if (idx == 11) return 9.0 / 16.0;
  if (idx == 12) return 15.0 / 16.0;
  if (idx == 13) return 7.0 / 16.0;
  if (idx == 14) return 13.0 / 16.0;
  return 5.0 / 16.0;
}

// Corner-aligned bilinear lookup into the tiny thermal DataTexture (flipY = false).
float szSampleThermal(vec2 uv) {
  vec2 colsRows = max(uGridSize, vec2(1.0));
  vec2 uvClamped = clamp(uv, 0.0, 1.0);
  vec2 texCoord = vec2(
    (0.5 + uvClamped.x * (colsRows.x - 1.0)) / colsRows.x,
    (0.5 + (1.0 - uvClamped.y) * (colsRows.y - 1.0)) / colsRows.y
  );
  return texture2D(uThermalMap, texCoord).r * 1.5;
}

vec3 szSamplePbrRamp(float kind, float cook) {
  vec3 c0; vec3 c1; vec3 c2; vec3 c3; vec3 c4; vec3 c5;
  float s1 = 0.42; float s2 = 0.74; float s3 = 0.98; float s4 = 1.16; float s5 = 1.34;
  if (kind < 0.5) {
    // steak
    c0 = vec3(190.0, 64.0, 58.0) / 255.0;
    c1 = vec3(162.0, 82.0, 62.0) / 255.0;
    c2 = vec3(158.0, 88.0, 32.0) / 255.0;
    c3 = vec3(114.0, 54.0, 18.0) / 255.0;
    c4 = vec3(62.0, 29.0, 14.0) / 255.0;
    c5 = vec3(24.0, 20.0, 18.0) / 255.0;
    s1 = 0.40; s2 = 0.72; s3 = 0.96; s4 = 1.15; s5 = 1.32;
  } else if (kind < 1.5) {
    // gyoza
    c0 = vec3(246.0, 237.0, 217.0) / 255.0;
    c1 = vec3(232.0, 188.0, 106.0) / 255.0;
    c2 = vec3(212.0, 134.0, 36.0) / 255.0;
    c3 = vec3(154.0, 76.0, 18.0) / 255.0;
    c4 = vec3(78.0, 36.0, 14.0) / 255.0;
    c5 = vec3(24.0, 19.0, 17.0) / 255.0;
  } else if (kind < 2.5) {
    // phone
    c0 = vec3(162.0, 172.0, 166.0) / 255.0;
    c1 = vec3(196.0, 168.0, 120.0) / 255.0;
    c2 = vec3(204.0, 132.0, 44.0) / 255.0;
    c3 = vec3(146.0, 76.0, 22.0) / 255.0;
    c4 = vec3(66.0, 32.0, 16.0) / 255.0;
    c5 = vec3(22.0, 18.0, 18.0) / 255.0;
    s3 = 1.00;
  } else if (kind < 3.5) {
    // tv
    c0 = vec3(214.0, 198.0, 168.0) / 255.0;
    c1 = vec3(224.0, 186.0, 116.0) / 255.0;
    c2 = vec3(206.0, 132.0, 42.0) / 255.0;
    c3 = vec3(146.0, 74.0, 22.0) / 255.0;
    c4 = vec3(72.0, 34.0, 15.0) / 255.0;
    c5 = vec3(24.0, 19.0, 17.0) / 255.0;
    s3 = 1.00;
  } else if (kind < 4.5) {
    // mini-pan
    c0 = vec3(52.0, 57.0, 64.0) / 255.0;
    c1 = vec3(112.0, 82.0, 48.0) / 255.0;
    c2 = vec3(194.0, 120.0, 38.0) / 255.0;
    c3 = vec3(156.0, 76.0, 22.0) / 255.0;
    c4 = vec3(68.0, 32.0, 16.0) / 255.0;
    c5 = vec3(22.0, 18.0, 17.0) / 255.0;
    s1 = 0.45; s2 = 0.78; s3 = 1.02; s4 = 1.18; s5 = 1.34;
  } else {
    // photo: golden caramel glaze over a recognizable image
    c0 = vec3(246.0, 238.0, 218.0) / 255.0;
    c1 = vec3(238.0, 196.0, 116.0) / 255.0;
    c2 = vec3(206.0, 136.0, 44.0) / 255.0;
    c3 = vec3(152.0, 80.0, 22.0) / 255.0;
    c4 = vec3(72.0, 34.0, 16.0) / 255.0;
    c5 = vec3(24.0, 19.0, 17.0) / 255.0;
  }

  vec3 res = c5;
  if (cook <= s1) res = mix(c0, c1, clamp(cook / s1, 0.0, 1.0));
  else if (cook <= s2) res = mix(c1, c2, clamp((cook - s1) / (s2 - s1), 0.0, 1.0));
  else if (cook <= s3) res = mix(c2, c3, clamp((cook - s2) / (s3 - s2), 0.0, 1.0));
  else if (cook <= s4) res = mix(c3, c4, clamp((cook - s3) / (s4 - s3), 0.0, 1.0));
  else res = mix(c4, c5, clamp((cook - s4) / (s5 - s4), 0.0, 1.0));
  return szSrgbToLinear(res);
}

vec3 szSampleCelBand(float kind, float cook) {
  vec3 c0; vec3 c1; vec3 c2; vec3 c3; vec3 c4;
  if (kind < 0.5) {
    c0 = vec3(228.0, 92.0, 86.0) / 255.0;
    c1 = vec3(204.0, 116.0, 68.0) / 255.0;
    c2 = vec3(176.0, 94.0, 32.0) / 255.0;
    c3 = vec3(116.0, 56.0, 22.0) / 255.0;
    c4 = vec3(42.0, 32.0, 30.0) / 255.0;
  } else if (kind < 1.5) {
    c0 = vec3(254.0, 244.0, 220.0) / 255.0;
    c1 = vec3(248.0, 214.0, 132.0) / 255.0;
    c2 = vec3(224.0, 142.0, 38.0) / 255.0;
    c3 = vec3(146.0, 74.0, 22.0) / 255.0;
    c4 = vec3(40.0, 31.0, 28.0) / 255.0;
  } else if (kind < 2.5) {
    c0 = vec3(174.0, 188.0, 180.0) / 255.0;
    c1 = vec3(234.0, 188.0, 108.0) / 255.0;
    c2 = vec3(218.0, 136.0, 42.0) / 255.0;
    c3 = vec3(126.0, 64.0, 24.0) / 255.0;
    c4 = vec3(36.0, 28.0, 28.0) / 255.0;
  } else if (kind < 3.5) {
    c0 = vec3(232.0, 216.0, 184.0) / 255.0;
    c1 = vec3(242.0, 194.0, 104.0) / 255.0;
    c2 = vec3(218.0, 138.0, 40.0) / 255.0;
    c3 = vec3(132.0, 66.0, 24.0) / 255.0;
    c4 = vec3(38.0, 30.0, 28.0) / 255.0;
  } else if (kind < 4.5) {
    c0 = vec3(66.0, 72.0, 82.0) / 255.0;
    c1 = vec3(158.0, 112.0, 56.0) / 255.0;
    c2 = vec3(216.0, 134.0, 42.0) / 255.0;
    c3 = vec3(118.0, 58.0, 24.0) / 255.0;
    c4 = vec3(34.0, 28.0, 26.0) / 255.0;
  } else {
    c0 = vec3(252.0, 244.0, 222.0) / 255.0;
    c1 = vec3(246.0, 210.0, 130.0) / 255.0;
    c2 = vec3(224.0, 144.0, 40.0) / 255.0;
    c3 = vec3(148.0, 74.0, 22.0) / 255.0;
    c4 = vec3(40.0, 31.0, 28.0) / 255.0;
  }

  vec3 res = c4;
  if (cook <= 0.36) res = c0;
  else if (cook <= 0.68) res = c1;
  else if (cook <= 0.99) res = c2;
  else if (cook <= 1.16) res = c3;
  return szSrgbToLinear(res);
}

vec3 szSamplePixelDithered(float kind, float cook, vec2 bayerCoord) {
  float norm = clamp(cook / 1.34, 0.0, 1.0) * 4.0;
  float idx = floor(norm);
  float frac = norm - idx;
  float thresh = (szBayer4(bayerCoord) + 0.5 / 16.0);
  float pick = idx + (frac > thresh ? 1.0 : 0.0);
  // Reuse the 5 crisp bands from Cel palette with Bayer dithering for crisp retro pixel transitions.
  float bandCook = pick <= 0.5 ? 0.2 : pick <= 1.5 ? 0.52 : pick <= 2.5 ? 0.84 : pick <= 3.5 ? 1.08 : 1.3;
  return szSampleCelBand(kind, bandCook);
}

// Procedural infinite-res spiderweb glass shatter lines from 2 impact centers.
float szPhoneCrack(vec2 uv) {
  float crack = 0.0;
  vec2 c1 = vec2(0.42, 0.62);
  vec2 c2 = vec2(0.66, 0.32);

  for (int i = 0; i < 2; i++) {
    vec2 center = i == 0 ? c1 : c2;
    vec2 d = (uv - center) * vec2(1.0, 1.72);
    float r = length(d);
    float maxR = i == 0 ? 0.68 : 0.52;
    if (r < maxR && r > 0.008) {
      float ang = atan(d.y, d.x);
      float rays = i == 0 ? 11.0 : 9.0;
      float jitter = szSnoise(vec2(ang * 2.2, r * 9.0 + float(i) * 13.0)) * 0.42;
      float rayWave = abs(sin((ang + jitter * 0.25) * rays * 0.5));
      float rayMask = (1.0 - smoothstep(0.0, 0.055, rayWave)) * (1.0 - smoothstep(maxR * 0.45, maxR, r));

      float ringDist = abs(fract(r * 5.2 + szSnoise(vec2(ang * 3.0, float(i) * 7.0)) * 0.28) - 0.5);
      float ringMask = (1.0 - smoothstep(0.0, 0.055, ringDist)) * (1.0 - smoothstep(maxR * 0.65, maxR, r)) * step(0.07, r);

      crack = max(crack, max(rayMask, ringMask * 0.85));
    }
  }
  return crack;
}

vec3 szPerturbNormal(vec3 surfPos, vec3 surfNorm, float heightVal, float faceDir) {
  vec3 vSigmaX = dFdx(surfPos);
  vec3 vSigmaY = dFdy(surfPos);
  float lx = length(vSigmaX);
  float ly = length(vSigmaY);
  if (lx < 1e-6 || ly < 1e-6) return surfNorm;
  vSigmaX /= lx;
  vSigmaY /= ly;
  vec3 R1 = cross(vSigmaY, surfNorm);
  vec3 R2 = cross(surfNorm, vSigmaX);
  float fDet = dot(vSigmaX, R1) * faceDir;
  vec2 dHdxy = vec2(dFdx(heightVal), dFdy(heightVal));
  vec3 vGrad = sign(fDet) * (dHdxy.x * R1 + dHdxy.y * R2);
  vec3 perturbed = abs(fDet) * surfNorm - vGrad;
  float plen = length(perturbed);
  return plen > 1e-6 ? perturbed / plen : surfNorm;
}
`;function X2(i){const e=i==="pbr"?0:i==="cel"?1:2;return`
vec2 szUv = clamp(vMaillardUv, 0.0, 1.0);
vec2 szSampleUv = szUv;
#if ${e} == 2
  vec2 szPixGrid = (uFoodKind > 1.5 && uFoodKind < 3.5)
    ? vec2(54.0, 88.0)
    : (uFoodKind > 4.5)
      ? vec2(46.0, 46.0)
      : vec2(44.0, 34.0);
  szSampleUv = (floor(szUv * szPixGrid) + 0.5) / szPixGrid;
#endif

vec4 szAux = texture2D(uAuxMap, szSampleUv);
float szDet = szAux.r;
float szCrease = szAux.g;
float szIsScreen = szAux.b;
float szRelief = szAux.a;

float szBaseCook = szSampleThermal(szSampleUv);
float szSearAct = clamp((szBaseCook - 0.16) / 0.54, 0.0, 1.0);
vec2 szNoiseUv = szSampleUv + vec2(uSeed * 0.137, uSeed * 0.293);
float szMottle = szFbm(szNoiseUv * 4.8) * 0.62 + szSnoise(szNoiseUv * 13.5) * 0.38;
float szBlister = szSnoise(szNoiseUv * 32.0);

float szMottledCook = clamp(
  szBaseCook + szMottle * (0.11 + szSearAct * 0.26) + szBlister * szSearAct * 0.085,
  0.0,
  1.5
);

// Animated CRT scanline warp on TV screen while sizzling hot!
vec2 szMapUv = szSampleUv;
if (uFoodKind > 2.5 && uFoodKind < 3.5 && uFaceIndex < 0.5 && szIsScreen > 0.5) {
  float warpStrength = smoothstep(0.24, 0.92, szMottledCook) * 0.042;
  float scanWave = sin(szSampleUv.y * 125.0 + uTime * 19.0) * szSnoise(vec2(szSampleUv.y * 16.0, uTime * 6.0));
  szMapUv.x = clamp(szMapUv.x + scanWave * warpStrength, 0.08, 0.72);
}

#ifdef USE_MAP
  vec4 szBaseTexel = texture2D(map, szMapUv);
  #ifdef DECODE_VIDEO_TEXTURE
    szBaseTexel = sRGBTransferEOTF(szBaseTexel);
  #endif
  vec3 szBaseCol = szBaseTexel.rgb;
#else
  vec3 szBaseCol = vec3(0.5);
#endif

vec3 szMaillardCol;
#if ${e} == 0
  szMaillardCol = szSamplePbrRamp(uFoodKind, szMottledCook);
#elif ${e} == 1
  szMaillardCol = szSampleCelBand(uFoodKind, szMottledCook);
#else
  szMaillardCol = szSamplePixelDithered(uFoodKind, szMottledCook, gl_FragCoord.xy);
#endif

vec3 szFinalRgb = szMaillardCol;
vec3 szEmissive = vec3(0.0);
float szCrackVal = 0.0;

if (uFoodKind < 0.5) {
  // STEAK: preserve fat marbling veins while rendering tallow golden then crisp crust
  szFinalRgb = mix(szBaseCol, szMaillardCol, smoothstep(0.04, 0.42, szMottledCook));
  if (szDet > 0.02) {
    vec3 fatRaw = szSrgbToLinear(vec3(246.0, 232.0, 216.0) / 255.0);
    vec3 fatGold = szSrgbToLinear(vec3(222.0, 164.0, 84.0) / 255.0);
    vec3 fatChar = szSrgbToLinear(vec3(86.0, 42.0, 16.0) / 255.0);
    vec3 fatCol = szMottledCook < 0.72
      ? mix(fatRaw, fatGold, clamp(szMottledCook / 0.72, 0.0, 1.0))
      : mix(fatGold, fatChar, clamp((szMottledCook - 0.72) / 0.60, 0.0, 1.0));
    float fatWeight = szDet * (szMottledCook > 1.2 ? 0.34 : 0.78);
    szFinalRgb = mix(szFinalRgb, fatCol, fatWeight);
  }
} else if (uFoodKind < 1.5) {
  // GYOZA: preserve dough pleats & flour-dusted bottom lace while searing crisp golden-amber
  float searMix = smoothstep(0.08, 0.56, szMottledCook) * 0.90;
  szFinalRgb = mix(szBaseCol, szMaillardCol, searMix);
  if (uFaceIndex < 0.5 && szDet > 0.05) {
    // Face A crisp lace-skirt golden blister boost
    vec3 laceGold = szSrgbToLinear(vec3(212.0, 128.0, 32.0) / 255.0);
    szFinalRgb = mix(szFinalRgb, laceGold, szDet * smoothstep(0.24, 0.78, szMottledCook) * 0.56);
  }
  if (szCrease > 0.18) {
    vec3 foldCol = szMottledCook > 0.72
      ? szSrgbToLinear(vec3(102.0, 48.0, 14.0) / 255.0)
      : szSrgbToLinear(vec3(162.0, 128.0, 82.0) / 255.0);
    szFinalRgb = mix(szFinalRgb, foldCol, clamp((szCrease - 0.18) * 0.65, 0.0, 0.52));
  }
} else if (uFoodKind < 2.5 && uFaceIndex < 0.5) {
  // PHONE FACE A: OLED lockscreen -> pulsing overheat red vignette (>0.45) -> golden caramel (>0.70) -> spiderweb cracks + dead-pixel scorch (>1.05)!
  float hotLevel = max(szMottledCook, max(uAmbientHeat, uMaxCook * 0.85));
  szFinalRgb = szBaseCol;

  if (szIsScreen > 0.5 && hotLevel > 0.42) {
    float warnAmt = smoothstep(0.42, 0.74, hotLevel) * (1.0 - smoothstep(0.95, 1.22, szMottledCook));
    float pulse = 0.58 + 0.42 * sin(uTime * 7.8);
    float vigDist = max(abs(szSampleUv.x - 0.5) * 2.0, abs(szSampleUv.y - 0.5) * 2.0);
    float vig = smoothstep(0.32, 0.98, vigDist);
    vec3 warnRed = szSrgbToLinear(vec3(1.0, 0.14, 0.08));
    szFinalRgb = mix(szFinalRgb, warnRed, warnAmt * (0.22 + vig * 0.58) * pulse);
    szEmissive += warnRed * warnAmt * (0.12 + vig * 0.36) * pulse;
  }

  float caramelBlend = smoothstep(0.24, 0.92, szMottledCook) * 0.78;
  vec3 glazeCol = mix(
    szSrgbToLinear(vec3(226.0, 160.0, 58.0) / 255.0),
    szSrgbToLinear(vec3(148.0, 74.0, 20.0) / 255.0),
    smoothstep(0.48, 1.04, szMottledCook)
  );
  szFinalRgb = mix(szFinalRgb, glazeCol, caramelBlend);

  if (szMottledCook > 1.00) {
    float burnT = smoothstep(1.00, 1.24, szMottledCook);
    float scorchPatch = clamp(burnT * 1.18 + szMottle * 0.48, 0.0, 1.0);
    if (scorchPatch > 0.28) {
      vec3 deadBlack = szSrgbToLinear(vec3(16.0, 14.0, 16.0) / 255.0);
      szFinalRgb = mix(szFinalRgb, deadBlack, clamp((scorchPatch - 0.28) * 1.48, 0.0, 0.96));
    }
    if (szIsScreen > 0.5 && scorchPatch > 0.22 && scorchPatch < 0.46 && abs(szBlister) > 0.32) {
      vec3 glitchCol = szBlister > 0.0
        ? szSrgbToLinear(vec3(0.25, 1.0, 0.55))
        : szSrgbToLinear(vec3(1.0, 0.25, 0.66));
      szFinalRgb = glitchCol;
      szEmissive += glitchCol * 0.45;
    }
    szCrackVal = szPhoneCrack(szSampleUv) * smoothstep(1.00, 1.10, szMottledCook);
    if (szCrackVal > 0.08) {
      vec3 glassWhite = szSrgbToLinear(vec3(0.95, 0.97, 1.0));
      szFinalRgb = mix(szFinalRgb, glassWhite, clamp(szCrackVal * 0.92, 0.0, 0.95));
    }
  }
} else if (uFoodKind > 2.5 && uFoodKind < 3.5 && uFaceIndex < 0.5) {
  // TV FACE A: SMPTE bars melt into animated CRT static snow, then caramelize & char!
  if (szIsScreen > 0.5) {
    float staticAmt = smoothstep(0.22, 0.72, szMottledCook) * 0.74;
    vec2 snowCell = floor(szSampleUv * vec2(84.0, 64.0)) + floor(uTime * 24.0) * vec2(17.0, 31.0);
    float snow = szHash2(snowCell) > 0.5 ? 0.92 : 0.16;
    vec3 snowCol = szSrgbToLinear(vec3(snow, snow * 0.96, snow * 0.88));
    vec3 withStatic = mix(szBaseCol, snowCol, staticAmt * 0.62);
    float toastAmt = smoothstep(0.36, 1.02, szMottledCook) * 0.78;
    szFinalRgb = mix(withStatic, szMaillardCol, toastAmt);
    if (szMottledCook > 1.05) {
      float charT = smoothstep(1.05, 1.28, szMottledCook);
      szFinalRgb = mix(szFinalRgb, szSrgbToLinear(vec3(20.0, 18.0, 18.0) / 255.0), charT * 0.92);
    }
    szEmissive += withStatic * (1.0 - smoothstep(0.85, 1.2, szMottledCook)) * 0.14;
  } else {
    float searMix = clamp((szMottledCook - 0.16) / 0.74, 0.0, 0.88);
    szFinalRgb = mix(szBaseCol, szMaillardCol, searMix);
  }
} else if (uFoodKind > 3.5 && uFoodKind < 4.5) {
  // MINI-PAN: seasoned iron -> copper-gold caramel glaze -> char while keeping embossed rings clear
  float searMix = clamp((szMottledCook - 0.18) / 0.66, 0.0, 0.82);
  szFinalRgb = mix(szBaseCol, szMaillardCol, searMix);
  if (szMottledCook > 0.65 && szMottledCook < 1.12) {
    szFinalRgb = mix(szFinalRgb, szSrgbToLinear(vec3(224.0, 146.0, 44.0) / 255.0), szDet * 0.30);
  }
} else if (uFoodKind > 4.5) {
  // PHOTO: keep the player's own face/meme recognizable under a golden Maillard glaze, then char late!
  if (uFaceIndex < 0.5) {
    float searMix = clamp((szMottledCook - 0.20) / 0.92, 0.0, 0.62);
    szFinalRgb = mix(szBaseCol, szMaillardCol, searMix);

    // Crispy golden batter rim around the photo's perimeter.
    float edge = min(min(szSampleUv.x, 1.0 - szSampleUv.x), min(szSampleUv.y, 1.0 - szSampleUv.y));
    float rim = smoothstep(0.0, 1.0, clamp(1.0 - edge / 0.17, 0.0, 1.0));
    vec3 rimCol = mix(
      szSrgbToLinear(vec3(206.0, 128.0, 40.0) / 255.0),
      szSrgbToLinear(vec3(84.0, 40.0, 16.0) / 255.0),
      smoothstep(0.72, 1.08, szMottledCook)
    );
    float rimAmt = rim * smoothstep(0.10, 0.62, szMottledCook) * 0.74;
    szFinalRgb = mix(szFinalRgb, rimCol, rimAmt);

    // Glossy oil glaze on hot spots: unmistakably fried, still readable. Fades out before char.
    float glazeKeep = 1.0 - smoothstep(1.00, 1.16, szBaseCook);
    float glaze = clamp(szSearAct * 0.22, 0.0, 0.22) * glazeKeep;
    szFinalRgb = mix(szFinalRgb, szMaillardCol, glaze * (0.55 + 0.45 * clamp(szMottle + 0.5, 0.0, 1.0)));

    // Char follows the 6x6 thermal. Once this face's hottest cell is past golden,
    // a global smoke wash pulls cooler rims to espresso so red/green photo ink cannot speckle.
    vec3 espresso = szSrgbToLinear(vec3(27.0, 21.0, 18.0) / 255.0);
    float burnT = smoothstep(1.06, 1.24, szBaseCook);
    float deepChar = smoothstep(1.18, 1.38, szBaseCook);
    float localChar = clamp(burnT * 0.90 + deepChar * 0.95, 0.0, 1.0);
    float globalChar = smoothstep(1.10, 1.34, uMaxCook);
    float charAmt = max(localChar, globalChar * 0.90);
    szFinalRgb = mix(szFinalRgb, espresso, charAmt);
    float crush = max(smoothstep(1.08, 1.32, szBaseCook), globalChar);
    float luma = dot(szFinalRgb, vec3(0.2126, 0.7152, 0.0722));
    szFinalRgb = mix(szFinalRgb, mix(vec3(luma), espresso, 0.88), crush);
  } else {
    // PHOTO FACE B: golden fried-batter back browns like a thick polaroid biscuit.
    float searMix = clamp((szMottledCook - 0.14) / 0.70, 0.0, 0.90);
    szFinalRgb = mix(szBaseCol, szMaillardCol, searMix);
    if (szMottledCook > 1.04) {
      float charT = smoothstep(1.04, 1.30, szMottledCook);
      szFinalRgb = mix(szFinalRgb, szSrgbToLinear(vec3(20.0, 16.0, 14.0) / 255.0), charT * 0.90);
    }
  }
} else {
  // PHONE FACE B / TV FACE B
  float searMix = clamp((szMottledCook - 0.16) / 0.72, 0.0, 0.85);
  szFinalRgb = mix(szBaseCol, szMaillardCol, searMix);
}

// Style-specific micro-blister, cel comic highlights & pixel quantization
#if ${e} == 0
  float szBlisterCharDamp = uFoodKind > 4.5 ? (1.0 - 0.88 * smoothstep(1.02, 1.28, szMottledCook)) : 1.0;
  float szBlisterDelta = szBlister * szSearAct * 0.065 * szBlisterCharDamp;
  szFinalRgb = clamp(szFinalRgb + vec3(szBlisterDelta, szBlisterDelta * 0.82, szBlisterDelta * 0.56), 0.0, 1.0);
  if (uOilSheen > 0.05 && szMottledCook < 1.16) {
    float oilGlint = max(0.0, szMottle + 0.16) * uOilSheen * (1.0 - smoothstep(0.92, 1.20, szMottledCook));
    szFinalRgb = min(vec3(1.0), szFinalRgb + vec3(0.14, 0.09, 0.03) * oilGlint);
  }
#elif ${e} == 1
  if (uOilSheen > 0.1 && szMottledCook < 1.08) {
    float specSpot =
      exp(-pow((szSampleUv.x - 0.30) * 8.5, 2.0) - pow((szSampleUv.y - 0.70) * 11.0, 2.0)) +
      exp(-pow((szSampleUv.x - 0.44) * 15.0, 2.0) - pow((szSampleUv.y - 0.78) * 15.0, 2.0)) * 0.7;
    if (specSpot > 0.42) {
      szFinalRgb = mix(szFinalRgb, szSrgbToLinear(vec3(1.0, 0.988, 0.933)), 0.72);
    }
  }
#else
  vec3 szSrgbQuant = szLinearToSrgb(szFinalRgb);
  szSrgbQuant = floor(szSrgbQuant * 12.0 + 0.5) / 12.0;
  szFinalRgb = szSrgbToLinear(szSrgbQuant);
#endif

diffuseColor.rgb = szFinalRgb;

// Dynamic PBR roughness (wet glossy raw ~0.26 -> crispy golden blister ~0.42 -> matte charcoal ~0.92)
float szRoughness = 0.32;
if (uFoodKind > 1.5 && uFoodKind < 2.5 && uFaceIndex < 0.5 && szMottledCook < 0.40) {
  szRoughness = mix(0.10, 0.28, szMottledCook / 0.40);
} else if (szMottledCook < 0.45) {
  szRoughness = mix(0.24, 0.34, szMottledCook / 0.45);
} else if (szMottledCook < 1.05) {
  szRoughness = mix(0.34, 0.48, (szMottledCook - 0.45) / 0.60);
} else {
  szRoughness = mix(0.48, 0.93, clamp((szMottledCook - 1.05) / 0.25, 0.0, 1.0));
}
if (uFoodKind < 0.5) {
  szRoughness = clamp(szRoughness - szDet * 0.12 + szBlister * 0.06, 0.16, 0.96);
} else if (uFoodKind > 3.5 && uFoodKind < 4.5) {
  szRoughness = clamp(szRoughness + 0.14 + szBlister * 0.08 - uOilSheen * 0.08, 0.28, 0.96);
} else if (uFoodKind > 4.5) {
  szRoughness = clamp(szRoughness + 0.03 + szBlister * 0.05 - uOilSheen * 0.10, 0.12, 0.94);
} else {
  szRoughness = clamp(szRoughness + szBlister * 0.06 - uOilSheen * 0.06, 0.08, 0.96);
}

// Dynamic procedural sear blister & crack bump height for PBR normal perturbation
float szCrustBlister = szSearAct * (0.32 + szBlister * 0.48 + abs(szMottle) * 0.38);
float szCharCrater = szMottledCook > 1.12
  ? clamp((szMottledCook - 1.12) / 0.25, 0.0, 1.0) * (0.28 - szBlister * 0.36)
  : 0.0;
float szBumpScale = uFoodKind < 0.5 ? 0.018 : (uFoodKind > 1.5 && uFoodKind < 3.5) ? 0.011 : 0.015;
float szBumpHeight = (szRelief * 0.58 + szCrustBlister * 0.45 - szCharCrater * 0.35 - szCrackVal * 0.65) * szBumpScale;
`}function ho(i,e,t){const n=`sizzle-maillard-${e}-v3`;i.customProgramCacheKey=()=>n,i.onBeforeCompile=s=>{s.uniforms.uThermalMap=t.uThermalMap,s.uniforms.uAuxMap=t.uAuxMap,s.uniforms.uGridSize=t.uGridSize,s.uniforms.uFoodKind=t.uFoodKind,s.uniforms.uFaceIndex=t.uFaceIndex,s.uniforms.uSeed=t.uSeed,s.uniforms.uTime=t.uTime,s.uniforms.uOilSheen=t.uOilSheen,s.uniforms.uAmbientHeat=t.uAmbientHeat,s.uniforms.uMaxCook=t.uMaxCook,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vMaillardUv;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMaillardUv = uv;`);let r=s.fragmentShader.replace("#include <common>",`#include <common>
${W2}`).replace("#include <map_fragment>",X2(e)).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += szEmissive;`);e==="pbr"&&(r=r.replace("#include <roughnessmap_fragment>","float roughnessFactor = szRoughness;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = szPerturbNormal(-vViewPosition, normal, szBumpHeight, faceDirection);`)),s.fragmentShader=r}}function Ph(i){const e={uThermalMap:{value:i.thermalTex},uAuxMap:{value:i.auxTex},uGridSize:{value:new ne(i.cols,i.rows)},uFoodKind:{value:V2(i.kind)},uFaceIndex:{value:i.face==="A"?0:1},uSeed:{value:i.seed},uTime:{value:0},uOilSheen:{value:.54},uAmbientHeat:{value:0},uMaxCook:{value:0}},t=new Ku({map:i.baseTex,roughness:.42,metalness:i.kind==="mini-pan"?i.face==="A"?.36:.42:i.kind==="phone"?i.face==="A"?.14:.26:.02,clearcoat:i.kind==="phone"&&i.face==="A"?.65:.18,clearcoatRoughness:.24,envMapIntensity:i.kind==="phone"?1.2:.9});ho(t,"pbr",e);const n=new At({map:i.baseTex,gradientMap:i.celGradientMap});ho(n,"cel",e);const s=new At({map:i.baseTex,gradientMap:i.pixelGradientMap});return ho(s,"pixel",e),{pbr:t,cel:n,pixel:s,uniforms:e}}const uo=`
uniform float uTime;
uniform vec2 uOilCenter;
uniform float uOilRadius;
uniform vec2 uOilFlow;
uniform float uSizzleHeat;
uniform float uOpacity;
uniform vec4 uFoodContacts[4];
uniform int uContactCount;

varying vec2 vPanXZ;

vec3 szOilSrgbToLinear(vec3 c) {
  return pow(max(c, vec3(0.0)), vec3(2.2));
}

float szOilHash(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float szOilNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(szOilHash(i + vec2(0.0, 0.0)), szOilHash(i + vec2(1.0, 0.0)), u.x),
    mix(szOilHash(i + vec2(0.0, 1.0)), szOilHash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

// Computes normalized puddle radius (<= 1.0 inside oil), signed edge distance, and contact sizzle halo.
void szEvalOilField(
  vec2 panPos,
  out float rNorm,
  out float wallMask,
  out float sizzleRing,
  out float rippleWave
) {
  vec2 dPos = panPos - uOilCenter;
  float flowSpeed = length(uOilFlow);
  vec2 flowDir = flowSpeed > 0.02 ? (uOilFlow / flowSpeed) : vec2(1.0, 0.0);
  float stretch = 1.0 + clamp(flowSpeed * 0.14, 0.0, 0.24);
  float along = dot(dPos, flowDir);
  float perp = dot(dPos, vec2(-flowDir.y, flowDir.x));
  vec2 stretchedPos = vec2(along / stretch, perp * sqrt(stretch));

  float ang = atan(stretchedPos.y, stretchedPos.x);
  float sloshPhase = uTime * (1.25 + flowSpeed * 1.4);
  float wob =
    0.045 * sin(ang * 3.0 + sloshPhase * 0.7) +
    0.024 * cos(ang * 5.0 - sloshPhase * 1.1) +
    0.014 * sin(ang * 7.0 + uTime * 2.1);

  float rad = max(0.08, uOilRadius);
  rNorm = length(stretchedPos) / rad + wob;

  // Clamp naturally against the curved inner skillet wall
  float panR = length(panPos);
  wallMask = 1.0 - smoothstep(${($t*.89).toFixed(3)}, ${($t*.945).toFixed(3)}, panR);

  // Warm contact sizzle ring & bubble turbulence around grounded food bodies
  sizzleRing = 0.0;
  float contactRipples = 0.0;
  for (int i = 0; i < 4; i++) {
    if (i >= uContactCount) break;
    vec4 fc = uFoodContacts[i];
    if (fc.w <= 0.01) continue;
    float dFood = length(panPos - fc.xy) - fc.z * 0.86;
    float ringEnv = exp(-pow((dFood - 0.015) / 0.042, 2.0));
    float fizz = 0.65 + 0.35 * szOilNoise(panPos * 28.0 + vec2(uTime * 4.5, -uTime * 3.8));
    sizzleRing = max(sizzleRing, ringEnv * fizz * fc.w);
    float boil = sin(dFood * 82.0 - uTime * 11.5) * exp(-max(0.0, dFood) * 14.0);
    contactRipples += boil * fc.w;
  }

  float thermalConvection =
    sin(rNorm * 22.0 - uTime * 2.6 + sin(ang * 3.0 + uTime * 0.9) * 1.3) * 0.45 +
    szOilNoise(panPos * 12.0 - uOilFlow * uTime * 0.9 + vec2(uTime * 0.5, -uTime * 0.4)) * 0.55;

  rippleWave = thermalConvection * (0.28 + uSizzleHeat * 0.42) + contactRipples * (0.25 + uSizzleHeat * 0.45);
}

vec3 szOilPerturbNormal(vec3 surfPos, vec3 surfNorm, float heightVal, float faceDir) {
  vec3 vSigmaX = dFdx(surfPos);
  vec3 vSigmaY = dFdy(surfPos);
  float lx = length(vSigmaX);
  float ly = length(vSigmaY);
  if (lx < 1e-6 || ly < 1e-6) return surfNorm;
  vSigmaX /= lx;
  vSigmaY /= ly;
  vec3 R1 = cross(vSigmaY, surfNorm);
  vec3 R2 = cross(surfNorm, vSigmaX);
  float fDet = dot(vSigmaX, R1) * faceDir;
  vec2 dHdxy = vec2(dFdx(heightVal), dFdy(heightVal));
  vec3 vGrad = sign(fDet) * (dHdxy.x * R1 + dHdxy.y * R2);
  vec3 perturbed = abs(fDet) * surfNorm - vGrad;
  float plen = length(perturbed);
  return plen > 1e-6 ? perturbed / plen : surfNorm;
}
`;function q2(){const i={uTime:{value:0},uOilCenter:{value:new ne(0,0)},uOilRadius:{value:.48},uOilFlow:{value:new ne(0,0)},uSizzleHeat:{value:.5},uOpacity:{value:1},uFoodContacts:{value:[new nt,new nt,new nt,new nt]},uContactCount:{value:0}},e=new Ku({color:16763992,roughness:.04,metalness:.06,clearcoat:1,clearcoatRoughness:.02,ior:1.47,reflectivity:1,envMapIntensity:2.5,transparent:!0,opacity:.92,depthWrite:!1});e.customProgramCacheKey=()=>"sizzle-oil-pbr-v1",e.onBeforeCompile=s=>{s.uniforms.uTime=i.uTime,s.uniforms.uOilCenter=i.uOilCenter,s.uniforms.uOilRadius=i.uOilRadius,s.uniforms.uOilFlow=i.uOilFlow,s.uniforms.uSizzleHeat=i.uSizzleHeat,s.uniforms.uOpacity=i.uOpacity,s.uniforms.uFoodContacts=i.uFoodContacts,s.uniforms.uContactCount=i.uContactCount,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPanXZ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPanXZ = vec2(position.x, -position.y);`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
${uo}`).replace("#include <map_fragment>",`
        float szOilRNorm;
        float szOilWall;
        float szOilSizzleRing;
        float szOilRipple;
        szEvalOilField(vPanXZ, szOilRNorm, szOilWall, szOilSizzleRing, szOilRipple);

        float szPuddleAlpha = (1.0 - smoothstep(0.88, 0.96, szOilRNorm)) * szOilWall;
        // Allow sizzling aerated oil halo right around grounded food even at puddle fringe
        float szHaloMask = szOilSizzleRing * szOilWall * clamp(uSizzleHeat * 1.1, 0.2, 1.0);
        float szTotalMask = max(szPuddleAlpha, szHaloMask * 0.68);
        if (szTotalMask * uOpacity < 0.01) discard;

        float innerDepth = clamp(1.0 - szOilRNorm * 0.65, 0.0, 1.0);
        float meniscusRim = exp(-pow((szOilRNorm - 0.87) / 0.045, 2.0));
        vec3 deepAmber = szOilSrgbToLinear(vec3(212.0, 134.0, 22.0) / 255.0);
        vec3 brightGold = szOilSrgbToLinear(vec3(246.0, 194.0, 62.0) / 255.0);
        vec3 rimAmber = szOilSrgbToLinear(vec3(158.0, 88.0, 14.0) / 255.0);
        vec3 sizzleFoam = szOilSrgbToLinear(vec3(255.0, 232.0, 152.0) / 255.0);

        vec2 relP = (vPanXZ - uOilCenter) / max(0.08, uOilRadius);
        float pAng = atan(relP.y, relP.x);
        float arcSpec = exp(-pow((szOilRNorm - 0.78) / 0.035, 2.0)) * pow(max(0.0, cos(pAng + 2.25 + sin(uTime * 1.1) * 0.12)), 4.5);
        float glintWave = pow(max(0.0, sin(szOilRipple * 4.5 + pAng * 2.0)), 6.0) * 0.28 * innerDepth;
        float specGlow = clamp(arcSpec * 0.85 + glintWave, 0.0, 1.0);

        vec3 oilCol = mix(deepAmber, brightGold, innerDepth * 0.65 + clamp(szOilRipple * 0.18, 0.0, 0.28));
        oilCol = mix(oilCol, rimAmber, meniscusRim * 0.62);
        oilCol = mix(oilCol, sizzleFoam, clamp(szOilSizzleRing * (0.42 + uSizzleHeat * 0.42) + specGlow * 0.55, 0.0, 0.86));

        float bodyAlpha = clamp(0.54 + innerDepth * 0.12 + meniscusRim * 0.24 + szOilSizzleRing * 0.34 + specGlow * 0.22, 0.0, 0.94);
        diffuseColor = vec4(oilCol, szTotalMask * bodyAlpha * uOpacity);

        float szOilBumpH = (clamp(1.0 - pow(max(0.0, szOilRNorm) / 0.95, 4.0), 0.0, 1.0) * 0.016 + szOilRipple * 0.014) * szPuddleAlpha;
        float szOilRough = mix(0.035, 0.22, clamp(szOilSizzleRing * 0.85, 0.0, 1.0));
        vec3 szOilEmissive = szOilSrgbToLinear(vec3(1.0, 0.58, 0.14)) * szOilSizzleRing * uSizzleHeat * 0.16 * szOilWall;
        `).replace("#include <roughnessmap_fragment>","float roughnessFactor = szOilRough;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = szOilPerturbNormal(-vViewPosition, normal, szOilBumpH, faceDirection);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += szOilEmissive;`)};const t=new wn({uniforms:{uTime:i.uTime,uOilCenter:i.uOilCenter,uOilRadius:i.uOilRadius,uOilFlow:i.uOilFlow,uSizzleHeat:i.uSizzleHeat,uOpacity:i.uOpacity,uFoodContacts:i.uFoodContacts,uContactCount:i.uContactCount},vertexShader:`
      varying vec2 vPanXZ;
      void main() {
        vPanXZ = vec2(position.x, -position.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${uo}
      void main() {
        float rNorm;
        float wallMask;
        float sizzleRing;
        float rippleWave;
        szEvalOilField(vPanXZ, rNorm, wallMask, sizzleRing, rippleWave);

        float outerMask = (1.0 - smoothstep(0.92, 0.96, rNorm)) * wallMask;
        float haloAlpha = smoothstep(0.28, 0.65, sizzleRing) * wallMask * 0.72;
        float alpha = max(outerMask * 0.92, haloAlpha) * uOpacity;
        if (alpha < 0.02) discard;

        vec3 inkCol = szOilSrgbToLinear(vec3(92.0, 50.0, 14.0) / 255.0);
        vec3 outerGold = szOilSrgbToLinear(vec3(247.0, 190.0, 58.0) / 255.0);
        vec3 innerGold = szOilSrgbToLinear(vec3(232.0, 152.0, 32.0) / 255.0);
        vec3 creamShine = szOilSrgbToLinear(vec3(1.0, 0.99, 0.95));

        vec3 col = rNorm < 0.72 + rippleWave * 0.06 ? innerGold : outerGold;

        // Animated comic crescent highlight arc on upper-left of pool
        vec2 rel = (vPanXZ - uOilCenter) / max(0.08, uOilRadius);
        float ang = atan(rel.y, rel.x);
        float arcBand = step(0.58, rNorm) * step(rNorm, 0.72);
        float arcAngle = step(-2.7 + sin(uTime * 1.4) * 0.12, ang) * step(ang, -1.55 + sin(uTime * 1.4) * 0.12);
        if (arcBand * arcAngle > 0.5 && outerMask > 0.5) {
          col = creamShine;
        }

        // Graphic sizzle ring glow around grounded food
        if (sizzleRing > 0.32) {
          col = mix(col, creamShine, smoothstep(0.32, 0.82, sizzleRing) * 0.75);
        }

        // Crisp dark comic meniscus outline
        if (rNorm > 0.87 && outerMask > 0.1) {
          col = inkCol;
        }

        gl_FragColor = vec4(col, alpha);
        #include <colorspace_fragment>
      }
    `,transparent:!0,depthWrite:!1,toneMapped:!1}),n=new wn({uniforms:{uTime:i.uTime,uOilCenter:i.uOilCenter,uOilRadius:i.uOilRadius,uOilFlow:i.uOilFlow,uSizzleHeat:i.uSizzleHeat,uOpacity:i.uOpacity,uFoodContacts:i.uFoodContacts,uContactCount:i.uContactCount},vertexShader:`
      varying vec2 vPanXZ;
      void main() {
        vPanXZ = vec2(position.x, -position.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${uo}
      void main() {
        float gridScale = 44.0;
        vec2 cell = floor(vPanXZ * gridScale);
        vec2 qPos = (cell + 0.5) / gridScale;

        float rNorm;
        float wallMask;
        float sizzleRing;
        float rippleWave;
        szEvalOilField(qPos, rNorm, wallMask, sizzleRing, rippleWave);

        if ((rNorm > 0.92 && sizzleRing < 0.35) || wallMask < 0.2) discard;

        vec3 edgeAmber = szOilSrgbToLinear(vec3(180.0, 108.0, 24.0) / 255.0);
        vec3 midAmber = szOilSrgbToLinear(vec3(234.0, 160.0, 38.0) / 255.0);
        vec3 brightAmber = szOilSrgbToLinear(vec3(248.0, 192.0, 56.0) / 255.0);
        vec3 pixelWhite = szOilSrgbToLinear(vec3(1.0, 0.985, 0.88));

        float checker = mod(cell.x + cell.y, 2.0);
        vec3 col = (rNorm < 0.56 && checker < 0.5) ? brightAmber : midAmber;

        vec2 rel = (qPos - uOilCenter) / max(0.08, uOilRadius);
        float ang = atan(rel.y, rel.x);
        if (rNorm > 0.62 && rNorm < 0.75 && ang > -2.65 && ang < -1.45) {
          col = pixelWhite;
        } else if (rNorm > 0.82 && sizzleRing < 0.35) {
          col = edgeAmber;
        }

        if (sizzleRing > 0.35) {
          col = sizzleRing > 0.65 ? pixelWhite : brightAmber;
        }

        gl_FragColor = vec4(col, 0.92 * uOpacity);
        #include <colorspace_fragment>
      }
    `,transparent:!0,depthWrite:!1,toneMapped:!1});return{pbr:e,cel:t,pixel:n,uniforms:i}}function Hn(i,e,t){return i<e?e:i>t?t:i}function Lh(i){const e=i.length,t=new Uint8Array(e*4);for(let s=0;s<e;s+=1){const r=Hn(Math.round(i[s]),0,255);t[s*4]=r,t[s*4+1]=r,t[s*4+2]=r,t[s*4+3]=255}const n=new ua(t,e,1,Zt);return n.minFilter=it,n.magFilter=it,n.generateMipmaps=!1,n.colorSpace=pn,n.needsUpdate=!0,n}function fo(i,e){const t=i.getAttribute("position"),n=i.getAttribute("normal");let s=null,r=n;r||(s=i.clone(),s.computeVertexNormals(),r=s.getAttribute("normal"));const a=new Map,o=t.count,l=new Array(o);for(let u=0;u<o;u+=1){const d=t.getX(u),f=t.getY(u),g=t.getZ(u),v=`${Math.round(d*2e3)},${Math.round(f*2e3)},${Math.round(g*2e3)}`;l[u]=v;const m=r.getX(u),p=r.getY(u),S=r.getZ(u),y=a.get(v);y?(y[0]+=m,y[1]+=p,y[2]+=S):a.set(v,[m,p,S])}const c=new Float32Array(o*3);for(let u=0;u<o;u+=1){const d=a.get(l[u]),f=Math.hypot(d[0],d[1],d[2])||1;c[u*3]=t.getX(u)+d[0]/f*e,c[u*3+1]=t.getY(u)+d[1]/f*e,c[u*3+2]=t.getZ(u)+d[2]/f*e}const h=new jt;return h.setAttribute("position",new Kt(c,3)),i.index&&h.setIndex(i.index.clone()),s&&s.dispose(),h}function Y2(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d"),n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d");t.fillStyle="#ECE6DA",t.fillRect(0,0,256,256),s.fillStyle="#808080",s.fillRect(0,0,256,256);for(let l=0;l<256;l+=3){const c=l%6===0;t.fillStyle=c?"rgba(126, 110, 90, 0.07)":"rgba(255, 252, 245, 0.2)",t.fillRect(0,l,256,1),s.fillStyle=c?"#6e6e6e":"#969696",s.fillRect(0,l,256,1)}for(let l=0;l<256;l+=3){const c=l%6===0;t.fillStyle=c?"rgba(122, 106, 86, 0.06)":"rgba(255, 250, 240, 0.16)",t.fillRect(l,0,1,256),s.fillStyle=c?"#707070":"#909090",s.fillRect(l,0,1,256)}let r=4219;for(let l=0;l<820;l+=1){r=r*16807%2147483647;const c=r%256;r=r*16807%2147483647;const h=r%256;t.fillStyle=l%2===0?"rgba(105, 90, 72, 0.08)":"rgba(255, 255, 255, 0.12)",t.fillRect(c,h,2,1)}const a=new It(e);a.wrapS=Bt,a.wrapT=Bt,a.repeat.set(9,9),a.colorSpace=mt;const o=new It(n);return o.wrapS=Bt,o.wrapT=Bt,o.repeat.set(9,9),{map:a,bumpMap:o}}function $2(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.fillStyle="#F6F0E1",t.fillRect(0,0,256,256),t.fillStyle="rgba(218, 194, 158, 0.34)",t.fillRect(0,0,256,64),t.fillRect(0,128,256,64),t.fillRect(0,0,64,256),t.fillRect(128,0,64,256),t.strokeStyle="rgba(92, 74, 58, 0.24)",t.lineWidth=1.6;for(const r of[0,64,128,192]){t.beginPath();for(let a=0;a<=256;a+=16){const o=Math.sin(a*.08+r)*1.1;a===0?t.moveTo(a,r+o):t.lineTo(a,r+o)}t.stroke(),t.beginPath();for(let a=0;a<=256;a+=16){const o=Math.cos(a*.08+r)*1.1;a===0?t.moveTo(r+o,a):t.lineTo(r+o,a)}t.stroke()}let n=31337;t.fillStyle="rgba(84, 68, 52, 0.08)";for(let r=0;r<420;r+=1){n=n*16807%2147483647;const a=n%256;n=n*16807%2147483647;const o=n%256;t.fillRect(a,o,2,2)}const s=new It(e);return s.wrapS=Bt,s.wrapT=Bt,s.repeat.set(8,8),s.colorSpace=mt,s}function Z2(){const e=document.createElement("canvas");e.width=32,e.height=32;const t=e.getContext("2d"),n=16;for(let r=0;r<2;r+=1)for(let a=0;a<2;a+=1){const o=(a+r)%2===0;t.fillStyle=o?"#EFE4CF":"#DFCFAF",t.fillRect(a*n,r*n,n,n),t.fillStyle=o?"#F8F0DF":"#E9DCBE",t.fillRect(a*n,r*n,n,1),t.fillRect(a*n,r*n,1,n),t.fillStyle=o?"#D6C6A6":"#C8B592",t.fillRect(a*n,r*n+n-1,n,1),t.fillRect(a*n+n-1,r*n,1,n)}const s=new It(e);return s.wrapS=Bt,s.wrapT=Bt,s.repeat.set(14,14),s.minFilter=it,s.magFilter=it,s.generateMipmaps=!1,s.colorSpace=mt,s}function K2(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d"),n=t.createImageData(256,256),s=document.createElement("canvas");s.width=256,s.height=256;const r=s.getContext("2d"),a=r.createImageData(256,256);let o=9001;for(let L=0;L<256;L+=1)for(let M=0;M<256;M+=1){o=o*16807%2147483647;const _=o%255/255,A=Math.sin(M*.22+Math.cos(L*.17)*2.1)*.5+Math.cos(L*.24-Math.sin(M*.19)*1.9)*.5,I=_<.08?-.35:0,k=Hn(Math.round((.52+(_-.5)*.62+A*.14+I)*255),10,250),R=Hn(Math.round((.54+(1-_)*.24-A*.06)*255),85,225),N=(L*256+M)*4;n.data[N]=k,n.data[N+1]=k,n.data[N+2]=k,n.data[N+3]=255,a.data[N]=R,a.data[N+1]=R,a.data[N+2]=R,a.data[N+3]=255}t.putImageData(n,0,0),r.putImageData(a,0,0);const l=new It(e);l.wrapS=Bt,l.wrapT=Bt,l.repeat.set(7,7);const c=new It(s);c.wrapS=Bt,c.wrapT=Bt,c.repeat.set(7,7);const h=256,u=document.createElement("canvas");u.width=h,u.height=h;const d=u.getContext("2d"),f=d.createImageData(h,h),g=document.createElement("canvas");g.width=h,g.height=h;const v=g.getContext("2d"),m=v.createImageData(h,h),p=document.createElement("canvas");p.width=h,p.height=h;const S=p.getContext("2d"),y=S.createImageData(h,h);let x=17731;for(let L=0;L<h;L+=1){const M=L/(h-1)*2-1;for(let _=0;_<h;_+=1){const A=_/(h-1)*2-1,I=Math.hypot(A,M),k=Math.atan2(M,A);x=x*16807%2147483647;const R=x%255/255,N=Math.sin(I*110)*.5+.5,U=Math.sin(A*5.2+Math.cos(M*4.4))*.5+.5,W=Hn(1-I*.88,0,1),z=18+R*9+N*3+(1-W)*8,Z=3,K=(L*h+_)*4;f.data[K]=Hn(Math.round(z+W*2),14,46),f.data[K+1]=Hn(Math.round(z+1),15,48),f.data[K+2]=Hn(Math.round(z+Z),18,54),f.data[K+3]=255;const se=Hn(.26+(1-W)*.3+(R-.5)*.16-U*.06,.18,.8),pe=Math.round(se*255);m.data[K]=pe,m.data[K+1]=pe,m.data[K+2]=pe,m.data[K+3]=255;const me=Hn(.5+(R-.5)*.44+(N-.5)*.14+Math.sin(k*14+I*18)*.04,.08,.92),q=Math.round(me*255);y.data[K]=q,y.data[K+1]=q,y.data[K+2]=q,y.data[K+3]=255}}d.putImageData(f,0,0),v.putImageData(m,0,0),S.putImageData(y,0,0);const E=new It(u);E.colorSpace=mt;const b=new It(g),T=new It(p);return{bumpMap:l,roughnessMap:c,floorMap:E,floorRoughnessMap:b,floorBumpMap:T}}function j2(){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d"),n=t.createImageData(64,64);let s=6021;for(let a=0;a<4096;a+=1){s=s*16807%2147483647;const o=s%100,l=o<18?30:o>84?58:42,c=a*4;n.data[c]=l,n.data[c+1]=l+2,n.data[c+2]=l+7,n.data[c+3]=255}t.putImageData(n,0,0);const r=new It(e);return r.wrapS=Bt,r.wrapT=Bt,r.repeat.set(3,3),r.minFilter=it,r.magFilter=it,r.generateMipmaps=!1,r.colorSpace=mt,r}function ss(i,e,t){const s=document.createElement("canvas");s.width=128,s.height=128;const r=s.getContext("2d"),a=r.createRadialGradient(128/2,128/2,2,128/2,128/2,128/2);a.addColorStop(0,i),a.addColorStop(.5,e),a.addColorStop(1,t),r.fillStyle=a,r.fillRect(0,0,128,128);const o=new It(s);return o.colorSpace=mt,o}function J2(){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d"),n=64/2,s=t.createRadialGradient(n-4,n-4,2,n,n,n-4);s.addColorStop(0,"rgba(255, 252, 232, 0.92)"),s.addColorStop(.45,"rgba(255, 224, 134, 0.52)"),s.addColorStop(.82,"rgba(242, 184, 75, 0.85)"),s.addColorStop(1,"rgba(242, 184, 75, 0.0)"),t.fillStyle=s,t.beginPath(),t.arc(n,n,n-3,0,Math.PI*2),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.96)",t.beginPath(),t.arc(n-7,n-7,5,0,Math.PI*2),t.fill();const r=new It(e);return r.colorSpace=mt,r}function Dh(i,e,t){const s=document.createElement("canvas");s.width=128,s.height=128;const r=s.getContext("2d"),a=[[64,58,30],[42,68,22],[86,68,22],[54,78,22],[76,78,20]];r.fillStyle=t;for(const[l,c,h]of a)r.beginPath(),r.arc(l,c,h+5,0,Math.PI*2),r.fill();r.fillStyle=i;for(const[l,c,h]of a)r.beginPath(),r.arc(l,c,h,0,Math.PI*2),r.fill();r.fillStyle=e,r.beginPath(),r.arc(64,80,26,.1*Math.PI,.9*Math.PI),r.fill();const o=new It(s);return o.colorSpace=mt,o}function Q2(){const e=document.createElement("canvas");e.width=96,e.height=96;const t=e.getContext("2d"),n=96/2,s=(a,o)=>{t.beginPath();for(let l=0;l<8;l+=1){const c=l/8*Math.PI*2-Math.PI/2,h=l%2===0?a:o,u=n+Math.cos(c)*h,d=n+Math.sin(c)*h;l===0?t.moveTo(u,d):t.lineTo(u,d)}t.closePath()};s(42,16),t.fillStyle="#1C1917",t.fill(),s(34,12),t.fillStyle="#FFCE47",t.fill(),s(19,7),t.fillStyle="#FFFDF2",t.fill();const r=new It(e);return r.colorSpace=mt,r}function Hr(i,e,t){const s=document.createElement("canvas");s.width=8,s.height=8;const r=s.getContext("2d");t==="square"?(r.fillStyle=e,r.fillRect(1,1,6,6),r.fillStyle=i,r.fillRect(2,2,4,4)):(r.fillStyle=e,r.fillRect(2,1,4,6),r.fillRect(1,2,6,4),r.fillStyle=i,r.fillRect(2,2,4,4));const a=new It(s);return a.minFilter=it,a.magFilter=it,a.generateMipmaps=!1,a.colorSpace=mt,a}function ex(i,e,t){return new wn({uniforms:{tDiffuse:{value:i},uResolution:{value:new ne(e,t)},uColorSteps:{value:22},uDitherStrength:{value:.62}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform vec2 uResolution;
      uniform float uColorSteps;
      uniform float uDitherStrength;
      varying vec2 vUv;

      float bayer4(vec2 p) {
        vec2 m = mod(floor(p), 4.0);
        int x = int(m.x);
        int y = int(m.y);
        int idx = y * 4 + x;
        if (idx == 0) return 0.0 / 16.0;
        if (idx == 1) return 8.0 / 16.0;
        if (idx == 2) return 2.0 / 16.0;
        if (idx == 3) return 10.0 / 16.0;
        if (idx == 4) return 12.0 / 16.0;
        if (idx == 5) return 4.0 / 16.0;
        if (idx == 6) return 14.0 / 16.0;
        if (idx == 7) return 6.0 / 16.0;
        if (idx == 8) return 3.0 / 16.0;
        if (idx == 9) return 11.0 / 16.0;
        if (idx == 10) return 1.0 / 16.0;
        if (idx == 11) return 9.0 / 16.0;
        if (idx == 12) return 15.0 / 16.0;
        if (idx == 13) return 7.0 / 16.0;
        if (idx == 14) return 13.0 / 16.0;
        return 5.0 / 16.0;
      }

      void main() {
        vec2 pixelCoord = floor(vUv * uResolution);
        vec2 snappedUv = (pixelCoord + 0.5) / uResolution;
        vec4 texel = texture2D(tDiffuse, snappedUv);

        // Linear -> sRGB conversion (renderTarget stores linear values).
        vec3 srgb = pow(max(texel.rgb, vec3(0.0)), vec3(1.0 / 2.2));

        // Subtle ordered 4x4 Bayer dither + crisp retro palette quantization.
        float dither = (bayer4(pixelCoord) - 0.5) * (uDitherStrength / uColorSteps);
        vec3 quant = floor(clamp(srgb + dither, 0.0, 1.0) * uColorSteps + 0.5) / uColorSteps;

        gl_FragColor = vec4(quant, 1.0);
      }
    `,depthTest:!1,depthWrite:!1,toneMapped:!1})}function ot(i,e,t){return i<e?e:i>t?t:i}function Ih(i,e){if(!i)return e;const t=Number.parseFloat(i.trim());return Number.isFinite(t)&&t>=0?t:e}function sa(i,e,t){const n=Math.min(t,i*.9,e*.9),s=new Ms;return s.moveTo(-i+n,-e),s.lineTo(i-n,-e),s.quadraticCurveTo(i,-e,i,-e+n),s.lineTo(i,e-n),s.quadraticCurveTo(i,e,i-n,e),s.lineTo(-i+n,e),s.quadraticCurveTo(-i,e,-i,e-n),s.lineTo(-i,-e+n),s.quadraticCurveTo(-i,-e,-i+n,-e),s}function tx(i,e,t){if(i==="phone")return sa(e,t,e*.28);if(i==="tv")return sa(e,t,Math.min(e,t)*.22);if(i==="mini-pan"){const s=new Ms;return s.absarc(0,0,e,0,Math.PI*2,!1),s}if(i==="photo")return sa(e,t,Math.min(e,t)*.18);const n=new Ms;return i==="steak"?(n.moveTo(-e*.84,-t*.14),n.bezierCurveTo(-e*.96,t*.56,-e*.42,t*.98,e*.16,t*.86),n.bezierCurveTo(e*.78,t*.74,e*1.02,t*.22,e*.84,-t*.34),n.bezierCurveTo(e*.66,-t*.86,e*.08,-t*.78,-e*.22,-t*.68),n.bezierCurveTo(-e*.58,-t*.82,-e*.92,-t*.54,-e*.84,-t*.14)):(n.moveTo(-e*1.04,-t*.42),n.bezierCurveTo(-e*.9,t*.68,-e*.36,t*1.16,0,t*1.12),n.bezierCurveTo(e*.36,t*1.16,e*.9,t*.68,e*1.04,-t*.42),n.bezierCurveTo(e*.78,-t*.88,e*.38,-t*.48,0,-t*.44),n.bezierCurveTo(-e*.38,-t*.48,-e*.78,-t*.88,-e*1.04,-t*.42)),n}function nx(i){const e=tx(i.kind,i.halfW,i.halfH),t=i.kind==="phone"?.0085:i.kind==="tv"?.02:i.kind==="mini-pan"?.012:Math.min(i.thickness*.3,.024),n=Math.max(.008,i.thickness-t*2),s=new us(e,{depth:n,bevelEnabled:!0,bevelThickness:t,bevelSize:t*(i.kind==="phone"?.65:.95),bevelSegments:i.kind==="phone"?2:3,curveSegments:i.kind==="gyoza"?32:i.kind==="mini-pan"?40:24});s.translate(0,0,-n*.5),s.rotateX(-Math.PI/2);const r=s.index!==null,a=r?s.toNonIndexed():s;if(r&&s.dispose(),i.kind==="gyoza"){const S=a.getAttribute("position");a.computeBoundingBox();const y=a.boundingBox,x=Math.max(.001,y.max.x-y.min.x),E=Math.max(.001,y.max.z-y.min.z),b=y.min.y,T=y.max.y,L=Math.max(.001,T-b);for(let M=0;M<S.count;M+=1){const _=S.getX(M),A=S.getY(M),I=S.getZ(M),k=ot((A-b)/L,0,1);if(k>.28){const R=ot((_-y.min.x)/x,0,1),N=ot((I-y.min.z)/E,0,1),U=Math.sin(R*Math.PI),W=Math.sin(ot(N,0,1)*Math.PI)*U,z=ot(1-Math.abs(N-.24)/.28,0,1)*U,Z=Math.sin((R-.5)*7*Math.PI),K=(.018+Z*.0085)*z,se=ot((k-.28)/.72,0,1),pe=A+(W*.038+K)*se;S.setY(M,pe),z>.1&&S.setZ(M,I+Z*.0045*z*se)}}S.needsUpdate=!0}a.computeVertexNormals();const o=a.getAttribute("position"),l=a.getAttribute("normal"),c=o.count/3;a.computeBoundingBox();const h=a.boundingBox,u=Math.max(.001,h.max.x-h.min.x),d=Math.max(.001,h.max.z-h.min.z),f=[[],[],[]];for(let S=0;S<c;S+=1){const y=S*3,x=(l.getY(y)+l.getY(y+1)+l.getY(y+2))/3;x<-.52?f[0].push(S):x>.42?f[1].push(S):f[2].push(S)}const g=new Float32Array(o.count*3),v=new Float32Array(o.count*3),m=new Float32Array(o.count*2);let p=0;a.clearGroups();for(let S=0;S<3;S+=1){const y=f[S],x=p;for(let E=0;E<y.length;E+=1){const b=y[E];for(let T=0;T<3;T+=1){const L=b*3+T,M=o.getX(L),_=o.getY(L),A=o.getZ(L);g[p*3]=M,g[p*3+1]=_,g[p*3+2]=A,v[p*3]=l.getX(L),v[p*3+1]=l.getY(L),v[p*3+2]=l.getZ(L);const I=(M-h.min.x)/u,k=(A-h.min.z)/d,R=S===0?1-I:I,N=1-k;m[p*2]=ot(R,0,1),m[p*2+1]=ot(N,0,1),p+=1}}y.length>0&&a.addGroup(x,y.length*3,S)}return a.setAttribute("position",new Kt(g,3)),a.setAttribute("normal",new Kt(v,3)),a.setAttribute("uv",new Kt(m,2)),a}function Vr(i,e){const t=e==="cel"?1.1:1,n=i==="steak"?new Ce(12078148):i==="gyoza"?new Ce(15919314):i==="phone"?new Ce(10266272):i==="tv"?new Ce(12956562):i==="photo"?new Ce(15255690):new Ce(2632755);return t!==1&&n.multiplyScalar(t),n}function ix(i,e){if(e==="cel")switch(i){case"steak":return new Ce(10112286);case"gyoza":return new Ce(14192180);case"phone":return new Ce(12877872);case"tv":return new Ce(13139500);case"mini-pan":return new Ce(12086820);case"photo":return new Ce(13666864)}switch(i){case"steak":return new Ce(7223834);case"gyoza":return new Ce(12944696);case"phone":return new Ce(10906152);case"tv":return new Ce(10905636);case"mini-pan":return new Ce(10246687);case"photo":return new Ce(10246687)}}function kh(i){switch(i){case"phone":return[160,288];case"tv":return[192,160];case"mini-pan":return[160,160];case"photo":return[192,192];case"gyoza":return[160,108];default:return[128,84]}}function sx(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=128*.5,s=128*.52;t.fillStyle="#FFFFFF",t.beginPath();for(let o=0;o<=48;o+=1){const l=o/48*Math.PI*2,c=.92+.08*Math.sin(l*7)+.05*Math.cos(l*11),h=128*.45*c,u=128*.36*c,d=n+Math.cos(l)*h,f=s+Math.sin(l)*u;o===0?t.moveTo(d,f):t.lineTo(d,f)}t.closePath(),t.fill(),t.globalCompositeOperation="destination-out";let r=8841;for(let o=0;o<42;o+=1){r=r*16807%2147483647;const l=r%1e3/1e3*Math.PI*2;r=r*16807%2147483647;const c=.56+r%1e3/1e3*.34;r=r*16807%2147483647;const h=2.2+r%100/100*4.5,u=n+Math.cos(l)*128*.42*c,d=s+Math.sin(l)*128*.33*c;t.beginPath(),t.arc(u,d,h,0,Math.PI*2),t.fill()}t.globalCompositeOperation="source-over";const a=new It(e);return a.colorSpace=mt,a}function rx(i,e){const t=new Zn(i*2.42,e*2.34);return t.rotateX(-Math.PI/2),t}class ax{container;renderer;scene;camera;envTex;hemiLight;sunKey;rimWarm;oilSpecLight;celGradientMap;pixelGradientMap;celOutlineMat;celFoodOutlineMat;panGroup;handleGroup;panFloorGlowMat;burnerGlowMat;oilMesh;oilStyleMats;plateGroup;resizeObserver=null;styledBindings=[];celOutlines=[];ownedTextures=[];ownedMaterials=[];ownedGeometries=[];foodGroup;foodVisuals=new Map;currentPresetKey="";particles=[];particleCursor=0;particleEmitAccum=0;bubbleEmitAccum=0;particleTexByStyle;foodShadowTex;gyozaSkirtTex;pixelTarget;pixelBlitScene;pixelBlitCamera;pixelBlitMat;pixelBufW=320;pixelBufH=240;artStyle;plateBlend=0;particleSeed=777;baseCamPos=new F;baseCamLookAt=new F;lastImpulseTick=-1;hitstopRemain=0;hitstopSquashBoost=0;camRecoilY=0;camRecoilVy=0;camRecoilX=0;camRecoilVx=0;panLaunchBoost=0;tmpWorldPos=new F;tmpCharColor=new Ce(2300953);tmpVecA=new F;tmpVecB=new F;tmpVecC=new F;tmpPanCenter=new F;constructor(e,t="pbr"){this.container=e,this.artStyle=t,this.renderer=new b2({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=vu,this.renderer.toneMapping=Uo,this.renderer.toneMappingExposure=1.08,this.renderer.outputColorSpace=mt,this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.renderer.domElement.style.touchAction="none",this.container.appendChild(this.renderer.domElement),this.scene=new ml,this.scene.background=new Ce("#ECE6DA");const n=new yl(this.renderer);this.envTex=n.fromScene(new T2,.04).texture,this.scene.environment=this.envTex,this.scene.environmentIntensity=.65,n.dispose(),this.camera=new on(34,1,.1,30),this.celGradientMap=this.trackTex(Lh([84,186,255])),this.pixelGradientMap=this.trackTex(Lh([72,138,204,255])),this.celOutlineMat=this.trackMat(new li({color:1841431,side:Ut})),this.celFoodOutlineMat=this.trackMat(new li({color:1841431,side:Ut})),this.hemiLight=new B0(16775920,10192752,.92),this.scene.add(this.hemiLight),this.sunKey=new th(16774110,2.05),this.sunKey.position.set(2.8,5.8,2.4),this.sunKey.castShadow=!0,this.sunKey.shadow.mapSize.set(1024,1024),this.sunKey.shadow.camera.near=1,this.sunKey.shadow.camera.far=14,this.sunKey.shadow.camera.left=-3,this.sunKey.shadow.camera.right=3,this.sunKey.shadow.camera.top=3,this.sunKey.shadow.camera.bottom=-3,this.sunKey.shadow.bias=-8e-4,this.scene.add(this.sunKey),this.rimWarm=new th(16763798,.72),this.rimWarm.position.set(-2.6,2.6,-2),this.scene.add(this.rimWarm),this.oilSpecLight=new Ju(16774364,1.55,8),this.oilSpecLight.position.set(1.15,2.6,1.05),this.scene.add(this.oilSpecLight);const s=Y2();this.trackTex(s.map),this.trackTex(s.bumpMap);const r=this.trackTex($2()),a=this.trackTex(Z2()),o=this.trackGeo(new Zn(20,20)),l={pbr:this.trackMat(new fn({map:s.map,bumpMap:s.bumpMap,bumpScale:.008,roughness:.9,metalness:0})),cel:this.trackMat(new At({map:r,gradientMap:this.celGradientMap})),pixel:this.trackMat(new At({map:a,gradientMap:this.pixelGradientMap}))},c=new He(o,l[this.artStyle]);c.rotation.x=-Math.PI/2,c.position.y=-.46,c.receiveShadow=!0,this.scene.add(c),this.styledBindings.push({mesh:c,materials:l});const h=new En;h.position.y=-.446;const u={pbr:this.trackMat(new fn({color:2369324,roughness:.78,metalness:.38})),cel:this.trackMat(new At({color:3488066,gradientMap:this.celGradientMap})),pixel:this.trackMat(new At({color:3290688,gradientMap:this.pixelGradientMap}))},d=this.trackGeo(new Wn(.86,.022,10,48)),f=new He(d,u[this.artStyle]);f.rotation.x=Math.PI/2,h.add(f),this.styledBindings.push({mesh:f,materials:u});const g=this.trackGeo(new Wn(.46,.018,10,36)),v=new He(g,u[this.artStyle]);v.rotation.x=Math.PI/2,h.add(v),this.styledBindings.push({mesh:v,materials:u});const m=this.trackGeo(new Jn(.026,.02,.88));for(let ie=0;ie<6;ie+=1){const de=new He(m,u[this.artStyle]);de.rotation.y=ie/6*Math.PI,h.add(de),this.styledBindings.push({mesh:de,materials:u})}const p=this.trackTex(ss("rgba(232, 83, 42, 0.76)","rgba(232, 118, 42, 0.30)","rgba(232, 83, 42, 0.0)"));this.burnerGlowMat=this.trackMat(new li({map:p,transparent:!0,depthWrite:!1,blending:aa,opacity:.6}));const S=new He(this.trackGeo(new Zn(2.15,2.15)),this.burnerGlowMat);S.rotation.x=-Math.PI/2,S.position.y=.005,h.add(S),this.scene.add(h),this.panGroup=new En,this.scene.add(this.panGroup);const y=K2();this.trackTex(y.bumpMap),this.trackTex(y.roughnessMap),this.trackTex(y.floorMap),this.trackTex(y.floorRoughnessMap),this.trackTex(y.floorBumpMap);const x=this.trackTex(j2()),E={pbr:this.trackMat(new fn({color:2106152,roughness:.88,roughnessMap:y.roughnessMap,metalness:.44,bumpMap:y.bumpMap,bumpScale:.022,envMapIntensity:.85})),cel:this.trackMat(new At({color:3488322,gradientMap:this.celGradientMap})),pixel:this.trackMat(new At({map:x,color:12765394,gradientMap:this.pixelGradientMap}))},b={pbr:this.trackMat(new fn({color:3093563,roughness:.68,roughnessMap:y.roughnessMap,metalness:.56,bumpMap:y.bumpMap,bumpScale:.015,envMapIntensity:1.05})),cel:this.trackMat(new At({color:4936028,gradientMap:this.celGradientMap})),pixel:this.trackMat(new At({map:x,color:14476012,gradientMap:this.pixelGradientMap}))},T={pbr:this.trackMat(new fn({map:y.floorMap,roughness:.92,roughnessMap:y.floorRoughnessMap,metalness:.36,bumpMap:y.floorBumpMap,bumpScale:.018,envMapIntensity:1.15})),cel:this.trackMat(new At({color:2961720,gradientMap:this.celGradientMap})),pixel:this.trackMat(new At({map:x,color:11449534,gradientMap:this.pixelGradientMap}))},L=[new ne(0,-.055),new ne(.94,-.055),new ne(1.06,.02),new ne(1.13,Mn+.015),new ne(1.095,Mn+.03),new ne(1.045,Mn+.015),new ne(1.005,.06),new ne(.955,0),new ne(0,0)],M=this.trackGeo(new Xs(L,72)),_=new He(M,E[this.artStyle]);_.castShadow=!0,_.receiveShadow=!0,this.panGroup.add(_),this.styledBindings.push({mesh:_,materials:E}),this.addCelOutline(_,M,.022);const A=this.trackGeo(new qs(.955,64)),I=new He(A,T[this.artStyle]);I.rotation.x=-Math.PI/2,I.position.y=.002,I.receiveShadow=!0,this.panGroup.add(I),this.styledBindings.push({mesh:I,materials:T});const k=this.trackGeo(new Wn(1.09,.022,12,72)),R=new He(k,b[this.artStyle]);R.rotation.x=Math.PI/2,R.position.y=Mn+.014,this.panGroup.add(R),this.styledBindings.push({mesh:R,materials:b}),this.addCelOutline(R,k,.016),this.handleGroup=new En;const N=this.handleGroup;N.rotation.y=-Math.PI*.27;const U=new Ms;U.moveTo(0,-.075),U.lineTo(.84,-.058),U.quadraticCurveTo(.98,0,.84,.058),U.lineTo(0,.075),U.closePath();const W=new da;W.absellipse(.76,0,.075,.028,0,Math.PI*2,!1,0),U.holes.push(W);const z=this.trackGeo(new us(U,{depth:.036,bevelEnabled:!0,bevelThickness:.012,bevelSize:.01,bevelSegments:2}));z.rotateX(-Math.PI/2);const Z=new He(z,b[this.artStyle]);Z.position.set(1.05,Mn-.01,0),Z.rotation.z=.14,Z.castShadow=!0,N.add(Z),this.styledBindings.push({mesh:Z,materials:b}),this.addCelOutline(Z,z,.018);const K=this.trackGeo(new Wn(.11,.024,10,24,Math.PI)),se=new He(K,b[this.artStyle]);se.rotation.x=Math.PI/2,se.rotation.z=Math.PI/2,se.position.set(-1.07,Mn-.01,0),se.castShadow=!0,N.add(se),this.styledBindings.push({mesh:se,materials:b}),this.addCelOutline(se,K,.016),this.panGroup.add(N);const pe=this.trackTex(ss("rgba(232, 83, 42, 0.30)","rgba(210, 96, 36, 0.10)","rgba(232, 83, 42, 0.0)"));this.panFloorGlowMat=this.trackMat(new li({map:pe,transparent:!0,depthWrite:!1,blending:aa,opacity:.45}));const me=new He(this.trackGeo(new qs($t*.92,48)),this.panFloorGlowMat);me.rotation.x=-Math.PI/2,me.position.y=.004,this.panGroup.add(me),this.oilStyleMats=q2(),this.trackMat(this.oilStyleMats.pbr),this.trackMat(this.oilStyleMats.cel),this.trackMat(this.oilStyleMats.pixel);const q={pbr:this.oilStyleMats.pbr,cel:this.oilStyleMats.cel,pixel:this.oilStyleMats.pixel};this.oilMesh=new He(this.trackGeo(new qs($t*.945,72)),q[this.artStyle]),this.oilMesh.rotation.x=-Math.PI/2,this.oilMesh.position.y=.008,this.panGroup.add(this.oilMesh),this.styledBindings.push({mesh:this.oilMesh,materials:q}),this.foodGroup=new En,this.panGroup.add(this.foodGroup),this.plateGroup=this.createCeramicPlate(),this.plateGroup.position.set(0,-.445,0),this.plateGroup.visible=!1,this.scene.add(this.plateGroup);const ee=this.trackTex(J2());this.particleTexByStyle={pbr:{steam:this.trackTex(ss("rgba(255, 251, 244, 0.56)","rgba(248, 242, 232, 0.22)","rgba(248, 242, 232, 0.0)")),smoke:this.trackTex(ss("rgba(34, 28, 25, 0.78)","rgba(48, 40, 36, 0.36)","rgba(34, 28, 25, 0.0)")),spark:this.trackTex(ss("rgba(255, 232, 148, 0.98)","rgba(244, 184, 72, 0.62)","rgba(242, 184, 75, 0.0)")),bubble:ee},cel:{steam:this.trackTex(Dh("#FFFDF8","#E9E1D2","#1C1917")),smoke:this.trackTex(Dh("#48403D","#292321","#141110")),spark:this.trackTex(Q2()),bubble:ee},pixel:{steam:this.trackTex(Hr("#FFFDF6","#DED5C6","puff")),smoke:this.trackTex(Hr("#3E3634","#1E1A18","puff")),spark:this.trackTex(Hr("#FFF2A6","#F29F28","square")),bubble:this.trackTex(Hr("#FFF8CC","#F2B84B","square"))}},this.foodShadowTex=this.trackTex(ss("rgba(14, 12, 10, 0.62)","rgba(14, 12, 10, 0.28)","rgba(14, 12, 10, 0.0)")),this.gyozaSkirtTex=this.trackTex(sx());for(let ie=0;ie<84;ie+=1){const de=this.trackMat(new Ou({map:this.particleTexByStyle[this.artStyle].steam,transparent:!0,opacity:0,depthWrite:!1})),Te=new e0(de);Te.visible=!1,this.scene.add(Te),this.particles.push({active:!1,kind:"steam",x:0,y:0,z:0,vx:0,vy:0,vz:0,age:0,life:1,scale0:.1,scale1:.4,sprite:Te,mat:de})}this.pixelTarget=this.createPixelRenderTarget(this.pixelBufW,this.pixelBufH),this.pixelBlitScene=new ml,this.pixelBlitCamera=new Vl(-1,1,1,-1,0,1),this.pixelBlitMat=this.trackMat(ex(this.pixelTarget.texture,this.pixelBufW,this.pixelBufH));const le=new He(this.trackGeo(new Zn(2,2)),this.pixelBlitMat);this.pixelBlitScene.add(le),this.applyArtStyle(this.artStyle),this.resize(),window.addEventListener("resize",this.resize),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>{this.resize()}),this.resizeObserver.observe(this.container))}getDomElement(){return this.renderer.domElement}getArtStyle(){return this.artStyle}setArtStyle(e){this.artStyle!==e&&(this.artStyle=e,this.applyArtStyle(e))}applyArtStyle(e){e==="pbr"?(this.scene.background=new Ce("#ECE6DA"),this.scene.environment=this.envTex,this.scene.environmentIntensity=.65,this.renderer.toneMapping=Uo,this.renderer.toneMappingExposure=1.08,this.hemiLight.intensity=.92,this.sunKey.intensity=2.05,this.rimWarm.intensity=.72,this.oilSpecLight.intensity=1.55,this.renderer.domElement.style.imageRendering="auto"):e==="cel"?(this.scene.background=new Ce("#F5EFE0"),this.scene.environment=null,this.scene.environmentIntensity=0,this.renderer.toneMapping=Pn,this.renderer.toneMappingExposure=1,this.hemiLight.intensity=.85,this.sunKey.intensity=1.85,this.rimWarm.intensity=.22,this.oilSpecLight.intensity=0,this.renderer.domElement.style.imageRendering="auto"):(this.scene.background=new Ce("#E8DEC8"),this.scene.environment=null,this.scene.environmentIntensity=0,this.renderer.toneMapping=Pn,this.renderer.toneMappingExposure=1,this.hemiLight.intensity=.82,this.sunKey.intensity=1.9,this.rimWarm.intensity=.35,this.oilSpecLight.intensity=0,this.renderer.domElement.style.imageRendering="pixelated");for(const r of this.styledBindings)r.mesh.material=r.materials[e];const t=e==="cel";for(const r of this.celOutlines)r.visible=t;const n=e==="pixel";for(const r of this.foodVisuals.values()){const a=r.styles[e];r.mesh.material=[a.matA,a.matB,a.matSide],r.outlineMesh.visible=t;for(const o of r.extraMeshes)o.mesh.material=o.mats[e],o.outline&&(o.outline.visible=t);r.gyozaSkirt&&(r.gyozaSkirt.mesh.material=r.gyozaSkirt.mats[e]),r.baseTexA.minFilter=n?it:bn,r.baseTexA.magFilter=n?it:Rt,r.baseTexA.generateMipmaps=!n,r.baseTexA.needsUpdate=!0,r.baseTexB.minFilter=n?it:bn,r.baseTexB.magFilter=n?it:Rt,r.baseTexB.generateMipmaps=!n,r.baseTexB.needsUpdate=!0}const s=this.particleTexByStyle[e];for(const r of this.particles)if(r.active){if(r.kind==="bubble"&&e==="cel"){r.active=!1,r.sprite.visible=!1;continue}r.mat.map=s[r.kind],r.mat.needsUpdate=!0}}resize=()=>{const e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight),n=e/t;this.renderer.setSize(e,t,!1),this.camera.aspect=n;const s=t>e?272:244,r=Math.max(180,Math.min(280,s)),a=Math.max(120,Math.round(r*n));if(a!==this.pixelBufW||r!==this.pixelBufH){this.pixelBufW=a,this.pixelBufH=r;const z=this.pixelTarget;this.pixelTarget=this.createPixelRenderTarget(a,r),this.pixelBlitMat.uniforms.tDiffuse.value=this.pixelTarget.texture,this.pixelBlitMat.uniforms.uResolution.value.set(a,r),z.dispose()}const o=typeof window<"u"?window.getComputedStyle(this.container):null,l=Ih(o?.getPropertyValue("--hud-top-h"),e<=780?96:68),c=Ih(o?.getPropertyValue("--hud-bottom-h"),e<=560?116:92),h=Math.max(t*.42,t-l-c),u=ot(h/t,.42,.96),d=ot((c-l)/t,-.35,.35),f=ot((1.45-n)/(1.45-.58),0,1),g=f*f*(3-2*f),v=Cs.lerp(-Math.PI*.18,-Math.PI*.35,g);this.handleGroup.rotation.y=v;const m=Cs.lerp(33,35.5,g),p=Cs.degToRad(Cs.lerp(58.5,62.5,g)),S=this.tmpVecA.set(0,Math.sin(p),Math.cos(p)).normalize(),y=this.tmpVecB.set(1,0,0),x=this.tmpVecC.crossVectors(S,y).normalize(),E=Math.tan(Cs.degToRad(m)*.5),b=E*u*.94,T=E*n*.94,L=this.tmpPanCenter.set(.06*(1-g),.1,.08),M=Math.cos(v),_=-Math.sin(v);let A=3.8;const I=(z,Z,K)=>{const se=z-L.x,pe=Z-L.y,me=K-L.z,q=se*y.x+pe*y.y+me*y.z,ee=se*x.x+pe*x.y+me*x.z,le=se*S.x+pe*S.y+me*S.z,ie=le+Math.abs(q)/Math.max(.05,T),de=le+Math.abs(ee)/Math.max(.05,b);ie>A&&(A=ie),de>A&&(A=de)},k=1.2;for(let z=0;z<16;z+=1){const Z=z/16*Math.PI*2,K=Math.cos(Z)*k,se=Math.sin(Z)*k;I(K,.06,se),I(K,.44,se)}for(const z of[1.45,2.04]){const Z=M*z,K=_*z;I(Z-_*.08,.48,K+M*.08),I(Z+_*.08,.48,K-M*.08)}I(-M*1.24,.42,-_*1.24),I(0,.92,0);const R=d*A*E,N=L.x-x.x*R,U=L.y-x.y*R,W=L.z-x.z*R;this.camera.fov=m,this.baseCamPos.set(N+S.x*A,U+S.y*A,W+S.z*A),this.baseCamLookAt.set(N,U,W),this.camera.position.copy(this.baseCamPos),this.camera.lookAt(this.baseCamLookAt),this.camera.updateProjectionMatrix()};refreshPhotoTextures(){for(const e of this.foodVisuals.values()){if(e.kind!=="photo")continue;const[t,n]=kh("photo"),s=Or("photo",e.seed,t,n,"A"),r=Or("photo",e.seed+77,t,n,"B");e.baseTexA.image=s.baseCanvas,e.baseTexA.needsUpdate=!0,e.baseTexB.image=r.baseCanvas,e.baseTexB.needsUpdate=!0}}syncAndRender(e,t){const n=`${e.presetId}:${e.bodies.map(b=>b.id).join(",")}`;n!==this.currentPresetKey&&(this.rebuildFoodVisuals(e),this.currentPresetKey=n);const s=e.phase==="plated"?1:0;this.plateBlend+=(s-this.plateBlend)*Math.min(1,t*6.5);const r=this.plateBlend>.01;if(this.plateGroup.visible=r,e.tick!==this.lastImpulseTick&&(this.lastImpulseTick=e.tick,e.phase==="cooking")){if(e.events.flipLaunched>0&&(this.panLaunchBoost=Math.max(this.panLaunchBoost,.035),this.camRecoilVy+=.14),e.events.landedImpact>.6){const b=ot((e.events.landedImpact-.5)/2.6,.25,1);this.hitstopRemain=Math.max(this.hitstopRemain,.033),this.hitstopSquashBoost=Math.max(this.hitstopSquashBoost,.22*b),this.camRecoilVy-=.42*b}if(e.events.rimImpact>.25){const b=ot(e.events.rimImpact,.25,1),T=Math.abs(e.events.sizzlePanX)>.08?Math.sign(e.events.sizzlePanX):Math.abs(e.tiltX)>.02?Math.sign(e.tiltX):1;this.camRecoilVx+=T*.26*b,this.camRecoilVy-=.1*b}}const a=Math.min(t,.05);this.hitstopRemain>0?this.hitstopRemain=Math.max(0,this.hitstopRemain-a):(this.hitstopSquashBoost*=Math.exp(-18*a),this.hitstopSquashBoost<.002&&(this.hitstopSquashBoost=0)),this.panLaunchBoost*=Math.exp(-16*a),this.panLaunchBoost<4e-4&&(this.panLaunchBoost=0);const o=28;this.camRecoilVy+=(-420*this.camRecoilY-o*this.camRecoilVy)*a,this.camRecoilY=ot(this.camRecoilY+this.camRecoilVy*a,-.022,.016),this.camRecoilVx+=(-420*this.camRecoilX-o*this.camRecoilVx)*a,this.camRecoilX=ot(this.camRecoilX+this.camRecoilVx*a,-.016,.016),Math.abs(this.camRecoilY)<1e-4&&Math.abs(this.camRecoilVy)<.001&&(this.camRecoilY=0,this.camRecoilVy=0),Math.abs(this.camRecoilX)<1e-4&&Math.abs(this.camRecoilVx)<.001&&(this.camRecoilX=0,this.camRecoilVx=0),this.camera.position.set(this.baseCamPos.x+this.camRecoilX,this.baseCamPos.y+this.camRecoilY,this.baseCamPos.z),this.camera.lookAt(this.baseCamLookAt.x+this.camRecoilX*.45,this.baseCamLookAt.y+this.camRecoilY*.45,this.baseCamLookAt.z);const l=.14,c=-this.plateBlend*3.1;this.panGroup.position.set(c+this.camRecoilX*.4,l+e.panKickZ*.28+this.panLaunchBoost,0),this.panGroup.rotation.set(e.tiltY*(1-this.plateBlend),0,-e.tiltX*(1-this.plateBlend)),r&&(this.plateGroup.position.set((1-this.plateBlend)*2.6,-.445,0),this.plateGroup.scale.setScalar(.96+.12*this.plateBlend));const h=.92+Math.sin(e.time*9)*.08,u=ot((e.panHeat-.35)/1.05,0,1);this.burnerGlowMat.opacity=(.22+u*.62)*h*(1-this.plateBlend),this.panFloorGlowMat.opacity=(.14+u*.42)*h*(1-this.plateBlend);const d=e.oil.radius*1.08,f=Math.max(.05,$t-d*.9),g=Math.hypot(e.oil.x,e.oil.y),v=g>f?e.oil.x/g*f:e.oil.x,m=g>f?e.oil.y/g*f:e.oil.y,p=this.oilStyleMats.uniforms;p.uTime.value=e.time,p.uOilCenter.value.set(v,m),p.uOilRadius.value=d,p.uOilFlow.value.set(e.oil.vx,e.oil.vy),p.uSizzleHeat.value=ot(e.events.sizzleIntensity+u*.38,0,1.5),p.uOpacity.value=1-this.plateBlend;const S=p.uFoodContacts.value;let y=0;for(let b=0;b<e.bodies.length&&y<4;b+=1){const T=e.bodies[b];if(T.escaped)continue;const L=ot(1-T.z/.06,0,1);L<=.01||(S[y].set(T.x,T.y,T.radius,L),y+=1)}p.uContactCount.value=y;const x=this.artStyle,E=e.phase==="plated"?.36:.54;for(const b of e.bodies){const T=this.foodVisuals.get(b.id);if(!T)continue;const L=Gr(T.thermalA,b.faceA),M=Gr(T.thermalB,b.faceB),_=T.faceMatsA.uniforms;_.uTime.value=e.time,_.uOilSheen.value=E,_.uAmbientHeat.value=M.maxCook,_.uMaxCook.value=L.maxCook;const A=T.faceMatsB.uniforms;if(A.uTime.value=e.time,A.uOilSheen.value=E,A.uAmbientHeat.value=L.maxCook,A.uMaxCook.value=M.maxCook,L.changed||M.changed||e.tick<=2||e.phase==="plated"){const Ne=L.avgCook,X=ot((L.avgCook+M.avgCook)*.5,0,1.3),B=T.styles[x].matSide,D=Vr(b.kind,x),we=ix(b.kind,x);B.color.copy(D).lerp(we,ot(X/.95,0,1)),X>1.05&&B.color.lerp(this.tmpCharColor,ot((X-1.05)/.35,0,.85));for(const te of T.extraMeshes){if(!te.toastable)continue;const fe=te.mats[x],ae=x==="cel"?te.baseCelColor:x==="pixel"?te.basePixelColor:te.basePbrColor;ae&&(fe.color.copy(ae).lerp(we,ot((X-.15)/.85,0,.78)),X>1.05&&fe.color.lerp(this.tmpCharColor,ot((X-1.05)/.3,0,.85)))}if(T.gyozaSkirt){const te=T.gyozaSkirt.mats[x],fe=new Ce(16182486),ae=new Ce(14454058);te.color.copy(fe).lerp(ae,ot(Ne/.78,0,1)),Ne>1.04&&te.color.lerp(this.tmpCharColor,ot((Ne-1.04)/.28,0,.9)),te.opacity=ot(.32+Ne*.62,.32,.88)}}const I=b.thickness*.5,k=.562,R=b.kind==="mini-pan"?Math.max(0,Math.cos(b.flipAngle))*.048:0,N=b.escaped?0:ot(b.rimClimb,0,1),U=Math.hypot(b.x,b.y),W=U>1e-4?b.x/U:0,z=U>1e-4?b.y/U:0,Z=N*.14,K=N*Mn*.68,se=b.escaped?b.x:(b.x+W*Z)*(1-this.plateBlend*.22)-c*this.plateBlend,pe=b.escaped?b.y:(b.y+z*Z)*(1-this.plateBlend*.22),me=b.escaped?b.z+I:b.z+I+.013+R+K-this.plateBlend*k;T.root.visible=!(b.escaped&&b.z<=-1.9),T.root.position.set(se,me,pe),T.root.rotation.order="YXZ",T.root.rotation.set(z*N*.48,-b.yaw,b.flipAngle-W*N*.48);const q=!b.escaped&&b.z<=.02&&this.hitstopSquashBoost>.002,ee=ot(b.squash+(q?this.hitstopSquashBoost:0),0,1.05),le=1+ee*.135,ie=Math.max(.72,1-ee*.22);T.mesh.scale.set(le,ie,le);const de=Math.max(0,b.z);T.shadowMesh.visible=!b.escaped,T.shadowMesh.position.set(se,.011-this.plateBlend*k,pe),T.shadowMesh.rotation.z=b.yaw;const Te=1+de*.55;T.shadowMesh.scale.set(b.halfW*2.15*Te,b.halfH*2.15*Te,1);const ye=x==="cel"?.52:.48;T.shadowMesh.material.opacity=ot(ye-de*.45,.08,ye)}this.panGroup.updateMatrixWorld(!0),this.updateParticles(e,t),this.artStyle==="pixel"?(this.renderer.setRenderTarget(this.pixelTarget),this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),this.renderer.render(this.pixelBlitScene,this.pixelBlitCamera)):(this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera))}dispose(){window.removeEventListener("resize",this.resize),this.resizeObserver?.disconnect(),this.clearFoodVisuals(),this.pixelTarget.dispose(),this.envTex.dispose();for(const e of this.ownedGeometries)e.dispose();for(const e of this.ownedMaterials)e.dispose();for(const e of this.ownedTextures)e.dispose();this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.removeChild(this.renderer.domElement)}trackTex(e){return this.ownedTextures.push(e),e}trackMat(e){return this.ownedMaterials.push(e),e}trackGeo(e){return this.ownedGeometries.push(e),e}addCelOutline(e,t,n){const s=this.trackGeo(fo(t,n)),r=new He(s,this.celOutlineMat);r.visible=this.artStyle==="cel",e.add(r),this.celOutlines.push(r)}createPixelRenderTarget(e,t){return new fi(e,t,{minFilter:it,magFilter:it,generateMipmaps:!1,samples:0,type:cn})}createCeramicPlate(){const e=new En,t={pbr:this.trackMat(new fn({color:16249834,roughness:.24,metalness:.02})),cel:this.trackMat(new At({color:16644334,gradientMap:this.celGradientMap})),pixel:this.trackMat(new At({color:16117728,gradientMap:this.pixelGradientMap}))},n={pbr:this.trackMat(new fn({color:14273461,roughness:.45,metalness:.02})),cel:this.trackMat(new At({color:13215868,gradientMap:this.celGradientMap})),pixel:this.trackMat(new At({color:13218962,gradientMap:this.pixelGradientMap}))},s=[new ne(0,0),new ne(.78,0),new ne(.95,.03),new ne(1.16,.115),new ne(1.14,.132),new ne(.92,.055),new ne(.72,.026),new ne(0,.022)],r=this.trackGeo(new Xs(s,64)),a=new He(r,t[this.artStyle]);a.castShadow=!0,a.receiveShadow=!0,e.add(a),this.styledBindings.push({mesh:a,materials:t}),this.addCelOutline(a,r,.02);const o=this.trackGeo(new Wn(1.145,.008,8,64)),l=new He(o,n[this.artStyle]);return l.rotation.x=Math.PI/2,l.position.y=.128,e.add(l),this.styledBindings.push({mesh:l,materials:n}),e}clearFoodVisuals(){for(const e of this.foodVisuals.values()){this.foodGroup.remove(e.root),this.foodGroup.remove(e.shadowMesh),e.mesh.geometry.dispose(),e.outlineMesh.geometry.dispose();for(const t of e.extraMeshes)t.mesh.geometry.dispose(),t.outline&&t.outline.geometry.dispose(),t.mats.pbr.dispose(),t.mats.cel.dispose(),t.mats.pixel.dispose();e.gyozaSkirt&&(e.gyozaSkirt.mesh.geometry.dispose(),e.gyozaSkirt.mats.pbr.dispose(),e.gyozaSkirt.mats.cel.dispose(),e.gyozaSkirt.mats.pixel.dispose());for(const t of["pbr","cel","pixel"])e.styles[t].matA.dispose(),e.styles[t].matB.dispose(),e.styles[t].matSide.dispose();e.baseTexA.dispose(),e.baseTexB.dispose(),e.auxTexA.dispose(),e.auxTexB.dispose(),e.thermalA.texture.dispose(),e.thermalB.texture.dispose(),e.shadowMesh.geometry.dispose(),e.shadowMesh.material.dispose()}this.foodVisuals.clear()}createStyledExtraPart(e,t,n){const s=n.celHex??n.pbrHex,r=n.pixelHex??s,a=n.doubleSide?Cn:ei,o={color:n.pbrHex,roughness:n.roughness??.45,metalness:n.metalness??.25,transparent:n.transparent??!1,opacity:n.opacity??1,alphaTest:n.alphaTest??0,side:a,envMapIntensity:1},l={color:s,gradientMap:this.celGradientMap,transparent:n.transparent??!1,opacity:n.opacity??1,alphaTest:n.alphaTest??0,side:a},c={color:r,gradientMap:this.pixelGradientMap,transparent:n.transparent??!1,opacity:n.opacity??1,alphaTest:n.alphaTest??0,side:a};n.map&&(o.map=n.map,l.map=n.map,c.map=n.map);const h={pbr:new fn(o),cel:new At(l),pixel:new At(c)},u=new He(t,h[this.artStyle]);u.castShadow=!n.transparent,u.receiveShadow=!0,e.add(u);let d;if(n.outlineOffset&&n.outlineOffset>0){const f=fo(t,n.outlineOffset);d=new He(f,this.celFoodOutlineMat),d.visible=this.artStyle==="cel",u.add(d)}return{mesh:u,mats:h,outline:d,toastable:n.toastable,basePbrColor:new Ce(n.pbrHex),baseCelColor:new Ce(s),basePixelColor:new Ce(r)}}buildBodyAttachments(e,t){const n=[];let s=null;const r=e.thickness*.5;if(e.kind==="gyoza"){const a=rx(e.halfW,e.halfH);s=this.createStyledExtraPart(t,a,{pbrHex:16049343,celHex:16443838,pixelHex:15916974,map:this.gyozaSkirtTex,roughness:.62,metalness:0,transparent:!0,opacity:.34,alphaTest:.12,doubleSide:!0}),s.mesh.position.set(0,-r+.005,-e.halfH*.08);const o=7;for(let l=0;l<o;l+=1){const c=l/(o-1)*2-1,h=c*e.halfW*.72,u=-e.halfH*(.94-c*c*.68),d=(1-Math.abs(c)*.38)*.024,f=new fa(.024,10,8);f.scale(1.15,d/.024,1.45);const g=this.createStyledExtraPart(t,f,{pbrHex:15984588,celHex:16642774,pixelHex:16115912,roughness:.56,metalness:0,outlineOffset:.0045,toastable:!0});g.mesh.position.set(h,r+.012*(1-Math.abs(c)*.4),u),g.mesh.rotation.y=-c*.55,n.push(g)}}else if(e.kind==="phone"){const a=new Jn(.012,.014,.095),o=this.createStyledExtraPart(t,a,{pbrHex:11976890,celHex:13423822,roughness:.28,metalness:.8,toastable:!0});o.mesh.position.set(-e.halfW-.004,0,-e.halfH*.24),n.push(o);for(const m of[-e.halfH*.36,-e.halfH*.14]){const p=new Jn(.012,.014,.068),S=this.createStyledExtraPart(t,p,{pbrHex:11976890,celHex:13423822,roughness:.28,metalness:.8,toastable:!0});S.mesh.position.set(e.halfW+.004,0,m),n.push(S)}const l=e.halfW*.43,c=e.halfW*.45,h=sa(l,c,.028),u=new us(h,{depth:.014,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2});u.rotateX(-Math.PI/2);const d=-e.halfW*.38,f=-e.halfH*.58,g=this.createStyledExtraPart(t,u,{pbrHex:8885388,celHex:10070175,roughness:.36,metalness:.45,outlineOffset:.008,toastable:!0});g.mesh.position.set(d,r-.001,f),n.push(g);const v=[[-l*.42,-c*.42],[-l*.42,c*.42],[l*.44,0]];for(const[m,p]of v){const S=new Vn(.033,.035,.016,20),y=this.createStyledExtraPart(t,S,{pbrHex:6055008,celHex:7305844,roughness:.24,metalness:.85,outlineOffset:.0045});y.mesh.position.set(d+m,r+.016,f+p),n.push(y);const x=new Vn(.024,.024,.005,18),E=this.createStyledExtraPart(t,x,{pbrHex:1054758,celHex:1911620,roughness:.08,metalness:.4});E.mesh.position.set(d+m,r+.024,f+p),n.push(E)}}else if(e.kind==="tv"){const a=new Vn(.042,.052,.036,16);a.rotateX(Math.PI/2);const o=this.createStyledExtraPart(t,a,{pbrHex:3881013,celHex:4933443,roughness:.55,metalness:.3,outlineOffset:.008});o.mesh.position.set(0,0,-e.halfH-.014),n.push(o);for(const l of[-1,1]){const h=new Vn(.007,.009,.22,10);h.translate(0,.22*.5,0),h.rotateX(-Math.PI/2);const u=this.createStyledExtraPart(t,h,{pbrHex:13160406,celHex:14213352,roughness:.22,metalness:.88,outlineOffset:.005});u.mesh.position.set(l*.016,-.01,-e.halfH-.022),u.mesh.rotation.y=l*.56,u.mesh.rotation.x=.16,n.push(u);const d=new fa(.019,12,10),f=this.createStyledExtraPart(u.mesh,d,{pbrHex:14476008,celHex:16054266,roughness:.2,metalness:.9,outlineOffset:.0055});f.mesh.position.set(0,0,-.22),n.push(f)}for(const l of[-.46,-.06]){const c=new Vn(.032,.036,.024,16),h=this.createStyledExtraPart(t,c,{pbrHex:2894376,celHex:3881013,roughness:.42,metalness:.35,outlineOffset:.006});h.mesh.position.set(-e.halfW*.695,-r-.011,e.halfH*l),n.push(h);const u=new Vn(.02,.02,.006,14),d=this.createStyledExtraPart(t,u,{pbrHex:13944491,celHex:15458504,roughness:.32,metalness:.5});d.mesh.position.set(-e.halfW*.695,-r-.024,e.halfH*l),n.push(d)}for(const l of[-.62,.62])for(const c of[-.42,.42]){const h=new Vn(.022,.028,.03,12);h.rotateX(Math.PI/2);const u=this.createStyledExtraPart(t,h,{pbrHex:2893860,celHex:3946032,roughness:.72,metalness:.1,outlineOffset:.005});u.mesh.position.set(e.halfW*l,r*c,e.halfH+.014),n.push(u)}}else if(e.kind==="mini-pan"){const a=e.halfW*1.03,o=e.halfW*.89,l=.058,c=[new ne(o,0),new ne(o*.96,-l),new ne(o*1.02,-l-.008),new ne(a*1.06,-l),new ne(a,0),new ne(o,0)],h=new Xs(c,44),u=this.createStyledExtraPart(t,h,{pbrHex:2369583,celHex:3817546,pixelHex:3817546,roughness:.64,metalness:.56,outlineOffset:.0075,toastable:!0});u.mesh.position.set(0,-r+.014,0),n.push(u);const d=new Wn(a*1.01,.013,10,44);d.rotateX(Math.PI/2);const f=this.createStyledExtraPart(t,d,{pbrHex:3685960,celHex:5528682,pixelHex:5397096,roughness:.48,metalness:.68,toastable:!0});f.mesh.position.set(0,-r-l+.006,0),n.push(f);const g=new Ms;g.moveTo(0,-.042),g.lineTo(.32,-.032),g.quadraticCurveTo(.38,0,.32,.032),g.lineTo(0,.042),g.closePath();const v=new da;v.absellipse(.285,0,.034,.014,0,Math.PI*2,!1,0),g.holes.push(v);const m=new us(g,{depth:.018,bevelEnabled:!0,bevelThickness:.006,bevelSize:.005,bevelSegments:2});m.rotateX(-Math.PI/2),m.rotateY(Math.PI);const p=this.createStyledExtraPart(t,m,{pbrHex:3093821,celHex:5002080,pixelHex:4870494,roughness:.56,metalness:.62,outlineOffset:.01,toastable:!0});p.mesh.position.set(-a*.96,-r-l*.62,0),p.mesh.rotation.z=.14,n.push(p);const S=new Wn(.048,.011,8,20,Math.PI);S.rotateX(Math.PI/2),S.rotateZ(-Math.PI/2);const y=this.createStyledExtraPart(t,S,{pbrHex:3093821,celHex:5002080,pixelHex:4870494,roughness:.56,metalness:.62,outlineOffset:.008,toastable:!0});y.mesh.position.set(a*.99,-r-l*.65,0),n.push(y)}return{extraMeshes:n,gyozaSkirt:s}}rebuildFoodVisuals(e){this.clearFoodVisuals();const t=this.artStyle==="pixel";for(const n of e.bodies){const[s,r]=kh(n.kind),a=Or(n.kind,n.seed,s,r,"A"),o=Or(n.kind,n.seed+77,s,r,"B"),l=new It(a.baseCanvas);l.colorSpace=mt,l.anisotropy=4,l.minFilter=t?it:bn,l.magFilter=t?it:Rt,l.generateMipmaps=!t;const c=new It(o.baseCanvas);c.colorSpace=mt,c.anisotropy=4,c.minFilter=t?it:bn,c.magFilter=t?it:Rt,c.generateMipmaps=!t;const h=new ua(a.auxData,a.width,a.height,Zt,cn);h.minFilter=Rt,h.magFilter=Rt,h.generateMipmaps=!1,h.flipY=!1,h.colorSpace=pn,h.needsUpdate=!0;const u=new ua(o.auxData,o.width,o.height,Zt,cn);u.minFilter=Rt,u.magFilter=Rt,u.generateMipmaps=!1,u.flipY=!1,u.colorSpace=pn,u.needsUpdate=!0;const d=Rh(n.cols,n.rows),f=Rh(n.cols,n.rows);Gr(d,n.faceA),Gr(f,n.faceB);const g=Ph({kind:n.kind,face:"A",seed:n.seed,cols:n.cols,rows:n.rows,baseTex:l,auxTex:h,thermalTex:d.texture,celGradientMap:this.celGradientMap,pixelGradientMap:this.pixelGradientMap}),v=Ph({kind:n.kind,face:"B",seed:n.seed+77,cols:n.cols,rows:n.rows,baseTex:c,auxTex:u,thermalTex:f.texture,celGradientMap:this.celGradientMap,pixelGradientMap:this.pixelGradientMap}),m=n.kind==="phone"?.72:n.kind==="mini-pan"?.52:.04,p=n.kind==="phone"?.28:n.kind==="mini-pan"?.62:.46,S={pbr:{matA:g.pbr,matB:v.pbr,matSide:new fn({color:Vr(n.kind,"pbr"),roughness:p,metalness:m,envMapIntensity:n.kind==="phone"?1.3:.75})},cel:{matA:g.cel,matB:v.cel,matSide:new At({color:Vr(n.kind,"cel"),gradientMap:this.celGradientMap})},pixel:{matA:g.pixel,matB:v.pixel,matSide:new At({color:Vr(n.kind,"pixel"),gradientMap:this.pixelGradientMap})}},y=nx(n),x=S[this.artStyle],E=new He(y,[x.matA,x.matB,x.matSide]);E.castShadow=!0,E.receiveShadow=!0;const b=n.kind==="phone"?.011:n.kind==="gyoza"?.013:.015,T=fo(y,b),L=new He(T,this.celFoodOutlineMat);L.visible=this.artStyle==="cel",E.add(L);const{extraMeshes:M,gyozaSkirt:_}=this.buildBodyAttachments(n,E),A=new En;A.add(E),this.foodGroup.add(A);const I=new li({map:this.foodShadowTex,transparent:!0,depthWrite:!1,opacity:.46}),k=new He(new Zn(1,1),I);k.rotation.x=-Math.PI/2,this.foodGroup.add(k),this.foodVisuals.set(n.id,{id:n.id,kind:n.kind,seed:n.seed,root:A,mesh:E,outlineMesh:L,extraMeshes:M,gyozaSkirt:_,shadowMesh:k,baseTexA:l,baseTexB:c,auxTexA:h,auxTexB:u,thermalA:d,thermalB:f,faceMatsA:g,faceMatsB:v,styles:S})}}nextRand(){return this.particleSeed=this.particleSeed*16807%2147483647,this.particleSeed/2147483647}spawnPanParticle(e,t,n,s,r,a,o,l,c,h){this.tmpWorldPos.set(t,n,s),this.panGroup.localToWorld(this.tmpWorldPos);const u=this.particles[this.particleCursor];this.particleCursor=(this.particleCursor+1)%this.particles.length,u.active=!0,u.kind=e,u.x=this.tmpWorldPos.x,u.y=this.tmpWorldPos.y,u.z=this.tmpWorldPos.z,u.vx=r,u.vy=a,u.vz=o,u.age=0,u.life=l,u.scale0=c,u.scale1=h,u.mat.map=this.particleTexByStyle[this.artStyle][e],u.sprite.visible=!0,u.sprite.position.set(u.x,u.y,u.z),u.sprite.scale.setScalar(c)}updateParticles(e,t){if(e.phase==="cooking"){if(e.events.landedImpact>.4){for(const n of e.bodies)if(!(n.escaped||n.z>.05))for(let s=0;s<5;s+=1){const r=this.nextRand()*Math.PI*2,a=.35+this.nextRand()*.55,o=s>=3;this.spawnPanParticle(o?"spark":"steam",n.x+Math.cos(r)*n.radius*.72,.08,n.y+Math.sin(r)*n.radius*.72,Math.cos(r)*a,.55+this.nextRand()*.5,Math.sin(r)*a,o?.34:.68,o?this.artStyle==="cel"?.13:.065:.17,o?.025:.52)}}if(this.bubbleEmitAccum+=t,this.artStyle!=="cel"&&e.events.sizzleIntensity>.1&&this.bubbleEmitAccum>=.032){this.bubbleEmitAccum=0;for(const n of e.bodies){if(n.escaped||n.z>.02)continue;const s=n.kind==="steak"?4:2;for(let r=0;r<s;r+=1){if(this.nextRand()>.72)continue;const a=this.nextRand()*Math.PI*2,o=n.x+Math.cos(a)*(n.halfW*1.05+.025),l=n.y+Math.sin(a)*(n.halfH*1.05+.025);Math.hypot(o,l)>$t*.92||this.spawnPanParticle("bubble",o,.024,l,Math.cos(a)*.08,.045+this.nextRand()*.055,Math.sin(a)*.08,.28+this.nextRand()*.2,this.artStyle==="pixel"?.045:.026,this.artStyle==="pixel"?.072:.062)}}}if(this.particleEmitAccum+=t,this.particleEmitAccum>=.075){this.particleEmitAccum=0;const n=1/Math.sqrt(Math.max(1,e.bodies.length)),s=(this.artStyle==="pbr"?.54:.36)*n;for(const r of e.bodies){if(r.escaped||r.z>.02)continue;const a=Math.cos(r.flipAngle)>=0?r.faceA:r.faceB;let o=0,l=-1;for(let c=0;c<a.length;c+=1)a[c]>o&&(o=a[c],a[c]>Ao&&(l=c));if(l>=0&&this.nextRand()<.75*n){const c=l%r.cols,h=Math.floor(l/r.cols),u=r.cols>1?c/(r.cols-1)*2-1:0,d=r.rows>1?h/(r.rows-1)*2-1:0,f=r.x+u*r.halfW*.75,g=r.y+d*r.halfH*.75;this.spawnPanParticle("smoke",f,.09,g,(this.nextRand()-.5)*.14,.68+this.nextRand()*.35,(this.nextRand()-.5)*.14,1.05,this.artStyle==="cel"?.13:.12,this.artStyle==="cel"?.36:.48)}if(e.events.sizzleIntensity>.15&&this.nextRand()<s){const c=(this.nextRand()-.5)*r.halfW*1.45,h=(this.nextRand()-.5)*r.halfH*1.45;this.spawnPanParticle("steam",r.x+c,.09,r.y+h,(this.nextRand()-.5)*.14,.48+this.nextRand()*.32,(this.nextRand()-.5)*.14,this.artStyle==="cel"?.72:.85,this.artStyle==="cel"?.11:this.artStyle==="pixel"?.1:.14,this.artStyle==="cel"?.27:this.artStyle==="pixel"?.24:.42)}if(this.artStyle==="cel"&&e.events.sizzleIntensity>.22&&this.nextRand()<.24*n){const c=this.nextRand()*Math.PI*2;this.spawnPanParticle("spark",r.x+Math.cos(c)*r.halfW*1.05,.07,r.y+Math.sin(c)*r.halfH*1.05,Math.cos(c)*.28,.52+this.nextRand()*.35,Math.sin(c)*.28,.38,.12,.045)}}}}for(let n=0;n<this.particles.length;n+=1){const s=this.particles[n];if(!s.active)continue;if(s.age+=t,s.age>=s.life){s.active=!1,s.sprite.visible=!1;continue}const r=s.age/s.life;s.kind==="spark"&&(s.vy-=2.4*t),s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t;const a=s.scale0+(s.scale1-s.scale0)*r;s.sprite.position.set(s.x,s.y,s.z),s.sprite.scale.setScalar(a);const o=Math.min(1,r*5),l=1-r*r;let c;s.kind==="bubble"?c=.92:s.kind==="smoke"?c=this.artStyle==="cel"?.78:.68:s.kind==="spark"?c=.96:c=this.artStyle==="cel"?.66:this.artStyle==="pixel"?.58:.4,s.mat.opacity=o*l*c}}}const Fh=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M11 5.4L6.4 9H3.5A1.5 1.5 0 0 0 2 10.5v3A1.5 1.5 0 0 0 3.5 15h2.9l4.6 3.6a.8.8 0 0 0 1.3-.6V6a.8.8 0 0 0-1.3-.6Z" fill="currentColor" fill-opacity="0.18"/>
  <path d="M16 9a4.3 4.3 0 0 1 0 6"/>
  <path d="M18.9 6.3a8.2 8.2 0 0 1 0 11.4"/>
</svg>`,ox=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M11 5.4L6.4 9H3.5A1.5 1.5 0 0 0 2 10.5v3A1.5 1.5 0 0 0 3.5 15h2.9l4.6 3.6a.8.8 0 0 0 1.3-.6V6a.8.8 0 0 0-1.3-.6Z" fill="currentColor" fill-opacity="0.14"/>
  <path d="M16.5 9.5l5 5"/>
  <path d="M21.5 9.5l-5 5"/>
</svg>`,lx=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="7.5" y="4.2" width="9" height="15.6" rx="2.4" transform="rotate(-14 12 12)" fill="currentColor" fill-opacity="0.15"/>
  <line x1="11.2" y1="16.4" x2="13.4" y2="15.9" stroke-width="2.2"/>
  <path d="M3.4 9.5a8.5 8.5 0 0 1 2.2-4.2"/>
  <path d="M20.6 14.5a8.5 8.5 0 0 1-2.2 4.2"/>
</svg>`,cx=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="12" cy="12" r="6.2" fill="currentColor" fill-opacity="0.12"/>
  <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/>
  <line x1="12" y1="2.5" x2="12" y2="5.6"/>
  <line x1="12" y1="18.4" x2="12" y2="21.5"/>
  <line x1="2.5" y1="12" x2="5.6" y2="12"/>
  <line x1="18.4" y1="12" x2="21.5" y2="12"/>
</svg>`,hx=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="12" cy="12" r="8.4" fill="currentColor" fill-opacity="0.16"/>
  <path d="M16.8 6.8a7.8 7.8 0 0 1-9.6 10.6 8.3 8.3 0 0 0 9.6-10.6Z" fill="currentColor" fill-opacity="0.28" stroke="none"/>
  <path d="M8.2 9.4a4.4 4.4 0 0 1 3.6-2.9" stroke-width="2.3"/>
  <circle cx="7.4" cy="12.2" r="0.9" fill="currentColor" stroke="none"/>
</svg>`,ux=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M12.2 3.2l2.1 5.6 5.6 2.1-5.6 2.1-2.1 5.6-2.1-5.6-5.6-2.1 5.6-2.1 2.1-5.6Z" fill="currentColor" fill-opacity="0.2"/>
  <path d="M18.8 16.2l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" fill="currentColor" stroke="none"/>
</svg>`,dx=`<svg class="ui-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <rect x="3.5" y="3.5" width="4.6" height="4.6" rx="0.9"/>
  <rect x="9.7" y="3.5" width="4.6" height="4.6" rx="0.9" opacity="0.55"/>
  <rect x="15.9" y="3.5" width="4.6" height="4.6" rx="0.9"/>
  <rect x="3.5" y="9.7" width="4.6" height="4.6" rx="0.9" opacity="0.55"/>
  <rect x="9.7" y="9.7" width="4.6" height="4.6" rx="0.9"/>
  <rect x="15.9" y="9.7" width="4.6" height="4.6" rx="0.9" opacity="0.55"/>
  <rect x="3.5" y="15.9" width="4.6" height="4.6" rx="0.9"/>
  <rect x="9.7" y="15.9" width="4.6" height="4.6" rx="0.9" opacity="0.55"/>
  <rect x="15.9" y="15.9" width="4.6" height="4.6" rx="0.9"/>
</svg>`;function fx(i){switch(i){case"pbr":return hx;case"cel":return ux;case"pixel":return dx}}const px=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="3.2" y="4.6" width="17.6" height="14.8" rx="2.6" fill="currentColor" fill-opacity="0.14"/>
  <circle cx="12" cy="11.2" r="3.4" fill="currentColor" fill-opacity="0.22"/>
  <circle cx="12" cy="11.2" r="1.3" fill="currentColor" stroke="none"/>
  <path d="M6.6 17.4h10.8"/>
  <path d="M7.4 4.9V3.4h3v1.5"/>
</svg>`,mx=`<svg class="ui-ico-sm" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M5.5 7.75L10 12.25l4.5-4.5"/>
</svg>`,Sl=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <line x1="6.5" y1="6.5" x2="17.5" y2="17.5"/>
  <line x1="17.5" y1="6.5" x2="6.5" y2="17.5"/>
</svg>`,gx=`<svg class="spilled-ico" viewBox="0 0 64 42" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <g transform="rotate(24 24 27)">
    <path d="M8 25h24l2.4 4.2a2 2 0 0 1-1.7 3H12.2a4.2 4.2 0 0 1-3.6-2.1L8 25Z" fill="currentColor" fill-opacity="0.16"/>
    <line x1="33" y1="26.5" x2="46" y2="23.5" stroke-width="3"/>
  </g>
  <path d="M35 16c6-6 14-4 18 4" stroke-dasharray="3.5 3.5" stroke-width="2.1"/>
  <path d="M50 18l3.5 2.6.9-4.2" stroke-width="2.1"/>
  <ellipse cx="53.5" cy="30" rx="5.2" ry="2.8" transform="rotate(28 53.5 30)" fill="#E8532A" fill-opacity="0.28" stroke="#E8532A"/>
</svg>`,vx=`<svg class="ui-ico-lg" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M7.2 12.2c0-4.4 3.4-7.6 7.8-7.6 2.8 0 5.2 1.4 6.5 3.6"/>
  <path d="M18.6 7.4l3.2 1.4.7-3.4"/>
  <path d="M3.5 16.2h12.2l1.6 2.6a1.4 1.4 0 0 1-1.2 2.1H6.6a2.8 2.8 0 0 1-2.5-1.5L3.5 16.2Z" fill="currentColor" fill-opacity="0.28"/>
  <line x1="16.2" y1="16.8" x2="24.2" y2="14.2" stroke-width="2.6"/>
  <ellipse cx="10.4" cy="10.8" rx="3.4" ry="1.6" transform="rotate(-18 10.4 10.8)" fill="currentColor" fill-opacity="0.35"/>
</svg>`,xx=`<svg class="ui-ico-lg" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="14" cy="5.6" r="1.7" fill="currentColor"/>
  <path d="M5.2 16.6a8.8 8.8 0 0 1 17.6 0Z" fill="currentColor" fill-opacity="0.24"/>
  <line x1="2.8" y1="16.8" x2="25.2" y2="16.8" stroke-width="2.4"/>
  <path d="M6.4 19.8h15.2" stroke-width="2"/>
  <path d="M9.6 11.4a5.2 5.2 0 0 1 3.4-2.2" stroke-width="1.9"/>
</svg>`,zh=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M4.6 10.4A7.8 7.8 0 1 1 6.4 17"/>
  <path d="M4.4 5.5v5.1h5.1"/>
</svg>`,ad=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M12 14.8V4.2"/>
  <path d="M8.2 7.9L12 4.1l3.8 3.8"/>
  <path d="M5 13.6v4.6A1.8 1.8 0 0 0 6.8 20h10.4a1.8 1.8 0 0 0 1.8-1.8v-4.6" fill="currentColor" fill-opacity="0.12"/>
</svg>`,yx=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M6 3.6h12v16.8l-2.2-1.5-2.2 1.5-2.2-1.5-2.2 1.5L6 20.4V3.6Z" fill="currentColor" fill-opacity="0.14"/>
  <path d="M9.2 8h5.6M9.2 11.6h5.6M9.2 15.2h3.4"/>
</svg>`,_x=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="3.4" y="4.4" width="17.2" height="15.2" rx="3.2" fill="currentColor" fill-opacity="0.14"/>
  <path d="M10.2 8.8l5.2 3.2-5.2 3.2V8.8Z" fill="currentColor" stroke="none"/>
  <path d="M3.8 8h2.2M3.8 16h2.2M18 8h2.2M18 16h2.2" stroke-width="1.8"/>
</svg>`,Mx=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="4.6" y="3.2" width="14.8" height="17.6" rx="2.2" fill="currentColor" fill-opacity="0.14"/>
  <rect x="7.4" y="6" width="9.2" height="8.6" rx="1" fill="none"/>
  <path d="M7.8 12.4l2.2-2.1 1.8 1.7 1.6-1.4 2.4 2.3" stroke-width="1.7"/>
  <circle cx="10" cy="8.4" r="0.9" fill="currentColor" stroke="none"/>
  <path d="M8.2 17.8h7.6" stroke-width="1.9"/>
</svg>`,Sx=`<svg class="ui-ico-sm" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M5.5 7.4L10 11.9l4.5-4.5"/>
</svg>`,Bh={steak:`<svg class="item-art" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M9.5 29.8c-2.6-4.7-1.4-12.2 4.6-16.4 5.6-3.9 14.8-5.1 21.8-2.3 5.2 2.1 7.6 6.8 6.4 11.7-1.1 4.4-4.9 6.6-8.4 9.5-3.4 2.8-6.4 6.6-12.3 6.5-5.6-.1-9.6-4.4-12.1-9Z" fill="#D55749" stroke="#2E231D" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M12.2 28.4c-1.8-3.4-.8-9.2 3.8-12.4 4.5-3.1 12.1-4.1 17.6-1.9 3.6 1.5 5.2 4.7 4.4 8.2-.8 3.2-3.9 4.9-6.6 7.1-2.8 2.2-5 5.1-9.7 5-4.3-.1-7.4-2.8-9.5-6Z" fill="#B8443A"/>
    <ellipse cx="32.4" cy="20.4" rx="4.6" ry="3.4" transform="rotate(-18 32.4 20.4)" fill="#FFF8EC" stroke="#2E231D" stroke-width="2.2"/>
    <ellipse cx="32.4" cy="20.4" rx="1.9" ry="1.3" transform="rotate(-18 32.4 20.4)" fill="#E6C9A2"/>
    <path d="M15.8 22.8c3.6-2.5 6.8-.2 9.4-3.1" stroke="#FFEAD2" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M17.2 28.6c3.8-1.8 6.4.4 9.8-2.4" stroke="#FFEAD2" stroke-width="2" stroke-linecap="round"/>
    <path d="M11.6 32.2c2.8 3.6 7.8 5.2 12.6 4.4" stroke="#8C3D18" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`,gyoza:`<svg class="item-art" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M7.5 31.2c2.2 4.8 9.2 6.8 17.4 6.4 8.1-.4 14.3-3.6 15.6-8.4.4-1.5-.8-3.1-2.4-3.2H10.2c-1.8 0-3.4 3.5-2.7 5.2Z" fill="#D58532" stroke="#2E231D" stroke-width="2.7" stroke-linejoin="round"/>
    <path d="M7.2 30.8C7.8 18.4 15.6 11 24.4 11c8.9 0 16 7.4 16.4 18.2-6.8 2.4-25.2 3.2-33.6 1.6Z" fill="#F9EED4" stroke="#2E231D" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M13.6 15.2c1.2 2.4 2.4 4.1 3.7 5.2" stroke="#2E231D" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M19.4 12.2c.6 2.8 1.2 4.8 2 6.4" stroke="#2E231D" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M25.6 11.8c-.2 2.9-.4 5-.2 6.8" stroke="#2E231D" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M31.6 13.8c-1.1 2.4-1.9 4.2-2.7 5.7" stroke="#2E231D" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M14.2 33.4c5.4 1.4 13.8 1.2 19.6-.8" stroke="#F4C15E" stroke-width="2.1" stroke-linecap="round"/>
  </svg>`,phone:`<svg class="item-art" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <g transform="rotate(-11 24 24)">
      <rect x="13" y="6.2" width="22" height="35.6" rx="5.2" fill="#323741" stroke="#2E231D" stroke-width="2.8"/>
      <rect x="16" y="10.2" width="16" height="27.6" rx="2.6" fill="#77C3E6" stroke="#2E231D" stroke-width="2"/>
      <path d="M16.5 31.8l15-7.4v12.8H16.5v-5.4Z" fill="#EF7E64" opacity="0.88"/>
      <rect x="20.4" y="12.2" width="7.2" height="2.2" rx="1.1" fill="#2E231D"/>
      <path d="M18.6 19.6l4.6-4.6" stroke="#FFFDF8" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>
      <line x1="21.4" y1="34.8" x2="26.6" y2="34.8" stroke="#FFFDF8" stroke-width="2" stroke-linecap="round"/>
    </g>
  </svg>`,tv:`<svg class="item-art" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M21 15L14.5 7.2" stroke="#2E231D" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M26.8 15L33.5 7.4" stroke="#2E231D" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="14.2" cy="7" r="2.2" fill="#EF6B51" stroke="#2E231D" stroke-width="2"/>
    <circle cx="33.8" cy="7.2" r="2.2" fill="#F2B84B" stroke="#2E231D" stroke-width="2"/>
    <rect x="7.4" y="14.6" width="33.2" height="24.4" rx="5.2" fill="#C47344" stroke="#2E231D" stroke-width="2.8"/>
    <rect x="11" y="18.2" width="19.6" height="17.2" rx="3.4" fill="#63B8A8" stroke="#2E231D" stroke-width="2.2"/>
    <path d="M11.8 19.2h6.2v15.2h-6.2Z" fill="#F2D059"/>
    <path d="M18 19.2h6.2v15.2H18Z" fill="#63B8A8"/>
    <path d="M24.2 19.2h5.6v15.2h-5.6Z" fill="#EF6B51"/>
    <rect x="11" y="18.2" width="19.6" height="17.2" rx="3.4" stroke="#2E231D" stroke-width="2.2"/>
    <circle cx="35.3" cy="22.4" r="2.1" fill="#FFFDF8" stroke="#2E231D" stroke-width="2"/>
    <circle cx="35.3" cy="28.6" r="2.1" fill="#FFFDF8" stroke="#2E231D" stroke-width="2"/>
    <line x1="12.5" y1="39.4" x2="11.2" y2="42.2" stroke="#2E231D" stroke-width="2.8" stroke-linecap="round"/>
    <line x1="35.5" y1="39.4" x2="36.8" y2="42.2" stroke="#2E231D" stroke-width="2.8" stroke-linecap="round"/>
  </svg>`,"mini-pan":`<svg class="item-art" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M31.6 19.2l9.8-6.4a2.3 2.3 0 0 1 3.2.6 2.3 2.3 0 0 1-.6 3.2l-9.6 6.4" fill="#3B414A" stroke="#2E231D" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="20.6" cy="27.2" r="14.2" fill="#2F343C" stroke="#2E231D" stroke-width="2.8"/>
    <circle cx="20.6" cy="27.2" r="10.4" fill="#464D57" stroke="#2E231D" stroke-width="2"/>
    <ellipse cx="19.8" cy="27.8" rx="6.8" ry="5.6" fill="#F2B84B" opacity="0.88"/>
    <path d="M16.2 26.2c1.2-2.2 4.8-3.4 7.4-1.6 2.4 1.6 1.8 5.2-.8 6.4-2.8 1.2-6.4.4-7.4-1.8-.6-1.2-.2-2.2.8-3Z" fill="#FFFDF8" stroke="#2E231D" stroke-width="1.8"/>
    <circle cx="20.6" cy="27.6" r="2.4" fill="#EF6B51"/>
  </svg>`,photo:`<svg class="item-art" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <g transform="rotate(-8 24 25)">
      <rect x="7.8" y="7.6" width="32.4" height="34.8" rx="5.4" fill="#F2B84B" stroke="#2E231D" stroke-width="2.8"/>
      <rect x="10.2" y="10" width="27.6" height="30" rx="3.8" fill="#FFFDF8" stroke="#2E231D" stroke-width="2.2"/>
      <rect x="13.2" y="13" width="21.6" height="18.6" rx="2.6" fill="#FFD98A" stroke="#2E231D" stroke-width="2"/>
      <circle cx="24" cy="22.4" r="6.4" fill="#F29B4B"/>
      <circle cx="21.6" cy="21" r="1.1" fill="#2E231D"/>
      <circle cx="26.4" cy="21" r="1.1" fill="#2E231D"/>
      <path d="M21.6 24.6c1.4 1.5 3.4 1.5 4.8 0" stroke="#2E231D" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M14.2 35.2h19.6" stroke="#2E231D" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M30.4 33.4c1.6-1.2 3.4-1.2 5 0" stroke="#EF6B51" stroke-width="2" stroke-linecap="round"/>
    </g>
    <path d="M38.6 10.4l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9.9-2.3Z" fill="#FFFDF8" stroke="#2E231D" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M8.2 36.2c1.6 2 4.2 2.8 6.8 2.4" stroke="#E88A3A" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`};function po(i){return Bh[i]??Bh["mini-pan"]}const od="sizzle:lang";function mo(i){if(!i)return null;const e=i.trim().toLowerCase();return e==="zh"||e.startsWith("zh-")?"zh":e==="en"||e.startsWith("en-")?"en":null}function bx(){try{const i=new URLSearchParams(window.location.search),e=mo(i.get("lang"));if(e)return e}catch{}try{const i=mo(window.localStorage.getItem(od));if(i)return i}catch{}try{const i=mo(navigator.language);if(i)return i}catch{}return"zh"}function Uh(i){try{window.localStorage.setItem(od,i)}catch{}try{document.documentElement.lang=i==="zh"?"zh-CN":"en",document.title=os[i].pageTitle}catch{}}const ld={steak:{shortEn:"Steak",faceAEn:"Side A · Base",faceBEn:"Side B · Flip"},gyoza:{shortEn:"Gyoza",faceAEn:"Side A · Crust",faceBEn:"Side B · Pleats"},phone:{shortEn:"Phone",faceAEn:"Side A · Screen",faceBEn:"Side B · Cameras"},tv:{shortEn:"CRT TV",faceAEn:"Side A · Tube",faceBEn:"Side B · Back"},"mini-pan":{shortEn:"Mini Pan",faceAEn:"Side A · Inside",faceBEn:"Side B · Base"},photo:{shortEn:"Photo",faceAEn:"Side A · Photo",faceBEn:"Side B · Crust"}};function Tx(i,e){return e==="zh"?i.shortZh:ld[i.id]?.shortEn??i.labelEn}function Wr(i,e){return e==="zh"?i.labelZh:i.labelEn}function ci(i,e,t){if(t==="zh")return e==="A"?i.faceALabelZh:i.faceBLabelZh;const n=ld[i.id];return n?e==="A"?n.faceAEn:n.faceBEn:e==="A"?"Side A":"Side B"}const os={zh:{pageTitle:"滋滋锅",stageAria:"铸铁煎锅互动区",menuTriggerTitle:"换锅里煎什么",menuDrawerTitle:"下锅菜单",menuCloseAria:"关闭菜单",artStyleGroupAria:"画风切换",artLabels:{pbr:"写实质感",cel:"手绘漫画",pixel:"立体像素"},gyroEnable:"开启手机体感颠锅",gyroDisable:"关闭体感，切回触控拖拽",recenterGyro:"回正零点（校准当前持机角）",soundMute:"静音",soundUnmute:"开启滋滋音效",langToggleTitle:"切换为英文",langBadge:"中",flameGroupAria:"燃气灶火力旋钮",flameKnobHint:"拖动旋转或点按调火",flameLabels:{low:"小火",medium:"中火",high:"猛火"},flipTitle:"颠勺翻面",plateTitle:"出盘评分",resetTitle:"重新下锅",recalibratedToast:"已重新校平零点",photoLocalHint:"纯本地选图，绝不上传",photoSwapTitle:"换一张照片",photoBadge:"零上传",photoInvalidToast:"这张不是图片文件，换一张试试",photoDecodeFailedToast:"这张图片打不开，换一张试试",photoLoadedToast:"照片已下锅，零上传纯本地",golden:"金黄",raw:"夹生",burnt:"焦糊",maillardDistributionAria:"美拉德熟度分布",cookAgain:"再来一锅",escapedNote:(i,e)=>`飞出锅外 ${i} / ${e} 块`,spilledSummary:"全部飞出锅外！",faceGolden:i=>`金黄 ${i}%`,gradeLabels:{"S+":"S+",S:"S",A:"A",B:"B",C:"C",CHARCOAL:"焦炭",SPILLED:"颠飞"},shareBtn:"晒出这锅",shareSheetTitle:"晒出这锅",shareSheetAria:"分享面板",shareCloseAria:"关闭分享",shareTabAria:"分享格式",shareTabReceipt:"小票",shareTabGif:"动图",shareTabPolaroid:"拍立得",shareTearAria:"撕下并分享小票，按回车或空格",sharePreparing:"正在打印分享图…",shareReceiptPrinting:"正在出票…",shareDirectBtn:"直接分享",shareReceiptHint:"向下撕，或点下方按钮分享",shareGifMeta:(i,e)=>`${i} 帧 · ${e} 秒循环`,sharePolaroidMeta:"全彩焦化拍立得",shareGifWait:"正在压制动图…",shareReady:"已就绪",shareCopied:"已复制图片，快去粘贴",shareSaved:"已保存图片",shareShared:"已分享",shareWechatHint:"长按图片保存或发送给朋友",sharePreviewHint:"长按图片保存或发送给朋友",shareBuildFailed:"生成失败，请再试一次",shareStatusAria:"分享状态"},en:{pageTitle:"Sizzle",stageAria:"Sizzle 3D cast-iron skillet interactive canvas",menuTriggerTitle:"Choose what to fry",menuDrawerTitle:"Fry Menu",menuCloseAria:"Close menu",artStyleGroupAria:"Art style",artLabels:{pbr:"Realistic PBR",cel:"Storybook Cel",pixel:"3D Pixel"},gyroEnable:"Enable phone tilt & gyro flip",gyroDisable:"Disable gyro (back to drag)",recenterGyro:"Recenter tilt zero-point",soundMute:"Mute sound",soundUnmute:"Unmute sizzle sound",langToggleTitle:"Switch to Chinese",langBadge:"EN",flameGroupAria:"Gas stove heat knob",flameKnobHint:"Twist or tap to adjust heat",flameLabels:{low:"Low heat",medium:"Medium heat",high:"High heat"},flipTitle:"Flip / Toss (Space)",plateTitle:"Plate & Score (Enter)",resetTitle:"Reset Pan (R)",recalibratedToast:"Tilt zero-point recentered",photoLocalHint:"Picked locally — never uploaded",photoSwapTitle:"Swap photo",photoBadge:"No upload",photoInvalidToast:"That is not an image file — try another one",photoDecodeFailedToast:"Could not open that image — try another one",photoLoadedToast:"Photo dropped in the pan — 100% local",golden:"Golden",raw:"Raw",burnt:"Burnt",maillardDistributionAria:"Maillard doneness distribution",cookAgain:"Cook Again",escapedNote:(i,e)=>`${i} of ${e} flipped out of the pan`,spilledSummary:"Everything flew out of the pan!",faceGolden:i=>`Golden ${i}%`,gradeLabels:{"S+":"S+",S:"S",A:"A",B:"B",C:"C",CHARCOAL:"CHARCOAL",SPILLED:"SPILLED"},shareBtn:"Share",shareSheetTitle:"Share this pan",shareSheetAria:"Share panel",shareCloseAria:"Close share",shareTabAria:"Share format",shareTabReceipt:"Receipt",shareTabGif:"GIF",shareTabPolaroid:"Polaroid",shareTearAria:"Tear and share receipt with Enter or Space",sharePreparing:"Printing your share card…",shareReceiptPrinting:"Printing receipt…",shareDirectBtn:"Share",shareReceiptHint:"Pull down or use the share button",shareGifMeta:(i,e)=>`${i} frames · ${e}s loop`,sharePolaroidMeta:"Full-color Maillard instant print",shareGifWait:"Encoding GIF…",shareReady:"Ready",shareCopied:"Copied image!",shareSaved:"Saved PNG",shareShared:"Shared",shareWechatHint:"Long-press image to save or send",sharePreviewHint:"Long-press image to save or send",shareBuildFailed:"Could not build the card. Try again.",shareStatusAria:"Share status"}};function en(i){return os[i]}const wx=[["当前设备不支持陀螺仪","Gyro unavailable — staying in drag mode"],["未授予陀螺仪权限","Motion orientation permission denied"],["未授予体感加速度权限","Motion sensor permission denied"],["体感权限请求失败","Sensor permission requires HTTPS"],["体感已开启","Gyro active · level zeroed"]];function Nh(i,e){if(i==="__recalibrated__")return os[e].recalibratedToast;if(i==="__photo_invalid__")return os[e].photoInvalidToast;if(i==="__photo_decode_failed__")return os[e].photoDecodeFailedToast;if(i==="__photo_loaded__")return os[e].photoLoadedToast;if(e==="zh")return i;for(const[t,n]of wx)if(i.includes(t))return n;return i}const Sa={ink:"#2E231D",fill:"#FFFDF8",coral:"#EF6B51",gold:"#F5C453"};function ma(i,e){return typeof i=="number"&&Number.isFinite(i)&&i>0?i:e}function cd(i,e=0){return typeof i=="number"&&Number.isFinite(i)&&i>0?Math.floor(i):e}function Ex(i){const e=ma(i.width,1),t=ma(i.height,1),n=Math.min(e,t),s=Math.max(e,t),r=i.pointer??"fine",a=cd(i.touchPoints,0),o=i.mobileHint,l=n>=600&&s>=900;return o===!0||r==="coarse"?l?"tablet":"phone":(a>0&&o!==!1,"desktop")}function Oh(i={}){const e=ma(i.width,1),t=ma(i.height,1),n=i.pointer??"fine",s=cd(i.touchPoints,0),r=Ex({width:e,height:t,pointer:n,touchPoints:s,mobileHint:i.mobileHint}),a=i.gyroSupported===!0,o=a?i.gyroPermission??"prompt":"unsupported",l=i.gyroEnabled===!0&&a;return{width:e,height:t,pointer:n,touchPoints:s,formFactor:r,gyroSupported:a,gyroPermission:o,gyroEnabled:l}}function go(i){return i.gyroEnabled&&i.gyroSupported&&i.gyroPermission!=="denied"&&i.gyroPermission!=="unsupported"?"gyro":i.pointer==="coarse"||i.formFactor!=="desktop"?"touch":i.pointer==="fine"&&i.formFactor==="desktop"?"pointer":i.touchPoints>0?"touch":"pointer"}function Ax(i){let e=i;if(e===void 0){if(typeof window>"u")return null;try{e=window.location.search}catch{return null}}try{const t=new URLSearchParams(e).get("hint")?.trim().toLowerCase();if(t==="drag"||t==="flip")return t}catch{}return null}const Ze=Sa.ink,Ue=Sa.fill,Tn=Sa.coral,Xl=Sa.gold;function Cx(){return`<svg class="gesture-svg gesture-drag-pointer" data-scene="drag-pointer" viewBox="0 0 220 120" fill="none" aria-hidden="true">
    <!-- Curved double-headed dashed track with crisp white sticker halo -->
    <g class="gesture-track">
      <path d="M 34 38 Q 110 80 186 38" stroke="${Ue}" stroke-width="12" stroke-linecap="round"/>
      <path d="M 48 24 L 31 37 L 45 53" stroke="${Ue}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 172 24 L 189 37 L 175 53" stroke="${Ue}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>

      <path d="M 38 40 Q 110 80 182 40" stroke="${Ze}" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="2 10.5"/>
      <path d="M 48 24 L 31 37 L 45 53" stroke="${Ze}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 172 24 L 189 37 L 175 53" stroke="${Ze}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Gliding hand-drawn mouse (left button tinted coral) -->
    <g class="gesture-actor-drag">
      <g transform="translate(88 22)">
        <rect x="0" y="0" width="44" height="64" rx="22" fill="${Ue}" stroke="${Ue}" stroke-width="7"/>
        <path d="M 22 1.5 C 10.5 1.5 1.5 10.5 1.5 22 L 1.5 27 L 22 27 Z" fill="${Tn}"/>
        <path d="M 22 1.5 C 33.5 1.5 42.5 10.5 42.5 22 L 42.5 27 L 22 27 Z" fill="${Ue}"/>
        <rect x="1.5" y="1.5" width="41" height="61" rx="20.5" stroke="${Ze}" stroke-width="3.4"/>
        <line x1="1.5" y1="27" x2="42.5" y2="27" stroke="${Ze}" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="22" y1="1.5" x2="22" y2="27" stroke="${Ze}" stroke-width="3.2" stroke-linecap="round"/>
      </g>
    </g>
  </svg>`}function Rx(){return`<svg class="gesture-svg gesture-drag-touch" data-scene="drag-touch" viewBox="0 0 220 124" fill="none" aria-hidden="true">
    <g class="gesture-track">
      <path d="M 34 38 Q 110 80 186 38" stroke="${Ue}" stroke-width="12" stroke-linecap="round"/>
      <path d="M 48 24 L 31 37 L 45 53" stroke="${Ue}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 172 24 L 189 37 L 175 53" stroke="${Ue}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>

      <path d="M 38 40 Q 110 80 182 40" stroke="${Ze}" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="2 10.5"/>
      <path d="M 48 24 L 31 37 L 45 53" stroke="${Ze}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 172 24 L 189 37 L 175 53" stroke="${Ze}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Stylized pointing hand gliding left-right -->
    <g class="gesture-actor-drag">
      <g transform="translate(86 24)">
        <circle cx="19" cy="10" r="11" fill="${Tn}" fill-opacity="0.32" class="gesture-touch-pulse"/>
        <path d="M 13.5 34 L 13.5 11.5 C 13.5 7.4 16.5 4.8 19.5 4.8 C 22.5 4.8 25.2 7.4 25.2 11.5 L 25.2 26.5 C 27.6 25.5 31.2 26.6 32.3 29.5 C 34.8 28.8 38.2 30.2 39 33.4 C 41.3 33.4 43.8 35.6 43.8 39.2 L 43.8 49.5 C 43.8 59.8 36.2 66.5 26 66.5 C 16.6 66.5 11 60.8 7.5 52.8 L 3.4 43.4 C 1.9 40 3.4 36.3 6.5 35.2 C 9.3 34.2 11.8 35.7 13.5 38.4 Z" fill="${Ue}" stroke="${Ue}" stroke-width="7" stroke-linejoin="round"/>
        <path d="M 13.5 34 L 13.5 11.5 C 13.5 7.4 16.5 4.8 19.5 4.8 C 22.5 4.8 25.2 7.4 25.2 11.5 L 25.2 26.5 C 27.6 25.5 31.2 26.6 32.3 29.5 C 34.8 28.8 38.2 30.2 39 33.4 C 41.3 33.4 43.8 35.6 43.8 39.2 L 43.8 49.5 C 43.8 59.8 36.2 66.5 26 66.5 C 16.6 66.5 11 60.8 7.5 52.8 L 3.4 43.4 C 1.9 40 3.4 36.3 6.5 35.2 C 9.3 34.2 11.8 35.7 13.5 38.4 Z" fill="${Ue}" stroke="${Ze}" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 16.2 12 C 16.2 9.4 17.6 7.8 19.4 7.8 C 21.2 7.8 22.5 9.4 22.5 12 L 22.5 15.6 L 16.2 15.6 Z" fill="${Tn}"/>
        <line x1="25.2" y1="26.5" x2="25.2" y2="36.5" stroke="${Ze}" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="32.3" y1="29.5" x2="32.3" y2="38.5" stroke="${Ze}" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="39" y1="33.4" x2="39" y2="41.2" stroke="${Ze}" stroke-width="2.6" stroke-linecap="round"/>
      </g>
    </g>
  </svg>`}function Px(){return`<svg class="gesture-svg gesture-drag-gyro" data-scene="drag-gyro" viewBox="0 0 220 132" fill="none" aria-hidden="true">
    <!-- Left rocking arc: white sticker halo + ink dashed arc + arrow caps -->
    <g class="gesture-gyro-arc gesture-gyro-arc-left">
      <path d="M 60 42 Q 34 66 60 90" stroke="${Ue}" stroke-width="11.5" stroke-linecap="round"/>
      <path d="M 52 50 L 61 40 L 70 50" stroke="${Ue}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 52 82 L 61 92 L 70 82" stroke="${Ue}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 58 44 Q 38 66 58 88" stroke="${Ze}" stroke-width="3.3" stroke-linecap="round" stroke-dasharray="2 8.5"/>
      <path d="M 52 50 L 61 40 L 70 50" stroke="${Ze}" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 52 82 L 61 92 L 70 82" stroke="${Ze}" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Right rocking arc -->
    <g class="gesture-gyro-arc gesture-gyro-arc-right">
      <path d="M 160 42 Q 186 66 160 90" stroke="${Ue}" stroke-width="11.5" stroke-linecap="round"/>
      <path d="M 150 50 L 159 40 L 168 50" stroke="${Ue}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 150 82 L 159 92 L 168 82" stroke="${Ue}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 162 44 Q 182 66 162 88" stroke="${Ze}" stroke-width="3.3" stroke-linecap="round" stroke-dasharray="2 8.5"/>
      <path d="M 150 50 L 159 40 L 168 50" stroke="${Ze}" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 150 82 L 159 92 L 168 82" stroke="${Ze}" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Coral/gold rocking energy ticks above & below the phone -->
    <g class="gesture-gyro-ticks">
      <path d="M 99 16 L 93 8" stroke="${Ue}" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M 121 16 L 127 8" stroke="${Ue}" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M 99 16 L 93 8" stroke="${Tn}" stroke-width="3" stroke-linecap="round"/>
      <path d="M 121 16 L 127 8" stroke="${Xl}" stroke-width="3" stroke-linecap="round"/>
    </g>

    <!-- Hand-held phone rocking around its lower pivot -->
    <g class="gesture-actor-rock">
      <g transform="translate(82 26)">
        <rect x="0" y="0" width="56" height="82" rx="13" fill="${Ue}" stroke="${Ue}" stroke-width="7"/>
        <rect x="1.5" y="1.5" width="53" height="79" rx="11.5" fill="${Ue}" stroke="${Ze}" stroke-width="3.4"/>
        <rect x="7" y="11" width="42" height="55" rx="5.5" fill="${Tn}" stroke="${Ze}" stroke-width="2.6"/>
        <path d="M 13 25 L 25 15" stroke="${Ue}" stroke-width="2.8" stroke-linecap="round" opacity="0.9"/>
        <line x1="22" y1="74" x2="34" y2="74" stroke="${Ze}" stroke-width="3.1" stroke-linecap="round"/>
      </g>
    </g>
  </svg>`}function Lx(i){const e=i?`<g transform="translate(82 48)">
        <path d="M 13.5 34 L 13.5 11.5 C 13.5 7.4 16.5 4.8 19.5 4.8 C 22.5 4.8 25.2 7.4 25.2 11.5 L 25.2 26.5 C 27.6 25.5 31.2 26.6 32.3 29.5 C 34.8 28.8 38.2 30.2 39 33.4 C 41.3 33.4 43.8 35.6 43.8 39.2 L 43.8 49.5 C 43.8 59.8 36.2 66.5 26 66.5 C 16.6 66.5 11 60.8 7.5 52.8 L 3.4 43.4 C 1.9 40 3.4 36.3 6.5 35.2 C 9.3 34.2 11.8 35.7 13.5 38.4 Z" fill="${Ue}" stroke="${Ue}" stroke-width="7" stroke-linejoin="round"/>
        <path d="M 13.5 34 L 13.5 11.5 C 13.5 7.4 16.5 4.8 19.5 4.8 C 22.5 4.8 25.2 7.4 25.2 11.5 L 25.2 26.5 C 27.6 25.5 31.2 26.6 32.3 29.5 C 34.8 28.8 38.2 30.2 39 33.4 C 41.3 33.4 43.8 35.6 43.8 39.2 L 43.8 49.5 C 43.8 59.8 36.2 66.5 26 66.5 C 16.6 66.5 11 60.8 7.5 52.8 L 3.4 43.4 C 1.9 40 3.4 36.3 6.5 35.2 C 9.3 34.2 11.8 35.7 13.5 38.4 Z" fill="${Ue}" stroke="${Ze}" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 16.2 12 C 16.2 9.4 17.6 7.8 19.4 7.8 C 21.2 7.8 22.5 9.4 22.5 12 L 22.5 15.6 L 16.2 15.6 Z" fill="${Tn}"/>
        <line x1="25.2" y1="26.5" x2="25.2" y2="36.5" stroke="${Ze}" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="32.3" y1="29.5" x2="32.3" y2="38.5" stroke="${Ze}" stroke-width="2.6" stroke-linecap="round"/>
      </g>`:`<g transform="translate(86 52)">
        <rect x="0" y="0" width="42" height="60" rx="21" fill="${Ue}" stroke="${Ue}" stroke-width="7"/>
        <path d="M 21 1.5 C 10.2 1.5 1.5 10.2 1.5 21 L 1.5 25.5 L 21 25.5 Z" fill="${Tn}"/>
        <path d="M 21 1.5 C 31.8 1.5 40.5 10.2 40.5 21 L 40.5 25.5 L 21 25.5 Z" fill="${Ue}"/>
        <rect x="1.5" y="1.5" width="39" height="57" rx="19.5" stroke="${Ze}" stroke-width="3.4"/>
        <line x1="1.5" y1="25.5" x2="40.5" y2="25.5" stroke="${Ze}" stroke-width="3.1" stroke-linecap="round"/>
        <line x1="21" y1="1.5" x2="21" y2="25.5" stroke="${Ze}" stroke-width="3.1" stroke-linecap="round"/>
      </g>`;return`<svg class="gesture-svg ${i?"gesture-flip-touch":"gesture-flip-pointer"}" data-scene="${i?"flip-touch":"flip-pointer"}" viewBox="0 0 200 152" fill="none" aria-hidden="true">
    <!-- Upward curved dashed toss arrow with white sticker halo -->
    <g class="gesture-track">
      <path d="M 96 120 Q 74 74 106 28" stroke="${Ue}" stroke-width="12" stroke-linecap="round"/>
      <path d="M 88 35 L 107 24 L 116 44" stroke="${Ue}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>

      <path d="M 95 117 Q 74 74 105 30" stroke="${Ze}" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="2 10"/>
      <path d="M 88 35 L 107 24 L 116 44" stroke="${Ze}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Playful coral & gold motion spark burst at the arrow tip -->
    <g class="gesture-spark">
      <path d="M 118 14 L 122 6" stroke="${Ue}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 129 22 L 138 17" stroke="${Ue}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 130 34 L 139 35" stroke="${Ue}" stroke-width="7" stroke-linecap="round"/>

      <path d="M 118 14 L 122 6" stroke="${Tn}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M 129 22 L 138 17" stroke="${Xl}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M 130 34 L 139 35" stroke="${Tn}" stroke-width="3.4" stroke-linecap="round"/>
    </g>

    <!-- Upward flick actor -->
    <g class="gesture-actor-flick">
      ${e}
    </g>
  </svg>`}function Dx(){return`<svg class="gesture-svg gesture-flip-gyro" data-scene="flip-gyro" viewBox="0 0 220 156" fill="none" aria-hidden="true">
    <!-- Upward curved flick arc with sticker halo -->
    <g class="gesture-track">
      <path d="M 132 122 Q 148 76 122 30" stroke="${Ue}" stroke-width="12" stroke-linecap="round"/>
      <path d="M 106 46 L 119 26 L 138 37" stroke="${Ue}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>

      <path d="M 132 120 Q 148 76 123 32" stroke="${Ze}" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="2 10"/>
      <path d="M 106 46 L 119 26 L 138 37" stroke="${Ze}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Wrist-flick energy bursts -->
    <g class="gesture-spark">
      <path d="M 98 18 L 91 9" stroke="${Ue}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 86 28 L 75 22" stroke="${Ue}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 98 18 L 91 9" stroke="${Tn}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M 86 28 L 75 22" stroke="${Xl}" stroke-width="3.4" stroke-linecap="round"/>
    </g>

    <!-- Shake/wobble ticks flanking the flicking phone -->
    <g class="gesture-gyro-shake">
      <path d="M 66 104 L 54 110" stroke="${Ue}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 68 122 L 56 130" stroke="${Ue}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 164 100 L 176 106" stroke="${Ue}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 162 118 L 174 126" stroke="${Ue}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 66 104 L 54 110" stroke="${Ze}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M 68 122 L 56 130" stroke="${Ze}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M 164 100 L 176 106" stroke="${Ze}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M 162 118 L 174 126" stroke="${Ze}" stroke-width="3.2" stroke-linecap="round"/>
    </g>

    <!-- Upward wrist-flick phone (portrait device, no hand/mouse track) -->
    <g class="gesture-actor-phone-flick">
      <g transform="translate(84 60)">
        <rect x="0" y="0" width="52" height="78" rx="12" fill="${Ue}" stroke="${Ue}" stroke-width="7"/>
        <rect x="1.5" y="1.5" width="49" height="75" rx="10.5" fill="${Ue}" stroke="${Ze}" stroke-width="3.4"/>
        <rect x="6.5" y="10.5" width="39" height="52" rx="5" fill="${Tn}" stroke="${Ze}" stroke-width="2.5"/>
        <path d="M 12 24 L 23 14" stroke="${Ue}" stroke-width="2.7" stroke-linecap="round" opacity="0.9"/>
        <line x1="20" y1="70" x2="32" y2="70" stroke="${Ze}" stroke-width="3.1" stroke-linecap="round"/>
      </g>
    </g>
  </svg>`}function Ix(i,e){let t;return i==="drag"?e==="gyro"?t=Px():e==="touch"?t=Rx():t=Cx():e==="gyro"?t=Dx():t=Lx(e==="touch"),{key:`${i}:${e}`,stage:i,modality:e,svg:t}}function kx(i){try{if(i.matchMedia?.("(pointer: coarse)").matches||"ontouchstart"in i&&navigator.maxTouchPoints>0)return!0}catch{}return!1}function Fx(){try{const i=navigator.userAgentData;if(i&&typeof i.mobile=="boolean")return i.mobile;const e=navigator.userAgent||"";return/Mobi|Android|iPhone|iPad|iPod|HarmonyOS|MicroMessenger/i.test(e)}catch{return!1}}function zx(i){try{const e=i.wx;return!!e&&typeof e.startAccelerometer=="function"&&typeof e.onAccelerometerChange=="function"}catch{return!1}}function Bx(i){try{const e=i.DeviceOrientationEvent,t=i.DeviceMotionEvent;return typeof e?.requestPermission=="function"||typeof t?.requestPermission=="function"}catch{return!1}}function Gh(i){return`${i.width}x${i.height}|${i.pointer}|${i.touchPoints}|${i.formFactor}|${i.gyroSupported}|${i.gyroPermission}|${i.gyroEnabled}`}class Ux{snapshot;listeners=new Set;cleanups=[];pointerOverride=null;gyroEnabled=!1;gyroSupportedOverride=null;gyroPermissionOverride=null;permissionProbe=null;permissionStatuses=[];disposed=!1;constructor(){this.snapshot=this.read(),this.bind(),this.probePermissions()}getSnapshot(){return this.snapshot}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}setGyroEnabled(e){e?(this.gyroEnabled=!0,this.gyroSupportedOverride=!0,this.gyroPermissionOverride="granted"):this.gyroEnabled=!1,this.refresh()}setGyroPermission(e){this.gyroPermissionOverride===e&&this.permissionProbe===null||(this.gyroPermissionOverride=e,this.refresh())}refresh(){if(this.disposed)return;const e=this.read();if(Gh(e)!==Gh(this.snapshot)){this.snapshot=e;for(const t of this.listeners)t(e)}}dispose(){this.disposed=!0;for(const e of this.cleanups)e();this.cleanups.length=0;for(const e of this.permissionStatuses)try{e.onchange=null}catch{}this.permissionStatuses=[],this.listeners.clear()}read(){if(typeof window>"u")return Oh({width:1,height:1,pointer:"fine",gyroSupported:!1,gyroEnabled:!1});const e=window;let t=1,n=1;try{const m=e.visualViewport;t=Math.round(m?.width||e.innerWidth||1),n=Math.round(m?.height||e.innerHeight||1)}catch{}const s=kx(e),r=this.pointerOverride??(s?"coarse":"fine");let a=0;try{a=navigator.maxTouchPoints||0}catch{a=0}const o=Fx(),l=(()=>{try{return"DeviceOrientationEvent"in e||"DeviceMotionEvent"in e}catch{return!1}})(),c=zx(e),h=o||r==="coarse"||a>0||c,u=l&&h||c,d=this.gyroSupportedOverride??u,f=Bx(e),g=d?f?"prompt":"granted":"unsupported",v=d?this.gyroPermissionOverride??this.permissionProbe??g:"unsupported";return Oh({width:t,height:n,pointer:r,touchPoints:a,mobileHint:o,gyroSupported:d,gyroPermission:v,gyroEnabled:this.gyroEnabled&&d})}bind(){if(typeof window>"u")return;const e=window,t=()=>this.refresh();e.addEventListener("resize",t,{passive:!0}),this.cleanups.push(()=>e.removeEventListener("resize",t));try{e.visualViewport?.addEventListener("resize",t,{passive:!0});const r=e.visualViewport;this.cleanups.push(()=>r?.removeEventListener("resize",t))}catch{}e.addEventListener("orientationchange",t,{passive:!0}),this.cleanups.push(()=>e.removeEventListener("orientationchange",t));try{const r=e.screen?.orientation;r?.addEventListener&&(r.addEventListener("change",t),this.cleanups.push(()=>r.removeEventListener("change",t)))}catch{}const n=r=>{const a=r.pointerType==="mouse"?"fine":"coarse";this.pointerOverride!==a&&(this.pointerOverride=a,this.refresh())};e.addEventListener("pointerdown",n,{capture:!0,passive:!0}),this.cleanups.push(()=>e.removeEventListener("pointerdown",n,{capture:!0}));const s=()=>{this.pointerOverride!=="coarse"&&(this.pointerOverride="coarse",this.refresh())};e.addEventListener("touchstart",s,{capture:!0,passive:!0}),this.cleanups.push(()=>e.removeEventListener("touchstart",s,{capture:!0}));try{const r=e.matchMedia?.("(pointer: coarse)");if(r?.addEventListener){const a=()=>{this.pointerOverride=null,this.refresh()};r.addEventListener("change",a),this.cleanups.push(()=>r.removeEventListener("change",a))}}catch{}}async probePermissions(){if(typeof navigator>"u"||!navigator.permissions?.query)return;const e=[];for(const t of["accelerometer","gyroscope"])try{const n=await navigator.permissions.query({name:t});if(this.disposed)return;e.push(n.state),this.permissionStatuses.push(n);try{n.addEventListener("change",this.onPermissionStatusChange)}catch{n.onchange=this.onPermissionStatusChange}}catch{}this.disposed||e.length===0||(e.includes("denied")?this.permissionProbe="denied":e.every(t=>t==="granted")?this.permissionProbe="granted":this.permissionProbe="prompt",this.refresh())}onPermissionStatusChange=()=>{if(this.disposed||this.permissionStatuses.length===0)return;const e=this.permissionStatuses.map(t=>t.state);e.includes("denied")?this.permissionProbe="denied":e.every(t=>t==="granted")?this.permissionProbe="granted":this.permissionProbe="prompt",this.refresh()}}const Nx=1400,Ox=4500,Gx=12e3,Hx=24e3,Vx=5600;class Wx{el;monitor;unsubscribe;options;suppressed=!1;visible=!1;currentStage=null;renderedKey="";hasTilted=!1;hasFlipped=!1;lastActivityMs=0;lastShownMs=0;bootTimer=null;flipFollowupTimer=null;hideTimer=null;idleInterval=null;forcedStage;constructor(e,t={}){if(this.options={respectUrlHint:t.respectUrlHint??!0,bootDelayMs:t.bootDelayMs??Nx,flipFollowupDelayMs:t.flipFollowupDelayMs??Ox,idleThresholdMs:t.idleThresholdMs??Gx,idleNudgeIntervalMs:t.idleNudgeIntervalMs??Hx,loopShowDurationMs:t.loopShowDurationMs??Vx},this.forcedStage=t.forcedStage!==void 0?t.forcedStage:this.options.respectUrlHint?Ax():null,this.el=document.createElement("div"),this.el.className="gesture-hint",this.el.setAttribute("aria-hidden","true"),e.appendChild(this.el),this.monitor=new Ux,this.unsubscribe=this.monitor.subscribe(n=>this.handleEnvironmentChange(n)),this.syncEnvironmentAttributes(this.monitor.getSnapshot()),this.lastActivityMs=performance.now(),this.lastShownMs=0,this.forcedStage){this.show(this.forcedStage,!1);return}this.bootTimer=window.setTimeout(()=>{this.bootTimer=null,!this.hasTilted&&!this.suppressed&&this.show("drag",!1)},this.options.bootDelayMs),this.idleInterval=window.setInterval(()=>{if(this.suppressed||this.visible)return;const n=performance.now(),s=n-this.lastActivityMs,r=n-this.lastShownMs;if(s>=this.options.idleThresholdMs&&r>=this.options.idleNudgeIntervalMs){const a=this.hasTilted?"flip":"drag";this.show(a,!0)}},2e3)}getEnvironment(){return this.monitor.getSnapshot()}getModality(){return go(this.monitor.getSnapshot())}setInputMode(e){const t=e==="GYRO"||e==="gyro";this.monitor.setGyroEnabled(t),this.visible&&this.currentStage&&this.renderSvg(this.currentStage)}setGyroEnabled(e){this.monitor.setGyroEnabled(e),this.visible&&this.currentStage&&this.renderSvg(this.currentStage)}setGyroPermission(e){this.monitor.setGyroPermission(e),this.visible&&this.currentStage&&this.renderSvg(this.currentStage)}setSuppressed(e){this.suppressed=e,e?this.hide():this.lastActivityMs=performance.now()}notifyTiltOrDrag(){this.forcedStage||(this.lastActivityMs=performance.now(),this.visible&&this.hide(),this.hasTilted||(this.hasTilted=!0,this.clearBootTimer(),!this.hasFlipped&&this.flipFollowupTimer===null&&(this.flipFollowupTimer=window.setTimeout(()=>{this.flipFollowupTimer=null,!this.hasFlipped&&!this.suppressed&&this.show("flip",!0)},this.options.flipFollowupDelayMs))))}notifyFlip(){this.forcedStage||(this.lastActivityMs=performance.now(),this.hasTilted=!0,this.hasFlipped=!0,this.clearBootTimer(),this.clearFlipFollowupTimer(),this.visible&&this.hide())}notifyInteraction(){this.forcedStage||(this.lastActivityMs=performance.now(),this.visible&&this.hide())}show(e,t=!0){this.suppressed&&!this.forcedStage||(this.currentStage=e,this.renderSvg(e),this.visible=!0,this.lastShownMs=performance.now(),this.el.dataset.stage=e,this.el.classList.add("is-visible"),this.clearHideTimer(),t&&(this.hideTimer=window.setTimeout(()=>{this.hideTimer=null,this.hide()},this.options.loopShowDurationMs)))}hide(){this.clearHideTimer(),this.visible=!1,this.el.classList.remove("is-visible")}dispose(){this.unsubscribe(),this.monitor.dispose(),this.clearBootTimer(),this.clearFlipFollowupTimer(),this.clearHideTimer(),this.idleInterval!==null&&(window.clearInterval(this.idleInterval),this.idleInterval=null),this.el.remove()}handleEnvironmentChange(e){this.syncEnvironmentAttributes(e),this.visible&&this.currentStage&&this.renderSvg(this.currentStage)}syncEnvironmentAttributes(e){this.el.dataset.device=e.formFactor,this.el.dataset.pointer=e.pointer,this.el.dataset.gyroSupported=e.gyroSupported?"1":"0",this.el.dataset.gyroPermission=e.gyroPermission,this.el.dataset.gyroEnabled=e.gyroEnabled?"1":"0",this.el.dataset.modality=go(e)}renderSvg(e){const t=this.monitor.getSnapshot(),n=go(t),s=Ix(e,n),r=`${s.key}:${t.formFactor}`;this.renderedKey!==r&&(this.renderedKey=r,this.el.dataset.modality=n,this.el.dataset.scene=s.key,this.el.innerHTML=s.svg)}clearBootTimer(){this.bootTimer!==null&&(window.clearTimeout(this.bootTimer),this.bootTimer=null)}clearFlipFollowupTimer(){this.flipFollowupTimer!==null&&(window.clearTimeout(this.flipFollowupTimer),this.flipFollowupTimer=null)}clearHideTimer(){this.hideTimer!==null&&(window.clearTimeout(this.hideTimer),this.hideTimer=null)}}const Ai=["low","medium","high"],Bs={low:-60,medium:0,high:60},Xx=24,Hh=120/360*2*Math.PI*Xx;function vo(i,e,t){return i<e?e:i>t?t:i}function Us(i){return Ai.indexOf(i)}function Vh(i){return i<-30?"low":i>30?"high":"medium"}class qx{element;arcFillPath;rotorEl;detentButtons=new Map;onSelectFlame;onInteract;flame;labels={groupAria:"Gas stove heat knob",hint:"Twist or tap to adjust heat",flameLabels:{low:"Low",medium:"Medium",high:"High"}};activePointerId=null;dragStartX=0;dragStartY=0;dragStartAngle=0;currentAngle=0;isDragging=!1;suppressNextClick=!1;constructor(e){this.flame=e.initialFlame??"medium",this.currentAngle=Bs[this.flame],this.onSelectFlame=e.onSelectFlame,this.onInteract=e.onInteract;const t=document.createElement("div");t.className="stove-knob",t.dataset.stoveKnob="",t.dataset.flameLevel=this.flame,t.tabIndex=0,t.setAttribute("role","slider"),t.setAttribute("aria-valuemin","0"),t.setAttribute("aria-valuemax","2"),t.innerHTML=`
      <svg class="stove-knob-scale" viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <path
          class="stove-arc-track"
          d="M 7.22 16 A 24 24 0 0 1 48.78 16"
          stroke-linecap="round"
        />
        <path
          class="stove-arc-fill"
          d="M 7.22 16 A 24 24 0 0 1 48.78 16"
          stroke-linecap="round"
        />
      </svg>
      <button type="button" class="stove-detent is-low" data-flame="low" tabindex="-1">
        <span class="stove-detent-dot" aria-hidden="true"></span>
      </button>
      <button type="button" class="stove-detent is-medium" data-flame="medium" tabindex="-1">
        <span class="stove-detent-dot" aria-hidden="true"></span>
      </button>
      <button type="button" class="stove-detent is-high" data-flame="high" tabindex="-1">
        <span class="stove-detent-dot" aria-hidden="true"></span>
      </button>
      <div class="stove-knob-bezel" aria-hidden="true">
        <div class="stove-knob-rotor">
          <div class="stove-knob-ridge">
            <span class="stove-knob-pointer"></span>
          </div>
        </div>
      </div>
    `,this.element=t,this.arcFillPath=t.querySelector(".stove-arc-fill"),this.rotorEl=t.querySelector(".stove-knob-rotor");for(const n of Ai){const s=t.querySelector(`[data-flame="${n}"]`);s.addEventListener("click",r=>{if(r.stopPropagation(),this.suppressNextClick){this.suppressNextClick=!1;return}this.onInteract?.(),this.selectFlame(n)}),this.detentButtons.set(n,s)}t.addEventListener("pointerdown",this.handlePointerDown),window.addEventListener("pointermove",this.handlePointerMove),window.addEventListener("pointerup",this.handlePointerUp),window.addEventListener("pointercancel",this.handlePointerUp),t.addEventListener("click",this.handleRootClick),t.addEventListener("keydown",this.handleKeyDown),this.syncVisuals(this.currentAngle)}setFlame(e){this.flame=e,this.isDragging||(this.currentAngle=Bs[e]),this.syncVisuals(this.isDragging?this.currentAngle:Bs[e])}setLabels(e){this.labels=e,this.syncAria()}dispose(){this.element.removeEventListener("pointerdown",this.handlePointerDown),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),window.removeEventListener("pointercancel",this.handlePointerUp),this.element.removeEventListener("click",this.handleRootClick),this.element.removeEventListener("keydown",this.handleKeyDown)}selectFlame(e){const t=e!==this.flame;this.flame=e,this.currentAngle=Bs[e],this.syncVisuals(this.currentAngle),t&&this.onSelectFlame(e)}cycleFlame(){const e=Us(this.flame),t=Ai[(e+1)%Ai.length];this.selectFlame(t)}syncVisuals(e){this.element.dataset.flameLevel=this.flame,this.rotorEl.style.transform=`rotate(${e.toFixed(1)}deg)`;const t=vo((e+60)/120,0,1),n=Math.max(4,t*Hh);this.arcFillPath.style.strokeDasharray=`${n.toFixed(2)} ${(Hh+8).toFixed(2)}`;for(const[s,r]of this.detentButtons){const a=s===this.flame,o=Us(s)<=Us(this.flame);r.classList.toggle("is-active",a),r.classList.toggle("is-lit",o),r.setAttribute("aria-pressed",a?"true":"false")}this.syncAria()}syncAria(){const e=Us(this.flame),t=this.labels.flameLabels[this.flame];this.element.setAttribute("aria-valuenow",String(e)),this.element.setAttribute("aria-valuetext",t),this.element.setAttribute("aria-label",`${this.labels.groupAria}: ${t}`),this.element.title=`${this.labels.groupAria} · ${t} (${this.labels.hint})`;for(const[n,s]of this.detentButtons){const r=this.labels.flameLabels[n];s.title=r,s.setAttribute("aria-label",r)}}handlePointerDown=e=>{e.button!==0&&e.pointerType==="mouse"||(e.stopPropagation(),this.activePointerId=e.pointerId,this.dragStartX=e.clientX,this.dragStartY=e.clientY,this.dragStartAngle=Bs[this.flame],this.currentAngle=this.dragStartAngle,this.isDragging=!1)};handlePointerMove=e=>{if(this.activePointerId!==e.pointerId)return;const t=e.clientX-this.dragStartX,n=e.clientY-this.dragStartY,s=Math.hypot(t,n);if(!this.isDragging&&s>=7){this.isDragging=!0,this.element.classList.add("is-dragging"),this.onInteract?.();try{this.element.setPointerCapture(e.pointerId)}catch{}}if(!this.isDragging)return;const r=this.element.getBoundingClientRect(),a=r.left+r.width*.5,o=r.top+r.height*.5,l=Math.hypot(e.clientX-a,e.clientY-o);let c;if(l>r.width*.55){const u=Math.atan2(e.clientX-a,-(e.clientY-o));c=vo(u*180/Math.PI,-66,66)}else c=vo(this.dragStartAngle+t*2.25,-66,66);this.currentAngle=c;const h=Vh(c);h!==this.flame&&(this.flame=h,this.onSelectFlame(h)),this.syncVisuals(c)};handlePointerUp=e=>{if(this.activePointerId!==e.pointerId)return;try{this.element.hasPointerCapture?.(e.pointerId)&&this.element.releasePointerCapture(e.pointerId)}catch{}const t=this.isDragging;if(this.activePointerId=null,this.isDragging=!1,this.element.classList.remove("is-dragging"),t){this.suppressNextClick=!0;const n=Vh(this.currentAngle);this.selectFlame(n),window.setTimeout(()=>{this.suppressNextClick=!1},60)}};handleRootClick=e=>{if(this.suppressNextClick){this.suppressNextClick=!1;return}e.target?.closest?.("[data-flame]")||(this.onInteract?.(),this.cycleFlame())};handleKeyDown=e=>{const t=Us(this.flame);e.code==="ArrowRight"||e.code==="ArrowUp"?(e.preventDefault(),e.stopPropagation(),this.onInteract?.(),this.selectFlame(Ai[Math.min(Ai.length-1,t+1)])):e.code==="ArrowLeft"||e.code==="ArrowDown"?(e.preventDefault(),e.stopPropagation(),this.onInteract?.(),this.selectFlame(Ai[Math.max(0,t-1)])):e.code==="Home"?(e.preventDefault(),e.stopPropagation(),this.onInteract?.(),this.selectFlame("low")):e.code==="End"?(e.preventDefault(),e.stopPropagation(),this.onInteract?.(),this.selectFlame("high")):(e.code==="Enter"||e.code==="Space")&&(e.preventDefault(),e.stopPropagation(),this.onInteract?.(),this.cycleFlame())}}const Yx=.5;function $x(){if(typeof window>"u")return null;const i=window.AudioContext??window.webkitAudioContext;if(!i)return null;try{return new i}catch{return null}}class Zx{ctx;noiseBuffer=null;createContext;isMuted;injectedContext;constructor(e={}){this.ctx=e.context??null,this.injectedContext=!!e.context,this.createContext=e.createContext??$x,this.isMuted=e.isMuted??(()=>!1)}unlock(){const e=this.ensureContext();e&&e.state==="suspended"&&e.resume?.().catch(()=>{})}dispose(){this.ctx&&!this.injectedContext&&this.ctx.close?.().catch(()=>{}),this.ctx=null,this.noiseBuffer=null}ensureContext(){if(this.ctx)return this.ctx;const e=this.createContext();return e?(this.ctx=e,e):null}ready(){if(this.isMuted())return null;const e=this.ensureContext();return e?(e.state==="suspended"&&e.resume?.().catch(()=>{}),e):null}getNoise(e){if(this.noiseBuffer)return this.noiseBuffer;try{const t=Math.max(1,Math.floor(e.sampleRate*Yx)),n=e.createBuffer(1,t,e.sampleRate),s=n.getChannelData(0);for(let r=0;r<t;r+=1)s[r]=Math.random()*2-1;return this.noiseBuffer=n,n}catch{return null}}playStepper(e=0){const t=this.ready();if(!t)return;const n=t.currentTime,s=e*37%7*14;try{const a=t.createOscillator();a.type="square",a.frequency.setValueAtTime(1850+s,n),a.frequency.exponentialRampToValueAtTime(930+s,n+.022);const o=t.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.035,n+.002),o.gain.exponentialRampToValueAtTime(1e-4,n+.03),a.connect(o).connect(t.destination),a.start(n),a.stop(n+.034)}catch{}const r=this.getNoise(t);if(r)try{const a=t.createBufferSource();a.buffer=r;const o=t.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(2600+s,n),o.Q.setValueAtTime(3.8,n);const l=t.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.exponentialRampToValueAtTime(.05,n+.003),l.gain.exponentialRampToValueAtTime(1e-4,n+.026),a.connect(o).connect(l).connect(t.destination),a.start(n,Math.random()*.4,.03)}catch{}}playTear(e=0,t=.5){const n=this.ready();if(!n)return;const s=this.getNoise(n);if(!s)return;const r=n.currentTime,a=.035+Math.max(0,Math.min(1,t))*.075,o=1600+e*173%900;try{const l=n.createBufferSource();l.buffer=s;const c=n.createBiquadFilter();c.type="bandpass",c.Q.setValueAtTime(1.8,r),c.frequency.setValueAtTime(o,r),c.frequency.exponentialRampToValueAtTime(o*.55,r+.045);const h=n.createGain();h.gain.setValueAtTime(1e-4,r),h.gain.exponentialRampToValueAtTime(a,r+.004),h.gain.exponentialRampToValueAtTime(1e-4,r+.055),l.connect(c).connect(h).connect(n.destination),l.start(r,Math.random()*.35,.06)}catch{}}playPaperRip(){const e=this.ready();if(!e)return;const t=e.currentTime,n=this.getNoise(e);if(n)try{const s=e.createBufferSource();s.buffer=n,s.loop=!0;const r=e.createBiquadFilter();r.type="highpass",r.frequency.setValueAtTime(2200,t);const a=e.createBiquadFilter();a.type="bandpass",a.Q.setValueAtTime(2.4,t),a.frequency.setValueAtTime(1150,t),a.frequency.exponentialRampToValueAtTime(4900,t+.16);const o=e.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.16,t+.012),o.gain.setValueAtTime(.13,t+.12),o.gain.exponentialRampToValueAtTime(1e-4,t+.19),s.connect(r).connect(a).connect(o).connect(e.destination),s.start(t),s.stop(t+.2);const l=e.createBufferSource();l.buffer=n;const c=e.createBiquadFilter();c.type="highpass",c.frequency.setValueAtTime(3200,t+.165);const h=e.createGain();h.gain.setValueAtTime(1e-4,t),h.gain.setValueAtTime(1e-4,t+.16),h.gain.exponentialRampToValueAtTime(.14,t+.166),h.gain.exponentialRampToValueAtTime(1e-4,t+.185),l.connect(c).connect(h).connect(e.destination),l.start(t,.05,.2)}catch{}}playStamp(){const e=this.ready();if(!e)return;const t=e.currentTime;try{const s=e.createOscillator();s.type="sine",s.frequency.setValueAtTime(118,t),s.frequency.exponentialRampToValueAtTime(42,t+.09);const r=e.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(.26,t+.005),r.gain.exponentialRampToValueAtTime(1e-4,t+.11),s.connect(r).connect(e.destination),s.start(t),s.stop(t+.12)}catch{}const n=this.getNoise(e);if(n)try{const s=e.createBufferSource();s.buffer=n;const r=e.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(900,t);const a=e.createGain();a.gain.setValueAtTime(.12,t),a.gain.exponentialRampToValueAtTime(1e-4,t+.03),s.connect(r).connect(a).connect(e.destination),s.start(t,.12,.035)}catch{}}playShutter(){const e=this.ready();if(!e)return;const t=e.currentTime,n=this.getNoise(e);if(n)try{const s=e.createBufferSource();s.buffer=n;const r=e.createBiquadFilter();r.type="highpass",r.frequency.setValueAtTime(1800,t);const a=e.createGain();a.gain.setValueAtTime(.12,t),a.gain.exponentialRampToValueAtTime(1e-4,t+.014),s.connect(r).connect(a).connect(e.destination),s.start(t,.2,.02)}catch{}try{const s=e.createOscillator();s.type="sawtooth",s.frequency.setValueAtTime(214,t+.02),s.frequency.linearRampToValueAtTime(228,t+.12),s.frequency.linearRampToValueAtTime(218,t+.38);const r=e.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(1150,t),r.Q.setValueAtTime(2,t);const a=e.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.setValueAtTime(1e-4,t+.018),a.gain.exponentialRampToValueAtTime(.045,t+.04),a.gain.setValueAtTime(.038,t+.3),a.gain.exponentialRampToValueAtTime(1e-4,t+.42),s.connect(r).connect(a).connect(e.destination),s.start(t),s.stop(t+.44)}catch{}}playTab(){const e=this.ready();if(!e)return;const t=e.currentTime;try{const n=e.createOscillator();n.type="triangle",n.frequency.setValueAtTime(760,t),n.frequency.exponentialRampToValueAtTime(520,t+.035);const s=e.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(.05,t+.004),s.gain.exponentialRampToValueAtTime(1e-4,t+.055),n.connect(s).connect(e.destination),n.start(t),n.stop(t+.06)}catch{}}}const Wh=12,Kx=6,jx=4,Jx=1e3;function Qx(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function ey(i=7,e=Jx,t=jx){const n=Qx(i),s=Math.ceil(e/t)+1,r=new Map;return{jitter:Array.from({length:s},(o,l)=>{const c=l*t,h=Math.floor(c/Wh);return c-h*Wh<Kx?0:(r.has(h)||r.set(h,(n()-.5)*2),r.get(h)??0)}),step:t,span:e}}function Xr(i,e,t,n=2.2){const s=Math.max(0,Math.min(1,e)),r=Math.max(.04,Math.min(.96,t)),a=Math.max(r,1-r),o=[];for(let l=0;l<i.jitter.length;l+=1){const c=Math.min(1,l*i.step/i.span),h=s>0&&(s>=1||Math.abs(c-r)<=s*a),u=Math.max(0,i.jitter[l]+.35),d=h?u*n*(.55+.45*s):0;o.push(`${(c*100).toFixed(2)}% ${d.toFixed(2)}%`)}return`polygon(0% 0%, ${o.join(", ")}, 100% 100%, 0% 100%)`}const Xh=104,ty=106,ny=103,iy=["11011001100","11001101100","11001100110","10010011000","10010001100","10001001100","10011001000","10011000100","10001100100","11001001000","11001000100","11000100100","10110011100","10011011100","10011001110","10111001100","10011101100","10011100110","11001110010","11001011100","11001001110","11011100100","11001110100","11101101110","11101001100","11100101100","11100100110","11101100100","11100110100","11100110010","11011011000","11011000110","11000110110","10100011000","10001011000","10001000110","10110001000","10001101000","10001100010","11010001000","11000101000","11000100010","10110111000","10110001110","10001101110","10111011000","10111000110","10001110110","11101110110","11010001110","11000101110","11011101000","11011100010","11011101110","11101011000","11101000110","11100010110","11101101000","11101100010","11100011010","11101111010","11001000010","11110001010","10100110000","10100001100","10010110000","10010000110","10000101100","10000100110","10110010000","10110000100","10011010000","10011000010","10000110100","10000110010","11000010010","11001010000","11110111010","11000010100","10001111010","10100111100","10010111100","10010011110","10111100100","10011110100","10011110010","11110100100","11110010100","11110010010","11011011110","11011110110","11110110110","10101111000","10100011110","10001011110","10111101000","10111100010","11110101000","11110100010","10111011110","10111101110","11101011110","11110101110","11010000100","11010010000","11010011100","1100011101011"];function sy(i){if(i.length===0)throw new RangeError("Code128B requires at least one character");const e=[];for(let o=0;o<i.length;o+=1){const l=i.charCodeAt(o);if(l<32||l>126)throw new RangeError(`Code128B only supports printable ASCII (32–126); got U+${l.toString(16)} at index ${o}`);e.push(l-32)}let t=Xh;for(let o=0;o<e.length;o+=1)t+=e[o]*(o+1);t%=ny;const r=[Xh,...e,t,ty].map(o=>iy[o]).join(""),a=new Uint8Array(r.length);for(let o=0;o<r.length;o+=1)a[o]=r.charCodeAt(o)===49?1:0;return{text:i,values:e,checksum:t,modules:a,moduleCount:a.length}}function ry(i,e,t,n,s,r,a={}){const o=a.quietZoneModules??10,l=sy(e),c=l.moduleCount+o*2,h=s/c;i.fillStyle=a.color??"#211c18";let u=o,d=-1;const f=g=>{if(d<0)return;const v=t+Math.round(d*h),m=t+Math.round(g*h);m>v&&i.fillRect(v,n,m-v,r),d=-1};for(let g=0;g<l.modules.length;g+=1){const v=l.modules[g]===1;v&&d<0&&(d=u),v||f(u),u+=1}return f(u),{x:t,y:n,width:s,height:r,moduleWidth:h,moduleCount:l.moduleCount,quietZoneModules:o,checksum:l.checksum}}const ay={zh:{reportSubtitle:"滋滋厨房检疫单",item:"品名",score:"综合得分",golden:"金黄",raw:"夹生",burnt:"焦糊",flips:"翻面",plated:"入盘",escaped:"飞出锅外",chefNote:"厨师长备注",spilledHeadline:"全部飞出锅外",spilledSub:"空锅通缉 · 0 分",receiptTag:"热敏小票",gifTag:"翻车动图",polaroidTag:"厨房检疫拍立得",scoreValue:i=>`${i} 分`,flipsValue:i=>`${i} 次`,platedValue:(i,e)=>`${i} / ${e} 块`,escapedValue:(i,e)=>`${i} / ${e} 块`},en:{reportSubtitle:"SKILLET REPORT",item:"ITEM",score:"SCORE",golden:"GOLDEN",raw:"RAW",burnt:"BURNT",flips:"FLIPS",plated:"IN PAN",escaped:"ESCAPED",chefNote:"CHEF NOTE",spilledHeadline:"EVERYTHING FLIPPED OUT",spilledSub:"EMPTY PAN · 0 POINTS",receiptTag:"THERMAL RECEIPT",gifTag:"FAIL CLIP",polaroidTag:"KITCHEN INSPECTION POLAROID",scoreValue:i=>`${i} / 100`,flipsValue:i=>`${i}`,platedValue:(i,e)=>`${i} / ${e}`,escapedValue:(i,e)=>`${i} / ${e}`}};function or(i){return ay[i]}function ql(i,e){return e==="zh"?i.chefLineZh:i.chefLineEn}function Yl(i,e){const t=en(e);return i.grade==="SPILLED"?`0 · ${t.gradeLabels.SPILLED}`:t.gradeLabels[i.grade]}function oy(i,e){const t=e.replace(/[^a-zA-Z0-9]/g,"").toUpperCase()||"SIZZLE",n=(i.grade==="S+"?"SPLUS":i.grade.replace(/[^A-Z0-9]/g,""))||"PLATE",s=String(Math.max(0,Math.min(100,Math.round(i.score)))).padStart(2,"0");return`SIZZLE-${t}-${n}-${s}`}const ly=.299,cy=.587,hy=.114;function uy(i){return i<0?0:i>255?255:i}function dy(i,e={}){const t=Math.max(0,Math.floor(i.width)),n=Math.max(0,Math.floor(i.height)),s=i.data,r=new Uint8ClampedArray(t*n*4);if(t===0||n===0||s.length<t*n*4)return r;const a=e.alphaThreshold??24,o=e.threshold??129,l=e.autoLevels??!0,c=Math.min(.45,Math.max(0,e.lowPercentile??.01)),h=Math.min(.99,Math.max(.55,e.highPercentile??.99)),u=t*n,d=new Float32Array(u),f=new Uint8Array(u),g=new Uint32Array(256);let v=0;for(let y=0,x=0;y<u;y+=1,x+=4){if(s[x+3]<a){d[y]=255,f[y]=0;continue}const b=s[x]*ly+s[x+1]*cy+s[x+2]*hy;d[y]=b,f[y]=1,g[Math.round(uy(b))]+=1,v+=1}if(v===0)return r;let m=0,p=255;if(l){const y=Math.floor(v*c),x=Math.ceil(v*h);let E=0;for(let b=0;b<256;b+=1)if(E+=g[b],E>=y){m=b;break}E=0;for(let b=0;b<256;b+=1)if(E+=g[b],E>=x){p=b;break}p-m<8&&(m=0,p=255)}const S=Math.max(1,p-m);if(l)for(let y=0;y<u;y+=1)f[y]&&(d[y]=(d[y]-m)/S*255);for(let y=0;y<n;y+=1){const x=y*t;for(let E=0;E<t;E+=1){const b=x+E;if(!f[b])continue;const T=d[b],L=T<o?0:255,M=Math.floor((T-L)/8),_=b*4;L===0&&(r[_]=0,r[_+1]=0,r[_+2]=0,r[_+3]=255);const A=(I,k)=>{if(I<0||I>=t||k<0||k>=n)return;const R=k*t+I;f[R]&&(d[R]+=M)};A(E+1,y),A(E+2,y),A(E-1,y+1),A(E,y+1),A(E+1,y+1),A(E,y+2)}}return r}const fs=1080,$s=1350,bl=1e3,hd=800,Pi=320,ud=10,dd=30,fy=380*1024,py=280*1024,Zs="SIZZLE",my="brainrush.run/sizzle",qr="https://brainrush.run/sizzle/",et={linen:"#ECE6DA",paper:"#FBF7ED",thermalInk:"#211C18",ink:"#2E231D",stamp:"#B4361C",coral:"#E8532A",goldenBright:"#D18A2E",raw:"#D8968A",burnt:"#231D1B",card:"#FFFDF7",watermark:"#938674"},gy='"PingFang SC", "Noto Sans CJK SC", "Source Han Sans SC", "Hiragino Sans GB", "Microsoft YaHei", "WenQuanYi Micro Hei", sans-serif',ba='"Fredoka", "Arial Rounded MT Bold", ui-rounded, "Helvetica Neue", sans-serif',fd='"IBM Plex Mono", "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace';function Qn(i,e){const t=document.createElement("canvas");return t.width=Math.max(1,Math.floor(i)),t.height=Math.max(1,Math.floor(e)),t}function di(i){const e=i.getContext("2d");if(!e)throw new Error("2D canvas context unavailable");return e}function zi(i,e,t,n,s,r){const a=Math.max(0,Math.min(r,n/2,s/2));i.beginPath(),i.moveTo(e+a,t),i.lineTo(e+n-a,t),i.quadraticCurveTo(e+n,t,e+n,t+a),i.lineTo(e+n,t+s-a),i.quadraticCurveTo(e+n,t+s,e+n-a,t+s),i.lineTo(e+a,t+s),i.quadraticCurveTo(e,t+s,e,t+s-a),i.lineTo(e,t+a),i.quadraticCurveTo(e,t,e+a,t),i.closePath()}function Rn(i,e,t,n,s,r,a){zi(i,e,t,n,s,r),i.fillStyle=a,i.fill()}function $l(i,e,t,n,s,r,a,o){zi(i,e,t,n,s,r),i.strokeStyle=a,i.lineWidth=o,i.stroke()}function Zl(i){let e=i>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967295)}function pt(i,e,t,n,s="sans"){if(e==="zh"){i.font=`${n} ${t}px ${gy}`;return}const r=s==="mono"?fd:ba;i.font=`${n} ${t}px ${r}`}function Os(i,e,t,n,s){const r=Array.from(e),a=r.map(h=>i.measureText(h).width),o=a.reduce((h,u)=>h+u,0)+s*Math.max(0,r.length-1);let l=t-o/2;const c=i.textAlign;i.textAlign="left";for(let h=0;h<r.length;h+=1)i.fillText(r[h],l,n),l+=a[h]+s;i.textAlign=c}function ir(i,e,t,n=3){const s=e.replace(/\s+/g," ").trim();if(!s)return[""];const r=s.match(/[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]|[^\s\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]+|\s+/g)??[s],a=[];let o="";const l=()=>{const u=o.trim();u&&a.push(u),o=""};for(const u of r){if(/^\s+$/.test(u)){o&&!o.endsWith(" ")&&(o+=" ");continue}const d=o+u;if(i.measureText(d).width<=t||o.length===0)if(o.length===0&&i.measureText(u).width>t)for(const f of Array.from(u))o&&i.measureText(o+f).width>t?(l(),o=f):o+=f;else o=d;else l(),o=u}if(l(),a.length===0)return[""];if(a.length<=n)return a;const c=a.slice(0,n);let h=c[n-1];for(;h.length>0&&i.measureText(`${h}…`).width>t;)h=h.slice(0,-1);return c[n-1]=`${h}…`,c}function xo(i,e,t,n,s=et.thermalInk,r=.45,a=2,o=[10,8]){i.save(),i.globalAlpha=r,i.strokeStyle=s,i.lineWidth=a,i.setLineDash(o),i.beginPath(),i.moveTo(e,n),i.lineTo(t,n),i.stroke(),i.restore()}function Kl(i,e,t){i.fillStyle=et.linen,i.fillRect(0,0,e,t);const n=i.createRadialGradient(e*.5,t*.42,Math.min(e,t)*.12,e*.5,t*.5,Math.max(e,t)*.78);n.addColorStop(0,"rgba(255, 250, 240, 0.58)"),n.addColorStop(.62,"rgba(236, 230, 218, 0)"),n.addColorStop(1,"rgba(122, 103, 78, 0.16)"),i.fillStyle=n,i.fillRect(0,0,e,t),i.save(),i.globalAlpha=.05,i.strokeStyle="#6E5A42",i.lineWidth=1;for(let r=-t;r<e;r+=16)i.beginPath(),i.moveTo(r,0),i.lineTo(r+t,t),i.stroke();for(let r=0;r<e+t;r+=22)i.beginPath(),i.moveTo(r,0),i.lineTo(r-t,t),i.stroke();i.restore();const s=Zl(90210);for(let r=0;r<220;r+=1){const a=s()*e,o=s()*t;i.fillStyle=`rgba(70, 54, 36, ${.018+s()*.028})`,i.fillRect(a,o,1+s()*2,1+s()*2)}}function yo(i,e,t,n,s,r=26,a=10){const o=Math.max(4,Math.round(n/r)),l=n/o;i.beginPath(),i.moveTo(e,t+a);for(let c=0;c<o;c+=1){const h=e+c*l;i.lineTo(h+l/2,t),i.lineTo(h+l,t+a)}i.lineTo(e+n,t+s-a);for(let c=0;c<o;c+=1){const h=e+n-c*l;i.lineTo(h-l/2,t+s),i.lineTo(h-l,t+s-a)}i.closePath()}function vy(i,e,t,n,s){const r=i.createLinearGradient(0,t,0,t+s);r.addColorStop(0,"rgba(255, 255, 255, 0.5)"),r.addColorStop(.45,"rgba(255, 255, 255, 0)"),r.addColorStop(1,"rgba(142, 122, 92, 0.12)"),i.fillStyle=r,i.fillRect(e,t,n,s),i.fillStyle="rgba(74, 58, 38, 0.022)";for(let o=t+5;o<t+s;o+=7)i.fillRect(e,o,n,1);const a=Zl(20261218);for(let o=0;o<180;o+=1)i.fillStyle=`rgba(92, 74, 50, ${.02+a()*.025})`,i.fillRect(e+a()*n,t+a()*s,1+a()*2,1+a()*2)}function jl(i,e,t,n=21){i.save(),i.textAlign="center",i.textBaseline="alphabetic",i.globalAlpha=.88,i.fillStyle=et.watermark,i.font=`500 ${n}px ${fd}`,Os(i,my,e,t,1.6),i.restore()}function Tl(i){const{bodies:e,artStyle:t,width:n,height:s}=i,r=Qn(n,s),a=di(r),o=i.rowGap??Math.round(s*.04),l=(s-o)/2,c=Math.max(1,e.length),h=c>1?12:0,u=(n-h*(c-1))/c;for(let d=0;d<2;d+=1){const f=d===0?"A":"B",g=d*(l+o);for(let v=0;v<e.length;v+=1){const m=v*(u+h),p=Qn(Math.max(1,Math.round(u)),Math.max(1,Math.round(l)));pa(p,e[v],f,t),a.drawImage(p,m,g,u,l)}}return r}function pd(i,e,t,n,s,r){const a=Math.min(n/760,s/340),o=e+n*.5,l=t+s*.5,c=r?{panBody:"#202327",panRim:"#394048",panInner:"#15171A",panHandle:"#2C3137",panGlint:"#68737E",floor:"rgba(46, 35, 29, 0.16)",floorSplash:"#D9833A",motion:"rgba(46, 35, 29, 0.34)",steak:"#8E471E",steakEdge:"#4D2410",gyoza:"#E7B866",gyozaEdge:"#B57A2C",phone:"#2B3037",phoneScreen:"#7A8A92",tv:"#5B4A3A",tvScreen:"#BFD2C8",spark:"#E8532A"}:{panBody:"#333333",panRim:"#6A6A6A",panInner:"#141414",panHandle:"#444444",panGlint:"#D8D8D8",floor:"rgba(85, 85, 85, 0.45)",floorSplash:"#8A8A8A",motion:"rgba(70, 70, 70, 0.65)",steak:"#5A5A5A",steakEdge:"#222222",gyoza:"#BDBDBD",gyozaEdge:"#6E6E6E",phone:"#3A3A3A",phoneScreen:"#A6A6A6",tv:"#4C4C4C",tvScreen:"#D0D0D0",spark:"#555555"};i.save(),i.translate(o,l),i.fillStyle=c.floor,i.beginPath(),i.ellipse(0,s*.42*.5+92*a,245*a,24*a,0,0,Math.PI*2),i.fill(),i.fillStyle=c.floorSplash,i.globalAlpha=r?.75:.55,i.beginPath(),i.ellipse(56*a,118*a,96*a,13*a,-.08,0,Math.PI*2),i.fill(),i.globalAlpha=1,i.save(),i.strokeStyle=c.motion,i.lineWidth=5*a,i.lineCap="round",i.setLineDash([12*a,11*a]);const h=[[-40,-30,-224,-118],[30,-20,96,-148],[110,-6,236,-82],[-100,-16,-190,72]];for(const[u,d,f,g]of h)i.beginPath(),i.moveTo(u*a,d*a),i.quadraticCurveTo((u+f)/2*a,(Math.min(d,g)-58)*a,f*a,g*a),i.stroke();i.restore(),i.save(),i.translate(-58*a,26*a),i.rotate(-.42),i.fillStyle=c.panHandle,Rn(i,118*a,-17*a,196*a,34*a,15*a,c.panHandle),i.fillStyle=c.panRim,i.beginPath(),i.ellipse(0,0,158*a,96*a,0,0,Math.PI*2),i.fill(),i.fillStyle=c.panBody,i.beginPath(),i.ellipse(0,4*a,148*a,88*a,0,0,Math.PI*2),i.fill(),i.fillStyle=c.panInner,i.beginPath(),i.ellipse(0,8*a,124*a,68*a,0,0,Math.PI*2),i.fill(),i.strokeStyle=c.panGlint,i.lineWidth=6*a,i.lineCap="round",i.globalAlpha=.75,i.beginPath(),i.arc(0,6*a,136*a,Math.PI*.86,Math.PI*1.34),i.stroke(),i.restore(),i.save(),i.translate(-224*a,-118*a),i.rotate(-.55),i.fillStyle=c.steakEdge,i.beginPath(),i.ellipse(0,0,49*a,28*a,0,0,Math.PI*2),i.fill(),i.fillStyle=c.steak,i.beginPath(),i.ellipse(0,-2*a,40*a,21*a,0,0,Math.PI*2),i.fill(),i.strokeStyle=c.steakEdge,i.lineWidth=4*a;for(const u of[-14,4,20])i.beginPath(),i.moveTo((-26+u*.4)*a,(u-4)*a),i.lineTo((26+u*.4)*a,(u-12)*a),i.stroke();i.restore(),i.save(),i.translate(96*a,-148*a),i.rotate(.42),i.fillStyle=c.gyozaEdge,i.beginPath(),i.ellipse(0,0,45*a,25*a,0,0,Math.PI),i.fill(),i.fillStyle=c.gyoza,i.beginPath(),i.ellipse(0,-4*a,38*a,19*a,0,0,Math.PI),i.fill(),i.strokeStyle=c.gyozaEdge,i.lineWidth=3.5*a;for(const u of[-20,-6,8,22])i.beginPath(),i.moveTo(u*a,-9*a*.4),i.lineTo((u+3)*a,-15*a),i.stroke();i.restore(),i.save(),i.translate(238*a,-82*a),i.rotate(.62),Rn(i,-27*a,-46*a,54*a,92*a,10*a,c.phone),Rn(i,-21*a,-39*a,42*a,72*a,5*a,c.phoneScreen),i.strokeStyle=c.phone,i.lineWidth=3*a,i.beginPath(),i.moveTo(-12*a,-22*a),i.lineTo(6*a,-6*a),i.lineTo(-4*a,6*a),i.lineTo(11*a,22*a),i.moveTo(6*a,-6*a),i.lineTo(16*a,-16*a),i.stroke(),i.restore(),i.save(),i.translate(190*a,46*a),i.rotate(-.28),Rn(i,-38*a,-30*a,76*a,60*a,10*a,c.tv),Rn(i,-28*a,-21*a,50*a,42*a,5*a,c.tvScreen),i.strokeStyle=c.tv,i.lineWidth=3*a,i.beginPath(),i.moveTo(-16*a,-34*a),i.lineTo(-25*a,-48*a),i.moveTo(-2*a,-34*a),i.lineTo(8*a,-48*a),i.stroke(),i.fillStyle=c.tv,i.beginPath(),i.arc(30*a,-10*a,3.4*a,0,Math.PI*2),i.arc(30*a,4*a,3.4*a,0,Math.PI*2),i.fill(),i.restore();for(const[u,d,f]of[[-160,-40,6],[-6,-178,5],[154,-178,7],[276,-152,5],[58,64,5]])i.fillStyle=c.spark,i.beginPath(),i.arc(u*a,d*a,f*a,0,Math.PI*2),i.fill();i.restore()}function xy(i,e,t,n){const s=Qn(t,n),r=di(s),a=t/2,o=n/2;let l=e==="zh"?n*.56:n*.62;pt(r,e,l,700,"display");const c=t-74,h=r.measureText(i).width;h>c&&(l=Math.max(18,Math.floor(l*c/h)),pt(r,e,l,700,"display")),r.strokeStyle=et.stamp,r.fillStyle=et.stamp,r.lineJoin="round",zi(r,6,6,t-12,n-12,16),r.lineWidth=7,r.stroke(),zi(r,17,17,t-34,n-34,9),r.lineWidth=2.2,r.globalAlpha=.88,r.stroke(),r.globalAlpha=1,r.textAlign="center",r.textBaseline="middle",r.fillText(i,a,o+l*.04);const u=Zl(i.length*7919+t);r.globalCompositeOperation="destination-out";for(let d=0;d<90;d+=1){const f=10+u()*(t-20),g=10+u()*(n-20);r.globalAlpha=.25+u()*.35,r.beginPath(),r.arc(f,g,.8+u()*1.9,0,Math.PI*2),r.fill()}return r.globalCompositeOperation="source-over",r.globalAlpha=1,s}function Jl(i,e,t,n,s,r,a,o,l=.92){const c=xy(e,t,r,a);i.save(),i.translate(n,s),i.rotate(o*Math.PI/180),i.globalAlpha=l,i.drawImage(c,-r/2,-a/2),i.restore()}function yy(i){const{state:e,verdict:t,lang:n}=i,s=or(n),r=t.totalCount,a=Math.max(0,e.bodies.filter(l=>!l.escaped).length),o=[{label:s.golden,value:`${t.goldenPct}%`},{label:s.raw,value:`${t.rawPct}%`},{label:s.burnt,value:`${t.burntPct}%`},{label:s.flips,value:s.flipsValue(e.flipCount)},{label:s.plated,value:s.platedValue(a,r)}];return t.escapedCount>0&&o.push({label:s.escaped,value:s.escapedValue(t.escapedCount,r)}),o}function _y(i,e){const t=i.state.presetId.replace(/[^a-z0-9-]/gi,"").toLowerCase()||"pan",n=i.verdict.grade==="S+"?"s-plus":i.verdict.grade.toLowerCase().replace(/[^a-z0-9]+/g,"");return e==="gif"?"sizzle-clip.gif":e==="polaroid"?`sizzle-${t}-${n}-polaroid.png`:`sizzle-${t}-${n}.png`}function Ql(i){return i.grade==="SPILLED"||i.escapedCount>=i.totalCount}function qh(i){const{state:e,verdict:t,lang:n,artStyle:s}=i,r=fs,a=$s,o=Qn(r,a),l=di(o),c=or(n),h=Xn(e.presetId),u=n==="zh"?h.labelZh:h.labelEn,d=Yl(t,n),f=ql(t,n),g=Ql(t);Kl(l,r,a);const v={x:56,y:24,w:968,h:1302};l.save(),l.shadowColor="rgba(46, 35, 29, 0.28)",l.shadowBlur=32,l.shadowOffsetY=14,yo(l,v.x,v.y,v.w,v.h),l.fillStyle=et.paper,l.fill(),l.restore(),l.save(),yo(l,v.x,v.y,v.w,v.h),l.clip(),vy(l,v.x,v.y,v.w,v.h),l.restore(),l.save(),yo(l,v.x,v.y,v.w,v.h),l.strokeStyle="rgba(46, 35, 29, 0.12)",l.lineWidth=2,l.stroke(),l.restore();const m=120,p=960,S=540,y=p-m;l.textBaseline="alphabetic",l.textAlign="center",l.fillStyle=et.thermalInk,l.font=`700 76px ${ba}`,Os(l,Zs,S,116,11),l.fillStyle="rgba(33, 28, 24, 0.8)",pt(l,n,n==="zh"?28:23,600,"mono"),Os(l,c.reportSubtitle,S,158,5),xo(l,m,p,180,et.thermalInk,.5,2),l.textAlign="left",l.fillStyle="rgba(33, 28, 24, 0.58)",pt(l,n,n==="zh"?22:19,600,"mono"),l.fillText(c.item,m,212),l.textAlign="right",l.fillText(c.score,p,212),l.fillStyle=et.thermalInk,l.textAlign="left",pt(l,n,42,700,"display"),l.fillText(u,m,256),l.textAlign="right",l.fillText(c.scoreValue(t.score),p,256),xo(l,m,p,278,et.thermalInk,.5,2);const x=314,E=y,b=381,T=35,L=(b-T)/2,M=e.bodies.filter(le=>!le.escaped),_=Qn(E,b),A=di(_);if(g||M.length===0)pd(A,0,0,E,b,!1);else{const le=Tl({bodies:M,artStyle:s,width:E,height:b,rowGap:T});A.drawImage(le,0,0)}const I=A.getImageData(0,0,E,b),k=dy(I,{autoLevels:!0,lowPercentile:.008,highPercentile:.992,threshold:132}),R=Qn(E,b),N=di(R),U=N.createImageData(E,b);U.data.set(k),N.putImageData(U,0,0),l.drawImage(R,m,x),l.fillStyle="rgba(33, 28, 24, 0.62)",pt(l,n,n==="zh"?22:19,600,"mono"),g||M.length===0?(l.textAlign="center",l.fillStyle=et.thermalInk,pt(l,n,n==="zh"?34:30,700,"display"),l.fillText(c.spilledHeadline,S,x+b-46),l.fillStyle="rgba(33, 28, 24, 0.68)",pt(l,n,n==="zh"?23:20,600,"mono"),l.fillText(c.spilledSub,S,x+b-14)):(l.textAlign="left",l.fillText(ci(h,"A",n),m,x-10),l.fillText(ci(h,"B",n),m,x+L+T-12)),xo(l,m,p,866,et.thermalInk,.5,2),l.fillStyle="rgba(33, 28, 24, 0.58)",l.textAlign="left",pt(l,n,n==="zh"?20:18,600,"mono"),l.fillText(c.chefNote,m,742),l.fillStyle=et.coral,Rn(l,m,762,7,82,3.5,et.coral),l.fillStyle=et.thermalInk,pt(l,n,n==="zh"?34:32,600,"display");const W=ir(l,f,566,2),z=W.length>1?794:814;W.forEach((le,ie)=>{l.fillText(le,m+24,z+ie*42)}),Jl(l,d,n,838,800,248,108,-8,.92);const Z=yy(i),K=910,se=36;l.textAlign="left";for(let le=0;le<Z.length;le+=1){const ie=K+le*se,{label:de,value:Te}=Z[le];pt(l,n,n==="zh"?25:22,600,"mono");const ye=l.measureText(de).width,Ne=l.measureText(Te).width;l.fillStyle=et.thermalInk,l.textAlign="left",l.fillText(de,m,ie),l.textAlign="right",l.fillText(Te,p,ie);const X=m+ye+14,B=p-Ne-14;B-X>18&&(l.save(),l.strokeStyle="rgba(33, 28, 24, 0.3)",l.lineWidth=1.8,l.setLineDash([2.5,6]),l.beginPath(),l.moveTo(X,ie-8),l.lineTo(B,ie-8),l.stroke(),l.restore())}const me=K+(Z.length-1)*se+52,q=84,ee=oy(t,e.presetId);return ry(l,ee,220,me,640,q,{quietZoneModules:8,color:et.thermalInk}),l.fillStyle="rgba(33, 28, 24, 0.82)",pt(l,n,n==="zh"?21:20,600,"mono"),l.textAlign="center",Os(l,ee,S,me+q+28,1.6),jl(l,S,1294,21),o}function md(i,e,t,n){const{state:s,verdict:r,lang:a,artStyle:o}=t,l=or(a),c=Xn(s.presetId),h=Ql(r),u=s.bodies.filter(p=>!p.escaped);i.save(),zi(i,e.x,e.y,e.w,e.h,10),i.clip();const d=i.createLinearGradient(0,e.y,0,e.y+e.h);d.addColorStop(0,"#F4EBDC"),d.addColorStop(.58,"#EDE2D0"),d.addColorStop(1,"#E2D5BF"),i.fillStyle=d,i.fillRect(e.x,e.y,e.w,e.h);const f=i.createRadialGradient(e.x+e.w*.5,e.y+e.h*.45,20,e.x+e.w*.5,e.y+e.h*.5,e.w*.62);f.addColorStop(0,"rgba(255, 252, 242, 0.75)"),f.addColorStop(1,"rgba(255, 252, 242, 0)"),i.fillStyle=f,i.fillRect(e.x,e.y,e.w,e.h),i.fillStyle="rgba(46, 35, 29, 0.56)",i.textAlign="left",i.textBaseline="alphabetic",i.font=`700 ${n==="wide"?22:25}px ${ba}`;const g=e.x+(n==="wide"?24:26),v=e.y+(n==="wide"?38:44);let m=g;for(const p of Zs)i.fillText(p,m,v),m+=i.measureText(p).width+4;if(h||u.length===0){const p={x:e.x+e.w*.04,y:e.y+e.h*.08,w:e.w*.92,h:e.h*(n==="wide"?.66:.68)};pd(i,p.x,p.y,p.w,p.h,!0);const S=n==="wide"?34:44;i.textAlign="center",i.fillStyle=et.ink,pt(i,a,S,700,"display");const y=ir(i,l.spilledHeadline,e.w*.82,2),x=e.y+e.h-(n==="wide"?88:104);y.forEach((E,b)=>{i.fillText(E,e.x+e.w/2,x-(y.length-1-b)*42)}),i.fillStyle="rgba(46, 35, 29, 0.66)",pt(i,a,n==="wide"?21:25,600,"mono"),i.fillText(l.spilledSub,e.x+e.w/2,e.y+e.h-(n==="wide"?40:48))}else if(n==="wide"){const p=e.x+24,S=e.w-48,y=(e.h-200)/2,x=46,E=y*2+x,b=e.y+72,T=Tl({bodies:u,artStyle:o,width:S,height:E,rowGap:x});i.drawImage(T,p,b),i.fillStyle="rgba(46, 35, 29, 0.66)",i.textAlign="left",pt(i,a,a==="zh"?19:17,600,"mono"),i.fillText(ci(c,"A",a),p,b-12),i.fillText(ci(c,"B",a),p,b+y+x-12)}else{const p=e.x+26,S=e.w-52,y=e.y+112,x=270,E=34,b=x*2+E,T=Tl({bodies:u,artStyle:o,width:S,height:b,rowGap:E});i.drawImage(T,p,y),i.fillStyle="rgba(46, 35, 29, 0.64)",i.textAlign="left",pt(i,a,a==="zh"?24:21,600,"mono"),i.fillText(ci(c,"A",a),p,y-14),i.fillText(ci(c,"B",a),p,y+x+E-14)}$l(i,e.x,e.y,e.w,e.h,10,"rgba(46, 35, 29, 0.12)",2),i.restore()}function gd(i,e,t,n,s,r){const a=s/2;Rn(i,e,t,n,s,a,"#E6DCCB");const o=Math.max(0,r.goldenPct),l=Math.max(0,r.rawPct),c=Math.max(0,r.burntPct),h=o+l+c;if(h<=0)return;i.save(),zi(i,e,t,n,s,a),i.clip();let u=e;const d=[[o,et.goldenBright],[l,et.raw],[c,et.burnt]];for(const[g,v]of d){const m=g/h*n;m>0&&(i.fillStyle=v,i.fillRect(u,t,m+.5,s),u+=m)}const f=i.createLinearGradient(0,t,0,t+s);f.addColorStop(0,"rgba(255, 255, 255, 0.22)"),f.addColorStop(.5,"rgba(255, 255, 255, 0)"),f.addColorStop(1,"rgba(0, 0, 0, 0.12)"),i.fillStyle=f,i.fillRect(e,t,n,s),i.restore()}function My(i,e){const{state:t,verdict:n,lang:s}=e,r=or(s),a=Xn(t.presetId),o=s==="zh"?a.labelZh:a.labelEn,l=Yl(n,s),c=ql(n,s);Kl(i,fs,$s);const h={x:66,y:56,w:948,h:1238};i.save(),i.shadowColor="rgba(46, 35, 29, 0.26)",i.shadowBlur=38,i.shadowOffsetY=18,Rn(i,h.x,h.y,h.w,h.h,16,et.card),i.restore(),i.save(),zi(i,h.x,h.y,h.w,h.h,16),i.clip();const u=i.createLinearGradient(0,h.y,0,h.y+h.h);u.addColorStop(0,"rgba(255, 255, 255, 0.5)"),u.addColorStop(.7,"rgba(255, 253, 247, 0)"),u.addColorStop(1,"rgba(214, 198, 170, 0.16)"),i.fillStyle=u,i.fillRect(h.x,h.y,h.w,h.h),i.restore(),$l(i,h.x,h.y,h.w,h.h,16,"rgba(46, 35, 29, 0.08)",2),md(i,{x:110,y:100,w:860,h:748},e,"tall"),Jl(i,l,s,856,752,280,122,-8,.94),i.textAlign="left",i.textBaseline="alphabetic",i.fillStyle=et.ink,pt(i,s,56,700,"display"),i.fillText(o,118,938),i.textAlign="right",i.fillStyle=et.ink,pt(i,s,52,700,"display"),i.fillText(r.scoreValue(n.score),962,936),i.textAlign="left",pt(i,s,s==="zh"?36:34,600,"display"),ir(i,c,844,2).forEach((m,p)=>{i.fillText(m,118,1002+p*46)}),gd(i,118,1094,844,22,n);const g=[[r.golden,`${n.goldenPct}%`,118],[r.raw,`${n.rawPct}%`,404],[r.burnt,`${n.burntPct}%`,690]],v=[et.goldenBright,et.raw,et.burnt];for(let m=0;m<g.length;m+=1){const[p,S,y]=g[m];i.fillStyle=v[m],i.beginPath(),i.arc(y+8,1144,7.5,0,Math.PI*2),i.fill(),i.fillStyle="rgba(46, 35, 29, 0.78)",pt(i,s,s==="zh"?24:21,600,"mono"),i.textAlign="left",i.fillText(`${p} ${S}`,y+24,1152)}jl(i,fs/2,1240,22)}function Sy(i,e){const{state:t,verdict:n,lang:s}=e,r=or(s),a=Xn(t.presetId),o=s==="zh"?a.labelZh:a.labelEn,l=Yl(n,s),c=ql(n,s);Kl(i,bl,hd);const h={x:30,y:28,w:940,h:744};i.save(),i.shadowColor="rgba(46, 35, 29, 0.25)",i.shadowBlur=26,i.shadowOffsetY=12,Rn(i,h.x,h.y,h.w,h.h,14,et.card),i.restore(),$l(i,h.x,h.y,h.w,h.h,14,"rgba(46, 35, 29, 0.08)",2),md(i,{x:58,y:58,w:520,h:678},e,"wide"),Jl(i,l,s,526,642,204,90,-8,.94);const d=610,f=326;i.textAlign="left",i.textBaseline="alphabetic",i.fillStyle=et.ink,pt(i,s,s==="zh"?44:38,700,"display");const g=ir(i,o,f,2);g.forEach((S,y)=>{i.fillText(S,d,112+y*46)});let v=112+(g.length-1)*46+78;pt(i,s,s==="zh"?46:42,700,"display"),i.fillText(r.scoreValue(n.score),d,v),v+=66,pt(i,s,s==="zh"?29:27,600,"display");const m=ir(i,c,f,3);m.forEach((S,y)=>{i.fillText(S,d,v+y*38)}),v+=(m.length-1)*38+58,gd(i,d,v,f,18,n),v+=52;const p=[[`${r.golden} ${n.goldenPct}%`,et.goldenBright],[`${r.raw} ${n.rawPct}%`,et.raw],[`${r.burnt} ${n.burntPct}%`,et.burnt]];for(const[S,y]of p)i.fillStyle=y,i.beginPath(),i.arc(d+8,v-7,7,0,Math.PI*2),i.fill(),i.fillStyle="rgba(46, 35, 29, 0.78)",pt(i,s,s==="zh"?23:20,600,"mono"),i.fillText(S,d+24,v),v+=38;i.fillStyle="rgba(46, 35, 29, 0.52)",pt(i,s,s==="zh"?20:17,600,"mono"),i.fillText(r.polaroidTag,d,690),jl(i,bl/2,738,16)}function Yh(i,e={}){const t=e.width??fs,n=e.height??$s,s=Qn(t,n),r=di(s);if(t===bl&&n===hd)return Sy(r,i),s;const o=Qn(fs,$s);return My(di(o),i),t===fs&&n===$s?o:(r.drawImage(o,0,0,t,n),s)}function by(i,e,t,n=Pi){if(i.length===0)return[];const s=Qn(n,n),r=di(s),a=en(t),o=Ql(e),l=o?`0 · ${a.gradeLabels.SPILLED}`:a.gradeLabels[e.grade],c=o?l:`${l} ${e.score}`,h=[];for(const u of i){const d=r.createImageData(n,n),f=Math.min(u.data.length,d.data.length);d.data.set(u.data.subarray(0,f)),r.putImageData(d,0,0),pt(r,t,t==="zh"?25:23,700,"display");const g=r.measureText(c).width,v=40,m=Math.min(n-24,Math.ceil(g+30)),p=12,S=n-12-v;r.save(),r.shadowColor="rgba(0, 0, 0, 0.28)",r.shadowBlur=8,r.shadowOffsetY=3,Rn(r,p,S,m,v,13,"rgba(29, 32, 36, 0.9)"),r.restore(),r.fillStyle=o?"#E8532A":"#F2B84B",r.beginPath(),r.arc(p+15,S+v/2,4,0,Math.PI*2),r.fill(),r.fillStyle="#FFF8EA",r.textAlign="left",r.textBaseline="middle",r.fillText(c,p+24,S+v/2+1),r.font=`700 14px ${ba}`;const y=r.measureText(Zs).width,x=n-12-y,E=n-16;r.textBaseline="alphabetic",r.save(),r.globalAlpha=.82,r.fillStyle="#1D2024",r.strokeStyle="rgba(255, 248, 234, 0.7)",r.lineWidth=3,r.strokeText(Zs,x,E),r.fillText(Zs,x,E),r.restore();const b=r.getImageData(0,0,n,n),T=new Uint8Array(b.data.length);T.set(b.data),h.push({data:T,width:n,height:n})}return h}var Ty={trailer:59};function vd(i=256){let e=0,t=new Uint8Array(i);return{get buffer(){return t.buffer},reset(){e=0},bytesView(){return t.subarray(0,e)},bytes(){return t.slice(0,e)},writeByte(s){n(e+1),t[e]=s,e++},writeBytes(s,r=0,a=s.length){n(e+a);for(let o=0;o<a;o++)t[e++]=s[o+r]},writeBytesView(s,r=0,a=s.byteLength){n(e+a),t.set(s.subarray(r,r+a),e),e+=a}};function n(s){var r=t.length;if(r>=s)return;var a=1024*1024;s=Math.max(s,r*(r<a?2:1.125)>>>0),r!=0&&(s=Math.max(s,256));let o=t;t=new Uint8Array(s),e>0&&t.set(o.subarray(0,e),0)}}var _o=12,$h=5003,wy=[0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535];function Ey(i,e,t,n,s=vd(512),r=new Uint8Array(256),a=new Int32Array($h),o=new Int32Array($h)){let l=a.length,c=Math.max(2,n);r.fill(0),o.fill(0),a.fill(-1);let h=0,u=0,d=c+1,f=d,g=!1,v=f,m=(1<<v)-1,p=1<<d-1,S=p+1,y=p+2,x=0,E=t[0],b=0;for(let M=l;M<65536;M*=2)++b;b=8-b,s.writeByte(c),L(p);let T=t.length;for(let M=1;M<T;M++)e:{let _=t[M],A=(_<<_o)+E,I=_<<b^E;if(a[I]===A){E=o[I];break e}let k=I===0?1:l-I;for(;a[I]>=0;)if(I-=k,I<0&&(I+=l),a[I]===A){E=o[I];break e}L(E),E=_,y<1<<_o?(o[I]=y++,a[I]=A):(a.fill(-1),y=p+2,g=!0,L(p))}return L(E),L(S),s.writeByte(0),s.bytesView();function L(M){for(h&=wy[u],u>0?h|=M<<u:h=M,u+=v;u>=8;)r[x++]=h&255,x>=254&&(s.writeByte(x),s.writeBytesView(r,0,x),x=0),h>>=8,u-=8;if((y>m||g)&&(g?(v=f,m=(1<<v)-1,g=!1):(++v,m=v===_o?1<<v:(1<<v)-1)),M==S){for(;u>0;)r[x++]=h&255,x>=254&&(s.writeByte(x),s.writeBytesView(r,0,x),x=0),h>>=8,u-=8;x>0&&(s.writeByte(x),s.writeBytesView(r,0,x),x=0)}}}var Ay=Ey;function xd(i,e,t){return i<<8&63488|e<<2&992|t>>3}function yd(i,e,t,n){return i>>4|e&240|(t&240)<<4|(n&240)<<8}function _d(i,e,t){return i>>4<<8|e&240|t>>4}function Yr(i,e,t){return i<e?e:i>t?t:i}function ra(i){return i*i}function Zh(i,e,t){var n=0,s=1e100;let r=i[e],a=r.cnt;r.ac;let o=r.rc,l=r.gc,c=r.bc;for(var h=r.fw;h!=0;h=i[h].fw){let d=i[h],f=d.cnt,g=a*f/(a+f);if(!(g>=s)){var u=0;u+=g*ra(d.rc-o),!(u>=s)&&(u+=g*ra(d.gc-l),!(u>=s)&&(u+=g*ra(d.bc-c),!(u>=s)&&(s=u,n=h)))}}r.err=s,r.nn=n}function Mo(){return{ac:0,rc:0,gc:0,bc:0,cnt:0,nn:0,fw:0,bk:0,tm:0,mtm:0,err:0}}function Cy(i,e){let t=e==="rgb444"?4096:65536,n=new Array(t),s=i.length;if(e==="rgba4444")for(let r=0;r<s;++r){let a=i[r],o=a>>24&255,l=a>>16&255,c=a>>8&255,h=a&255,u=yd(h,c,l,o),d=u in n?n[u]:n[u]=Mo();d.rc+=h,d.gc+=c,d.bc+=l,d.ac+=o,d.cnt++}else if(e==="rgb444")for(let r=0;r<s;++r){let a=i[r],o=a>>16&255,l=a>>8&255,c=a&255,h=_d(c,l,o),u=h in n?n[h]:n[h]=Mo();u.rc+=c,u.gc+=l,u.bc+=o,u.cnt++}else for(let r=0;r<s;++r){let a=i[r],o=a>>16&255,l=a>>8&255,c=a&255,h=xd(c,l,o),u=h in n?n[h]:n[h]=Mo();u.rc+=c,u.gc+=l,u.bc+=o,u.cnt++}return n}function Ry(i,e,t={}){let{format:n="rgb565",clearAlpha:s=!0,clearAlphaColor:r=0,clearAlphaThreshold:a=0,oneBitAlpha:o=!1}=t;if(!i||!i.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(i instanceof Uint8Array)&&!(i instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");let l=new Uint32Array(i.buffer),c=t.useSqrt!==!1,h=n==="rgba4444",u=Cy(l,n),d=u.length,f=d-1,g=new Uint32Array(d+1);for(var v=0,m=0;m<d;++m){let R=u[m];if(R!=null){var p=1/R.cnt;h&&(R.ac*=p),R.rc*=p,R.gc*=p,R.bc*=p,u[v++]=R}}ra(e)/v<.022&&(c=!1);for(var m=0;m<v-1;++m)u[m].fw=m+1,u[m+1].bk=m,c&&(u[m].cnt=Math.sqrt(u[m].cnt));c&&(u[m].cnt=Math.sqrt(u[m].cnt));var S,y,x;for(m=0;m<v;++m){Zh(u,m);var E=u[m].err;for(y=++g[0];y>1&&(x=y>>1,!(u[S=g[x]].err<=E));y=x)g[y]=S;g[y]=m}var b=v-e;for(m=0;m<b;){for(var T;;){var L=g[1];if(T=u[L],T.tm>=T.mtm&&u[T.nn].mtm<=T.tm)break;T.mtm==f?L=g[1]=g[g[0]--]:(Zh(u,L),T.tm=m);var E=u[L].err;for(y=1;(x=y+y)<=g[0]&&(x<g[0]&&u[g[x]].err>u[g[x+1]].err&&x++,!(E<=u[S=g[x]].err));y=x)g[y]=S;g[y]=L}var M=u[T.nn],_=T.cnt,A=M.cnt,p=1/(_+A);h&&(T.ac=p*(_*T.ac+A*M.ac)),T.rc=p*(_*T.rc+A*M.rc),T.gc=p*(_*T.gc+A*M.gc),T.bc=p*(_*T.bc+A*M.bc),T.cnt+=M.cnt,T.mtm=++m,u[M.bk].fw=M.fw,u[M.fw].bk=M.bk,M.mtm=f}let I=[];var k=0;for(m=0;;++k){let R=Yr(Math.round(u[m].rc),0,255),N=Yr(Math.round(u[m].gc),0,255),U=Yr(Math.round(u[m].bc),0,255),W=255;h&&(W=Yr(Math.round(u[m].ac),0,255),o&&(W=W<=(typeof o=="number"?o:127)?0:255),s&&W<=a&&(R=N=U=r,W=0));let z=h?[R,N,U,W]:[R,N,U];if(Py(I,z)||I.push(z),(m=u[m].fw)==0)break}return I}function Py(i,e){for(let t=0;t<i.length;t++){let n=i[t],s=n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2],r=n.length>=4&&e.length>=4?n[3]===e[3]:!0;if(s&&r)return!0}return!1}function Ly(i,e,t="rgb565"){if(!i||!i.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(i instanceof Uint8Array)&&!(i instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");if(e.length>256)throw new Error("applyPalette() only works with 256 colors or less");let n=new Uint32Array(i.buffer),s=n.length,r=t==="rgb444"?4096:65536,a=new Uint8Array(s),o=new Array(r);if(t==="rgba4444")for(let l=0;l<s;l++){let c=n[l],h=c>>24&255,u=c>>16&255,d=c>>8&255,f=c&255,g=yd(f,d,u,h),v=g in o?o[g]:o[g]=Dy(f,d,u,h,e);a[l]=v}else{let l=t==="rgb444"?_d:xd;for(let c=0;c<s;c++){let h=n[c],u=h>>16&255,d=h>>8&255,f=h&255,g=l(f,d,u),v=g in o?o[g]:o[g]=Iy(f,d,u,e);a[c]=v}}return a}function Dy(i,e,t,n,s){let r=0,a=1e100;for(let o=0;o<s.length;o++){let l=s[o],c=l[3],h=Li(c-n);if(h>a)continue;let u=l[0];if(h+=Li(u-i),h>a)continue;let d=l[1];if(h+=Li(d-e),h>a)continue;let f=l[2];h+=Li(f-t),!(h>a)&&(a=h,r=o)}return r}function Iy(i,e,t,n){let s=0,r=1e100;for(let a=0;a<n.length;a++){let o=n[a],l=o[0],c=Li(l-i);if(c>r)continue;let h=o[1];if(c+=Li(h-e),c>r)continue;let u=o[2];c+=Li(u-t),!(c>r)&&(r=c,s=a)}return s}function Li(i){return i*i}function ky(i={}){let{initialCapacity:e=4096,auto:t=!0}=i,n=vd(e),s=5003,r=new Uint8Array(256),a=new Int32Array(s),o=new Int32Array(s),l=!1;return{reset(){n.reset(),l=!1},finish(){n.writeByte(Ty.trailer)},bytes(){return n.bytes()},bytesView(){return n.bytesView()},get buffer(){return n.buffer},get stream(){return n},writeHeader:c,writeFrame(h,u,d,f={}){let{transparent:g=!1,transparentIndex:v=0,delay:m=0,palette:p=null,repeat:S=0,colorDepth:y=8,dispose:x=-1}=f,E=!1;if(t?l||(E=!0,c(),l=!0):E=!!f.first,u=Math.max(0,Math.floor(u)),d=Math.max(0,Math.floor(d)),E){if(!p)throw new Error("First frame must include a { palette } option");zy(n,u,d,p,y),Kh(n,p),S>=0&&By(n,S)}let b=Math.round(m/10);Fy(n,x,b,g,v);let T=!!p&&!E;Uy(n,u,d,T?p:null),T&&Kh(n,p),Ny(n,h,u,d,y,r,a,o)}};function c(){Md(n,"GIF89a")}}function Fy(i,e,t,n,s){i.writeByte(33),i.writeByte(249),i.writeByte(4),s<0&&(s=0,n=!1);var r,a;n?(r=1,a=2):(r=0,a=0),e>=0&&(a=e&7),a<<=2,i.writeByte(0|a|0|r),hi(i,t),i.writeByte(s||0),i.writeByte(0)}function zy(i,e,t,n,s=8){let r=1,a=0,o=ec(n.length)-1,l=r<<7|s-1<<4|a<<3|o;hi(i,e),hi(i,t),i.writeBytes([l,0,0])}function By(i,e){i.writeByte(33),i.writeByte(255),i.writeByte(11),Md(i,"NETSCAPE2.0"),i.writeByte(3),i.writeByte(1),hi(i,e),i.writeByte(0)}function Kh(i,e){let t=1<<ec(e.length);for(let n=0;n<t;n++){let s=[0,0,0];n<e.length&&(s=e[n]),i.writeByte(s[0]),i.writeByte(s[1]),i.writeByte(s[2])}}function Uy(i,e,t,n){if(i.writeByte(44),hi(i,0),hi(i,0),hi(i,e),hi(i,t),n){let s=0,r=0,a=ec(n.length)-1;i.writeByte(128|s|r|0|a)}else i.writeByte(0)}function Ny(i,e,t,n,s=8,r,a,o){Ay(t,n,e,s,i,r,a,o)}function hi(i,e){i.writeByte(e&255),i.writeByte(e>>8&255)}function Md(i,e){for(var t=0;t<e.length;t++)i.writeByte(e.charCodeAt(t))}function ec(i){return Math.max(Math.ceil(Math.log2(i)),1)}const Oy=[[64,1],[40,1],[24,1],[16,1],[12,2],[8,2],[6,3],[4,4]];function Gy(i,e,t){if(i.width!==e||i.height!==t)throw new RangeError(`GIF frame size ${i.width}x${i.height} does not match ${e}x${t}`);const n=e*t*4;if(i.data.length!==n)throw new RangeError(`GIF frame has ${i.data.length} bytes, expected ${n}`);return i.data instanceof Uint8Array&&i.data.byteOffset===0&&i.data.byteLength===n?i.data:new Uint8Array(i.data)}function Sd(i,e,t){const n=e*t*4;if(i.length<=4){const r=i.length,a=i.length===1?1:2,o=a*4,l=Math.ceil(e*t/a),c=new Uint8Array(l*r*4);let h=0;for(const u of i){const d=u.data;for(let f=0;f<n;f+=o)c[h]=d[f],c[h+1]=d[f+1],c[h+2]=d[f+2],c[h+3]=255,h+=4}return h===c.length?c:c.slice(0,h)}const s=[0,Math.floor(i.length/3),Math.floor(2*i.length/3),i.length-1];return Sd(s.map(r=>i[r]),e,t)}function Hy(i,e){const t=Math.floor(e.width),n=Math.floor(e.height);if(i.length===0)throw new RangeError("encodeGif requires at least one frame");if(t<=0||n<=0)throw new RangeError("encodeGif requires positive dimensions");const s=Math.max(20,Math.round(e.delayMs??100)),r=e.repeat??0,a=Math.min(256,Math.max(2,Math.floor(e.colors??64))),o=i.map(u=>Gy(u,t,n)),l=Sd(o.map(u=>({data:u,width:t,height:n})),t,n),c=Ry(l,a,{format:"rgb565"}),h=ky();for(let u=0;u<o.length;u+=1){const d=Ly(o[u],c,"rgb565");u===0?h.writeFrame(d,t,n,{palette:c,delay:s,repeat:r}):h.writeFrame(d,t,n,{delay:s})}return h.finish(),h.bytes()}function Vy(i,e){const t=Math.max(1,Math.floor(e));if(t===1)return{frames:i,step:1};const n=i.filter((s,r)=>r%t===0);return{frames:n.length>0?n:[i[0]],step:t}}function Wy(i,e){if(i.length===0)throw new RangeError("encodeGifUnderBudget requires at least one frame");const t=Math.floor(e.width),n=Math.floor(e.height),s=Math.max(20,Math.round(e.delayMs??100)),r=e.repeat??0,a=e.attempts??Oy,o=Math.max(64,Math.floor(e.maxBytes));let l=null;for(const[c,h]of a){const u=Vy(i,h),d=s*u.step,f=Hy(u.frames,{width:t,height:n,delayMs:d,repeat:r,colors:c}),g={bytes:f,width:t,height:n,frameCount:u.frames.length,delayMs:d,colors:c,frameStep:u.step,withinBudget:f.length<=o};if((!l||f.length<l.bytes.length)&&(l=g),g.withinBudget)return g}return l}function Xy(i,e){if(i.length===0)return i;const t=Math.max(1,Math.floor(e)),n=[];for(let s=0;s<t;s+=1)n.push(i[s%i.length]);return n}function qy(i={}){const e=typeof navigator<"u"?navigator:void 0,t=i.userAgent??e?.userAgent??"",n=i.isMiniGameHost??(typeof document>"u"&&typeof navigator>"u"),s=i.hasWxRuntime??typeof globalThis.wx<"u",r=i.isWeChatMiniGame??(s&&n),a=i.isIOS??(/iPad|iPhone|iPod/i.test(t)||e?.platform==="MacIntel"&&(e?.maxTouchPoints??0)>1),o=i.isAndroid??/Android/i.test(t),l=i.coarsePointer??(typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches),c=i.maxTouchPoints??e?.maxTouchPoints??0;return{userAgent:t,maxTouchPoints:c,coarsePointer:l,isSecureContext:i.isSecureContext??(typeof window<"u"?window.isSecureContext!==!1:!0),hasShare:i.hasShare??typeof e?.share=="function",hasCanShare:i.hasCanShare??typeof e?.canShare=="function",hasClipboardWrite:i.hasClipboardWrite??typeof e?.clipboard?.write=="function",hasClipboardItem:i.hasClipboardItem??typeof ClipboardItem<"u",hasWxRuntime:s,isMiniGameHost:n,isIOS:a,isAndroid:o,isMobile:i.isMobile??(a||o||l||c>0),isWeChatH5:i.isWeChatH5??(/MicroMessenger/i.test(t)&&!r),isWeChatMiniGame:r}}function Yy(i){if(!i||typeof i!="object")return!1;const e=i;return e.name==="AbortError"||e.code===20||typeof e.message=="string"&&/abort/i.test(e.message)}function $y(i){const e={files:[i.file]};return i.title.trim()&&(e.title=i.title),i.text.trim()&&(e.text=i.text),i.url.trim()&&(e.url=i.url),e}function Di(i,e){return i.dataUrl?{kind:"preview-fallback",dataUrl:i.dataUrl,mime:i.mime,reason:e}:{kind:"preview-fallback",mime:i.mime,reason:e}}function Zy(i,e){return e.triggerDownload?(e.triggerDownload(i.blob,i.filename),{kind:"downloaded",filename:i.filename,mime:i.mime}):Di(i,"download-unavailable")}async function Ky(i,e){const t=e.wx,n=e.wxCanvas;if(!t||!n)return Di(i,"wx-unavailable");const s=await new Promise(r=>{n.toTempFilePath({fileType:(i.mime==="image/gif","png"),success:a=>r(a.tempFilePath),fail:()=>r(null)})});return s?new Promise(r=>{const a=()=>{if(!t.shareAppMessage){r(Di(i,"wx-menu-failed"));return}t.shareAppMessage({title:e.miniGameTitle??i.title,imageUrl:s,success:()=>r({kind:"mini-game-shared"}),fail:()=>r(Di(i,"wx-app-message-failed"))})};if(!t.showShareImageMenu){a();return}t.showShareImageMenu({path:s,success:()=>r({kind:"mini-game-shared"}),fail:()=>a()})}):Di(i,"wx-temp-file-failed")}async function jy(i,e){const{env:t,nav:n}=e;if(t.isWeChatMiniGame&&t.hasWxRuntime)return Ky(i,e);if(t.isWeChatH5)return i.dataUrl?{kind:"wechat-preview",dataUrl:i.dataUrl,mime:i.mime}:Di(i,"wechat-data-url-missing");if(t.isMobile&&t.hasShare&&typeof n.share=="function"&&(!t.hasCanShare||typeof n.canShare=="function"&&n.canShare({files:[i.file]})))try{return await(t.isIOS?n.share({files:[i.file]}):n.share($y(i))),{kind:"shared"}}catch(r){return Yy(r)?{kind:"cancelled"}:Di(i,"native-share-failed")}if(i.mime==="image/png"&&t.hasClipboardWrite&&t.hasClipboardItem&&e.ClipboardItemCtor&&n.clipboard?.write)try{const r=new e.ClipboardItemCtor({"image/png":i.blob});return await n.clipboard.write([r]),{kind:"copied-image"}}catch{}return Zy(i,e)}const Jy=39e4;function bd(i){if(typeof URL>"u"||typeof URL.createObjectURL!="function")return"";try{return URL.createObjectURL(i)}catch{return""}}function wl(i){if(!(typeof URL>"u"||typeof URL.revokeObjectURL!="function"))try{URL.revokeObjectURL(i)}catch{}}function Qy(i){let t="";for(let r=0;r<i.length;r+=32768){const a=i.subarray(r,r+32768);let o="";for(let l=0;l<a.length;l+=1)o+=String.fromCharCode(a[l]);t+=o}if(typeof btoa=="function")return btoa(t);const n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";let s="";for(let r=0;r<i.length;r+=3){const a=i[r],o=r+1<i.length?i[r+1]:0,l=r+2<i.length?i[r+2]:0;s+=n[a>>2],s+=n[(a&3)<<4|o>>4],s+=r+1<i.length?n[(o&15)<<2|l>>6]:"=",s+=r+2<i.length?n[l&63]:"="}return s}async function e_(i,e){const t=await i.arrayBuffer(),n=new Uint8Array(t);return`data:${e};base64,${Qy(n)}`}function t_(i){return new Promise((e,t)=>{if(typeof i.toBlob!="function"){t(new Error("canvas.toBlob unavailable"));return}i.toBlob(n=>{n?e(n):t(new Error("canvas.toBlob returned null"))},"image/png")})}function n_(i,e){const t=e?[.88,.8,.72,.64]:[.88];let n="";for(const s of t)if(n=i.toDataURL("image/jpeg",s),!e||n.length<=e)return n;return n}function i_(i,e){if(typeof document>"u")return;const t=bd(i);if(!t)return;const n=document.createElement("a");n.href=t,n.download=e,n.rel="noopener",n.style.display="none",document.body.appendChild(n),n.click(),n.remove(),window.setTimeout(()=>wl(t),4e3)}async function s_(){if(typeof document>"u"||!("fonts"in document))return!1;const i=document.fonts;return!i||i.status==="loaded"?!1:(await Promise.race([i.ready.then(()=>!0),new Promise(e=>{window.setTimeout(()=>e(!0),250)})]),!0)}function r_(i,e){if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=e,t.height=e;const n=t.getContext("2d");if(!n)return null;n.fillStyle="#ECE6DA",n.fillRect(0,0,e,e),n.drawImage(i,0,0,e,e);const s=n.getImageData(0,0,e,e),r=new Uint8Array(s.data.length);return r.set(s.data),{data:r,width:e,height:e}}class a_{deps;listeners=new Set;gen=0;context=null;stage="idle";payloads=new Map;canvases=new Map;previewUrls=new Map;gifMeta;error;constructor(e={}){this.deps=e}subscribe(e){return this.listeners.add(e),e(this.getSnapshot()),()=>{this.listeners.delete(e)}}getSnapshot(){return{stage:this.stage,gen:this.gen,ready:{receipt:this.payloads.has("receipt"),gif:this.payloads.has("gif"),polaroid:this.payloads.has("polaroid")},previews:{receipt:this.previewUrls.get("receipt"),gif:this.previewUrls.get("gif"),polaroid:this.previewUrls.get("polaroid")},gifMeta:this.gifMeta?{...this.gifMeta}:void 0,error:this.error}}getContext(){return this.context}getPayload(e){return this.payloads.get(e)??null}getCanvas(e){return this.canvases.get(e)??null}isFormatReady(e){return this.payloads.has(e)}prime(e){this.resetPrepared();const t=++this.gen;this.context=e,this.stage="rendering",this.error=void 0;let n,s;try{n=(this.deps.renderReceipt??qh)(e),s=(this.deps.renderPolaroid??Yh)(e)}catch(r){this.fail(t,r);return}this.canvases.set("receipt",n),this.canvases.set("polaroid",s),this.emit(),this.runPipeline(t,e,n,s)}dispose(){this.gen+=1,this.resetPrepared(),this.context=null,this.stage="idle",this.error=void 0,this.emit()}share(e){const t=this.payloads.get(e);if(!t)return Promise.resolve({kind:"preview-fallback",reason:"not-ready",mime:e==="gif"?"image/gif":"image/png"});const n=this.detectEnv();return jy(t,this.buildTransportDeps(n))}detectEnv(){return this.deps.detectEnv?this.deps.detectEnv():qy()}getNavigatorLike(){return this.deps.nav?this.deps.nav:typeof navigator<"u"?navigator:{}}buildTransportDeps(e){const t=this.deps.clipboardItemCtor??(typeof ClipboardItem<"u"?ClipboardItem:void 0),n=this.deps.wx??(typeof globalThis<"u"?globalThis.wx:void 0),s=this.deps.getWxCanvas?.()??(e.isWeChatMiniGame&&typeof document<"u"?document.querySelector("canvas"):null);return{env:e,nav:this.getNavigatorLike(),ClipboardItemCtor:t,triggerDownload:this.deps.triggerDownload??i_,wx:e.isWeChatMiniGame?n:this.deps.wx,wxCanvas:s??void 0,miniGameTitle:this.context?jh(this.context).title:void 0}}emit(){const e=this.getSnapshot();for(const t of this.listeners)t(e)}fail(e,t){e===this.gen&&(this.stage="error",this.error=t instanceof Error?t.message:String(t),this.emit())}resetPrepared(){for(const e of this.previewUrls.values())e.startsWith("blob:")&&(this.deps.revokeObjectURL??wl)(e);this.previewUrls.clear(),this.payloads.clear(),this.canvases.clear(),this.gifMeta=void 0,this.error=void 0}async runPipeline(e,t,n,s){try{const r=await(this.deps.waitForCanvasFonts??s_)();if(e!==this.gen)return;let a=n,o=s;if(r){if(a=(this.deps.renderReceipt??qh)(t),o=(this.deps.renderPolaroid??Yh)(t),e!==this.gen)return;this.canvases.set("receipt",a),this.canvases.set("polaroid",o)}const l=this.detectEnv(),c=this.deps.canvasToPngBlob??t_,[h,u]=await Promise.all([c(a),c(o)]);if(e!==this.gen)return;const d=this.deps.canvasToJpegDataUrl??n_,f=l.isWeChatH5?Jy:void 0,g=d(a,f),v=d(o,f);if(e!==this.gen||(this.commitPayload(e,t,l,"receipt",h,g),this.commitPayload(e,t,l,"polaroid",u,v),this.emit(),await new Promise(A=>setTimeout(A,0)),e!==this.gen))return;let p=this.deps.getGifFrames?.()??[];if(p.length===0){const A=r_(a,Pi);p=A?[A]:[]}if(p.length===0)throw new Error("No frames available for micro-GIF");const S=Xy(p,dd),x=(this.deps.composeGifFrames??by)(S,t.verdict,t.lang,Pi);if(e!==this.gen)return;const E=l.isWeChatH5?py:fy,T=(this.deps.encodeGif??Wy)(x,{width:Pi,height:Pi,delayMs:1e3/ud,repeat:0,maxBytes:E});if(e!==this.gen)return;const L=new Blob([new Uint8Array(T.bytes)],{type:"image/gif"}),_=await(this.deps.blobToDataUrl??e_)(L,"image/gif");if(e!==this.gen)return;this.gifMeta={frameCount:T.frameCount,bytes:T.bytes.length,delayMs:T.delayMs,withinBudget:T.withinBudget},this.commitPayload(e,t,l,"gif",L,_),this.stage="ready",this.emit()}catch(r){this.fail(e,r)}}commitPayload(e,t,n,s,r,a){if(e!==this.gen)return;const o=_y(t,s),l=s==="gif"?"image/gif":"image/png",c=new File([r],o,{type:l}),h=jh(t),u={format:s,blob:r,file:c,filename:o,mime:l,title:h.title,text:h.text,url:h.url,dataUrl:a};this.payloads.set(s,u);const d=this.previewUrls.get(s);d&&d.startsWith("blob:")&&(this.deps.revokeObjectURL??wl)(d);let f;n.isWeChatH5?f=a:f=(this.deps.createObjectURL??bd)(r)||a,this.previewUrls.set(s,f)}}function jh(i){const{state:e,verdict:t,lang:n}=i,s=Xn(e.presetId),r=n==="zh"?s.labelZh:s.labelEn;return n==="zh"?{title:`滋滋锅 · ${r}`,text:`滋滋锅 · ${r}｜${t.score} 分
${qr}`,url:qr}:{title:`SIZZLE · ${r}`,text:`SIZZLE · ${r} · ${t.grade} ${t.score}/100
${qr}`,url:qr}}const So=12,o_=58,Jh=84,Qh=8;function l_(){if(typeof window>"u"||typeof window.matchMedia!="function")return!1;try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function c_(i){const e=["0% 0%","100% 0%","100% 45%"];for(let t=i;t>=0;t-=1){const n=t/i*100,s=t%2===0;e.push(`${n.toFixed(2)}% ${s?"45%":"100%"}`)}return`polygon(${e.join(", ")})`}function h_(i,e,t){const n=e/i;let s=`M0 0 H${e} V${t*.28} `;for(let r=i;r>0;r-=1){const a=(r-.5)*n,o=(r-1)*n;s+=`L${a.toFixed(1)} ${t} L${o.toFixed(1)} ${t*.28} `}return s+="Z",s}class u_{root;sheetEl;closeBtn;titleEl;tablistEl;tabButtons=new Map;tabLabels=new Map;panes=new Map;stageEl;receiptPane;receiptPrinter;receiptPaper;receiptInked;receiptImg;receiptLoading;receiptHintText;receiptStub;gifImg;gifLoading;gifMetaEl;polaroidImg;polaroidLoading;polaroidMetaEl;statusEl;directBtn;directBtnLabel;lightbox;lightboxImg;lightboxHint;lightboxCloseBtn;controller;sfx;ownsSfx;getLang;prefersReducedMotion;unsubscribe=null;snapshot;context=null;activeFormat="receipt";openState=!1;sharing=!1;lastFocused=null;timers=new Set;transientTimer=null;receiptPrinted=!1;printTimer=null;printStep=0;dragging=!1;pointerId=null;dragStartX=0;dragStartY=0;dragDy=0;dragTime=0;dragSpeed=0;tearStep=0;gripX=.5;tearProgress=0;dragDx=0;receiptRipTimer=null;tearProfile=ey();constructor(e){this.getLang=e.getLang,this.prefersReducedMotion=e.prefersReducedMotion??l_,this.ownsSfx=!e.sfx,this.sfx=e.sfx??new Zx({isMuted:e.isMuted});const t={getGifFrames:e.getGifFrames,wx:e.wx,getWxCanvas:e.getWxCanvas,...e.controllerDeps};t.getGifFrames||(t.getGifFrames=e.getGifFrames),!t.wx&&e.wx&&(t.wx=e.wx),!t.getWxCanvas&&e.getWxCanvas&&(t.getWxCanvas=e.getWxCanvas),this.controller=new a_(t),this.snapshot=this.controller.getSnapshot(),this.root=document.createElement("div"),this.root.className="share-backdrop",this.root.setAttribute("aria-hidden","true"),this.sheetEl=document.createElement("div"),this.sheetEl.className="share-sheet",this.sheetEl.setAttribute("role","dialog"),this.sheetEl.setAttribute("aria-modal","true"),this.sheetEl.tabIndex=-1;const n=document.createElement("div");n.className="share-head";const s=document.createElement("span");s.className="share-brand",s.textContent="SIZZLE",this.titleEl=document.createElement("h2"),this.titleEl.className="share-title";const r=document.createElement("div");r.className="share-title-wrap",r.append(s,this.titleEl),this.closeBtn=document.createElement("button"),this.closeBtn.type="button",this.closeBtn.className="share-close-btn",this.closeBtn.innerHTML=Sl,this.closeBtn.addEventListener("click",()=>this.close()),n.append(r,this.closeBtn),this.tablistEl=document.createElement("div"),this.tablistEl.className="share-tabs",this.tablistEl.setAttribute("role","tablist");const a=[["receipt",yx],["gif",_x],["polaroid",Mx]];for(const[_,A]of a){const I=document.createElement("button");I.type="button",I.className="share-tab",I.dataset.format=_,I.setAttribute("role","tab"),I.setAttribute("aria-selected",_==="receipt"?"true":"false"),I.innerHTML=`${A}<span class="share-tab-label"></span>`;const k=I.querySelector(".share-tab-label");I.addEventListener("click",()=>{this.sfx.unlock(),this.sfx.playTab(),this.setActiveFormat(_)}),this.tablistEl.appendChild(I),this.tabButtons.set(_,I),this.tabLabels.set(_,k)}this.stageEl=document.createElement("div"),this.stageEl.className="share-stage",this.receiptPane=document.createElement("section"),this.receiptPane.className="share-pane share-pane-receipt",this.receiptPrinter=document.createElement("div"),this.receiptPrinter.className="receipt-printer",this.receiptPrinter.style.setProperty("--print-bottom","100%");const o=document.createElement("div");o.className="receipt-slot-wrap";const l=document.createElement("div");l.className="receipt-slot";const c=document.createElement("div");c.className="receipt-teeth",c.innerHTML=`<svg viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true"><path d="${h_(24,300,12)}" fill="currentColor"/></svg>`,o.append(l,c),this.receiptStub=document.createElement("div"),this.receiptStub.className="receipt-stub",this.receiptStub.style.clipPath=c_(22);const h=document.createElement("div");h.className="receipt-hang",this.receiptPaper=document.createElement("div"),this.receiptPaper.className="receipt-paper",this.receiptPaper.setAttribute("role","button"),this.receiptPaper.tabIndex=0,this.receiptInked=document.createElement("div"),this.receiptInked.className="receipt-inked",this.receiptImg=document.createElement("img"),this.receiptImg.className="receipt-img",this.receiptImg.alt="",this.receiptImg.draggable=!1,this.receiptInked.appendChild(this.receiptImg);const u=document.createElement("div");u.className="receipt-print-head",u.setAttribute("aria-hidden","true"),this.receiptLoading=document.createElement("div"),this.receiptLoading.className="share-pane-loading receipt-loading";const d=document.createElement("span");d.className="share-spinner";const f=document.createElement("span");f.className="share-loading-text",this.receiptLoading.append(d,f),this.receiptPaper.append(this.receiptInked,u,this.receiptLoading),h.appendChild(this.receiptPaper);const g=document.createElement("div");g.className="receipt-tear-hint";const v=document.createElement("span");v.className="receipt-hint-chevron",v.innerHTML=Sx,this.receiptHintText=document.createElement("span"),g.append(v,this.receiptHintText),this.receiptPrinter.append(o,this.receiptStub,h,g),this.receiptPane.appendChild(this.receiptPrinter),this.receiptPaper.addEventListener("pointerdown",this.handleReceiptPointerDown),this.receiptPaper.addEventListener("pointermove",this.handleReceiptPointerMove),this.receiptPaper.addEventListener("pointerup",this.handleReceiptPointerUp),this.receiptPaper.addEventListener("pointercancel",this.handleReceiptPointerCancel),this.receiptPaper.addEventListener("keydown",this.handleReceiptKeyDown);const m=document.createElement("section");m.className="share-pane share-pane-gif";const p=document.createElement("div");p.className="gif-frame",this.gifImg=document.createElement("img"),this.gifImg.className="gif-img",this.gifImg.alt="",this.gifImg.draggable=!1,this.gifLoading=document.createElement("div"),this.gifLoading.className="share-pane-loading gif-loading";const S=document.createElement("span");S.className="share-spinner";const y=document.createElement("span");y.className="share-loading-text",this.gifLoading.append(S,y),p.append(this.gifImg,this.gifLoading),this.gifMetaEl=document.createElement("div"),this.gifMetaEl.className="gif-meta",m.append(p,this.gifMetaEl);const x=document.createElement("section");x.className="share-pane share-pane-polaroid";const E=document.createElement("div");E.className="polaroid-frame",this.polaroidImg=document.createElement("img"),this.polaroidImg.className="polaroid-img",this.polaroidImg.alt="",this.polaroidImg.draggable=!1,this.polaroidLoading=document.createElement("div"),this.polaroidLoading.className="share-pane-loading polaroid-loading";const b=document.createElement("span");b.className="share-spinner";const T=document.createElement("span");T.className="share-loading-text",this.polaroidLoading.append(b,T),E.append(this.polaroidImg,this.polaroidLoading),this.polaroidMetaEl=document.createElement("div"),this.polaroidMetaEl.className="polaroid-meta",x.append(E,this.polaroidMetaEl),this.panes.set("receipt",this.receiptPane),this.panes.set("gif",m),this.panes.set("polaroid",x),this.stageEl.append(this.receiptPane,m,x);const L=document.createElement("div");L.className="share-foot",this.statusEl=document.createElement("div"),this.statusEl.className="share-status",this.statusEl.setAttribute("aria-live","polite"),this.directBtn=document.createElement("button"),this.directBtn.type="button",this.directBtn.className="share-direct-btn",this.directBtn.dataset.action="share-direct";const M=document.createElement("span");M.className="share-direct-icon",M.innerHTML=ad,this.directBtnLabel=document.createElement("span"),this.directBtnLabel.className="share-direct-label",this.directBtn.append(M,this.directBtnLabel),this.directBtn.addEventListener("click",()=>{this.sfx.unlock(),this.activeFormat==="receipt"?this.ripReceipt():this.startShare(this.activeFormat)}),L.append(this.statusEl,this.directBtn),this.sheetEl.append(n,this.tablistEl,this.stageEl,L),this.root.appendChild(this.sheetEl),this.lightbox=document.createElement("div"),this.lightbox.className="share-lightbox",this.lightbox.hidden=!0,this.lightbox.setAttribute("role","dialog"),this.lightbox.setAttribute("aria-modal","true"),this.lightboxCloseBtn=document.createElement("button"),this.lightboxCloseBtn.type="button",this.lightboxCloseBtn.className="share-lightbox-close",this.lightboxCloseBtn.innerHTML=Sl,this.lightboxCloseBtn.addEventListener("click",()=>{this.lightbox.hidden=!0,this.close()}),this.lightboxImg=document.createElement("img"),this.lightboxImg.className="share-lightbox-img",this.lightboxImg.alt="",this.lightboxImg.draggable=!1,this.lightboxHint=document.createElement("p"),this.lightboxHint.className="share-lightbox-hint",this.lightbox.append(this.lightboxCloseBtn,this.lightboxImg,this.lightboxHint),this.root.appendChild(this.lightbox),e.mountEl.appendChild(this.root),this.unsubscribe=this.controller.subscribe(_=>{this.handleSnapshot(_)}),this.syncLanguage(),this.setActiveFormat("receipt"),this.updateFooter()}isOpen(){return this.openState}getActiveFormat(){return this.activeFormat}getController(){return this.controller}prime(e){this.context=e,this.stopPrintAnimation(),this.resetReceiptVisual(),this.resetReceiptDrag(),this.receiptPrinted=!1,this.receiptPrinter.style.setProperty("--print-bottom","100%"),this.receiptPrinter.classList.remove("is-printed"),this.receiptImg.removeAttribute("src"),this.gifImg.removeAttribute("src"),this.polaroidImg.removeAttribute("src"),this.hideLightbox(),this.clearTransientStatus(),this.setActiveFormat("receipt"),this.controller.prime(e),this.updateFooter()}open(){if(this.openState)return;this.openState=!0,this.lastFocused=typeof document<"u"&&document.activeElement instanceof HTMLElement?document.activeElement:null;const e=this.root.parentElement?.querySelector(".scorecard-wrap");e&&(e.inert=!0),this.root.classList.add("is-open"),this.root.setAttribute("aria-hidden","false"),this.sfx.unlock(),this.syncLanguage(),this.activeFormat==="receipt"&&this.maybeStartReceiptPrint(),this.updateFooter(),typeof window<"u"&&window.setTimeout(()=>{this.openState&&this.closeBtn.focus?.()},30)}close(){if(!this.openState&&!this.root.classList.contains("is-open")){this.hideLightbox();return}this.openState=!1;const e=this.root.parentElement?.querySelector(".scorecard-wrap");e&&(e.inert=!1),this.root.classList.remove("is-open"),this.root.setAttribute("aria-hidden","true"),this.hideLightbox(),this.stopPrintAnimation(),this.resetReceiptDrag(),this.stopReceiptRip(),this.clearTransientStatus(),this.clearTimers(),this.lastFocused&&typeof this.lastFocused.focus=="function"&&this.lastFocused.focus(),this.lastFocused=null}clear(){this.close(),this.context=null,this.hideLightbox(),this.receiptImg.removeAttribute("src"),this.gifImg.removeAttribute("src"),this.polaroidImg.removeAttribute("src"),this.controller.dispose(),this.receiptPrinter.style.setProperty("--print-bottom","100%"),this.receiptPrinter.classList.remove("is-printed"),this.receiptPrinted=!1,this.updateFooter()}dispose(){this.close(),this.unsubscribe?.(),this.unsubscribe=null,this.controller.dispose(),this.ownsSfx&&this.sfx.dispose(),this.root.remove()}syncLanguage(){const e=en(this.getLang());this.sheetEl.setAttribute("aria-label",e.shareSheetAria),this.titleEl.textContent=e.shareSheetTitle,this.closeBtn.setAttribute("aria-label",e.shareCloseAria),this.closeBtn.title=e.shareCloseAria,this.tablistEl.setAttribute("aria-label",e.shareTabAria),this.tabLabels.get("receipt").textContent=e.shareTabReceipt,this.tabLabels.get("gif").textContent=e.shareTabGif,this.tabLabels.get("polaroid").textContent=e.shareTabPolaroid,this.tabButtons.get("receipt").setAttribute("aria-label",e.shareTabReceipt),this.tabButtons.get("gif").setAttribute("aria-label",e.shareTabGif),this.tabButtons.get("polaroid").setAttribute("aria-label",e.shareTabPolaroid),this.receiptPaper.setAttribute("aria-label",e.shareTearAria),this.receiptHintText.textContent=e.shareReceiptHint,this.polaroidMetaEl.textContent=e.sharePolaroidMeta,this.root.querySelectorAll(".share-loading-text").forEach(s=>{s.textContent=e.sharePreparing}),this.lightboxCloseBtn.setAttribute("aria-label",e.shareCloseAria),this.lightboxCloseBtn.title=e.shareCloseAria,this.lightboxImg.alt=e.shareSheetTitle;const n=this.snapshot;this.syncGifMeta(n),this.updateLoadingStates(n),this.updateFooter()}handleSnapshot(e){const t=this.snapshot;this.snapshot=e;const n=e.previews.receipt;n&&this.receiptImg.getAttribute("src")!==n&&(this.receiptImg.src=n);const s=e.previews.gif;s&&this.gifImg.getAttribute("src")!==s&&(this.gifImg.src=s);const r=e.previews.polaroid;r&&this.polaroidImg.getAttribute("src")!==r&&(this.polaroidImg.src=r),t.gen!==e.gen&&(this.receiptPrinted=!1,this.receiptPrinter.style.setProperty("--print-bottom","100%"),this.receiptPrinter.classList.remove("is-printed")),this.syncGifMeta(e),this.updateLoadingStates(e),this.updateFooter(),this.openState&&this.activeFormat==="receipt"&&this.maybeStartReceiptPrint()}syncGifMeta(e){const t=en(this.getLang());if(e.gifMeta){const n=Math.max(1,Math.round(e.gifMeta.frameCount*e.gifMeta.delayMs/1e3));this.gifMetaEl.textContent=t.shareGifMeta(e.gifMeta.frameCount,n)}else this.gifMetaEl.textContent=""}updateLoadingStates(e){const t=en(this.getLang()),n=e.stage==="error",s=(r,a,o,l)=>{const h=!!!a.getAttribute("src");r.classList.toggle("is-hidden",!h);const u=r.querySelector(".share-loading-text"),d=r.querySelector(".share-spinner");u&&(u.textContent=n&&!o?t.shareBuildFailed:l),d?.classList.toggle("is-hidden",n&&!o)};s(this.receiptLoading,this.receiptImg,e.ready.receipt,t.sharePreparing),s(this.gifLoading,this.gifImg,e.ready.gif,t.shareGifWait),s(this.polaroidLoading,this.polaroidImg,e.ready.polaroid,t.sharePreparing)}updateFooter(){const e=en(this.getLang()),t=this.snapshot.ready[this.activeFormat],n=this.snapshot.stage==="error"&&!t;this.directBtn.disabled=!t||this.sharing,this.directBtn.classList.toggle("is-busy",this.sharing),this.directBtn.classList.toggle("is-highlight",this.context?this.isExtremeVerdict():!1),this.sharing?this.directBtnLabel.textContent=e.shareDirectBtn:t?this.directBtnLabel.textContent=e.shareDirectBtn:n?this.directBtnLabel.textContent=e.shareBuildFailed:this.activeFormat==="gif"?this.directBtnLabel.textContent=e.shareGifWait:this.directBtnLabel.textContent=e.sharePreparing,this.statusEl.setAttribute("aria-label",e.shareStatusAria),n&&!this.statusEl.textContent&&(this.statusEl.textContent=e.shareBuildFailed)}isExtremeVerdict(){const e=this.context?.verdict;return e?e.grade==="S+"||e.grade==="CHARCOAL"||e.grade==="SPILLED":!1}setActiveFormat(e){this.activeFormat=e;for(const[t,n]of this.tabButtons){const s=t===e;n.classList.toggle("is-active",s),n.setAttribute("aria-selected",s?"true":"false")}for(const[t,n]of this.panes)n.classList.toggle("is-active",t===e),n.setAttribute("aria-hidden",t===e?"false":"true");e!=="receipt"&&(this.stopPrintAnimation(),this.resetReceiptDrag()),e==="polaroid"?this.sfx.playShutter():e==="receipt"&&this.maybeStartReceiptPrint(),this.openState&&this.updateFooter()}maybeStartReceiptPrint(){if(!(!this.openState||this.activeFormat!=="receipt")&&!(!this.snapshot.ready.receipt||!this.snapshot.previews.receipt)&&!(this.receiptPrinted||this.printTimer!==null)){if(this.prefersReducedMotion()){this.finishPrintAnimation(!0);return}this.receiptPrinted=!1,this.printStep=0,this.receiptPrinter.classList.remove("is-printed"),this.receiptPrinter.classList.add("is-printing"),this.receiptPrinter.style.setProperty("--print-bottom","100%"),this.sfx.playStepper(0),this.printTimer=window.setInterval(()=>{this.printStep+=1;const e=Math.min(1,this.printStep/So);this.receiptPrinter.style.setProperty("--print-bottom",`${((1-e)*100).toFixed(2)}%`),this.printStep<So&&this.sfx.playStepper(this.printStep),this.printStep>=So&&this.finishPrintAnimation(!1)},o_)}}finishPrintAnimation(e){this.printTimer!==null&&(window.clearInterval(this.printTimer),this.printTimer=null),this.receiptPrinter.classList.remove("is-printing"),this.receiptPrinter.classList.add("is-printed"),this.receiptPrinter.style.setProperty("--print-bottom","0%"),this.receiptPrinted=!0}stopPrintAnimation(){this.printTimer!==null&&(window.clearInterval(this.printTimer),this.printTimer=null),this.receiptPrinter.classList.remove("is-printing")}resetReceiptVisual(){this.receiptRipTimer!==null&&(window.clearTimeout(this.receiptRipTimer),this.receiptRipTimer=null),this.receiptPaper.classList.remove("is-ripped","is-springing","is-dragging"),this.receiptPaper.style.transform="",this.receiptPaper.style.clipPath="",this.receiptPaper.style.opacity="",this.receiptPaper.style.transition="",this.receiptPrinter.classList.remove("is-armed","is-dragging"),this.receiptPrinter.style.setProperty("--tear-progress","0"),this.tearProgress=0,this.tearStep=0}resetReceiptDrag(){if(this.dragging&&this.pointerId!==null&&this.receiptPaper.hasPointerCapture?.(this.pointerId))try{this.receiptPaper.releasePointerCapture(this.pointerId)}catch{}this.dragging=!1,this.pointerId=null,this.dragDy=0,this.dragDx=0,this.tearProgress=0,this.tearStep=0,this.receiptPaper.style.clipPath="",this.receiptPrinter.classList.remove("is-armed","is-dragging"),this.receiptPrinter.style.setProperty("--tear-progress","0")}stopReceiptRip(){this.receiptRipTimer!==null&&(window.clearTimeout(this.receiptRipTimer),this.receiptRipTimer=null)}handleReceiptPointerDown=e=>{if(e.button!==void 0&&e.button!==0&&e.pointerType==="mouse"||this.dragging||this.sharing||!this.snapshot.ready.receipt)return;this.sfx.unlock(),this.receiptPrinted||this.finishPrintAnimation(!0),this.stopReceiptRip(),this.dragging=!0,this.pointerId=e.pointerId,this.dragTime=e.timeStamp,this.dragSpeed=0,this.tearStep=0,this.tearProgress=0;const t=this.receiptPaper.getBoundingClientRect();this.gripX=Math.max(.06,Math.min(.94,(e.clientX-t.left)/t.width)),this.dragStartX=e.clientX,this.dragStartY=e.clientY,this.dragDy=0,this.dragDx=0,this.receiptPaper.style.clipPath="",this.receiptPaper.classList.remove("is-springing","is-ripped"),this.receiptPaper.style.transition="none",this.receiptPrinter.classList.add("is-dragging");try{this.receiptPaper.setPointerCapture(e.pointerId)}catch{}e.preventDefault()};handleReceiptPointerMove=e=>{if(!this.dragging||e.pointerId!==this.pointerId)return;const t=e.clientY-this.dragStartY,n=e.clientX-this.dragStartX,s=e.timeStamp-this.dragTime;s>0&&(this.dragSpeed=(t-this.dragDy)/s),this.dragTime=e.timeStamp,this.dragDy=t,this.dragDx=n*.65;const r=Math.max(0,Math.min(1,t/Jh));this.tearProgress=r;const a=Math.floor(r*Qh);if(a>this.tearStep){const c=Math.max(.2,Math.min(1,this.dragSpeed/2.2));for(let h=this.tearStep+1;h<=a;h+=1)this.sfx.playTear(h,c);this.tearStep=a,this.prefersReducedMotion()||navigator.vibrate?.(a>=Qh?14:Math.round(4+c*4))}this.receiptPrinter.style.setProperty("--tear-progress",r.toFixed(3)),this.receiptPrinter.classList.toggle("is-armed",r===1),this.receiptPaper.style.clipPath=r>0?Xr(this.tearProfile,r,this.gripX):"";const o=t>=0?t*.62:t*.14,l=this.prefersReducedMotion()?0:(this.gripX-.5)*r*16+this.dragDx*.03;this.receiptPaper.style.transform=`translate3d(${this.dragDx}px, ${o}px, 0) rotate(${l}deg)`,e.preventDefault()};handleReceiptPointerUp=e=>{if(!this.dragging||e.pointerId!==this.pointerId)return;const t=e.clientY-this.dragStartY,n=t>=36&&this.dragSpeed>.85&&e.timeStamp-this.dragTime<65,s=t>=Jh||n,r=this.pointerId;if(this.dragging=!1,this.pointerId=null,this.receiptPaper.hasPointerCapture?.(r))try{this.receiptPaper.releasePointerCapture(r)}catch{}if(this.receiptPrinter.classList.remove("is-dragging"),this.prefersReducedMotion()&&!s){this.resetReceiptVisual();return}s?this.ripReceipt():(this.receiptPaper.classList.add("is-springing"),this.receiptPaper.style.transition="transform 300ms cubic-bezier(0.22, 1.35, 0.36, 1), clip-path 200ms ease-out",this.receiptPaper.style.transform="translate3d(0, 0, 0) rotate(0deg)",this.receiptPaper.style.clipPath=Xr(this.tearProfile,0,this.gripX),this.receiptPrinter.classList.remove("is-armed"),this.receiptPrinter.style.setProperty("--tear-progress","0"),this.setTimer(()=>{this.dragging||(this.receiptPaper.classList.remove("is-springing"),this.receiptPaper.style.transition="",this.receiptPaper.style.transform="",this.receiptPaper.style.clipPath="")},320)),e.preventDefault()};handleReceiptPointerCancel=e=>{if(!(!this.dragging||e.pointerId!==this.pointerId)){if(this.dragging=!1,this.pointerId=null,this.receiptPrinter.classList.remove("is-dragging","is-armed"),this.receiptPrinter.style.setProperty("--tear-progress","0"),this.prefersReducedMotion()){this.resetReceiptVisual();return}this.receiptPaper.classList.add("is-springing"),this.receiptPaper.style.transition="transform 260ms cubic-bezier(0.22, 1.35, 0.36, 1), clip-path 180ms ease-out",this.receiptPaper.style.transform="translate3d(0, 0, 0) rotate(0deg)",this.receiptPaper.style.clipPath=Xr(this.tearProfile,0,this.gripX),this.setTimer(()=>{this.dragging||(this.receiptPaper.classList.remove("is-springing"),this.receiptPaper.style.transition="",this.receiptPaper.style.transform="",this.receiptPaper.style.clipPath="")},280)}};handleReceiptKeyDown=e=>{e.key!=="Enter"&&e.key!==" "||(e.preventDefault(),!(!this.snapshot.ready.receipt||this.sharing)&&this.ripReceipt())};ripReceipt(){if(!this.snapshot.ready.receipt||this.sharing){this.resetReceiptVisual();return}this.startShare("receipt");const e=this.prefersReducedMotion();this.receiptPaper.classList.remove("is-springing"),this.receiptPrinter.classList.remove("is-armed","is-dragging"),this.receiptPrinter.style.setProperty("--tear-progress","0"),e?this.resetReceiptVisual():(this.receiptPaper.classList.add("is-ripped"),this.receiptPaper.style.transition="transform 250ms cubic-bezier(0.3, 0.7, 0.35, 1), opacity 220ms ease-in",this.receiptPaper.style.transform=`translate3d(${this.dragDx.toFixed(2)}px, ${190+this.tearProgress*30}px, 0) rotate(${(3.6+this.dragDx*.04).toFixed(2)}deg)`,this.receiptPaper.style.opacity="0",this.receiptPaper.style.clipPath=Xr(this.tearProfile,1,this.gripX)),e||navigator.vibrate?.([12,18,22]),this.sfx.playPaperRip();const t=window.setTimeout(()=>{this.timers.delete(t),this.sfx.playStamp()},110);this.timers.add(t),e||(this.receiptRipTimer=window.setTimeout(()=>{this.receiptRipTimer=null,this.receiptPaper.classList.remove("is-ripped"),this.receiptPaper.style.transition="",this.receiptPaper.style.transform="",this.receiptPaper.style.clipPath="",this.receiptPaper.style.opacity="",this.receiptPaper.classList.remove("is-springing")},420))}startShare(e){if(this.sharing||!this.controller.isFormatReady(e))return;this.sharing=!0,this.clearTransientStatus(),this.statusEl.classList.remove("is-tone-success");const t=this.controller.share(e);this.updateFooter(),t.then(n=>{this.sharing=!1,this.handleOutcome(n,e)}).catch(()=>{this.sharing=!1,this.updateFooter()})}handleOutcome(e,t){const n=en(this.getLang());switch(e.kind){case"cancelled":this.updateFooter();return;case"shared":case"mini-game-shared":this.updateFooter(),this.close();return;case"copied-image":this.showTransientStatus(n.shareCopied),this.updateFooter();return;case"downloaded":this.showTransientStatus(n.shareSaved),this.updateFooter();return;case"wechat-preview":case"preview-fallback":{this.updateFooter();const s=e.dataUrl??this.snapshot.previews[t]??this.controller.getPayload(t)?.dataUrl;if(s){const r=e.kind==="wechat-preview"?n.shareWechatHint:n.sharePreviewHint;this.openLightbox(s,r)}else this.showTransientStatus(n.shareBuildFailed);return}default:this.updateFooter()}}openLightbox(e,t){const n=en(this.getLang());this.lightboxImg.src=e,this.lightboxImg.alt=n.shareSheetTitle,this.lightboxHint.textContent=t,this.lightboxCloseBtn.setAttribute("aria-label",n.shareCloseAria),this.lightbox.hidden=!1,this.sfx.playTab()}hideLightbox(){this.lightbox.hidden=!0,this.lightboxImg.removeAttribute("src")}showTransientStatus(e){this.clearTransientStatus(),this.statusEl.textContent=e,this.statusEl.classList.add("is-visible"),this.transientTimer=window.setTimeout(()=>{this.transientTimer=null,this.statusEl.classList.remove("is-visible"),this.statusEl.textContent=""},1800)}clearTransientStatus(){this.transientTimer!==null&&(window.clearTimeout(this.transientTimer),this.transientTimer=null),this.statusEl.classList.remove("is-visible"),this.statusEl.textContent=""}setTimer(e,t){const n=window.setTimeout(()=>{this.timers.delete(n),e()},t);this.timers.add(n)}clearTimers(){for(const e of this.timers)window.clearTimeout(e);this.timers.clear()}}class d_{mountEl;stageEl;root;topBar;bottomBar;dockEl;menuTriggerBtn;menuTriggerIcon;menuBackdrop;menuDrawer;menuTitleEl;menuCloseBtn;presetButtons=new Map;presetLabels=new Map;photoInput;photoCardBtn=null;photoBadgeEl=null;photoLoaded=!1;artGroup;artButtons=new Map;gyroBtn;recalBtn;muteBtn;langBtn;stoveKnob;flipBtn;plateBtn;resetBtn;toastEl;scorecardWrap;scorecardBody;shareSheet;gestureHint;resizeObserver;onHudMetricsChange;haptics;hapticCleanups=[];scorecardHapticCleanup=null;lastTopPx=-1;lastBottomPx=-1;lang;activePreset="steak";activeArtStyle="pbr";inputMode="TOUCH";muted=!1;menuOpen=!1;scorecardOpen=!1;activeScorecard=null;toastTimer=null;lastToastRaw=null;constructor(e,t){this.mountEl=e,this.stageEl=document.getElementById("stage"),this.onHudMetricsChange=t.onHudMetricsChange,this.haptics=t.haptics,this.lang=bx(),Uh(this.lang),this.root=document.createElement("div"),this.root.className="hud-layer",this.topBar=document.createElement("div"),this.topBar.className="hud-top";const n=document.createElement("div");n.className="pill-group menu-group",this.menuTriggerBtn=document.createElement("button"),this.menuTriggerBtn.type="button",this.menuTriggerBtn.className="pill-btn menu-trigger-btn",this.menuTriggerBtn.dataset.action="menu-toggle",this.menuTriggerBtn.setAttribute("aria-haspopup","dialog"),this.menuTriggerBtn.setAttribute("aria-expanded","false"),this.menuTriggerIcon=document.createElement("span"),this.menuTriggerIcon.className="menu-trigger-art",this.menuTriggerIcon.innerHTML=po(this.activePreset);const s=document.createElement("span");s.className="menu-trigger-chevron",s.innerHTML=mx,this.menuTriggerBtn.append(this.menuTriggerIcon,s),this.menuTriggerBtn.addEventListener("click",()=>{this.toggleMenu()}),n.appendChild(this.menuTriggerBtn);const r=document.createElement("div");r.className="hud-top-right",this.artGroup=document.createElement("div"),this.artGroup.className="pill-group art-group",this.artGroup.setAttribute("role","tablist");for(const d of Mc){const f=document.createElement("button");f.type="button",f.className="pill-btn icon-btn art-btn",f.dataset.art=d.id,f.innerHTML=fx(d.id),f.addEventListener("click",()=>{this.gestureHint.notifyInteraction(),t.onSelectArtStyle(d.id)}),this.artGroup.appendChild(f),this.artButtons.set(d.id,f)}const a=document.createElement("div");a.className="pill-group right-group",this.gyroBtn=document.createElement("button"),this.gyroBtn.type="button",this.gyroBtn.className="pill-btn icon-btn gyro-btn",this.gyroBtn.dataset.action="gyro",this.gyroBtn.innerHTML=`${lx}<span class="gyro-dot" aria-hidden="true"></span>`,this.gyroBtn.addEventListener("click",()=>{this.gestureHint.notifyInteraction(),t.onToggleGyro()}),this.recalBtn=document.createElement("button"),this.recalBtn.type="button",this.recalBtn.className="pill-btn icon-btn recal-btn",this.recalBtn.dataset.action="recenter",this.recalBtn.innerHTML=cx,this.recalBtn.style.display="none",this.recalBtn.addEventListener("click",()=>{this.gestureHint.notifyInteraction(),t.onRecalibrateGyro()}),this.muteBtn=document.createElement("button"),this.muteBtn.type="button",this.muteBtn.className="pill-btn icon-btn",this.muteBtn.dataset.action="mute",this.muteBtn.innerHTML=Fh,this.muteBtn.addEventListener("click",()=>{this.gestureHint.notifyInteraction(),t.onToggleMute()}),this.langBtn=document.createElement("button"),this.langBtn.type="button",this.langBtn.className="pill-btn lang-btn",this.langBtn.dataset.action="lang",this.langBtn.addEventListener("click",()=>{this.gestureHint.notifyInteraction(),this.toggleLang()}),a.append(this.gyroBtn,this.recalBtn,this.muteBtn,this.langBtn),r.append(this.artGroup,a),this.topBar.append(n,r),this.menuBackdrop=document.createElement("div"),this.menuBackdrop.className="menu-drawer-backdrop",this.menuBackdrop.addEventListener("click",d=>{d.target===this.menuBackdrop&&this.closeMenu()}),this.menuDrawer=document.createElement("div"),this.menuDrawer.className="menu-drawer",this.menuDrawer.setAttribute("role","dialog"),this.menuDrawer.setAttribute("aria-modal","false");const o=document.createElement("div");o.className="menu-drawer-head",this.menuTitleEl=document.createElement("div"),this.menuTitleEl.className="menu-drawer-title",this.menuCloseBtn=document.createElement("button"),this.menuCloseBtn.type="button",this.menuCloseBtn.className="pill-btn icon-btn menu-close-btn",this.menuCloseBtn.innerHTML=Sl,this.menuCloseBtn.addEventListener("click",()=>this.closeMenu()),o.append(this.menuTitleEl,this.menuCloseBtn);const l=document.createElement("div");l.className="menu-grid",l.setAttribute("role","listbox"),this.photoInput=document.createElement("input"),this.photoInput.type="file",this.photoInput.accept="image/*",this.photoInput.className="photo-file-input",this.photoInput.tabIndex=-1,this.photoInput.setAttribute("aria-hidden","true"),this.photoInput.addEventListener("change",()=>{const d=this.photoInput.files&&this.photoInput.files[0];this.photoInput.value="",d&&t.onSelectCustomPhotoFile(d)}),this.root.appendChild(this.photoInput);for(const d of js){const f=d.id==="photo",g=document.createElement("button");g.type="button",g.className="menu-card",f&&g.classList.add("menu-card-photo"),g.dataset.preset=d.id,g.setAttribute("role","option");const v=document.createElement("span");v.className="menu-card-art",v.innerHTML=po(d.id);const m=document.createElement("span");if(m.className="menu-card-caption",g.append(v,m),f){const p=document.createElement("span");p.className="menu-card-badge";const S=document.createElement("span");S.className="menu-card-badge-icon",S.innerHTML=px;const y=document.createElement("span");y.className="menu-card-badge-text",p.append(S,y),g.appendChild(p),this.photoBadgeEl=y,this.photoCardBtn=g}g.addEventListener("click",()=>{if(this.gestureHint.notifyInteraction(),f){this.photoInput.click();return}this.closeMenu(),t.onSelectPreset(d.id)}),l.appendChild(g),this.presetButtons.set(d.id,g),this.presetLabels.set(d.id,m)}this.menuDrawer.append(o,l),this.menuBackdrop.appendChild(this.menuDrawer),this.bottomBar=document.createElement("div"),this.bottomBar.className="hud-bottom",this.dockEl=document.createElement("div"),this.dockEl.className="dock",this.stoveKnob=new qx({initialFlame:"medium",onInteract:()=>{this.gestureHint.notifyInteraction()},onSelectFlame:d=>{this.gestureHint.notifyInteraction(),t.onSelectFlame(d)}});const c=document.createElement("div");c.className="dock-divider";const h=document.createElement("div");h.className="dock-group dock-process";const u=document.createElement("div");u.className="dock-group dock-finish",this.flipBtn=document.createElement("button"),this.flipBtn.type="button",this.flipBtn.className="action-btn is-flip",this.flipBtn.dataset.action="flip",this.flipBtn.innerHTML=vx,this.flipBtn.addEventListener("click",()=>{this.gestureHint.notifyFlip(),t.onFlip()}),this.plateBtn=document.createElement("button"),this.plateBtn.type="button",this.plateBtn.className="action-btn is-plate",this.plateBtn.dataset.action="plate",this.plateBtn.innerHTML=xx,this.plateBtn.addEventListener("click",()=>{this.closeMenu(),this.gestureHint.notifyInteraction(),t.onPlate()}),this.resetBtn=document.createElement("button"),this.resetBtn.type="button",this.resetBtn.className="action-btn is-reset",this.resetBtn.dataset.action="reset",this.resetBtn.innerHTML=zh,this.resetBtn.addEventListener("click",()=>{this.closeMenu(),this.gestureHint.notifyInteraction(),t.onReset()}),h.append(this.stoveKnob.element,this.flipBtn),u.append(this.plateBtn,this.resetBtn),this.dockEl.append(h,c,u),this.bottomBar.appendChild(this.dockEl),this.root.append(this.topBar,this.bottomBar),e.appendChild(this.root),this.gestureHint=new Wx(e),e.appendChild(this.menuBackdrop),this.toastEl=document.createElement("div"),this.toastEl.className="toast-banner",e.appendChild(this.toastEl),this.scorecardWrap=document.createElement("div"),this.scorecardWrap.className="scorecard-wrap",this.scorecardWrap.inert=!0,this.scorecardWrap.setAttribute("role","dialog"),this.scorecardWrap.setAttribute("aria-modal","true"),this.scorecardBody=document.createElement("div"),this.scorecardBody.className="scorecard",this.scorecardWrap.appendChild(this.scorecardBody),e.appendChild(this.scorecardWrap),this.shareSheet=new u_({mountEl:e,getLang:()=>this.lang,getGifFrames:t.share?.getGifFrames??(()=>[]),isMuted:t.share?.isMuted,wx:t.share?.wx,getWxCanvas:t.share?.getWxCanvas}),window.addEventListener("keydown",this.handleWindowKeyDown),this.resizeObserver=typeof ResizeObserver<"u"?new ResizeObserver(()=>this.syncHudMetrics()):null,this.resizeObserver?.observe(this.topBar),this.resizeObserver?.observe(this.bottomBar),window.addEventListener("resize",this.syncHudMetrics),window.visualViewport?.addEventListener("resize",this.syncHudMetrics),this.applyLanguage(),this.attachHudHaptics(),window.requestAnimationFrame(()=>this.syncHudMetrics())}getLang(){return this.lang}setLang(e){this.lang!==e&&(this.lang=e,Uh(e),this.applyLanguage(),this.scorecardOpen&&this.activeScorecard&&(this.renderScorecardContents(this.activeScorecard),this.shareSheet.syncLanguage(),this.primeShareContext()),this.syncHudMetrics())}toggleLang(){this.setLang(this.lang==="zh"?"en":"zh")}isMenuOpen(){return this.menuOpen}openMenu(){this.menuOpen||(this.menuOpen=!0,this.menuBackdrop.classList.add("is-open"),this.menuTriggerBtn.classList.add("is-menu-open"),this.menuTriggerBtn.setAttribute("aria-expanded","true"),this.updateHintSuppression())}closeMenu(){this.menuOpen&&(this.menuOpen=!1,this.menuBackdrop.classList.remove("is-open"),this.menuTriggerBtn.classList.remove("is-menu-open"),this.menuTriggerBtn.setAttribute("aria-expanded","false"),this.updateHintSuppression())}toggleMenu(){this.menuOpen?this.closeMenu():this.openMenu()}setActivePreset(e){this.activePreset=e,this.menuTriggerIcon.innerHTML=po(e);const t=Xn(e),n=en(this.lang),s=Wr(t,this.lang),r=`${n.menuTriggerTitle} · ${s}`;this.menuTriggerBtn.title=r,this.menuTriggerBtn.setAttribute("aria-label",r);for(const[a,o]of this.presetButtons){const l=a===e;o.classList.toggle("is-active",l),o.setAttribute("aria-selected",l?"true":"false")}}setPhotoLoaded(e){this.photoLoaded=e,this.photoCardBtn?.classList.toggle("is-photo-loaded",e),this.updatePhotoCardLabels()}setActiveArtStyle(e){this.activeArtStyle=e,this.mountEl.dataset.artStyle=e;for(const[t,n]of this.artButtons){const s=t===e;n.classList.toggle("is-art-active",s),n.setAttribute("aria-selected",s?"true":"false")}this.syncHudMetrics()}setActiveFlame(e){this.stoveKnob.setFlame(e)}setInputMode(e,t){this.inputMode=e;const n=e==="GYRO";this.gyroBtn.classList.toggle("is-gyro-active",n),this.gyroBtn.setAttribute("aria-pressed",n?"true":"false"),this.recalBtn.style.display=n?"inline-flex":"none",t&&this.gestureHint.setGyroPermission(t),this.gestureHint.setInputMode(e),this.updateGyroLabels(),this.syncHudMetrics()}setMuted(e){this.muted=e,this.muteBtn.innerHTML=e?ox:Fh,this.muteBtn.setAttribute("aria-pressed",e?"true":"false"),this.updateMuteLabels()}showToast(e){this.lastToastRaw=e,this.toastEl.textContent=Nh(e,this.lang),this.toastEl.classList.add("is-visible"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.remove("is-visible"),this.toastTimer=null,this.lastToastRaw=null},2400)}showRecalibratedToast(){this.showToast("__recalibrated__")}showScorecard(e,t,n){this.closeMenu(),this.scorecardOpen=!0,this.activeScorecard={state:e,verdict:t,onCookAgain:n},this.dockEl.classList.add("is-hidden"),this.updateHintSuppression(),this.renderScorecardContents(this.activeScorecard),this.scorecardWrap.classList.add("is-open"),this.root.inert=!0,this.scorecardWrap.inert=!1,this.scorecardWrap.querySelector('[data-action="cook-again"]')?.focus({preventScroll:!0}),this.primeShareContext(),this.syncHudMetrics()}hideScorecard(){this.scorecardOpen=!1,this.activeScorecard=null,this.shareSheet.clear(),this.scorecardWrap.classList.remove("is-open"),this.scorecardWrap.inert=!0,this.root.inert=!1,this.plateBtn.focus({preventScroll:!0}),this.dockEl.classList.remove("is-hidden"),this.updateHintSuppression(),this.syncHudMetrics()}primeShareContext(){if(!this.activeScorecard)return;const e={state:this.activeScorecard.state,verdict:this.activeScorecard.verdict,lang:this.lang,artStyle:this.activeArtStyle};this.shareSheet.prime(e)}dispose(){window.removeEventListener("keydown",this.handleWindowKeyDown),window.removeEventListener("resize",this.syncHudMetrics),window.visualViewport?.removeEventListener("resize",this.syncHudMetrics),this.resizeObserver?.disconnect(),this.scorecardHapticCleanup?.(),this.scorecardHapticCleanup=null,this.shareSheet.dispose();for(const e of this.hapticCleanups)e();this.hapticCleanups.length=0,this.stoveKnob.dispose(),this.gestureHint.dispose()}attachHapticButton(e,t){this.haptics&&this.hapticCleanups.push(this.haptics.attachButton(e,t))}attachHudHaptics(){if(this.haptics){this.attachHapticButton(this.menuTriggerBtn,"ui-tap"),this.attachHapticButton(this.menuCloseBtn,"ui-tap"),this.attachHapticButton(this.gyroBtn,"ui-tap"),this.attachHapticButton(this.recalBtn,"ui-tap"),this.attachHapticButton(this.flipBtn,"flip-launch"),this.attachHapticButton(this.plateBtn,"plate-clink"),this.attachHapticButton(this.resetBtn,"ui-tap");for(const e of this.presetButtons.values())this.attachHapticButton(e,"ui-tap");for(const e of this.artButtons.values())this.attachHapticButton(e,"ui-tap")}}handleWindowKeyDown=e=>{if(e.key==="Escape"){if(this.shareSheet.isOpen()){e.preventDefault(),this.shareSheet.close();return}this.menuOpen&&(e.preventDefault(),this.closeMenu())}};updateHintSuppression(){this.gestureHint.setSuppressed(this.menuOpen||this.scorecardOpen)}applyLanguage(){const e=en(this.lang);this.mountEl.dataset.lang=this.lang,this.stageEl&&this.stageEl.setAttribute("aria-label",e.stageAria);const t=Xn(this.activePreset),n=`${e.menuTriggerTitle} · ${Wr(t,this.lang)}`;this.menuTriggerBtn.title=n,this.menuTriggerBtn.setAttribute("aria-label",n),this.menuTitleEl.textContent=e.menuDrawerTitle,this.menuCloseBtn.title=e.menuCloseAria,this.menuCloseBtn.setAttribute("aria-label",e.menuCloseAria);for(const s of js){const r=this.presetButtons.get(s.id),a=this.presetLabels.get(s.id),o=Wr(s,this.lang),l=Tx(s,this.lang);r&&(r.title=o,r.setAttribute("aria-label",o)),a&&(a.textContent=l)}this.updatePhotoCardLabels(),this.artGroup.setAttribute("aria-label",e.artStyleGroupAria);for(const s of Mc){const r=this.artButtons.get(s.id);if(r){const a=e.artLabels[s.id];r.title=a,r.setAttribute("aria-label",a)}}this.updateGyroLabels(),this.recalBtn.title=e.recenterGyro,this.recalBtn.setAttribute("aria-label",e.recenterGyro),this.updateMuteLabels(),this.langBtn.textContent=e.langBadge,this.langBtn.title=e.langToggleTitle,this.langBtn.setAttribute("aria-label",e.langToggleTitle),this.stoveKnob.setLabels({groupAria:e.flameGroupAria,hint:e.flameKnobHint,flameLabels:e.flameLabels}),this.flipBtn.title=e.flipTitle,this.flipBtn.setAttribute("aria-label",e.flipTitle),this.plateBtn.title=e.plateTitle,this.plateBtn.setAttribute("aria-label",e.plateTitle),this.resetBtn.title=e.resetTitle,this.resetBtn.setAttribute("aria-label",e.resetTitle),this.lastToastRaw!==null&&this.toastTimer!==null&&(this.toastEl.textContent=Nh(this.lastToastRaw,this.lang))}updateGyroLabels(){const e=en(this.lang),t=this.inputMode==="GYRO"?e.gyroDisable:e.gyroEnable;this.gyroBtn.title=t,this.gyroBtn.setAttribute("aria-label",t)}updatePhotoCardLabels(){const e=en(this.lang),t=Xn("photo"),n=Wr(t,this.lang),s=this.photoLoaded?e.photoSwapTitle:e.photoLocalHint;this.photoCardBtn&&(this.photoCardBtn.title=`${n} · ${s}`,this.photoCardBtn.setAttribute("aria-label",`${n} · ${s}`)),this.photoBadgeEl&&(this.photoBadgeEl.textContent=e.photoBadge)}updateMuteLabels(){const e=en(this.lang),t=this.muted?e.soundUnmute:e.soundMute;this.muteBtn.title=t,this.muteBtn.setAttribute("aria-label",t)}renderScorecardContents(e){const{state:t,verdict:n,onCookAgain:s}=e,r=en(this.lang),a=Xn(t.presetId),o=n.grade==="SPILLED",l=n.grade==="S+"?"grade-sp":n.grade==="S"?"grade-s":n.grade==="A"?"grade-a":n.grade==="CHARCOAL"?"grade-charcoal":o?"grade-spilled":"",c=r.gradeLabels[n.grade];this.scorecardWrap.setAttribute("aria-label",this.lang==="zh"?"出锅小结":"Pan results"),this.scorecardWrap.setAttribute("aria-describedby","plate-summary");const h=this.lang==="zh"?n.chefLineZh:n.chefLineEn,u=o?`
        <div class="spilled-banner" role="status">
          ${gx}
          <span class="spilled-summary">${r.spilledSummary}</span>
        </div>
      `:`
        <div class="faces-grid">
          <div class="face-card">
            <div class="face-card-label">
              <span>${ci(a,"A",this.lang)}</span>
              <span>${r.faceGolden(n.faceAGoldenPct)}</span>
            </div>
            <div class="face-canvas-strip" data-face-strip="A"></div>
          </div>
          <div class="face-card">
            <div class="face-card-label">
              <span>${ci(a,"B",this.lang)}</span>
              <span>${r.faceGolden(n.faceBGoldenPct)}</span>
            </div>
            <div class="face-canvas-strip" data-face-strip="B"></div>
          </div>
        </div>
        <details class="score-details"><summary>${this.lang==="zh"?"怎么算分？":"How scoring works"}</summary>
          ${this.lang==="zh"?"煎得好的一面占 90 分，另一面占 10 分。每面按金黄比例减去焦糊比例计算。掉出锅的算零分，最后取平均。下方统计包含两面。":"Your best side earns up to 90 points, the other up to 10. Each uses golden minus burnt coverage. We average all items, including spills at zero. Stats below include both sides."}
        </details>
        <div class="maillard-bar" aria-label="${r.maillardDistributionAria}">
          <div class="bar-golden" style="width:${n.goldenPct}%"></div>
          <div class="bar-raw" style="width:${n.rawPct}%"></div>
          <div class="bar-burnt" style="width:${n.burntPct}%"></div>
        </div>
        <div class="stats-row">
          <span class="stat-item"><i class="stat-swatch" style="background:#c27424"></i>${r.golden} ${n.goldenPct}%</span>
          <span class="stat-item"><i class="stat-swatch" style="background:#d8968a"></i>${r.raw} ${n.rawPct}%</span>
          <span class="stat-item"><i class="stat-swatch" style="background:#231d1b"></i>${r.burnt} ${n.burntPct}%</span>
        </div>
        ${n.escapedCount>0?`<div class="escaped-note">${r.escapedNote(n.escapedCount,n.totalCount)}</div>`:""}
      `;if(this.scorecardBody.classList.toggle("is-spilled",o),this.scorecardBody.innerHTML=`
      <div class="scorecard-head">
        <div class="grade-cluster">
          <div class="grade-badge ${l}">${c}</div>
          <div class="verdict-copy">
            <div class="verdict-primary" id="plate-summary">${h}</div>
          </div>
        </div>
        <div class="score-num">
          <strong>${n.score}</strong>
          <span>/ 100</span>
        </div>
      </div>
      ${u}
      <div class="scorecard-actions">
        <button type="button" class="action-btn btn-again" data-action="cook-again">${zh}<span>${r.cookAgain}</span></button>
        <button type="button" class="action-btn btn-share${n.grade==="S+"||n.grade==="CHARCOAL"||n.grade==="SPILLED"||o?" is-highlight":""}" data-action="share" aria-label="${r.shareBtn}" title="${r.shareBtn}">${ad}<span class="btn-share-text">${r.shareBtn}</span></button>
      </div>
    `,!o){const g=this.scorecardBody.querySelector('[data-face-strip="A"]'),v=this.scorecardBody.querySelector('[data-face-strip="B"]');if(g&&v){const m=t.bodies.filter(y=>!y.escaped),p=m.length>0?m.slice(0,6):t.bodies.slice(0,4),S=p.length===1;for(const y of p){const x=S?y.kind==="phone"?100:y.kind==="photo"?104:120:y.kind==="photo"?46:p.length<=4?54:40,E=S?y.kind==="phone"?106:y.kind==="photo"?104:y.kind==="tv"||y.kind==="mini-pan"?86:76:y.kind==="photo"?46:p.length<=4?36:30,b=document.createElement("canvas");b.className="face-preview-canvas",b.width=x,b.height=E,pa(b,y,"A",this.activeArtStyle),g.appendChild(b);const T=document.createElement("canvas");T.className="face-preview-canvas",T.width=x,T.height=E,pa(T,y,"B",this.activeArtStyle),v.appendChild(T)}}}const d=this.scorecardBody.querySelector('[data-action="cook-again"]');d.addEventListener("click",s);const f=this.scorecardBody.querySelector('[data-action="share"]');if(f?.addEventListener("click",()=>{this.shareSheet.open()}),this.scorecardHapticCleanup?.(),this.scorecardHapticCleanup=null,this.haptics){const g=[this.haptics.attachButton(d,"ui-tap")];f&&g.push(this.haptics.attachButton(f,"ui-tap")),this.scorecardHapticCleanup=()=>{for(const v of g)v()}}}syncHudMetrics=()=>{const e=window.visualViewport?.height??window.innerHeight,t=this.topBar.getBoundingClientRect(),n=this.bottomBar.getBoundingClientRect(),s=Math.max(0,Math.round(t.bottom)),r=n.height>0?Math.max(0,Math.round(e-n.top)):0;if(s===this.lastTopPx&&r===this.lastBottomPx)return;this.lastTopPx=s,this.lastBottomPx=r;const a=`${s}px`,o=`${r}px`;this.mountEl.style.setProperty("--hud-top-h",a),this.mountEl.style.setProperty("--hud-bottom-h",o),this.stageEl&&(this.stageEl.style.setProperty("--hud-top-h",a),this.stageEl.style.setProperty("--hud-bottom-h",o)),this.onHudMetricsChange?.({topPx:s,bottomPx:r})}}const $r=Math.PI*2,bo=9,eu=13,To=3,tu=4;function f_(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function nu(i){return i<0?0:i>1?1:i}function wo(i){return i.x>=0&&i.x<=1&&i.y>=0&&i.y<=1}function Zr(i){return{x:nu(i.x),y:nu(i.y)}}function p_(i={}){const e=(i.seed??5370531)>>>0,t=i.impact?Zr(i.impact):{x:.5,y:.5},n=Math.max(.2,i.aspect??1),s=Math.max(.08,Math.min(.75,i.maxRadius??.46)),r=f_(e),a=Math.max(bo,Math.min(eu,i.rayCount??bo+Math.floor(r()*(eu-bo+1)))),o=Math.max(To,Math.min(tu,i.ringCount??To+Math.floor(r()*(tu-To+1)))),l=(f,g)=>({x:t.x+Math.cos(f)*g/n,y:t.y+Math.sin(f)*g}),c=s*(.07+r()*.03),h=[],u=[];for(let f=0;f<a;f+=1){const g=(r()-.5)*($r/a)*.55,v=f/a*$r+g,m=s*(.5+r()*.5),p=3+Math.floor(r()*2),S=[l(v,c*.75)];let y=v;for(let x=1;x<=p;x+=1){const E=x/p,b=c+(m-c)*E;y+=(r()-.5)*.12;const T=l(y,b);if(!wo(T)){S.push(Zr(T));break}S.push(T)}if(h.push({points:S,width:.0026*(.7+r()*.6)}),f%2===0||r()>.55){const x=.32+r()*.3,E=c+(m-c)*x,b=l(y,E);if(wo(b)){const T=y+(r()>.5?1:-1)*(.28+r()*.4),L=s*(.14+r()*.22),M=[b];let _=E;for(let A=1;A<=2;A+=1){_+=L/2;const I=l(T+(r()-.5)*.14,_);if(!wo(I)){M.push(Zr(I));break}M.push(I)}M.length>1&&u.push({points:M,width:.0013*(.7+r()*.5)})}}}const d=[];for(let f=0;f<o;f+=1){const g=s*(.22+f*(.62/Math.max(1,o-1))),v=.012+r()*.02,m=.25+r()*.55,p=r()*$r,S=$r-m,y=14+Math.floor(r()*5),x=[];for(let E=0;E<=y;E+=1){const b=E/y,T=p+S*b,L=g*(1+Math.sin(T*5+f)*v+(r()-.5)*.006);x.push(Zr(l(T,L)))}d.push({radius:g,points:x,width:.0018*(.8+r()*.4)})}return{seed:e,impact:t,impactRadius:c,rays:h,branches:u,rings:d}}const iu=1200,m_=3400,g_=.045;function ga(i){return Number.isFinite(i)?i<0?0:i>1?1:i:0}function v_(i,e){const t=ga(i),n=ga(e),s=iu+(m_-iu)*Math.pow(t,.72);return{freq:s,endFreq:s*(1.12+.34*t),q:6+12*n,gain:(.018+.15*t)*(.3+.7*n),duration:.055+.085*t}}function x_(){if(typeof window>"u")return null;const i=window;return i.AudioContext??i.webkitAudioContext??null}class y_{isMuted;contextFactory;ctx=null;master=null;noiseBuffer=null;lastSqueakAt=-1;disposed=!1;constructor(e){this.isMuted=e.isMuted,this.contextFactory=e.getContext??null}unlock(){if(this.disposed)return null;if(!this.ctx){const e=this.contextFactory,t=x_(),n=e?e():t?new t:null;if(!n)return null;this.ctx=n,this.master=n.createGain(),this.master.gain.value=.55,this.master.connect(n.destination),this.noiseBuffer=this.createNoiseBuffer(n)}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}isReady(){return this.ctx!==null&&this.ctx.state==="running"&&!this.isMuted()}playWetSlap(e=.8){const t=this.ready();if(!t||!this.master)return;const n=.22+.6*ga(e),s=t.currentTime,r=t.createOscillator(),a=t.createGain();r.type="sine",r.frequency.setValueAtTime(132,s),r.frequency.exponentialRampToValueAtTime(46,s+.13),a.gain.setValueAtTime(1e-4,s),a.gain.exponentialRampToValueAtTime(.5*n,s+.008),a.gain.exponentialRampToValueAtTime(1e-4,s+.2),r.connect(a).connect(this.master),r.start(s),r.stop(s+.22);const o=t.createBufferSource();o.buffer=this.noiseBuffer;const l=t.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(980,s),l.frequency.exponentialRampToValueAtTime(420,s+.16),l.Q.value=.9;const c=t.createGain();c.gain.setValueAtTime(1e-4,s),c.gain.exponentialRampToValueAtTime(.34*n,s+.006),c.gain.exponentialRampToValueAtTime(1e-4,s+.17),o.connect(l).connect(c).connect(this.master),o.start(s),o.stop(s+.2)}playGlassCrack(e=1){const t=this.ready();if(!t||!this.master)return;const n=.3+.7*ga(e),s=t.currentTime,r=t.createBufferSource();r.buffer=this.noiseBuffer;const a=t.createBiquadFilter();a.type="highpass",a.frequency.setValueAtTime(2400,s),a.Q.value=.7;const o=t.createGain();o.gain.setValueAtTime(1e-4,s),o.gain.exponentialRampToValueAtTime(.42*n,s+.004),o.gain.exponentialRampToValueAtTime(1e-4,s+.075),r.connect(a).connect(o).connect(this.master),r.start(s),r.stop(s+.1);const l=[2680,3420,1980,2950],c=[.012,.031,.058,.083];for(let h=0;h<l.length;h+=1){const u=s+c[h],d=t.createOscillator(),f=t.createGain();d.type="square",d.frequency.setValueAtTime(l[h],u),d.frequency.exponentialRampToValueAtTime(l[h]*.72,u+.026),f.gain.setValueAtTime(1e-4,u),f.gain.exponentialRampToValueAtTime(.055*n,u+.003),f.gain.exponentialRampToValueAtTime(1e-4,u+.03),d.connect(f).connect(this.master),d.start(u),d.stop(u+.035)}}playSqueak(e,t){const n=this.ready();if(!n||!this.master||n.currentTime-this.lastSqueakAt<g_)return;const s=v_(e,t);if(s.gain<.006)return;this.lastSqueakAt=n.currentTime;const r=n.currentTime,a=n.createOscillator(),o=n.createBiquadFilter(),l=n.createGain();a.type="sawtooth",a.frequency.setValueAtTime(s.freq,r),a.frequency.exponentialRampToValueAtTime(s.endFreq,r+s.duration),o.type="bandpass",o.frequency.setValueAtTime(s.freq*1.02,r),o.frequency.exponentialRampToValueAtTime(s.endFreq,r+s.duration),o.Q.value=s.q,l.gain.setValueAtTime(1e-4,r),l.gain.exponentialRampToValueAtTime(s.gain,r+.008),l.gain.exponentialRampToValueAtTime(1e-4,r+s.duration),a.connect(o).connect(l).connect(this.master),a.start(r),a.stop(r+s.duration+.02)}dispose(){this.disposed=!0;const e=this.ctx;this.ctx=null,this.master=null,this.noiseBuffer=null,e&&e.state!=="closed"&&e.close()}ready(){if(this.disposed||this.isMuted())return null;const e=this.ctx;return!e||e.state!=="running"?null:e}createNoiseBuffer(e){const n=Math.max(1,Math.floor(e.sampleRate*.5)),s=e.createBuffer(1,n,e.sampleRate),r=s.getChannelData(0);let a=521288629;for(let o=0;o<n;o+=1)a=Math.imul(a,1664525)+1013904223>>>0,r[o]=a/4294967296*2-1;return s}}const va=72,Ii=192,Kr=4,__=9,M_=.085,S_=.008;function b_(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function bt(i){return Number.isFinite(i)?i<0?0:i>1?1:i:0}function su(i,e,t,n,s,r){const a=s-t,o=r-n,l=a*a+o*o;if(l<1e-12)return Math.hypot(i-t,e-n);let c=((i-t)*a+(e-n)*o)/l;return c=c<0?0:c>1?1:c,Math.hypot(i-(t+a*c),e-(n+o*c))}class T_{drops=[];wipeMask=new Uint8Array(Ii*Ii);maskDirty=!1;rand;trailAccum=0;constructor(e=3108378){this.rand=b_(e)}coverage(){let e=0;for(const t of this.drops)t.alive&&(e+=t.alpha*Math.PI*t.r*t.r);return e}activeCount(){let e=0;for(const t of this.drops)t.alive&&(e+=1);return e}beadCount(){let e=0;for(const t of this.drops)t.alive&&t.bead&&(e+=1);return e}greaseNear(e,t,n){let s=0;for(const r of this.drops){if(!r.alive)continue;const a=Math.hypot(r.x-e,r.y-t);a<n+r.r&&(s+=r.alpha*bt((n+r.r-a)/(n+r.r)))}return s}spawnSlap(e,t,n={}){const s=bt(n.strength??1),r=n.hard??!1,a=n.spread??.15,o=n.count??(r?9:14),l=Math.max(1,Math.round(o*(.65+.35*s))),c=bt(e),h=bt(t);this.clearMaskAt(c,h,.14),this.pushDrop({x:c,y:h,r:.014+.012*s,alpha:.7+.3*s,vx:0,vy:0,bead:!1,hold:Kr+this.rand()*1.5});for(let u=0;u<l;u+=1){const d=this.rand()*Math.PI*2,f=a*(.2+.85*Math.sqrt(this.rand())),g=bt(c+Math.cos(d)*f*.62),v=bt(h+Math.sin(d)*f);this.clearMaskAt(g,v,.04),this.pushDrop({x:g,y:v,r:.004+this.rand()*.012,alpha:.4+this.rand()*.5,vx:Math.cos(d)*.02*this.rand(),vy:Math.sin(d)*.01*this.rand(),bead:!1,hold:Kr+this.rand()*2.2})}return this.trim(),this.coverage()}spawnTrail(e,t,n,s=1){for(this.trailAccum+=n*(14+22*bt(s));this.trailAccum>=1;)this.trailAccum-=1,this.pushDrop({x:bt(e+(this.rand()-.5)*.03),y:bt(t+(this.rand()-.5)*.02),r:.0035+this.rand()*.008,alpha:.22+this.rand()*.35,vx:(this.rand()-.5)*.01,vy:.004+this.rand()*.01,bead:!1,hold:Kr+this.rand()*2});this.trim()}update(e){const t=Math.max(0,Math.min(.1,e));if(t===0)return;let n=0;for(let s=0;s<this.drops.length;s+=1){const r=this.drops[s];if(!r.alive)continue;r.hold>0?r.hold-=t:r.alpha*=Math.exp(-t/__);const a=r.bead?M_:S_;r.vy+=a*t,r.vx*=Math.exp(-2.4*t),r.x+=r.vx*t,r.y+=r.vy*t,r.alpha<.015||r.y-r.r>1.08?r.alive=!1:(this.drops[n]=r,n+=1)}this.drops.length=n}wipeStroke(e,t,n,s,r=.055){const a=bt(e),o=bt(t),l=bt(n),c=bt(s),h=Math.hypot(l-a,c-o);this.rasterizeMask(a,o,l,c,r);let u=0,d=0;const f=l-a,g=c-o,v=Math.max(1e-5,h),m=-g/v,p=f/v;for(const x of this.drops){if(!x.alive)continue;const E=su(x.x,x.y,a,o,l,c),b=r+x.r*.65;if(E>=b)continue;const T=bt((b-E)/b),L=x.alpha*T*.92;if(L<=0)continue;u+=L*Math.PI*x.r*x.r,d+=L,x.alpha-=L;const M=Math.sign((x.x-a)*m+(x.y-o)*p)||1,_=.012+T*.022;x.x=bt(x.x+m*M*_),x.y=bt(x.y+p*M*_),x.alpha<.02&&(x.alive=!1)}const S=Math.max(2,Math.min(10,Math.round(h/.05)));let y=0;if(d>.02){const x=Math.min(.6,d/(S*2)*.8);for(let E=0;E<=S;E+=1){const b=E/S,T=a+f*b,L=o+g*b;for(const M of[-1,1]){if(this.rand()>.9)continue;const _=bt(T+m*M*r*(.82+this.rand()*.3)),A=bt(L+p*M*r*(.82+this.rand()*.3));A>.99||(this.pushDrop({x:_,y:A,r:.004+this.rand()*.005,alpha:x*(.7+this.rand()*.6),vx:m*M*.02,vy:.01+this.rand()*.02,bead:!0,hold:Kr+this.rand()*2}),y+=1)}}}return this.trim(),{removed:u,beadsAdded:y,strokeLength:h,wetness:bt(d*6)}}clear(){this.drops.length=0,this.wipeMask.fill(0),this.maskDirty=!0,this.trailAccum=0}pushDrop(e){this.drops.push({...e,seed:this.rand(),alive:!0})}trim(){for(;this.drops.length>va;){let e=-1;for(let t=0;t<this.drops.length;t+=1){const n=this.drops[t];n.bead||(e<0||n.alpha<this.drops[e].alpha)&&(e=t)}if(e<0){e=0;for(let t=1;t<this.drops.length;t+=1)this.drops[t].alpha<this.drops[e].alpha&&(e=t)}this.drops.splice(e,1)}}clearMaskAt(e,t,n){const s=Ii,r=Math.max(0,Math.floor((e-n)*s)),a=Math.min(s-1,Math.ceil((e+n)*s)),o=Math.max(0,Math.floor((t-n)*s)),l=Math.min(s-1,Math.ceil((t+n)*s));if(r>a||o>l)return;let c=!1;for(let h=o;h<=l;h+=1){const u=(h+.5)/s;for(let d=r;d<=a;d+=1){const f=(d+.5)/s;if(Math.hypot(f-e,u-t)>n)continue;const g=h*s+d;this.wipeMask[g]!==0&&(this.wipeMask[g]=0,c=!0)}}c&&(this.maskDirty=!0)}rasterizeMask(e,t,n,s,r){const a=Ii,o=Math.max(0,Math.floor((Math.min(e,n)-r)*a)),l=Math.min(a-1,Math.ceil((Math.max(e,n)+r)*a)),c=Math.max(0,Math.floor((Math.min(t,s)-r)*a)),h=Math.min(a-1,Math.ceil((Math.max(t,s)+r)*a));for(let u=c;u<=h;u+=1){const d=(u+.5)/a;for(let f=o;f<=l;f+=1){const g=(f+.5)/a,v=su(g,d,e,t,n,s);if(v>r)continue;const m=bt(1-v/r),p=Math.round(Math.min(255,Math.pow(m,.7)*255)),S=u*a+f;p>this.wipeMask[S]&&(this.wipeMask[S]=p)}}this.maskDirty=!0}}const w_=`#version 300 es
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,E_=`#version 300 es
precision highp float;

#define MAX_DROPS ${va}

in vec2 vUv;
out vec4 outColor;

uniform sampler2D uScene;
uniform sampler2D uWipe;
uniform sampler2D uCrack;
uniform sampler2D uFood;
uniform float uAspect;
uniform vec2 uTexel;
uniform vec4 uDrops[MAX_DROPS];
uniform int uDropCount;
uniform vec4 uFoodRect;   // xy centre, zw half-size
uniform float uFoodRot;
uniform float uFoodAlpha;
uniform float uCrackAlpha;
uniform float uImpact;
uniform vec2 uImpactPos;

void main() {
  vec2 css = vec2(vUv.x, 1.0 - vUv.y);

  float field = 0.0;
  vec2 grad = vec2(0.0);
  for (int i = 0; i < MAX_DROPS; i++) {
    if (i >= uDropCount) break;
    vec4 d = uDrops[i];
    vec2 p = css - d.xy;
    p.x *= uAspect;
    float r = max(d.z, 0.004);
    float q = 1.0 - dot(p, p) / (r * r);
    if (q <= 0.0) continue;
    float w = d.w;
    field += q * q * w;
    grad += (-4.0 * q * w / (r * r)) * p;
  }

  float clean = texture(uWipe, vUv).r;
  float cover = smoothstep(0.2, 0.85, field) * (1.0 - clean);

  vec2 nrm = vec2(0.0);
  float gLen = length(grad);
  if (gLen > 1e-4) {
    nrm = normalize(vec2(-grad.x / uAspect, -grad.y)) * (1.0 - clean);
  }

  // Grease on glass is a subtle smear: mostly the scene, slightly warmed and
  // refracted, with a crisp specular glint along the thin edge of the film.
  vec2 refr = clamp(vUv - vec2(nrm.x, -nrm.y) * 0.03 * cover, vec2(0.001), vec2(0.999));
  vec3 sharp = texture(uScene, refr).rgb;
  // Grease scatters light: a cheap 4-tap smear sells "smudge on glass" and makes
  // a finger-wiped swath read as crisp glass again.
  vec3 soft = (
    texture(uScene, clamp(refr + vec2(uTexel.x, 0.0), vec2(0.001), vec2(0.999))).rgb +
    texture(uScene, clamp(refr - vec2(uTexel.x, 0.0), vec2(0.001), vec2(0.999))).rgb +
    texture(uScene, clamp(refr + vec2(0.0, uTexel.y), vec2(0.001), vec2(0.999))).rgb +
    texture(uScene, clamp(refr - vec2(0.0, uTexel.y), vec2(0.001), vec2(0.999))).rgb
  ) * 0.25;
  vec3 base = mix(sharp, soft, cover * 0.9);

  vec3 amber = vec3(0.851, 0.608, 0.149); // #d99b26 hot cooking oil
  float rim = clamp(cover * (1.0 - cover) * 4.0, 0.0, 1.0);
  vec3 lightDir = normalize(vec3(-0.35, -0.55, 0.78));
  vec3 surfN = normalize(vec3(nrm * 0.85, 0.6));
  float spec = pow(max(dot(surfN, lightDir), 0.0), 64.0);
  float caustic = smoothstep(0.55, 1.0, cover) * (0.45 + 0.55 * max(nrm.y, 0.0));

  vec3 tinted = base * vec3(1.06, 1.0, 0.9) + amber * 0.05;
  vec3 col = mix(base, tinted, 0.55 * cover);
  // Haze lift: a smudged lens veils dark areas, so a wiped swath reads as a
  // darker, crisper strip of clean glass.
  col += vec3(0.95, 0.9, 0.82) * 0.075 * cover;
  col += vec3(1.0, 0.96, 0.86) * spec * 0.42 * cover;
  col *= 1.0 - 0.14 * rim * cover;
  col += vec3(1.0, 0.87, 0.55) * caustic * 0.06;
  float alpha = cover;

  if (uFoodAlpha > 0.002) {
    vec2 fp = css - uFoodRect.xy;
    float c = cos(uFoodRot);
    float s = sin(uFoodRot);
    fp = mat2(c, -s, s, c) * fp;
    vec2 fuv = fp / max(uFoodRect.zw, vec2(0.001)) + 0.5;
    vec2 suv = vec2(fuv.x, 1.0 - fuv.y);
    // Soft contact shadow so the food reads as sitting on the glass, not in the pan.
    // Shadow sits down-right of the silhouette: sample the alpha up-left of it.
    if (fuv.x > -0.12 && fuv.x < 1.12 && fuv.y > -0.12 && fuv.y < 1.12) {
      vec4 shadowSample = texture(uFood, clamp(suv + vec2(-0.05, 0.08), 0.0, 1.0));
      float sh = shadowSample.a * uFoodAlpha * 0.3;
      col *= 1.0 - sh;
      alpha = max(alpha, sh);
    }
    if (fuv.x > 0.0 && fuv.x < 1.0 && fuv.y > 0.0 && fuv.y < 1.0) {
      vec4 food = texture(uFood, suv);
      float fa = food.a * uFoodAlpha;
      col = mix(col, food.rgb, fa);
      alpha = max(alpha, fa);
    }
  }

  if (uCrackAlpha > 0.002) {
    vec4 cr = texture(uCrack, vUv);
    // Grease fogs the fracture; wiping the glass restores its crisp edges.
    float ca = cr.a * uCrackAlpha * (1.0 - 0.4 * cover);
    col = mix(col, cr.rgb, ca);
    alpha = max(alpha, ca);
  }

  if (uImpact > 0.002) {
    vec2 dp = (css - uImpactPos) * vec2(uAspect, 1.0);
    float flash = exp(-dot(dp, dp) / 0.004) * uImpact;
    float ring = (1.0 - smoothstep(0.0, 0.05, abs(length(dp) - 0.18))) * uImpact * 0.5;
    col += vec3(1.0, 0.95, 0.86) * (flash * 0.6 + ring * 0.35);
    alpha = max(alpha, clamp(flash * 0.75 + ring * 0.4, 0.0, 1.0));
  }

  outColor = vec4(col, clamp(alpha, 0.0, 1.0));
}`;function ru(i,e,t){const n=i.createShader(e);return n?(i.shaderSource(n,t),i.compileShader(n),i.getShaderParameter(n,i.COMPILE_STATUS)?n:(i.deleteShader(n),null)):null}class A_{field;canvas;gl;ctx2d;program=null;vao=null;uniforms={};sceneTex=null;wipeTex=null;crackTex=null;foodTex=null;scratch;scratchCtx;crackCanvas;dropData=new Float32Array(va*4);dropCount=0;cssW=1;cssH=1;dpr=1;crackAlpha=0;crackFadeRate=1/12;crackDirty=!1;impactPulse=0;impactU=.5;impactV=.5;food=null;foodTexDirty=!1;foodCanvasRef=null;maskImage=null;maskCanvas=null;constructor(e){this.field=new T_(e.seed);const t=document.createElement("canvas");t.className="lens-fx-layer",t.setAttribute("aria-hidden","true"),e.stage.appendChild(t),this.canvas=t,this.scratch=document.createElement("canvas"),this.scratchCtx=this.scratch.getContext("2d"),this.crackCanvas=document.createElement("canvas");const n=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"});this.ctx2d=n?null:t.getContext("2d"),this.gl=n,n&&this.initGl(n),this.resize()}get mode(){return this.gl?"webgl2":"canvas2d"}getAspect(){return this.cssW/Math.max(1,this.cssH)}resize(){const e=this.canvas.parentElement?.getBoundingClientRect(),t=Math.max(1,Math.round(e?.width??window.innerWidth)),n=Math.max(1,Math.round(e?.height??window.innerHeight));this.cssW=t,this.cssH=n,this.dpr=Math.min(2,Math.max(1,window.devicePixelRatio||1));const s=Math.max(1,Math.round(t*this.dpr)),r=Math.max(1,Math.round(n*this.dpr));(this.canvas.width!==s||this.canvas.height!==r)&&(this.canvas.width=s,this.canvas.height=r,this.crackDirty=this.crackAlpha>.01);const a=this.gl;a&&a.viewport(0,0,s,r);const o=Math.min(560,Math.max(160,Math.round(t*.55))),l=Math.max(120,Math.round(o*n/t));(this.scratch.width!==o||this.scratch.height!==l)&&(this.scratch.width=o,this.scratch.height=l);const c=Math.min(1024,Math.max(320,Math.round(t*.9))),h=Math.max(160,Math.round(c*n/t));(this.crackCanvas.width!==c||this.crackCanvas.height!==h)&&(this.crackCanvas.width=c,this.crackCanvas.height=h)}setFood(e){if(this.food=e,!e){this.foodCanvasRef=null;return}this.foodCanvasRef!==e.canvas&&(this.foodCanvasRef=e.canvas,this.foodTexDirty=!0)}setCrack(e,t=12){this.rasterizeCrack(e),this.crackAlpha=1,this.crackFadeRate=1/Math.max(.5,t),this.crackDirty=!0}healCrack(e=2.5){this.crackAlpha<=.001||(this.crackFadeRate=1/Math.max(.4,e))}punchImpact(e,t,n=1){this.impactU=e,this.impactV=t,this.impactPulse=Math.max(this.impactPulse,bt(n))}getCrackAlpha(){return this.crackAlpha}hasContent(){return this.field.coverage()>35e-5||this.crackAlpha>.01||this.impactPulse>.01||this.food!==null&&this.food.alpha>.01}update(e,t){const n=Math.max(0,Math.min(.1,e));this.field.update(n),this.crackAlpha>0&&(this.crackAlpha=Math.max(0,this.crackAlpha-this.crackFadeRate*n)),this.impactPulse=Math.max(0,this.impactPulse-n*4.5);const s=this.hasContent();this.canvas.style.display=s?"block":"none",s&&(this.gl?this.renderGl(t):this.render2d())}clear(){this.field.clear(),this.crackAlpha=0,this.impactPulse=0,this.food=null,this.foodCanvasRef=null,this.canvas.style.display="none"}initGl(e){const t=ru(e,e.VERTEX_SHADER,w_),n=ru(e,e.FRAGMENT_SHADER,E_);if(!t||!n)return;const s=e.createProgram();if(!s)return;if(e.attachShader(s,t),e.attachShader(s,n),e.linkProgram(s),e.deleteShader(t),e.deleteShader(n),!e.getProgramParameter(s,e.LINK_STATUS)){e.deleteProgram(s);return}this.program=s;const r=e.createVertexArray();e.bindVertexArray(r);const a=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),this.vao=r;const o=["uScene","uWipe","uCrack","uFood","uAspect","uTexel","uDrops","uDropCount","uFoodRect","uFoodRot","uFoodAlpha","uCrackAlpha","uImpact","uImpactPos"],l={};for(const c of o)l[c]=e.getUniformLocation(s,c);this.uniforms=l,this.sceneTex=this.createTexture(e),this.wipeTex=this.createTexture(e),this.crackTex=this.createTexture(e),this.foodTex=this.createTexture(e),e.useProgram(s),e.uniform1i(l.uScene,0),e.uniform1i(l.uWipe,1),e.uniform1i(l.uCrack,2),e.uniform1i(l.uFood,3)}createTexture(e){const t=e.createTexture();return t?(e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([0,0,0,0])),t):null}renderGl(e){const t=this.gl,n=this.program;if(!t||!n){this.render2d();return}if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.disable(t.DEPTH_TEST),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),e&&this.scratchCtx&&this.sceneTex){const{width:r,height:a}=this.scratch;r>0&&a>0&&(this.scratchCtx.clearRect(0,0,r,a),this.scratchCtx.drawImage(e,0,0,r,a),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.sceneTex),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,this.scratch))}this.wipeTex&&(t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.wipeTex),this.field.maskDirty&&(t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.texImage2D(t.TEXTURE_2D,0,t.R8,Ii,Ii,0,t.RED,t.UNSIGNED_BYTE,this.field.wipeMask),this.field.maskDirty=!1)),this.crackTex&&this.crackDirty&&(t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.crackTex),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,this.crackCanvas),this.crackDirty=!1),this.foodTex&&this.foodTexDirty&&this.food&&(t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.foodTex),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,this.food.canvas),this.foodTexDirty=!1),t.useProgram(n),t.bindVertexArray(this.vao),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.sceneTex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.wipeTex),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.crackTex),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.foodTex),this.uploadDrops(t);const s=this.uniforms;if(t.uniform1f(s.uAspect,this.cssW/this.cssH),t.uniform2f(s.uTexel,1.6/Math.max(1,this.scratch.width),1.6/Math.max(1,this.scratch.height)),t.uniform1i(s.uDropCount,this.dropCount),t.uniform1f(s.uCrackAlpha,this.crackAlpha),t.uniform1f(s.uImpact,this.impactPulse),t.uniform2f(s.uImpactPos,this.impactU,this.impactV),this.food&&this.food.alpha>.002){const r=this.food,a=r.scale*this.cssW/2,o=a*r.canvas.height/Math.max(1,r.canvas.width);t.uniform4f(s.uFoodRect,r.u,r.v,a/this.cssW,o/this.cssH),t.uniform1f(s.uFoodRot,r.rot),t.uniform1f(s.uFoodAlpha,r.alpha)}else t.uniform4f(s.uFoodRect,.5,.5,1e-4,1e-4),t.uniform1f(s.uFoodAlpha,0);t.drawArrays(t.TRIANGLES,0,3),t.bindVertexArray(null)}uploadDrops(e){const t=this.dropData;let n=0;for(const s of this.field.drops){if(!s.alive||n>=va)continue;const r=n*4;t[r]=s.x,t[r+1]=s.y,t[r+2]=s.r,t[r+3]=s.alpha,n+=1}this.dropCount=n,e.uniform4fv(this.uniforms.uDrops,t)}render2d(){const e=this.ctx2d;if(!e)return;const t=this.canvas.width,n=this.canvas.height;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,t,n),e.save();const s=this.food;if(s&&s.alpha>.01){const r=s.scale*t/2,a=r*s.canvas.height/Math.max(1,s.canvas.width);e.save(),e.globalAlpha=s.alpha,e.translate(s.u*t,s.v*n),e.rotate(s.rot),e.drawImage(s.canvas,-r,-a,r*2,a*2),e.restore()}for(const r of this.field.drops){if(!r.alive)continue;const a=r.x*t,o=r.y*n,l=Math.max(1,r.r*n),c=e.createRadialGradient(a-l*.25,o-l*.3,l*.1,a,o,l);c.addColorStop(0,`rgba(255, 236, 190, ${.32*r.alpha})`),c.addColorStop(.55,`rgba(226, 176, 74, ${.28*r.alpha})`),c.addColorStop(1,`rgba(140, 96, 22, ${.2*r.alpha})`),e.fillStyle=c,e.beginPath(),e.arc(a,o,l,0,Math.PI*2),e.fill(),r.bead&&(e.strokeStyle=`rgba(180, 120, 24, ${.35*r.alpha})`,e.lineWidth=Math.max(1,l*.4),e.beginPath(),e.moveTo(a,o),e.lineTo(a,o+l*2.4),e.stroke())}if(this.crackAlpha>.01&&this.crackCanvas.width>0&&(e.globalAlpha=this.crackAlpha,e.drawImage(this.crackCanvas,0,0,t,n),e.globalAlpha=1),this.impactPulse>.01){const r=this.impactU*t,a=this.impactV*n,o=e.createRadialGradient(r,a,1,r,a,Math.min(t,n)*.22);o.addColorStop(0,`rgba(255, 246, 226, ${.6*this.impactPulse})`),o.addColorStop(1,"rgba(255, 246, 226, 0)"),e.fillStyle=o,e.fillRect(0,0,t,n)}e.restore(),(this.field.maskDirty||!this.maskCanvas)&&this.rebuildMaskCanvas(),this.maskCanvas&&(e.globalCompositeOperation="destination-out",e.drawImage(this.maskCanvas,0,0,t,n),e.globalCompositeOperation="source-over")}rebuildMaskCanvas(){const e=Ii;this.maskCanvas||(this.maskCanvas=document.createElement("canvas"),this.maskCanvas.width=e,this.maskCanvas.height=e);const t=this.maskCanvas.getContext("2d");if(!t)return;this.maskImage||(this.maskImage=t.createImageData(e,e));const n=this.maskImage.data;for(let s=0;s<this.field.wipeMask.length;s+=1){const r=this.field.wipeMask[s],a=s*4;n[a]=0,n[a+1]=0,n[a+2]=0,n[a+3]=r}t.putImageData(this.maskImage,0,0),this.field.maskDirty=!1}rasterizeCrack(e){const t=this.crackCanvas,n=t.width,s=t.height;if(n<2||s<2)return;const r=t.getContext("2d");if(!r)return;r.clearRect(0,0,n,s),r.lineCap="round",r.lineJoin="round";const a="rgba(30, 24, 18, 0.4)",o="rgba(255, 253, 248, 0.95)",l="rgba(255, 255, 255, 0.85)",c=[...e.rays,...e.branches,...e.rings];for(const v of c)this.strokePolyline(r,v.points,v.width*s,a,0,0);r.save();const h=Math.max(.8,s*.0012);r.translate(h,-h);for(const v of c)this.strokePolyline(r,v.points,v.width*s*.62,o,0,0);for(const v of e.rays)this.strokePolyline(r,v.points,v.width*s*.3,l,0,0);r.restore();const u=e.impact.x*n,d=e.impact.y*s,f=Math.max(2,e.impactRadius*s),g=r.createRadialGradient(u,d,0,u,d,f);g.addColorStop(0,"rgba(255, 252, 244, 0.6)"),g.addColorStop(.45,"rgba(236, 226, 208, 0.3)"),g.addColorStop(1,"rgba(120, 104, 84, 0.0)"),r.fillStyle=g,r.beginPath(),r.arc(u,d,f,0,Math.PI*2),r.fill()}strokePolyline(e,t,n,s,r,a){if(!(t.length<2)){e.strokeStyle=s,e.lineWidth=Math.max(.7,n),e.beginPath(),e.moveTo(t[0].x*this.crackCanvas.width+r,t[0].y*this.crackCanvas.height+a);for(let o=1;o<t.length;o+=1)e.lineTo(t[o].x*this.crackCanvas.width+r,t[o].y*this.crackCanvas.height+a);e.stroke()}}}const C_=3.5,R_=.16,P_=.18,L_=.45,D_=["phone","tv","mini-pan"];function El(i){return D_.includes(i)}const I_={healCrackSeconds:2.5};const au={slap:!1,reason:null,kind:null,bodyIndex:-1,isHard:!1,strength:0,u:.5,v:.5};function tn(i,e,t){return i<e?e:i>t?t:i}function ou(i,e){const t=(i.seed*37+e*13)%17/17-.5,n=(i.seed*53+e*7)%19/19-.5,s=i.escaped?.2:.24;return{u:tn(.5+tn(i.x,-1.4,1.4)*s+t*.05,.16,.84),v:tn(.5-tn(i.y,-1.4,1.4)*s*.78+n*.05,.2,.72)}}function k_(i,e){if(e>0||i.phase!=="cooking"||i.bodies.length===0)return au;const t=i.tiltY>=R_;let n=au,s=0;for(let r=0;r<i.bodies.length;r+=1){const a=i.bodies[r];if(t&&i.events.flipLaunched>0&&i.events.launchStrength>=.86){const c=a.z>.02||a.vz>.4,h=a.vy>=P_;if(c&&h){const u=tn(.25+(i.events.launchStrength-.86)*2+a.vy*.45,0,1),d=u+a.vy*.4;if(d>s){s=d;const f=ou(a,i.tick);n={slap:!0,reason:"toss",kind:a.kind,bodyIndex:r,isHard:El(a.kind),strength:u,u:f.u,v:f.v}}}}const o=a.escaped&&a.escapedTime<.12,l=a.escaped&&a.y>.12&&(a.vy>0||a.y>.32);if(i.events.escapedNow>0&&o&&l){const c=tn(.6+Math.abs(a.vy)*.25+Math.max(0,a.z)*.2,0,1),h=c+a.y*.3;if(h>s){s=h;const u=ou(a,i.tick);n={slap:!0,reason:"escape",kind:a.kind,bodyIndex:r,isHard:El(a.kind),strength:c,u:u.u,v:u.v}}}}return n}const F_={steak:[320,210],gyoza:[320,216],phone:[200,340],tv:[300,250],"mini-pan":[300,250],photo:[280,280]},z_={steak:.6,gyoza:.62,phone:.4,tv:.46,"mini-pan":.44,photo:.52};function B_(i,e){const[t,n]=F_[i.kind],s=document.createElement("canvas");s.width=t,s.height=n;const r=Math.cos(i.flipAngle)>=0?"B":"A";return pa(s,i,r,e),s}function U_(i){const t=Al(i,"medium").bodies[0];for(let n=0;n<t.faceA.length;n+=1){const s=Math.sin(n*1.7)*.12;t.faceA[n]=tn(.94+s,0,1.4),t.faceB[n]=tn(.88+s*.8,0,1.4)}return t}class N_{stage;sceneCanvas;isMuted;getArtStyle;overlay;audio;lastState=null;cooldown=0;slap=null;shakeRemain=0;pointerActive=!1;lastPointer=null;pointerHandlers=[];onResize=()=>{this.overlay.resize()};onGestureUnlock=()=>{this.audio.unlock()};constructor(e){this.stage=e.stage,this.sceneCanvas=e.canvas,this.isMuted=e.isMuted,this.getArtStyle=e.getArtStyle,this.overlay=new A_({stage:e.stage}),this.audio=new y_({isMuted:e.isMuted}),window.addEventListener("resize",this.onResize),window.addEventListener("pointerdown",this.onGestureUnlock,{passive:!0}),this.attachWipeListeners(),this.installDebugHook()}notifySim(e){this.lastState=e;const t=k_(e,this.cooldown);if(!t.slap)return;const n=e.bodies[t.bodyIndex]??null;n&&this.fireSlap(n,t.kind??n.kind,t.isHard,t.u,t.v,t.strength)}update(e){const t=Math.max(0,Math.min(.1,e));this.cooldown>0&&(this.cooldown=Math.max(0,this.cooldown-t)),this.shakeRemain>0&&(this.shakeRemain=Math.max(0,this.shakeRemain-t),this.shakeRemain===0&&this.overlay.canvas.classList.remove("is-impact")),this.updateSlap(t),this.overlay.update(t,this.sceneCanvas)}onPanReset(){this.slap=null,this.overlay.setFood(null),this.overlay.field,this.overlay.healCrack(I_.healCrackSeconds)}setArtStyle(e){}triggerSlap(e={}){const t=e.kind??this.lastState?.bodies[0]?.kind??"steak",s=this.lastState?.bodies.find(o=>o.kind===t)??null??U_(t),r=e.u??.5+s.x%.2,a=e.v??.46;return this.fireSlap(s,t,El(t),tn(r,.12,.88),tn(a,.14,.8),.9),!0}wipeLine(e,t,n,s,r=8){let a=0;const o=Math.max(1,Math.round(r));for(let l=0;l<o;l+=1){const c=l/o,h=(l+1)/o,u=this.overlay.field.wipeStroke(e+(n-e)*c,t+(s-t)*c,e+(n-e)*h,t+(s-t)*h);a+=u.removed,u.removed>0&&this.audio.playSqueak(tn(u.strokeLength/.12,0,1),u.wetness)}return a}getDebugState(){const e=this.overlay.field;return{mode:this.overlay.mode,coverage:e.coverage(),droplets:e.activeCount(),beads:e.beadCount(),crackAlpha:this.overlay.getCrackAlpha(),cooldown:this.cooldown,slap:this.slap?{kind:this.slap.kind,phase:this.slap.phase,u:this.slap.u,v:this.slap.v,age:this.slap.age}:null,muted:this.isMuted(),artStyle:this.getArtStyle()}}dispose(){window.removeEventListener("resize",this.onResize),window.removeEventListener("pointerdown",this.onGestureUnlock);for(const{type:e,handler:t}of this.pointerHandlers)this.stage.removeEventListener(e,t);this.pointerHandlers.length=0,this.audio.dispose(),this.overlay.clear(),this.overlay.canvas.parentElement===this.stage&&this.stage.removeChild(this.overlay.canvas),window.__sizzleLensFx&&delete window.__sizzleLensFx}fireSlap(e,t,n,s,r,a){const o=B_(e,this.getArtStyle());if(this.slap={kind:t,isHard:n,u:s,v:r,rot:0,age:0,phase:"stick",slideV:0,slideDist:0,strength:a,canvas:o},this.cooldown=C_,this.audio.unlock(),this.audio.playWetSlap(a),n){this.audio.playGlassCrack(a);const l=this.overlay.getAspect(),c=p_({seed:Math.round(e.seed*1e3+(this.lastState?.tick??0)),impact:{x:s,y:r},aspect:l,maxRadius:.19});this.overlay.setCrack(c,12)}this.overlay.punchImpact(s,r,a),this.overlay.field.spawnSlap(s,r,{strength:a,hard:n,count:n?9:15,spread:n?.2:.15}),this.overlay.canvas.classList.add("is-impact"),this.shakeRemain=.26}updateSlap(e){const t=this.slap;if(!t){this.overlay.setFood(null);return}t.age+=e,t.phase==="stick"&&t.age>=L_&&(t.phase="slide",t.slideV=.05);let n=1;if(t.phase==="slide"){t.slideV=Math.min(.5,t.slideV+.7*e);const r=t.slideV*e;t.v+=r,t.slideDist+=r,t.u+=Math.sin(t.age*3.1)*.01*e,t.rot=Math.sin(t.age*2.4)*.06,this.overlay.field.spawnTrail(t.u,t.v-.06,e,t.strength);const a=.13+.05*t.strength;if(n=tn((a-t.slideDist)/.05,0,1),t.slideDist>=a){this.overlay.field.spawnSlap(t.u,tn(t.v,0,1),{strength:.3,count:3,spread:.06}),this.slap=null,this.overlay.setFood(null);return}}const s={canvas:t.canvas,u:t.u,v:t.v,scale:z_[t.kind]*(t.phase==="stick"?1+.06*Math.sin(t.age*22):1),rot:t.rot,alpha:n};this.overlay.setFood(s)}attachWipeListeners(){const e=(s,r)=>{this.stage.addEventListener(s,r,{passive:!0}),this.pointerHandlers.push({type:s,handler:r})},t=s=>{const r=this.stage.getBoundingClientRect();return{x:(s.clientX-r.left)/Math.max(1,r.width),y:(s.clientY-r.top)/Math.max(1,r.height)}};e("pointerdown",s=>{this.pointerActive=!0,this.lastPointer=t(s),this.audio.unlock()}),e("pointermove",s=>{if(!this.pointerActive)return;const r=t(s),a=this.lastPointer;if(this.lastPointer=r,!a)return;const o=r.x-a.x,l=r.y-a.y,c=Math.hypot(o,l);if(c<.004)return;const h=(r.x+a.x)/2,u=(r.y+a.y)/2;if(this.overlay.field.coverage()<.004||this.overlay.field.greaseNear(h,u,.06)<.05)return;const d=this.overlay.field.wipeStroke(a.x,a.y,r.x,r.y);d.removed>0&&this.audio.playSqueak(tn(c/.12,0,1),d.wetness)});const n=()=>{this.pointerActive=!1,this.lastPointer=null};e("pointerup",n),e("pointercancel",n),e("pointerleave",n)}installDebugHook(){typeof location<"u"&&location.search.includes("lensfx=1")&&(window.__sizzleLensFx={triggerSlap:t=>this.triggerSlap(t??{}),getState:()=>this.getDebugState(),wipeLine:(t,n,s,r,a)=>this.wipeLine(t,n,s,r,a),clear:()=>{this.overlay.clear(),this.slap=null}})}}function O_(i,e){if(typeof document>"u")throw new Error("RingCanvasBuffer needs a createCanvas factory outside the browser");const t=document.createElement("canvas");return t.width=i,t.height=e,t}class G_{width;height;maxFrames;fps;intervalSec;createCanvas;slots=[];start=0;count=0;elapsed=0;constructor(e={}){this.width=Math.max(1,Math.floor(e.width??320)),this.height=Math.max(1,Math.floor(e.height??320)),this.maxFrames=Math.max(1,Math.floor(e.maxFrames??30)),this.fps=Math.max(1,Math.min(60,e.fps??10)),this.intervalSec=1/this.fps;const t=e.createCanvas;this.createCanvas=t?()=>{const n=t();return n.width=this.width,n.height=this.height,n}:()=>O_(this.width,this.height)}get size(){return this.count}push(e,t){const n=Number.isFinite(t)?Math.max(0,t):0;return this.count===0?(this.elapsed=0,this.capture(e)):(this.elapsed+=n,this.elapsed+1e-9<this.intervalSec?!1:(this.elapsed%=this.intervalSec,this.capture(e)))}capture(e){const n=this.nextSlot().getContext("2d");return n?(n.drawImage(e,0,0,this.width,this.height),!0):!1}getFrames(){const e=[];for(let t=0;t<this.count;t+=1)e.push(this.slots[(this.start+t)%this.maxFrames]);return e}getFrameImageData(){const e=[];for(const t of this.getFrames()){const n=t.getContext("2d");if(!n)continue;const s=n.getImageData(0,0,this.width,this.height),r=new Uint8Array(s.data.length);r.set(s.data),e.push({data:r,width:this.width,height:this.height})}return e}clear(){this.start=0,this.count=0,this.elapsed=0}nextSlot(){if(this.count<this.maxFrames){const t=(this.start+this.count)%this.maxFrames;return this.ensureSlot(t),this.count+=1,this.slots[t]}const e=this.start;return this.start=(this.start+1)%this.maxFrames,this.ensureSlot(e),this.slots[e]}ensureSlot(e){this.slots[e]||(this.slots[e]=this.createCanvas())}}const Td=document.getElementById("app"),tc=document.getElementById("stage");if(!Td||!tc)throw new Error("Missing #app or #stage mount element");function H_(){try{const i=new URLSearchParams(window.location.search).get("preset")?.trim().toLowerCase(),e=js.find(t=>t.id===i);if(e)return e.id}catch{}return"steak"}let xt=Al(H_(),"medium");const wd=Mf(),ft=new _f,pi=new ax(tc,wd),nc=new G_({width:Pi,height:Pi,maxFrames:dd,fps:ud}),xa=new N_({stage:tc,canvas:pi.getDomElement(),isMuted:()=>ft.isMuted(),getArtStyle:()=>pi.getArtStyle()}),V_=.7;let oi=null;const Ks=(i=xt.presetId,e=Qt.getFlame())=>{oi=null,nc.clear(),xt=Al(i,e),ht.hideScorecard(),ht.setActivePreset(i),ht.setActiveFlame(e),xa.onPanReset()},ic=()=>{if(xt.phase!=="cooking")return;oi=null,ft.unlock();const i=Wd(xt);ft.playPlateClink(i.grade),ht.showScorecard(xt,i,()=>{ft.unlock(),Ks(xt.presetId,Qt.getFlame()),ft.playDropIn(xt.presetId)})},Qt=new ef(pi.getDomElement(),{onFirstGesture:()=>{ft.unlock()},onFlameChange:i=>{ft.unlock(),ft.playFlameClick(i),ht.setActiveFlame(i),ht.gestureHint.notifyInteraction()},onModeChange:(i,e)=>{ht.setInputMode(i,Qt.getGyroPermission()),e&&ht.showToast(e)},onQuickPlate:()=>{ic()},onQuickReset:()=>{ft.unlock(),Ks(xt.presetId,Qt.getFlame()),ft.playDropIn(xt.presetId)}}),ht=new d_(Td,{haptics:ft.getHaptics(),share:{getGifFrames:()=>nc.getFrameImageData(),isMuted:()=>ft.isMuted()},onSelectPreset:i=>{ft.unlock(),Ks(i,Qt.getFlame()),ft.playDropIn(i)},onSelectCustomPhotoFile:async i=>{ft.unlock();const e=await F2(i);if(!e.ok){ht.showToast(e.reason==="invalid-type"?"__photo_invalid__":"__photo_decode_failed__");return}ht.closeMenu(),Ks("photo",Qt.getFlame()),ft.playDropIn("photo"),ht.showToast("__photo_loaded__")},onSelectArtStyle:i=>{ft.unlock(),pi.setArtStyle(i),xa.setArtStyle(i),ht.setActiveArtStyle(i),Sf(i)},onSelectFlame:i=>{ft.unlock(),Qt.setFlame(i)},onFlip:()=>{ft.unlock(),Qt.triggerFlip(.92),ht.gestureHint.notifyFlip()},onPlate:()=>{ic()},onReset:()=>{ft.unlock(),Ks(xt.presetId,Qt.getFlame()),ft.playDropIn(xt.presetId)},onToggleGyro:()=>{ft.unlock(),Qt.toggleGyro()},onRecalibrateGyro:()=>{Qt.recalibrateGyro(),ht.showRecalibratedToast()},onToggleMute:()=>{ft.unlock();const i=ft.toggleMute();ht.setMuted(i)},onHudMetricsChange:()=>{pi.resize()}});ht.setActivePreset(xt.presetId);ht.setActiveArtStyle(wd);ht.setActiveFlame(xt.flame);ht.setInputMode(Qt.getMode(),Qt.getGyroPermission());ht.setMuted(ft.isMuted());ht.setPhotoLoaded(sd());C2(()=>{ht.setPhotoLoaded(sd()),pi.refreshPhotoTextures()});const Ed=pi.getDomElement();Ed.addEventListener("pointerdown",()=>{ht.gestureHint.notifyTiltOrDrag()});window.addEventListener("keydown",i=>{i.code==="Space"?ht.gestureHint.notifyFlip():i.code==="ArrowLeft"||i.code==="ArrowRight"||i.code==="ArrowUp"||i.code==="ArrowDown"||i.code==="KeyW"||i.code==="KeyA"||i.code==="KeyS"||i.code==="KeyD"?ht.gestureHint.notifyTiltOrDrag():i.key!=="Escape"&&ht.gestureHint.notifyInteraction()});let lu=performance.now(),Eo=0;function Ad(i){const e=Math.min(.1,Math.max(0,(i-lu)/1e3));for(lu=i,Eo+=e;Eo>=bi;){const t=Qt.sample(bi),n=xt.flipCount;Vd(xt,t,bi),ft.update(xt.events,bi,xt.presetId),xa.notifySim(xt),xt.flipCount>n?ht.gestureHint.notifyFlip():Math.hypot(t.tiltX,t.tiltY)>.045&&ht.gestureHint.notifyTiltOrDrag(),xt.phase==="cooking"&&xt.bodies.length>0&&xt.bodies.every(s=>s.escaped)?oi===null?oi=V_:(oi-=bi,oi<=0&&(oi=null,ic())):oi=null,Eo-=bi}pi.syncAndRender(xt,e),xt.phase==="cooking"&&nc.push(Ed,e),xa.update(e),window.requestAnimationFrame(Ad)}window.requestAnimationFrame(Ad);
