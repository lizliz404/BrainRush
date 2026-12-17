(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();const rr=[{id:"steak",labelZh:"厚切牛排",labelEn:"Ribeye Steak",shortZh:"牛排",hintZh:"走油匀火，两面金黄焦壳",faceALabelZh:"A面 · 底面",faceBLabelZh:"B面 · 翻面"},{id:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",shortZh:"煎饺",hintZh:"四颗齐煎，冰花脆底金黄起酥",faceALabelZh:"A面 · 脆底",faceBLabelZh:"B面 · 褶皱面"},{id:"phone",labelZh:"煎手机",labelEn:"Smartphone",shortZh:"手机",hintZh:"油煎钢化屏，焦香脆壳（保修失效）",faceALabelZh:"A面 · 锁屏玻璃",faceBLabelZh:"B面 · 三摄背壳"},{id:"tv",labelZh:"复古小电视",labelEn:"Retro CRT TV",shortZh:"小电视",hintZh:"彩条变雪花，显像管焦脆出锅",faceALabelZh:"A面 · 显像管屏",faceBLabelZh:"B面 · 散热背壳"},{id:"mini-pan",labelZh:"锅中锅",labelEn:"Pan-in-a-Pan",shortZh:"锅中锅",hintZh:"以锅煎锅，双倍铸铁锅气套娃",faceALabelZh:"A面 · 小锅内胆",faceBLabelZh:"B面 · 小锅锅底"}];function Xc(i){return rr.find(t=>t.id===i)??rr[0]}function Bn(i){const t=i.cols*i.rows;return{id:i.id,kind:i.kind,labelZh:i.labelZh,labelEn:i.labelEn,x:i.x,y:i.y,z:0,vx:0,vy:0,vz:0,halfW:i.halfW,halfH:i.halfH,thickness:i.thickness,radius:i.radius,yaw:i.yaw,yawVel:0,flipAngle:i.initialFlipAngle??0,flipVel:0,airTime:0,squash:0,heatCapacity:i.heatCapacity,cols:i.cols,rows:i.rows,faceA:new Float32Array(t),faceB:new Float32Array(t),seed:i.seed,escaped:!1,escapedTime:0}}function qc(i){switch(i){case"steak":return[Bn({id:"steak-0",kind:"steak",labelZh:"厚切肉眼",labelEn:"Ribeye Steak",x:.02,y:-.02,halfW:.42,halfH:.27,thickness:.095,radius:.35,yaw:-.14,cols:8,rows:5,heatCapacity:1,seed:101})];case"gyoza":return[Bn({id:"gyoza-0",kind:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",x:-.25,y:-.2,halfW:.215,halfH:.125,thickness:.096,radius:.175,yaw:.38,cols:5,rows:3,heatCapacity:.86,seed:201}),Bn({id:"gyoza-1",kind:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",x:.25,y:-.18,halfW:.215,halfH:.125,thickness:.096,radius:.175,yaw:-.44,cols:5,rows:3,heatCapacity:.86,seed:202}),Bn({id:"gyoza-2",kind:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",x:-.23,y:.21,halfW:.215,halfH:.125,thickness:.096,radius:.175,yaw:-.26,cols:5,rows:3,heatCapacity:.86,seed:203}),Bn({id:"gyoza-3",kind:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",x:.25,y:.2,halfW:.215,halfH:.125,thickness:.096,radius:.175,yaw:.52,cols:5,rows:3,heatCapacity:.86,seed:204})];case"phone":return[Bn({id:"phone-0",kind:"phone",labelZh:"煎手机",labelEn:"Smartphone",x:0,y:.01,halfW:.235,halfH:.435,thickness:.048,radius:.34,yaw:-.16,initialFlipAngle:Math.PI,cols:6,rows:9,heatCapacity:.92,seed:501})];case"tv":return[Bn({id:"tv-0",kind:"tv",labelZh:"复古小电视",labelEn:"Retro CRT TV",x:0,y:.03,halfW:.365,halfH:.315,thickness:.135,radius:.36,yaw:.09,initialFlipAngle:Math.PI,cols:6,rows:6,heatCapacity:1.02,seed:601})];case"mini-pan":return[Bn({id:"mini-pan-0",kind:"mini-pan",labelZh:"锅中锅",labelEn:"Mini Skillet",x:-.05,y:.01,halfW:.315,halfH:.315,thickness:.088,radius:.36,yaw:-.22,initialFlipAngle:Math.PI,cols:6,rows:6,heatCapacity:1.08,seed:701})]}}const Ui=1/60,Xn=1,Cn=.24,Qt=.42,ii=.72,Ss=1.08,aa=1.18,wo=1.5,Mr=9.4,Co=4.9,Ro=6.2,Po=.01,Yc=.106,Vl={low:.54,medium:1,high:1.32};function Qe(i,t,e){return i<t?t:i>e?e:i}function Zc(i,t){const e=Math.sin(i*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)}function Wl(i="steak",t="medium"){return{presetId:i,tick:0,time:0,phase:"cooking",flame:t,panHeat:Vl[t],tiltX:0,tiltY:0,panKickZ:0,panKickVz:0,oil:{x:.08,y:.06,vx:0,vy:0,radius:.54,volume:.85},bodies:qc(i),flipCount:0,events:{flipLaunched:0,landedImpact:0,escapedNow:0,sizzleIntensity:0,burnIntensity:0,airborneRatio:0,activeOilCoverage:.75}}}function Xl(i,t,e){const n=t-i.x,r=e-i.y,s=Math.hypot(n,r),a=i.radius;if(s<=a*.62)return Qe(i.volume,0,1);if(s>=a*1.18)return .06*i.volume;const o=(s-a*.62)/(a*.56),l=1-o*o*(3-2*o);return Qe((.06+.94*l)*i.volume,0,1)}function Kc(i,t,e){const n=i*i+t*t;return(.28+.72*Math.exp(-n/.34))*e}function $c(i){return Math.cos(i.flipAngle)>=0?i.faceA:i.faceB}function Jc(i,t,e,n){const r=Ro*Math.sin(t),s=Ro*Math.sin(e);i.vx=(i.vx+r*n)*Math.exp(-2.8*n),i.vy=(i.vy+s*n)*Math.exp(-2.8*n),i.x+=i.vx*n,i.y+=i.vy*n;const a=Math.max(.05,Xn-i.radius*.74),o=Math.hypot(i.x,i.y);if(o>a){const l=i.x/o,c=i.y/o;i.x=l*a,i.y=c*a;const h=i.vx*l+i.vy*c;h>0&&(i.vx-=h*l*1.15,i.vy-=h*c*1.15)}}function jc(i){for(let t=0;t<i.length;t+=1){const e=i[t];if(!e.escaped)for(let n=t+1;n<i.length;n+=1){const r=i[n];if(r.escaped||Math.abs(e.z-r.z)>.14)continue;const s=r.x-e.x,a=r.y-e.y,o=Math.hypot(s,a),l=(e.radius+r.radius)*.92;if(o>0&&o<l){const c=s/o,h=a/o,u=(l-o)*.5;e.x-=c*u,e.y-=h*u,r.x+=c*u,r.y+=h*u;const d=r.vx-e.vx,f=r.vy-e.vy,g=d*c+f*h;if(g<0){const _=-g*.62;e.vx-=c*_,e.vy-=h*_,r.vx+=c*_,r.vy+=h*_}}else o===0&&(e.x-=.01,r.x+=.01)}}}function Qc(i,t,e,n){const r=$c(i),s=Math.cos(i.yaw),a=Math.sin(i.yaw),o=i.cols,l=i.rows,c=o*l;let h=0,u=0,d=0;const f=Math.hypot(t.vx,t.vy),g=Math.hypot(i.vx,i.vy),_=Qe(g*.75+f*.55,0,1),m=.58*_;for(let M=0;M<l;M+=1){const L=(l>1?M/(l-1)*2-1:0)*i.halfH*.88;for(let R=0;R<o;R+=1){const x=-((o>1?R/(o-1)*2-1:0)*i.halfW*.88),v=i.x+x*s-L*a,w=i.y+x*a+L*s,U=M*o+R,D=r[U],N=Xl(t,v,w),G=Kc(v,w,e),B=N*m,W=G*(1-B)+e*.82*B;let H;D<ii?H=.86+.28*N:H=1.44-(.48+.14*_)*N;const J=Yc*W*H,Q=n*J/i.heatCapacity,ot=Math.min(wo,D+Q);r[U]=ot,h+=W*(.55+.45*N),d+=N,ot>aa&&(u+=Math.min(1,(ot-aa)/.22))}}const p=c>0?d/c:0,S=n*(.03+p*_*.95);if(S>0&&c>1){const M=r.slice();for(let y=0;y<l;y+=1)for(let L=0;L<o;L+=1){const R=y*o+L;let C=0,P=0;if(L>0&&(C+=M[R-1],P+=1),L+1<o&&(C+=M[R+1],P+=1),y>0&&(C+=M[R-o],P+=1),y+1<l&&(C+=M[R+o],P+=1),P>0){const x=C/P;r[R]=Qe(M[R]+(x-M[R])*Math.min(.28,S),0,wo)}}}return{sizzleSum:c>0?h/c:0,burnSum:c>0?u/c:0,oilSum:p}}function th(i,t,e=Ui){if(i.phase!=="cooking"){i.events={flipLaunched:0,landedImpact:0,escapedNow:0,sizzleIntensity:0,burnIntensity:0,airborneRatio:0,activeOilCoverage:0};return}i.tick+=1,i.time+=e,i.flame=t.flame;const n=Vl[t.flame];i.panHeat+=(n-i.panHeat)*Math.min(1,e*3.8);const r=Qe(t.tiltX,-Qt,Qt),s=Qe(t.tiltY,-Qt,Qt),a=Math.min(1,e*16);i.tiltX+=(r-i.tiltX)*a,i.tiltY+=(s-i.tiltY)*a,Jc(i.oil,i.tiltX,i.tiltY,e);const o=Qe(t.flipImpulse,0,1);let l=0,c=0,h=0;if(o>.05&&(i.panKickVz=Math.max(i.panKickVz,1.9+o*1.25)),i.panKickVz+=(-72*i.panKickZ-14*i.panKickVz)*e,i.panKickZ+=i.panKickVz*e,Math.abs(i.panKickZ)<5e-4&&Math.abs(i.panKickVz)<.005&&(i.panKickZ=0,i.panKickVz=0),o>.05){const P=Math.hypot(i.tiltX,i.tiltY);for(let x=0;x<i.bodies.length;x+=1){const v=i.bodies[x];if(v.escaped||v.z>Po)continue;const w=Zc(v.seed,i.tick),U=(2.65+o*.72)*(.95+w*.1),D=2*U/Mr;v.vz=U,v.z=.015,v.airTime=0,v.squash=0;const N=Math.PI*(.98+w*.08)/D;v.flipVel=N,v.yawVel+=(w-.5)*1.4;const G=1.95+(P>.24?(P-.24)*5.8:0);v.vx+=Math.sin(i.tiltX)*G*(.85+o*.45),v.vy+=Math.sin(i.tiltY)*G*(.85+o*.45),l+=1}l>0&&(i.flipCount+=1)}const u=Co*Math.sin(i.tiltX),d=Co*Math.sin(i.tiltY);let f=0,g=0,_=0,m=0,p=0,S=0;for(let P=0;P<i.bodies.length;P+=1){const x=i.bodies[P];if(x.escaped){x.escapedTime+=e,x.vz-=Mr*e,x.x+=x.vx*e,x.y+=x.vy*e,x.z=Math.max(-.55,x.z+x.vz*e),x.flipAngle+=x.flipVel*e;continue}if(f+=1,x.squash=Math.max(0,x.squash-e*4.2),x.z>Po||x.vz>0){g+=1,x.airTime+=e,x.vz-=Mr*e,x.x+=x.vx*e,x.y+=x.vy*e,x.z+=x.vz*e,x.flipAngle+=x.flipVel*e,x.yaw+=x.yawVel*e,x.yawVel*=Math.exp(-1.5*e);const w=Math.hypot(x.x,x.y);if(x.z>Cn*.68&&w>Xn+x.radius*.15){x.escaped=!0,x.escapedTime=0,h+=1;continue}if(x.z<=Cn*.72){const U=Math.max(.05,Xn-x.radius);if(w>U){const D=x.x/w,N=x.y/w;x.x=D*U,x.y=N*U;const G=x.vx*D+x.vy*N;G>0&&(x.vx-=G*D*1.45,x.vy-=G*N*1.45)}}if(x.z<=0){const U=Math.abs(x.vz);c=Math.max(c,U),x.z=0,x.vz=0,x.airTime=0,x.squash=Qe(U/3.8,.25,.85);const D=Math.round(x.flipAngle/Math.PI)*Math.PI;x.flipAngle=D,x.flipVel=0,x.vx*=.68,x.vy*=.68}}else{const U=2.95-Xl(i.oil,x.x,x.y)*1.35;x.vx=(x.vx+u*e)*Math.exp(-U*e),x.vy=(x.vy+d*e)*Math.exp(-U*e),Math.hypot(i.tiltX,i.tiltY)<.015&&Math.hypot(x.vx,x.vy)<.012&&(x.vx=0,x.vy=0),x.x+=x.vx*e,x.y+=x.vy*e,x.yaw+=x.yawVel*e,x.yawVel*=Math.exp(-6.5*e);const D=Math.max(.05,Xn-x.radius),N=Math.hypot(x.x,x.y);if(N>D){const W=x.x/N,H=x.y/N;x.x=W*D,x.y=H*D;const J=x.vx*W+x.vy*H;J>0&&(x.vx-=J*W*1.32,x.vy-=J*H*1.32)}const G=Qc(x,i.oil,i.panHeat,e),B=x.halfW*x.halfH;_+=G.sizzleSum*B,m+=G.burnSum*B,p+=G.oilSum*B,S+=B}}jc(i.bodies);for(let P=0;P<i.bodies.length;P+=1){const x=i.bodies[P];if(x.escaped||x.z>Cn*.72)continue;const v=Math.max(.05,Xn-x.radius),w=Math.hypot(x.x,x.y);if(w>v){const U=x.x/w,D=x.y/w;x.x=U*v,x.y=D*v}}const M=i.bodies.reduce((P,x)=>x.escaped?P:P+x.halfW*x.halfH,0),y=M>0?S/M:0,L=S>0?_/S:0,R=S>0?m/S:0,C=S>0?p/S:0;i.events={flipLaunched:l,landedImpact:c,escapedNow:h,sizzleIntensity:Qe(L*y*.95,0,1),burnIntensity:Qe(R*1.6,0,1),airborneRatio:f>0?g/f:0,activeOilCoverage:Qe(C,0,1)}}function eh(i){return i.phase="plated",nh(i)}function Lo(i,t,e){if(e.allEscaped)switch(i){case"phone":return{zh:"手机直接甩飞了！还好贴了钢化膜。",en:"Phone launched out of the pan! Hope you had a case."};case"tv":return{zh:"小电视飞出锅外，天线直接摔断信号！",en:"CRT flew out of the skillet — total signal loss."};case"mini-pan":return{zh:"把锅甩出了锅外！物理引擎直呼内行。",en:"You tossed a pan out of your pan. Impressive."};case"gyoza":return{zh:"四颗煎饺全飞了！收点腕力再来一锅。",en:"All four gyoza went airborne! Ease up on the flick."};default:return{zh:"全颠出锅外了！收点力气再来。",en:"Everything flew out of the pan! Ease up on the toss."}}if(i==="phone")switch(t){case"CHARCOAL":return{zh:"电池鼓包，彻底变砖。",en:"Bricked & barbecued."};case"S+":return{zh:"外酥里嫩，果香四溢，但保修已失效。",en:"Golden crispy glass. Warranty voided."};case"S":return{zh:"屏香四溢！焦糖镀膜比原厂钢化膜还匀。",en:"Factory-fresh caramel screen. AppleCare denied."};case"A":return{zh:"触控微焦，勉强还能开机点个外卖。",en:"Toasty glass — still boots, barely."};case"B":return e.sideDiff>=35?{zh:"一面烫手一面冰凉，散热全靠颠勺翻面！",en:"Thermal throttling on one side — flip sooner!"}:{zh:"机身微微发烫，再走点油就出果香脆壳。",en:"Running warm — swirl oil for full golden glass."};case"C":return e.rawPct>=75?{zh:"电量还剩 98%，根本没煎透！",en:"Still at 98% battery. Let it sizzle!"}:{zh:"屏幕半生半糊，建议中火双面均匀油煎。",en:"Uneven thermal load — steady medium heat works best."}}if(i==="tv")switch(t){case"CHARCOAL":return{zh:"显像管炸糊，全频道永久黑屏。",en:"CRT melted into permanent off-air charcoal."};case"S+":return{zh:"滋滋雪花屏，复古焦香。",en:"Crispy static, prime-time crust."};case"S":return{zh:"黄金档火候！彩条烤得油亮酥脆。",en:"Prime-time Maillard. Color bars cooked to perfection."};case"A":return{zh:"信号略飘，但复古焦香已经锁定频道。",en:"Slight static, solid golden broadcast."};case"B":return e.sideDiff>=35?{zh:"背面散热孔还没上色，拍两下翻个面！",en:"Give the bunny ears a flip for two-sided reception."}:{zh:"雪花刚起，再多煎几秒就进黄金档。",en:"Tuning in — a few more seconds for crispy static."};case"C":return e.rawPct>=75?{zh:"还在播测试彩条，赶紧开火调台！",en:"Still on test pattern. Crank the heat!"}:{zh:"频道串台，火候生熟混杂。",en:"Patchy signal — keep it sizzling evenly in oil."}}if(i==="mini-pan")switch(t){case"CHARCOAL":return{zh:"两口铸铁锅彻底焊死在一起了。",en:"Fused both cast-iron skillets into pure slag."};case"S+":return{zh:"锅气套娃，双倍铸铁风味。",en:"Pan-seared pan. Peak iron."};case"S":return{zh:"以锅煎锅，开锅养油达到宗师境界！",en:"Double-seasoned cast-iron mastery."};case"A":return{zh:"小锅油润发亮，离铁锅套娃巅峰只差一甩。",en:"Glossy mini-skillet — one more toss for peak iron."};case"B":return e.sideDiff>=35?{zh:"小锅只养了一面油，赶紧翻面双修！",en:"Only seasoned one side of the pan — flip it!"}:{zh:"锅气初成，再晃几下让热油裹满小锅底。",en:"Building wok hei — swirl oil around the mini-skillet."};case"C":return e.rawPct>=75?{zh:"两口冷锅大眼瞪小眼，先听滋啦声！",en:"Two cold pans staring at each other. Heat it up!"}:{zh:"小锅受热不均，稳住中火继续养锅。",en:"Patchy seasoning — steady heat coats the iron evenly."}}if(i==="gyoza")switch(t){case"CHARCOAL":return{zh:"冰花脆底变炭底，只剩锅巴味了！",en:"Charred gyoza bottoms. Too much heat!"};case"S+":return{zh:"冰花脆底金黄起酥，一口爆汁！",en:"Lacy golden skirt, crisp & juicy gyoza perfection."};case"S":return{zh:"底脆皮弹，居酒屋大将都要点头！",en:"Izakaya-grade crispy sear on every crescent."};case"A":return e.escapedCount>0?{zh:"留在锅里的煎饺超香，就是飞出去了一颗。",en:"Crispy sear on the survivors — lost one over the rim!"}:{zh:"焦香酥脆，边角再走点油就出完美冰花。",en:"Crisp crust — swirl oil for full lacy golden crunch."};case"B":return e.sideDiff>=35?{zh:"脆底快好了，记得翻面把褶皱脊也煎香！",en:"Crisp bottoms ready — flip to toast the pleated tops!"}:{zh:"四颗熟度不一，多晃锅让油匀到每颗饺底。",en:"Uneven batch — tilt oil across all four gyoza."};case"C":return e.rawPct>=75?{zh:"面皮还白着呢，听完滋啦声再出锅！",en:"Pale dough! Wait for that crispy golden skirt."}:{zh:"有的焦了有的生，控住中火晃锅最稳。",en:"Mixed batch — medium flame and gentle swirls win."}}switch(t){case"CHARCOAL":return{zh:"黑暗料理：焦炭风味，快开抽油烟机！",en:"Pure charcoal. Turn on the range hood and try again."};case"S+":return{zh:"米其林级焦糖壳，两面无死角金黄！",en:"Michelin-grade Maillard crust on every square inch."};case"S":return{zh:"火候老道！色泽油亮，香气直接拉满。",en:"Locked-in heat control. Rich amber sear all around."};case"A":return e.escapedCount>0?{zh:"锅里这几块火候很棒，就是飞出去了一点。",en:"Great sear on what stayed in the pan!"}:{zh:"外焦里嫩，边角再走一遍油就封神。",en:"Tasty sear — tilt oil into the corners for S+."};case"B":return e.sideDiff>=35?{zh:"两面熟度不均，早一点颠勺翻面！",en:"Uneven sides — flip earlier for balanced crust."}:e.burntPct>e.rawPct?{zh:"火有点猛，局部过焦，多晃锅走油。",en:"A bit too hot — swirl oil to guard hot spots."}:{zh:"差一口火候，再多滋几秒就能出焦香。",en:"Almost there — give it a few more seconds of sizzle."};case"C":return e.rawPct>=75?{zh:"还是生的！回锅听完滋啦声再出盘。",en:"Still raw! Let it sizzle before plating."}:e.escapedCount>0?{zh:"颠得太猛飞出锅了，轻抖手腕就好。",en:"Wild toss! A gentler flick keeps dinner in the skillet."}:{zh:"生熟混杂，控住中火走油最稳。",en:"Patchy heat — tilt gently to coat every edge in oil."}}}function nh(i){const t=i.bodies.length;let e=0,n=0,r=0,s=0,a=0,o=0,l=0,c=0,h=0,u=0,d=0;for(const G of i.bodies){if(G.escaped){e+=1;continue}for(let B=0;B<G.faceA.length;B+=1){const W=G.faceA[B];n+=1,o+=1,W<ii?(s+=1,u+=(ii-W)/ii):W<=Ss?(r+=1,l+=1):(a+=1,d+=Math.min(1.5,(W-Ss)/.25))}for(let B=0;B<G.faceB.length;B+=1){const W=G.faceB[B];n+=1,c+=1,W<ii?(s+=1,u+=(ii-W)/ii):W<=Ss?(r+=1,h+=1):(a+=1,d+=Math.min(1.5,(W-Ss)/.25))}}if(n===0){const G=Lo(i.presetId,"C",{escapedCount:e,allEscaped:!0,rawPct:0,burntPct:0,sideDiff:0});return{goldenPct:0,rawPct:0,burntPct:0,escapedCount:e,totalCount:t,score:0,grade:"C",chefLineZh:G.zh,chefLineEn:G.en,faceAGoldenPct:0,faceBGoldenPct:0}}const f=r/n,g=s/n,_=a/n,m=o>0?l/o:0,p=c>0?h/c:0,S=Math.round(f*100),M=Math.round(g*100),y=Math.round(_*100),L=Math.round(m*100),R=Math.round(p*100),C=g*48+u/n*52,P=_*96+d/n*104,x=Math.abs(m-p)*14,v=t>0?e/t*38:0,w=100-C-P-x-v,U=Math.round(Qe(w,0,100));let D;y>=32||y>=20&&U<25?D="CHARCOAL":U>=93&&y<=2&&e===0?D="S+":U>=84&&y<=7&&e===0?D="S":U>=70&&y<=15?D="A":U>=48?D="B":D="C";const N=Lo(i.presetId,D,{escapedCount:e,allEscaped:!1,rawPct:M,burntPct:y,sideDiff:Math.abs(L-R)});return{goldenPct:S,rawPct:M,burntPct:y,escapedCount:e,totalCount:t,score:U,grade:D,chefLineZh:N.zh,chefLineEn:N.en,faceAGoldenPct:L,faceBGoldenPct:R}}function He(i,t,e){return i<t?t:i>e?e:i}class ih{targetEl;callbacks;mode="TOUCH";flame="medium";activePointerId=null;dragStartX=0;dragStartY=0;pointerTiltX=0;pointerTiltY=0;lastSamples=[];keysDown=new Set;keyTiltX=0;keyTiltY=0;gyroListening=!1;gyroCalibrated=!1;zeroBeta=35;zeroGamma=0;rawBeta=35;rawGamma=0;gyroTiltX=0;gyroTiltY=0;gravityEstimateZ=9.8;gravityEstimateY=0;lastFlickAt=0;pendingFlipImpulse=0;hasTriggeredGesture=!1;wxApi=null;constructor(t,e={}){this.targetEl=t,this.callbacks=e,this.bindEvents()}getMode(){return this.mode}getFlame(){return this.flame}setFlame(t){this.flame=t,this.callbacks.onFlameChange?.(t)}triggerFlip(t=.92){this.notifyGesture(),this.pendingFlipImpulse=Math.max(this.pendingFlipImpulse,He(t,.25,1))}recalibrateGyro(){this.zeroBeta=this.rawBeta,this.zeroGamma=this.rawGamma,this.gyroCalibrated=!0,this.gyroTiltX=0,this.gyroTiltY=0}async enableGyro(){if(this.notifyGesture(),typeof window>"u")return{ok:!1,reason:"No browser environment"};const t="DeviceOrientationEvent"in window,e="DeviceMotionEvent"in window;if(!t&&!e&&!this.wxApi)return this.callbacks.onModeChange?.("TOUCH","当前设备不支持陀螺仪，保持触控模式"),{ok:!1,reason:"Device sensors unavailable"};try{const n=window.DeviceOrientationEvent;if(n&&typeof n.requestPermission=="function"&&await n.requestPermission()!=="granted")return this.callbacks.onModeChange?.("TOUCH","未授予陀螺仪权限"),{ok:!1,reason:"Orientation permission denied"};const r=window.DeviceMotionEvent;if(r&&typeof r.requestPermission=="function"&&await r.requestPermission()!=="granted")return this.callbacks.onModeChange?.("TOUCH","未授予体感加速度权限"),{ok:!1,reason:"Motion permission denied"}}catch{return this.callbacks.onModeChange?.("TOUCH","体感权限请求失败（需 HTTPS）"),{ok:!1,reason:"Sensor permission request failed"}}return this.gyroCalibrated=!1,this.gyroTiltX=0,this.gyroTiltY=0,this.mode="GYRO",this.attachSensorListeners(),this.callbacks.onModeChange?.("GYRO","体感已开启 · 已自动校平"),{ok:!0}}disableGyro(){this.mode="TOUCH",this.detachSensorListeners(),this.gyroTiltX=0,this.gyroTiltY=0,this.callbacks.onModeChange?.("TOUCH")}async toggleGyro(){return this.mode==="GYRO"?(this.disableGyro(),!1):(await this.enableGyro()).ok}attachWeChatAccelerometer(t){this.wxApi=t,t.startAccelerometer({interval:"game"}),t.onAccelerometerChange(e=>{if(this.mode!=="GYRO")return;const n=Qt/.28,r=He(e.x*n,-Qt,Qt),s=He(-e.y*n,-Qt,Qt);this.gyroTiltX+=(r-this.gyroTiltX)*.22,this.gyroTiltY+=(s-this.gyroTiltY)*.22;const a=Math.hypot(e.x,e.y,e.z);a>1.75&&this.tryGyroFlip(He((a-1.55)*1.1,.55,1))})}sample(t){const e=this.keysDown.has("ArrowLeft")||this.keysDown.has("KeyA"),n=this.keysDown.has("ArrowRight")||this.keysDown.has("KeyD"),r=this.keysDown.has("ArrowUp")||this.keysDown.has("KeyW"),s=this.keysDown.has("ArrowDown")||this.keysDown.has("KeyS"),a=(n?1:0)-(e?1:0),o=(s?1:0)-(r?1:0),l=Math.min(1,t*12);if(this.keyTiltX+=(a*Qt-this.keyTiltX)*l,this.keyTiltY+=(o*Qt-this.keyTiltY)*l,this.activePointerId===null){const d=Math.exp(-8.5*t);this.pointerTiltX*=d,this.pointerTiltY*=d,Math.abs(this.pointerTiltX)<.002&&(this.pointerTiltX=0),Math.abs(this.pointerTiltY)<.002&&(this.pointerTiltY=0)}let c,h;this.mode==="GYRO"?(c=He(this.gyroTiltX+this.keyTiltX,-Qt,Qt),h=He(this.gyroTiltY+this.keyTiltY,-Qt,Qt)):(c=He(this.pointerTiltX+this.keyTiltX,-Qt,Qt),h=He(this.pointerTiltY+this.keyTiltY,-Qt,Qt));const u=this.pendingFlipImpulse;return this.pendingFlipImpulse=0,{tiltX:c,tiltY:h,flame:this.flame,flipImpulse:u}}dispose(){this.detachSensorListeners(),this.targetEl.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp)}notifyGesture(){this.hasTriggeredGesture||(this.hasTriggeredGesture=!0,this.callbacks.onFirstGesture?.())}bindEvents(){this.targetEl.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp)}attachSensorListeners(){this.gyroListening||(this.gyroListening=!0,window.addEventListener("deviceorientation",this.onDeviceOrientation),window.addEventListener("devicemotion",this.onDeviceMotion))}detachSensorListeners(){this.gyroListening&&(this.gyroListening=!1,window.removeEventListener("deviceorientation",this.onDeviceOrientation),window.removeEventListener("devicemotion",this.onDeviceMotion))}onPointerDown=t=>{if(t.target===this.targetEl){this.notifyGesture(),this.activePointerId=t.pointerId,this.dragStartX=t.clientX,this.dragStartY=t.clientY,this.lastSamples=[{t:performance.now(),x:t.clientX,y:t.clientY}];try{this.targetEl.setPointerCapture(t.pointerId)}catch{}}};onPointerMove=t=>{if(this.activePointerId!==t.pointerId)return;const e=performance.now();for(this.lastSamples.push({t:e,x:t.clientX,y:t.clientY});this.lastSamples.length>8&&e-this.lastSamples[0].t>120;)this.lastSamples.shift();if(this.mode==="TOUCH"){const n=Math.min(window.innerWidth,window.innerHeight)*.24,r=Math.max(95,Math.min(185,n)),s=t.clientX-this.dragStartX,a=t.clientY-this.dragStartY;this.pointerTiltX=He(s/r*Qt,-Qt,Qt),this.pointerTiltY=He(a/r*Qt,-Qt,Qt)}};onPointerUp=t=>{if(this.activePointerId===t.pointerId){if(this.activePointerId=null,this.lastSamples.length>=2){const e=this.lastSamples[0],n=this.lastSamples[this.lastSamples.length-1],r=Math.max(.016,(n.t-e.t)/1e3),s=n.y-e.y,a=n.x-e.x,o=s/r;if(s<-44&&o<-520&&Math.abs(s)>Math.abs(a)*1.15){const l=He(Math.abs(o)/1450,.72,1);this.triggerFlip(l)}}this.lastSamples=[]}};onKeyDown=t=>{if(this.notifyGesture(),this.keysDown.add(t.code),t.code==="Space")t.preventDefault(),t.repeat||this.triggerFlip(.92);else if(t.code==="Digit1")this.setFlame("low");else if(t.code==="Digit2")this.setFlame("medium");else if(t.code==="Digit3")this.setFlame("high");else if(t.code==="KeyF"&&!t.repeat){const e=["low","medium","high"],n=e[(e.indexOf(this.flame)+1)%e.length];this.setFlame(n)}else t.code==="KeyR"&&!t.repeat?this.callbacks.onQuickReset?.():t.code==="Enter"&&!t.repeat&&this.callbacks.onQuickPlate?.()};onKeyUp=t=>{this.keysDown.delete(t.code)};onDeviceOrientation=t=>{if(this.mode!=="GYRO"||t.beta===null||t.gamma===null)return;const e=typeof window.screen?.orientation?.angle=="number"?window.screen.orientation.angle:0;let n=t.beta,r=t.gamma;e===90?(n=-t.gamma,r=t.beta):(e===-90||e===270)&&(n=t.gamma,r=-t.beta),this.rawBeta=n,this.rawGamma=r,this.gyroCalibrated||(this.zeroBeta=n,this.zeroGamma=r,this.gyroCalibrated=!0);const s=r-this.zeroGamma,a=n-this.zeroBeta,o=15,l=He(s/o*Qt,-Qt,Qt),c=He(a/o*Qt,-Qt,Qt);this.gyroTiltX+=(l-this.gyroTiltX)*.22,this.gyroTiltY+=(c-this.gyroTiltY)*.22};onDeviceMotion=t=>{if(this.mode!=="GYRO")return;const e=t.acceleration;let n=0;if(e&&(e.z!==null||e.y!==null)){const r=e.z??0,s=e.y??0;n=Math.max(r,s*.85,Math.hypot(r,s)*.8)}else if(t.accelerationIncludingGravity){const r=t.accelerationIncludingGravity,s=r.z??9.8,a=r.y??0;this.gravityEstimateZ=this.gravityEstimateZ*.85+s*.15,this.gravityEstimateY=this.gravityEstimateY*.85+a*.15;const o=s-this.gravityEstimateZ,l=a-this.gravityEstimateY;n=Math.max(o,l*.85)}if(n>5.6){const r=He((n-4.5)/8.5,.72,1);this.tryGyroFlip(r)}};tryGyroFlip(t){const e=performance.now();e-this.lastFlickAt<480||(this.lastFlickAt=e,this.triggerFlip(t))}}class sh{ctx=null;noiseBuffer=null;masterGain=null;sizzleHighGain=null;sizzleMidGain=null;sizzleHighFilter=null;sizzleMidFilter=null;burnGain=null;muted=!1;unlocked=!1;crackleCooldown=0;unlock(){if(!(typeof window>"u")){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.setupGraph(this.ctx)}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.unlocked=!0}}isMuted(){return this.muted}setMuted(t){if(this.muted=t,this.ctx&&this.masterGain){const e=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(t?0:.72,e,.025)}}toggleMute(){return this.setMuted(!this.muted),this.muted}update(t,e,n="steak"){if(!this.ctx||!this.unlocked||this.ctx.state!=="running")return;const r=this.ctx.currentTime,s=t.sizzleIntensity,a=Math.max(0,1-t.airborneRatio*1.15),o=s*a;if(this.sizzleHighGain&&this.sizzleMidGain&&this.sizzleHighFilter&&this.sizzleMidFilter){const l=o*(.14+t.activeOilCoverage*.12),c=o*(.11+t.activeOilCoverage*.08),h=o<.02?.018:.045;this.sizzleHighGain.gain.setTargetAtTime(l,r,h),this.sizzleMidGain.gain.setTargetAtTime(c,r,h);const u=3900+o*2200+t.activeOilCoverage*850,d=1350+o*950;this.sizzleHighFilter.frequency.setTargetAtTime(u,r,.06),this.sizzleMidFilter.frequency.setTargetAtTime(d,r,.06)}if(this.burnGain){const l=t.burnIntensity*a*.16;this.burnGain.gain.setTargetAtTime(l,r,.04)}this.crackleCooldown-=e,o>.18&&this.crackleCooldown<=0&&(this.playOilPop(o,t.burnIntensity),this.crackleCooldown=.05+(1-Math.min(.85,o))*.11),t.flipLaunched>0&&this.playFlipSwoosh(),t.landedImpact>.35&&this.playLandingSearBurst(Math.min(1,t.landedImpact/3.4),t.activeOilCoverage,n)}playPlateClink(){if(!this.ctx||!this.masterGain||this.muted)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});const t=this.ctx.currentTime,e=[{freq:2140,gain:.18,decay:.24},{freq:3420,gain:.11,decay:.18},{freq:5280,gain:.06,decay:.11}];for(const n of e){const r=this.ctx.createOscillator(),s=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(n.freq,t),r.frequency.exponentialRampToValueAtTime(n.freq*.985,t+n.decay),s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(n.gain,t+.004),s.gain.exponentialRampToValueAtTime(1e-4,t+n.decay),r.connect(s),s.connect(this.masterGain),r.start(t),r.stop(t+n.decay+.02)}}dispose(){this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null)}setupGraph(t){const e=t.sampleRate*2,n=t.createBuffer(1,e,t.sampleRate),r=n.getChannelData(0);let s=1337;for(let m=0;m<e;m+=1)s=s*16807%2147483647,r[m]=s/10737418235e-1-1;this.noiseBuffer=n;const a=t.createGain();a.gain.value=this.muted?0:.72,a.connect(t.destination),this.masterGain=a;const o=t.createBufferSource();o.buffer=n,o.loop=!0;const l=t.createBiquadFilter();l.type="bandpass",l.frequency.value=5e3,l.Q.value=1.1;const c=t.createGain();c.gain.value=0,o.connect(l),l.connect(c),c.connect(a),o.start(),this.sizzleHighFilter=l,this.sizzleHighGain=c;const h=t.createBufferSource();h.buffer=n,h.loop=!0;const u=t.createBiquadFilter();u.type="bandpass",u.frequency.value=1750,u.Q.value=.85;const d=t.createGain();d.gain.value=0,h.connect(u),u.connect(d),d.connect(a),h.start(),this.sizzleMidFilter=u,this.sizzleMidGain=d;const f=t.createBufferSource();f.buffer=n,f.loop=!0;const g=t.createBiquadFilter();g.type="highpass",g.frequency.value=7200;const _=t.createGain();_.gain.value=0,f.connect(g),g.connect(_),_.connect(a),f.start(),this.burnGain=_}playFlipSwoosh(){if(!this.ctx||!this.noiseBuffer||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.Q.value=2.4,n.frequency.setValueAtTime(280,t),n.frequency.exponentialRampToValueAtTime(1180,t+.11),n.frequency.exponentialRampToValueAtTime(360,t+.24);const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.22,t+.06),r.gain.exponentialRampToValueAtTime(1e-4,t+.25),e.connect(n),n.connect(r),r.connect(this.masterGain),e.start(t),e.stop(t+.27)}playLandingSearBurst(t,e,n){if(!this.ctx||!this.noiseBuffer||!this.masterGain||this.muted)return;const r=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.Q.value=.7,a.frequency.setValueAtTime(1400,r),a.frequency.exponentialRampToValueAtTime(4800+e*1200,r+.045),a.frequency.exponentialRampToValueAtTime(2600,r+.34);const o=this.ctx.createGain(),l=(.28+t*.26)*(.7+e*.3);if(o.gain.setValueAtTime(1e-4,r),o.gain.linearRampToValueAtTime(l,r+.012),o.gain.exponentialRampToValueAtTime(1e-4,r+.36),s.connect(a),a.connect(o),o.connect(this.masterGain),s.start(r),s.stop(r+.38),n==="mini-pan"){const c=[{freq:860,gain:.14,decay:.22},{freq:1620,gain:.11,decay:.17},{freq:2790,gain:.08,decay:.12},{freq:4320,gain:.045,decay:.08}];for(const d of c){const f=this.ctx.createOscillator(),g=this.ctx.createGain();f.type="triangle",f.frequency.setValueAtTime(d.freq,r),f.frequency.exponentialRampToValueAtTime(d.freq*.97,r+d.decay),g.gain.setValueAtTime(1e-4,r),g.gain.linearRampToValueAtTime(d.gain*t,r+.003),g.gain.exponentialRampToValueAtTime(1e-4,r+d.decay),f.connect(g),g.connect(this.masterGain),f.start(r),f.stop(r+d.decay+.02)}const h=this.ctx.createOscillator(),u=this.ctx.createGain();h.type="sine",h.frequency.setValueAtTime(215,r),h.frequency.exponentialRampToValueAtTime(84,r+.09),u.gain.setValueAtTime(1e-4,r),u.gain.linearRampToValueAtTime(.22*t,r+.004),u.gain.exponentialRampToValueAtTime(1e-4,r+.1),h.connect(u),u.connect(this.masterGain),h.start(r),h.stop(r+.12)}else if(n==="phone"||n==="tv"){const c=n==="phone"?[{freq:1560,gain:.11,decay:.055},{freq:2840,gain:.09,decay:.042},{freq:4380,gain:.055,decay:.028}]:[{freq:980,gain:.11,decay:.065},{freq:1920,gain:.08,decay:.048},{freq:3340,gain:.05,decay:.032}];for(const d of c){const f=this.ctx.createOscillator(),g=this.ctx.createGain();f.type="sine",f.frequency.setValueAtTime(d.freq,r),f.frequency.exponentialRampToValueAtTime(d.freq*.94,r+d.decay),g.gain.setValueAtTime(1e-4,r),g.gain.linearRampToValueAtTime(d.gain*t,r+.002),g.gain.exponentialRampToValueAtTime(1e-4,r+d.decay),f.connect(g),g.connect(this.masterGain),f.start(r),f.stop(r+d.decay+.015)}const h=this.ctx.createOscillator(),u=this.ctx.createGain();h.type="triangle",h.frequency.setValueAtTime(n==="phone"?320:240,r),h.frequency.exponentialRampToValueAtTime(110,r+.045),u.gain.setValueAtTime(1e-4,r),u.gain.linearRampToValueAtTime(.18*t,r+.003),u.gain.exponentialRampToValueAtTime(1e-4,r+.055),h.connect(u),u.connect(this.masterGain),h.start(r),h.stop(r+.07)}else{const c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type="triangle",c.frequency.setValueAtTime(125,r),c.frequency.exponentialRampToValueAtTime(48,r+.085),h.gain.setValueAtTime(1e-4,r),h.gain.linearRampToValueAtTime(.18*t,r+.006),h.gain.exponentialRampToValueAtTime(1e-4,r+.095),c.connect(h),h.connect(this.masterGain),c.start(r),c.stop(r+.11)}}playOilPop(t,e){if(!this.ctx||!this.noiseBuffer||!this.masterGain||this.muted)return;const n=this.ctx.currentTime,r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.value=e>.15?6400:3200+n*997%2400,s.Q.value=3.2;const a=this.ctx.createGain(),o=(.04+t*.08)*(e>.15?1.35:1);a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(o,n+.003),a.gain.exponentialRampToValueAtTime(1e-4,n+.032),r.connect(s),s.connect(a),a.connect(this.masterGain),r.start(n,n*.37%1.4,.04)}}const rh=[{id:"pbr",labelZh:"写实",labelEn:"PBR",title:"写实 PBR · Tactile Photo"},{id:"cel",labelZh:"赛璐璐",labelEn:"Cel",title:"赛璐璐 · Storybook Toon"},{id:"pixel",labelZh:"3D像素",labelEn:"Pixel",title:"3D 像素 · Crisp Pixel 3D"}],ql="sizzle:art-style";function Do(i){if(!i)return null;const t=i.trim().toLowerCase();return t==="pbr"||t==="cel"||t==="pixel"?t:null}function ah(){try{const i=new URLSearchParams(window.location.search),t=Do(i.get("art"));if(t)return t}catch{}try{const i=Do(window.localStorage.getItem(ql));if(i)return i}catch{}return"pbr"}function oh(i){try{window.localStorage.setItem(ql,i)}catch{}try{const t=new URL(window.location.href);t.searchParams.set("art",i),window.history.replaceState(null,"",t.toString())}catch{}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const no="174",lh=0,Io=1,ch=2,Yl=1,Zl=2,Tn=3,Nn=0,Pe=1,fn=2,Yn=0,Oi=1,ar=2,Uo=3,Fo=4,hh=5,oi=100,uh=101,dh=102,fh=103,ph=104,mh=200,gh=201,_h=202,xh=203,oa=204,la=205,vh=206,Mh=207,yh=208,Sh=209,bh=210,Eh=211,Th=212,Ah=213,wh=214,ca=0,ha=1,ua=2,Gi=3,da=4,fa=5,pa=6,ma=7,Kl=0,Ch=1,Rh=2,mn=0,Ph=1,Lh=2,Dh=3,ga=4,Ih=5,Uh=6,Fh=7,$l=300,Hi=301,Vi=302,_a=303,xa=304,mr=306,ye=1e3,ci=1001,va=1002,$t=1003,Nh=1004,bs=1005,We=1006,yr=1007,cn=1008,gn=1009,Jl=1010,jl=1011,fs=1012,io=1013,hi=1014,Pn=1015,_s=1016,so=1017,ro=1018,Wi=1020,Ql=35902,tc=1021,ec=1022,en=1023,nc=1024,ic=1025,Bi=1026,Xi=1027,sc=1028,ao=1029,rc=1030,oo=1031,lo=1033,js=33776,Qs=33777,tr=33778,er=33779,Ma=35840,ya=35841,Sa=35842,ba=35843,Ea=36196,Ta=37492,Aa=37496,wa=37808,Ca=37809,Ra=37810,Pa=37811,La=37812,Da=37813,Ia=37814,Ua=37815,Fa=37816,Na=37817,Oa=37818,Ba=37819,za=37820,ka=37821,nr=36492,Ga=36494,Ha=36495,ac=36283,Va=36284,Wa=36285,Xa=36286,Oh=3200,Bh=3201,co=0,zh=1,Rn="",ie="srgb",qi="srgb-linear",or="linear",se="srgb",pi=7680,No=519,kh=512,Gh=513,Hh=514,oc=515,Vh=516,Wh=517,Xh=518,qh=519,qa=35044,Oo="300 es",Ln=2e3,lr=2001;class Ki{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sr=Math.PI/180,Ya=180/Math.PI;function In(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function Yh(i,t){return(i%t+t)%t}function br(i,t,e){return(1-e)*i+e*t}function pn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function re(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class tt{constructor(t=0,e=0){tt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vt{constructor(t,e,n,r,s,a,o,l,c){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=r[0],m=r[3],p=r[6],S=r[1],M=r[4],y=r[7],L=r[2],R=r[5],C=r[8];return s[0]=a*_+o*S+l*L,s[3]=a*m+o*M+l*R,s[6]=a*p+o*y+l*C,s[1]=c*_+h*S+u*L,s[4]=c*m+h*M+u*R,s[7]=c*p+h*y+u*C,s[2]=d*_+f*S+g*L,s[5]=d*m+f*M+g*R,s[8]=d*p+f*y+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,g=e*u+n*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(r*c-h*n)*_,t[2]=(o*n-r*a)*_,t[3]=d*_,t[4]=(h*e-r*l)*_,t[5]=(r*s-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Er.makeScale(t,e)),this}rotate(t){return this.premultiply(Er.makeRotation(-t)),this}translate(t,e){return this.premultiply(Er.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Er=new Vt;function lc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zh(){const i=cr("canvas");return i.style.display="block",i}const Bo={};function si(i){i in Bo||(Bo[i]=!0,console.warn(i))}function Kh(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function $h(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jh(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const zo=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ko=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jh(){const i={enabled:!0,workingColorSpace:qi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===se&&(r.r=Un(r.r),r.g=Un(r.g),r.b=Un(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===se&&(r.r=zi(r.r),r.g=zi(r.g),r.b=zi(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Rn?or:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qi]:{primaries:t,whitePoint:n,transfer:or,toXYZ:zo,fromXYZ:ko,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ie},outputColorSpaceConfig:{drawingBufferColorSpace:ie}},[ie]:{primaries:t,whitePoint:n,transfer:se,toXYZ:zo,fromXYZ:ko,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ie}}}),i}const jt=jh();function Un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let mi;class Qh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{mi===void 0&&(mi=cr("canvas")),mi.width=t.width,mi.height=t.height;const n=mi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=mi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=cr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Un(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Un(e[n]/255)*255):e[n]=Un(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let tu=0;class ho{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=In(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Tr(r[a].image)):s.push(Tr(r[a]))}else s=Tr(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Tr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let eu=0;class Ue extends Ki{constructor(t=Ue.DEFAULT_IMAGE,e=Ue.DEFAULT_MAPPING,n=ci,r=ci,s=We,a=cn,o=en,l=gn,c=Ue.DEFAULT_ANISOTROPY,h=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=In(),this.name="",this.source=new ho(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ye:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ye:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=$l;Ue.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,n=0,r=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,y=(f+1)/2,L=(p+1)/2,R=(h+d)/4,C=(u+_)/4,P=(g+m)/4;return M>y&&M>L?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=R/n,s=C/n):y>L?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=R/r,s=P/r):L<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),n=C/s,r=P/s),this.set(n,r,s,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nu extends Ki{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ue(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new ho(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zn extends nu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class cc extends Ue{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class iu extends Ue{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xs{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3];const d=s[a+0],f=s[a+1],g=s[a+2],_=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*_,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const L=Math.sqrt(M),R=Math.atan2(L,p*S);m=Math.sin(m*R)/L,o=Math.sin(o*R)/L}const y=o*S;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,u=u*m+_*y,m===1-o){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),d=l(n/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*r+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Go.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Go.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ar.copy(this).projectOnVector(t),this.sub(Ar)}reflect(t){return this.sub(Ar.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ar=new I,Go=new xs;class vs{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,rn):rn.fromBufferAttribute(s,a),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Es.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Es.copy(n.boundingBox)),Es.applyMatrix4(t.matrixWorld),this.union(Es)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ji),Ts.subVectors(this.max,ji),gi.subVectors(t.a,ji),_i.subVectors(t.b,ji),xi.subVectors(t.c,ji),zn.subVectors(_i,gi),kn.subVectors(xi,_i),Jn.subVectors(gi,xi);let e=[0,-zn.z,zn.y,0,-kn.z,kn.y,0,-Jn.z,Jn.y,zn.z,0,-zn.x,kn.z,0,-kn.x,Jn.z,0,-Jn.x,-zn.y,zn.x,0,-kn.y,kn.x,0,-Jn.y,Jn.x,0];return!wr(e,gi,_i,xi,Ts)||(e=[1,0,0,0,1,0,0,0,1],!wr(e,gi,_i,xi,Ts))?!1:(As.crossVectors(zn,kn),e=[As.x,As.y,As.z],wr(e,gi,_i,xi,Ts))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Mn=[new I,new I,new I,new I,new I,new I,new I,new I],rn=new I,Es=new vs,gi=new I,_i=new I,xi=new I,zn=new I,kn=new I,Jn=new I,ji=new I,Ts=new I,As=new I,jn=new I;function wr(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){jn.fromArray(i,s);const o=r.x*Math.abs(jn.x)+r.y*Math.abs(jn.y)+r.z*Math.abs(jn.z),l=t.dot(jn),c=e.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const su=new vs,Qi=new I,Cr=new I;class uo{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):su.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qi.subVectors(t,this.center);const e=Qi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Qi,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qi.copy(t.center).add(Cr)),this.expandByPoint(Qi.copy(t.center).sub(Cr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const yn=new I,Rr=new I,ws=new I,Gn=new I,Pr=new I,Cs=new I,Lr=new I;class ru{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yn.copy(this.origin).addScaledVector(this.direction,e),yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Rr.copy(t).add(e).multiplyScalar(.5),ws.copy(e).sub(t).normalize(),Gn.copy(this.origin).sub(Rr);const s=t.distanceTo(e)*.5,a=-this.direction.dot(ws),o=Gn.dot(this.direction),l=-Gn.dot(ws),c=Gn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Rr).addScaledVector(ws,d),f}intersectSphere(t,e){yn.subVectors(t.center,this.origin);const n=yn.dot(this.direction),r=yn.dot(yn)-n*n,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,yn)!==null}intersectTriangle(t,e,n,r,s){Pr.subVectors(e,t),Cs.subVectors(n,t),Lr.crossVectors(Pr,Cs);let a=this.direction.dot(Lr),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gn.subVectors(this.origin,t);const l=o*this.direction.dot(Cs.crossVectors(Gn,Cs));if(l<0)return null;const c=o*this.direction.dot(Pr.cross(Gn));if(c<0||l+c>a)return null;const h=-o*Gn.dot(Lr);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,n,r,s,a,o,l,c,h,u,d,f,g,_,m){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,u,d,f,g,_,m)}set(t,e,n,r,s,a,o,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/vi.setFromMatrixColumn(t,0).length(),s=1/vi.setFromMatrixColumn(t,1).length(),a=1/vi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(au,t,ou)}lookAt(t,e,n){const r=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),Hn.crossVectors(n,qe),Hn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),Hn.crossVectors(n,qe)),Hn.normalize(),Rs.crossVectors(qe,Hn),r[0]=Hn.x,r[4]=Rs.x,r[8]=qe.x,r[1]=Hn.y,r[5]=Rs.y,r[9]=qe.y,r[2]=Hn.z,r[6]=Rs.z,r[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],S=n[3],M=n[7],y=n[11],L=n[15],R=r[0],C=r[4],P=r[8],x=r[12],v=r[1],w=r[5],U=r[9],D=r[13],N=r[2],G=r[6],B=r[10],W=r[14],H=r[3],J=r[7],Q=r[11],ot=r[15];return s[0]=a*R+o*v+l*N+c*H,s[4]=a*C+o*w+l*G+c*J,s[8]=a*P+o*U+l*B+c*Q,s[12]=a*x+o*D+l*W+c*ot,s[1]=h*R+u*v+d*N+f*H,s[5]=h*C+u*w+d*G+f*J,s[9]=h*P+u*U+d*B+f*Q,s[13]=h*x+u*D+d*W+f*ot,s[2]=g*R+_*v+m*N+p*H,s[6]=g*C+_*w+m*G+p*J,s[10]=g*P+_*U+m*B+p*Q,s[14]=g*x+_*D+m*W+p*ot,s[3]=S*R+M*v+y*N+L*H,s[7]=S*C+M*w+y*G+L*J,s[11]=S*P+M*U+y*B+L*Q,s[15]=S*x+M*D+y*W+L*ot,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*l*u-r*c*u-s*o*d+n*c*d+r*o*f-n*l*f)+_*(+e*l*f-e*c*d+s*a*d-r*a*f+r*c*h-s*l*h)+m*(+e*c*u-e*o*f-s*a*u+n*a*f+s*o*h-n*c*h)+p*(-r*o*h-e*l*u+e*o*d+r*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],S=u*m*c-_*d*c+_*l*f-o*m*f-u*l*p+o*d*p,M=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,y=h*_*c-g*u*c+g*o*f-a*_*f-h*o*p+a*u*p,L=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,R=e*S+n*M+r*y+s*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/R;return t[0]=S*C,t[1]=(_*d*s-u*m*s-_*r*f+n*m*f+u*r*p-n*d*p)*C,t[2]=(o*m*s-_*l*s+_*r*c-n*m*c-o*r*p+n*l*p)*C,t[3]=(u*l*s-o*d*s-u*r*c+n*d*c+o*r*f-n*l*f)*C,t[4]=M*C,t[5]=(h*m*s-g*d*s+g*r*f-e*m*f-h*r*p+e*d*p)*C,t[6]=(g*l*s-a*m*s-g*r*c+e*m*c+a*r*p-e*l*p)*C,t[7]=(a*d*s-h*l*s+h*r*c-e*d*c-a*r*f+e*l*f)*C,t[8]=y*C,t[9]=(g*u*s-h*_*s-g*n*f+e*_*f+h*n*p-e*u*p)*C,t[10]=(a*_*s-g*o*s+g*n*c-e*_*c-a*n*p+e*o*p)*C,t[11]=(h*o*s-a*u*s-h*n*c+e*u*c+a*n*f-e*o*f)*C,t[12]=L*C,t[13]=(h*_*r-g*u*r+g*n*d-e*_*d-h*n*m+e*u*m)*C,t[14]=(g*o*r-a*_*r-g*n*l+e*_*l+a*n*m-e*o*m)*C,t[15]=(a*u*r-h*o*r+h*n*l-e*u*l-a*n*d+e*o*d)*C,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,g=s*u,_=a*h,m=a*u,p=o*u,S=l*c,M=l*h,y=l*u,L=n.x,R=n.y,C=n.z;return r[0]=(1-(_+p))*L,r[1]=(f+y)*L,r[2]=(g-M)*L,r[3]=0,r[4]=(f-y)*R,r[5]=(1-(d+p))*R,r[6]=(m+S)*R,r[7]=0,r[8]=(g+M)*C,r[9]=(m-S)*C,r[10]=(1-(d+_))*C,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=vi.set(r[0],r[1],r[2]).length();const a=vi.set(r[4],r[5],r[6]).length(),o=vi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],an.copy(this);const c=1/s,h=1/a,u=1/o;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=u,an.elements[9]*=u,an.elements[10]*=u,e.setFromRotationMatrix(an),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=Ln){const l=this.elements,c=2*s/(e-t),h=2*s/(n-r),u=(e+t)/(e-t),d=(n+r)/(n-r);let f,g;if(o===Ln)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===lr)f=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=Ln){const l=this.elements,c=1/(e-t),h=1/(n-r),u=1/(a-s),d=(e+t)*c,f=(n+r)*h;let g,_;if(o===Ln)g=(a+s)*u,_=-2*u;else if(o===lr)g=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const vi=new I,an=new ce,au=new I(0,0,0),ou=new I(1,1,1),Hn=new I,Rs=new I,qe=new I,Ho=new ce,Vo=new xs;class _n{constructor(t=0,e=0,n=0,r=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ho.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ho,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vo.setFromEuler(this),this.setFromQuaternion(Vo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class hc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let lu=0;const Wo=new I,Mi=new xs,Sn=new ce,Ps=new I,ts=new I,cu=new I,hu=new xs,Xo=new I(1,0,0),qo=new I(0,1,0),Yo=new I(0,0,1),Zo={type:"added"},uu={type:"removed"},yi={type:"childadded",child:null},Dr={type:"childremoved",child:null};class we extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=we.DEFAULT_UP.clone();const t=new I,e=new _n,n=new xs,r=new I(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ce},normalMatrix:{value:new Vt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=we.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mi.setFromAxisAngle(t,e),this.quaternion.multiply(Mi),this}rotateOnWorldAxis(t,e){return Mi.setFromAxisAngle(t,e),this.quaternion.premultiply(Mi),this}rotateX(t){return this.rotateOnAxis(Xo,t)}rotateY(t){return this.rotateOnAxis(qo,t)}rotateZ(t){return this.rotateOnAxis(Yo,t)}translateOnAxis(t,e){return Wo.copy(t).applyQuaternion(this.quaternion),this.position.add(Wo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xo,t)}translateY(t){return this.translateOnAxis(qo,t)}translateZ(t){return this.translateOnAxis(Yo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ps.copy(t):Ps.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(ts,Ps,this.up):Sn.lookAt(Ps,ts,this.up),this.quaternion.setFromRotationMatrix(Sn),r&&(Sn.extractRotation(r.matrixWorld),Mi.setFromRotationMatrix(Sn),this.quaternion.premultiply(Mi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zo),yi.child=t,this.dispatchEvent(yi),yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(uu),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zo),yi.child=t,this.dispatchEvent(yi),yi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,t,cu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,hu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}we.DEFAULT_UP=new I(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const on=new I,bn=new I,Ir=new I,En=new I,Si=new I,bi=new I,Ko=new I,Ur=new I,Fr=new I,Nr=new I,Or=new ae,Br=new ae,zr=new ae;class tn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),on.subVectors(t,e),r.cross(on);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){on.subVectors(r,e),bn.subVectors(n,e),Ir.subVectors(t,e);const a=on.dot(on),o=on.dot(bn),l=on.dot(Ir),c=bn.dot(bn),h=bn.dot(Ir),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,En.x),l.addScaledVector(a,En.y),l.addScaledVector(o,En.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return Or.setScalar(0),Br.setScalar(0),zr.setScalar(0),Or.fromBufferAttribute(t,e),Br.fromBufferAttribute(t,n),zr.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Or,s.x),a.addScaledVector(Br,s.y),a.addScaledVector(zr,s.z),a}static isFrontFacing(t,e,n,r){return on.subVectors(n,e),bn.subVectors(t,e),on.cross(bn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return on.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),on.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return tn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let a,o;Si.subVectors(r,n),bi.subVectors(s,n),Ur.subVectors(t,n);const l=Si.dot(Ur),c=bi.dot(Ur);if(l<=0&&c<=0)return e.copy(n);Fr.subVectors(t,r);const h=Si.dot(Fr),u=bi.dot(Fr);if(h>=0&&u<=h)return e.copy(r);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Si,a);Nr.subVectors(t,s);const f=Si.dot(Nr),g=bi.dot(Nr);if(g>=0&&f<=g)return e.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(bi,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ko.subVectors(s,r),o=(u-h)/(u-h+(f-g)),e.copy(r).addScaledVector(Ko,o);const p=1/(m+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(Si,a).addScaledVector(bi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const uc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function kr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ct{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=jt.workingColorSpace){if(t=Yh(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=kr(a,s,t+1/3),this.g=kr(a,s,t),this.b=kr(a,s,t-1/3)}return jt.toWorkingColorSpace(this,r),this}setStyle(t,e=ie){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ie){const n=uc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ie){return jt.fromWorkingColorSpace(Ie.copy(this),t),Math.round(qt(Ie.r*255,0,255))*65536+Math.round(qt(Ie.g*255,0,255))*256+Math.round(qt(Ie.b*255,0,255))}getHexString(t=ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(Ie.copy(this),e);const n=Ie.r,r=Ie.g,s=Ie.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=ie){jt.fromWorkingColorSpace(Ie.copy(this),t);const e=Ie.r,n=Ie.g,r=Ie.b;return t!==ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(Ls);const n=br(Vn.h,Ls.h,e),r=br(Vn.s,Ls.s,e),s=br(Vn.l,Ls.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ie=new Ct;Ct.NAMES=uc;let du=0;class di extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=In(),this.name="",this.type="Material",this.blending=Oi,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oa,this.blendDst=la,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=No,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pi,this.stencilZFail=pi,this.stencilZPass=pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oa&&(n.blendSrc=this.blendSrc),this.blendDst!==la&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==No&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class hn extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const xe=new I,Ds=new tt;let fu=0;class ze{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qa,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ds.fromBufferAttribute(this,e),Ds.applyMatrix3(t),this.setXY(e,Ds.x,Ds.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),r=re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),r=re(r,this.array),s=re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qa&&(t.usage=this.usage),t}}class dc extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class fc extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class de extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}let pu=0;const je=new ce,Gr=new we,Ei=new I,Ye=new vs,es=new vs,Ee=new I;class ke extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lc(t)?fc:dc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Vt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return je.makeRotationFromQuaternion(t),this.applyMatrix4(je),this}rotateX(t){return je.makeRotationX(t),this.applyMatrix4(je),this}rotateY(t){return je.makeRotationY(t),this.applyMatrix4(je),this}rotateZ(t){return je.makeRotationZ(t),this.applyMatrix4(je),this}translate(t,e,n){return je.makeTranslation(t,e,n),this.applyMatrix4(je),this}scale(t,e,n){return je.makeScale(t,e,n),this.applyMatrix4(je),this}lookAt(t){return Gr.lookAt(t),Gr.updateMatrix(),this.applyMatrix4(Gr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ei).negate(),this.translate(Ei.x,Ei.y,Ei.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];Ye.setFromBufferAttribute(s),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];es.setFromBufferAttribute(o),this.morphTargetsRelative?(Ee.addVectors(Ye.min,es.min),Ye.expandByPoint(Ee),Ee.addVectors(Ye.max,es.max),Ye.expandByPoint(Ee)):(Ye.expandByPoint(es.min),Ye.expandByPoint(es.max))}Ye.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Ee.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ee));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ee.fromBufferAttribute(o,c),l&&(Ei.fromBufferAttribute(t,c),Ee.add(Ei)),r=Math.max(r,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new I,l[P]=new I;const c=new I,h=new I,u=new I,d=new tt,f=new tt,g=new tt,_=new I,m=new I;function p(P,x,v){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,v),d.fromBufferAttribute(s,P),f.fromBufferAttribute(s,x),g.fromBufferAttribute(s,v),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const w=1/(f.x*g.y-g.x*f.y);isFinite(w)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(w),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(w),o[P].add(_),o[x].add(_),o[v].add(_),l[P].add(m),l[x].add(m),l[v].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,x=S.length;P<x;++P){const v=S[P],w=v.start,U=v.count;for(let D=w,N=w+U;D<N;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new I,y=new I,L=new I,R=new I;function C(P){L.fromBufferAttribute(r,P),R.copy(L);const x=o[P];M.copy(x),M.sub(L.multiplyScalar(L.dot(x))).normalize(),y.crossVectors(R,x);const w=y.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,w)}for(let P=0,x=S.length;P<x;++P){const v=S[P],w=v.start,U=v.count;for(let D=w,N=w+U;D<N;D+=3)C(t.getX(D+0)),C(t.getX(D+1)),C(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const r=new I,s=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ze(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ke,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const r=t.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $o=new ce,Qn=new ru,Is=new uo,Jo=new I,Us=new I,Fs=new I,Ns=new I,Hr=new I,Os=new I,jo=new I,Bs=new I;class kt extends we{constructor(t=new ke,e=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){Os.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(Hr.fromBufferAttribute(u,t),a?Os.addScaledVector(Hr,h):Os.addScaledVector(Hr.sub(e),h))}e.add(Os)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Is.copy(n.boundingSphere),Is.applyMatrix4(s),Qn.copy(t.ray).recast(t.near),!(Is.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(Is,Jo)===null||Qn.origin.distanceToSquared(Jo)>(t.far-t.near)**2))&&($o.copy(s).invert(),Qn.copy(t.ray).applyMatrix4($o),!(n.boundingBox!==null&&Qn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qn)))}_computeIntersections(t,e,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=S,L=M;y<L;y+=3){const R=o.getX(y),C=o.getX(y+1),P=o.getX(y+2);r=zs(this,p,t,n,c,h,u,R,C,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const S=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);r=zs(this,a,t,n,c,h,u,S,M,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=S,L=M;y<L;y+=3){const R=y,C=y+1,P=y+2;r=zs(this,p,t,n,c,h,u,R,C,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const S=m,M=m+1,y=m+2;r=zs(this,a,t,n,c,h,u,S,M,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function mu(i,t,e,n,r,s,a,o){let l;if(t.side===Pe?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===Nn,o),l===null)return null;Bs.copy(o),Bs.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Bs);return c<e.near||c>e.far?null:{distance:c,point:Bs.clone(),object:i}}function zs(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,Us),i.getVertexPosition(l,Fs),i.getVertexPosition(c,Ns);const h=mu(i,t,e,n,Us,Fs,Ns,jo);if(h){const u=new I;tn.getBarycoord(jo,Us,Fs,Ns,u),r&&(h.uv=tn.getInterpolatedAttribute(r,o,l,c,u,new tt)),s&&(h.uv1=tn.getInterpolatedAttribute(s,o,l,c,u,new tt)),a&&(h.normal=tn.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new I,materialIndex:0};tn.getNormal(Us,Fs,Ns,d.normal),h.face=d,h.barycoord=u}return h}class Fn extends ke{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,r,a,2),g("x","z","y",1,-1,t,n,-e,r,a,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function g(_,m,p,S,M,y,L,R,C,P,x){const v=y/C,w=L/P,U=y/2,D=L/2,N=R/2,G=C+1,B=P+1;let W=0,H=0;const J=new I;for(let Q=0;Q<B;Q++){const ot=Q*w-D;for(let ut=0;ut<G;ut++){const Lt=ut*v-U;J[_]=Lt*S,J[m]=ot*M,J[p]=N,c.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[p]=R>0?1:-1,h.push(J.x,J.y,J.z),u.push(ut/C),u.push(1-Q/P),W+=1}}for(let Q=0;Q<P;Q++)for(let ot=0;ot<C;ot++){const ut=d+ot+G*Q,Lt=d+ot+G*(Q+1),Y=d+(ot+1)+G*(Q+1),at=d+(ot+1)+G*Q;l.push(ut,Lt,at),l.push(Lt,Y,at),H+=6}o.addGroup(f,H,x),f+=H,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Yi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Oe(i){const t={};for(let e=0;e<i.length;e++){const n=Yi(i[e]);for(const r in n)t[r]=n[r]}return t}function gu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function pc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const _u={clone:Yi,merge:Oe};var xu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class On extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xu,this.fragmentShader=vu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yi(t.uniforms),this.uniformsGroups=gu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class mc extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Ln}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wn=new I,Qo=new tt,tl=new tt;class Ze extends mc{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ya*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ya*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z)}getViewSize(t,e){return this.getViewBounds(t,Qo,tl),e.subVectors(tl,Qo)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ti=-90,Ai=1;class Mu extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ze(Ti,Ai,t,e);r.layers=this.layers,this.add(r);const s=new Ze(Ti,Ai,t,e);s.layers=this.layers,this.add(s);const a=new Ze(Ti,Ai,t,e);a.layers=this.layers,this.add(a);const o=new Ze(Ti,Ai,t,e);o.layers=this.layers,this.add(o);const l=new Ze(Ti,Ai,t,e);l.layers=this.layers,this.add(l);const c=new Ze(Ti,Ai,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class gc extends Ue{constructor(t,e,n,r,s,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Hi,super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yu extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new gc(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:We}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Fn(5,5,5),s=new On({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pe,blending:Yn});s.uniforms.tEquirect.value=e;const a=new kt(r,s),o=e.minFilter;return e.minFilter===cn&&(e.minFilter=We),new Mu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,r){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}}class un extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Su={type:"move"};class Vr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Su)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new un;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Za extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class bu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qa,this.updateRanges=[],this.version=0,this.uuid=In()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ne=new I;class hr{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),r=re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),r=re(r,this.array),s=re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new hr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class _c extends di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let wi;const ns=new I,Ci=new I,Ri=new I,Pi=new tt,is=new tt,xc=new ce,ks=new I,ss=new I,Gs=new I,el=new tt,Wr=new tt,nl=new tt;class Eu extends we{constructor(t=new _c){if(super(),this.isSprite=!0,this.type="Sprite",wi===void 0){wi=new ke;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bu(e,5);wi.setIndex([0,1,2,0,2,3]),wi.setAttribute("position",new hr(n,3,0,!1)),wi.setAttribute("uv",new hr(n,2,3,!1))}this.geometry=wi,this.material=t,this.center=new tt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ci.setFromMatrixScale(this.matrixWorld),xc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ri.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ci.multiplyScalar(-Ri.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const a=this.center;Hs(ks.set(-.5,-.5,0),Ri,a,Ci,r,s),Hs(ss.set(.5,-.5,0),Ri,a,Ci,r,s),Hs(Gs.set(.5,.5,0),Ri,a,Ci,r,s),el.set(0,0),Wr.set(1,0),nl.set(1,1);let o=t.ray.intersectTriangle(ks,ss,Gs,!1,ns);if(o===null&&(Hs(ss.set(-.5,.5,0),Ri,a,Ci,r,s),Wr.set(0,1),o=t.ray.intersectTriangle(ks,Gs,ss,!1,ns),o===null))return;const l=t.ray.origin.distanceTo(ns);l<t.near||l>t.far||e.push({distance:l,point:ns.clone(),uv:tn.getInterpolation(ns,ks,ss,Gs,el,Wr,nl,new tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Hs(i,t,e,n,r,s){Pi.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(is.x=s*Pi.x-r*Pi.y,is.y=r*Pi.x+s*Pi.y):is.copy(Pi),i.copy(t),i.x+=is.x,i.y+=is.y,i.applyMatrix4(xc)}class Tu extends Ue{constructor(t=null,e=1,n=1,r,s,a,o,l,c=$t,h=$t,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Xr=new I,Au=new I,wu=new Vt;class ri{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=Xr.subVectors(n,e).cross(Au.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Xr),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||wu.getNormalMatrix(t),r=this.coplanarPoint(Xr).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ti=new uo,Vs=new I;class fo{constructor(t=new ri,e=new ri,n=new ri,r=new ri,s=new ri,a=new ri){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln){const n=this.planes,r=t.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],f=r[8],g=r[9],_=r[10],m=r[11],p=r[12],S=r[13],M=r[14],y=r[15];if(n[0].setComponents(l-s,d-c,m-f,y-p).normalize(),n[1].setComponents(l+s,d+c,m+f,y+p).normalize(),n[2].setComponents(l+a,d+h,m+g,y+S).normalize(),n[3].setComponents(l-a,d-h,m-g,y-S).normalize(),n[4].setComponents(l-o,d-u,m-_,y-M).normalize(),e===Ln)n[5].setComponents(l+o,d+u,m+_,y+M).normalize();else if(e===lr)n[5].setComponents(o,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ti)}intersectsSprite(t){return ti.center.set(0,0,0),ti.radius=.7071067811865476,ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(ti)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Vs.x=r.normal.x>0?t.max.x:t.min.x,Vs.y=r.normal.y>0?t.max.y:t.min.y,Vs.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Vs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class le extends Ue{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vc extends Ue{constructor(t,e,n,r,s,a,o,l,c,h=Bi){if(h!==Bi&&h!==Xi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Bi&&(n=hi),n===void 0&&h===Xi&&(n=Wi),super(null,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:$t,this.minFilter=l!==void 0?l:$t,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ho(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class xn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);const h=n[r],d=n[r+1]-h,f=(a-h)/d;return(r+f)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new tt:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,r=[],s=[],a=[],o=new I,l=new ce;for(let f=0;f<=t;f++){const g=f/t;r[f]=this.getTangentAt(g,new I)}s[0]=new I,a[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(qt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(qt(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class po extends xn{constructor(t=0,e=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new tt){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Cu extends po{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function mo(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,r(a,o,d,f)},calc:function(s){const a=s*s,o=a*s;return i+t*s+e*a+n*o}}}const Ws=new I,qr=new mo,Yr=new mo,Zr=new mo;class Ru extends xn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new I){const n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(Ws.subVectors(r[0],r[1]).add(r[0]),c=Ws);const u=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(Ws.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Ws),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),qr.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),Yr.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),Zr.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(qr.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Yr.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Zr.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(qr.calc(l),Yr.calc(l),Zr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new I().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function il(i,t,e,n,r){const s=(n-t)*.5,a=(r-e)*.5,o=i*i,l=i*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*i+e}function Pu(i,t){const e=1-i;return e*e*t}function Lu(i,t){return 2*(1-i)*i*t}function Du(i,t){return i*i*t}function ls(i,t,e,n){return Pu(i,t)+Lu(i,e)+Du(i,n)}function Iu(i,t){const e=1-i;return e*e*e*t}function Uu(i,t){const e=1-i;return 3*e*e*i*t}function Fu(i,t){return 3*(1-i)*i*i*t}function Nu(i,t){return i*i*i*t}function cs(i,t,e,n,r){return Iu(i,t)+Uu(i,e)+Fu(i,n)+Nu(i,r)}class Mc extends xn{constructor(t=new tt,e=new tt,n=new tt,r=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new tt){const n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(cs(t,r.x,s.x,a.x,o.x),cs(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ou extends xn{constructor(t=new I,e=new I,n=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new I){const n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(cs(t,r.x,s.x,a.x,o.x),cs(t,r.y,s.y,a.y,o.y),cs(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yc extends xn{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bu extends xn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sc extends xn{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){const n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(ls(t,r.x,s.x,a.x),ls(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zu extends xn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(ls(t,r.x,s.x,a.x),ls(t,r.y,s.y,a.y),ls(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bc extends xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){const n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(il(o,l.x,c.x,h.x,u.x),il(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new tt().fromArray(r))}return this}}var Ka=Object.freeze({__proto__:null,ArcCurve:Cu,CatmullRomCurve3:Ru,CubicBezierCurve:Mc,CubicBezierCurve3:Ou,EllipseCurve:po,LineCurve:yc,LineCurve3:Bu,QuadraticBezierCurve:Sc,QuadraticBezierCurve3:zu,SplineCurve:bc});class ku extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ka[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new Ka[r.type]().fromJSON(r))}return this}}class ur extends ku{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new yc(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new Sc(this.currentPoint.clone(),new tt(t,e),new tt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){const o=new Mc(this.currentPoint.clone(),new tt(t,e),new tt(n,r),new tt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new bc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){const c=new po(t,e,n,r,s,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class hs extends ke{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=qt(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],h=1/e,u=new I,d=new tt,f=new I,g=new I,_=new I;let m=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let S=0;S<=e;S++){const M=n+S*h*r,y=Math.sin(M),L=Math.cos(M);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*y,u.y=t[R].y,u.z=t[R].x*L,a.push(u.x,u.y,u.z),d.x=S/e,d.y=R/(t.length-1),o.push(d.x,d.y);const C=l[3*R+0]*y,P=l[3*R+1],x=l[3*R+0]*L;c.push(C,P,x)}}for(let S=0;S<e;S++)for(let M=0;M<t.length-1;M++){const y=M+S*t.length,L=y,R=y+t.length,C=y+t.length+1,P=y+1;s.push(L,R,P),s.push(C,P,R)}this.setIndex(s),this.setAttribute("position",new de(a,3)),this.setAttribute("uv",new de(o,2)),this.setAttribute("normal",new de(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hs(t.points,t.segments,t.phiStart,t.phiLength)}}class us extends ke{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);const s=[],a=[],o=[],l=[],c=new I,h=new tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*r;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(o,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new us(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class An extends ke{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;S(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(f,2));function S(){const y=new I,L=new I;let R=0;const C=(e-t)/n;for(let P=0;P<=s;P++){const x=[],v=P/s,w=v*(e-t)+t;for(let U=0;U<=r;U++){const D=U/r,N=D*l+o,G=Math.sin(N),B=Math.cos(N);L.x=w*G,L.y=-v*n+m,L.z=w*B,u.push(L.x,L.y,L.z),y.set(G,C,B).normalize(),d.push(y.x,y.y,y.z),f.push(D,1-v),x.push(g++)}_.push(x)}for(let P=0;P<r;P++)for(let x=0;x<s;x++){const v=_[x][P],w=_[x+1][P],U=_[x+1][P+1],D=_[x][P+1];(t>0||x!==0)&&(h.push(v,w,D),R+=3),(e>0||x!==s-1)&&(h.push(w,U,D),R+=3)}c.addGroup(p,R,0),p+=R}function M(y){const L=g,R=new tt,C=new I;let P=0;const x=y===!0?t:e,v=y===!0?1:-1;for(let U=1;U<=r;U++)u.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;const w=g;for(let U=0;U<=r;U++){const N=U/r*l+o,G=Math.cos(N),B=Math.sin(N);C.x=x*B,C.y=m*v,C.z=x*G,u.push(C.x,C.y,C.z),d.push(0,v,0),R.x=G*.5+.5,R.y=B*.5*v+.5,f.push(R.x,R.y),g++}for(let U=0;U<r;U++){const D=L+U,N=w+U;y===!0?h.push(N,N+1,D):h.push(N+1,N,D),P+=3}c.addGroup(p,P,y===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new An(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zi extends ur{constructor(t){super(t),this.uuid=In(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new ur().fromJSON(r))}return this}}class Gu{static triangulate(t,e,n=2){const r=e&&e.length,s=r?e[0]*n:t.length;let a=Ec(t,0,s,n,!0);const o=[];if(!a||a.next===a.prev)return o;let l,c,h,u,d,f,g;if(r&&(a=qu(t,e,a,n)),t.length>80*n){l=h=t[0],c=u=t[1];for(let _=n;_<s;_+=n)d=t[_],f=t[_+1],d<l&&(l=d),f<c&&(c=f),d>h&&(h=d),f>u&&(u=f);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return ps(a,o,n,l,c,g,0),o}}function Ec(i,t,e,n,r){let s,a;if(r===id(i,t,e,n)>0)for(s=t;s<e;s+=n)a=sl(s,i[s],i[s+1],a);else for(s=e-n;s>=t;s-=n)a=sl(s,i[s],i[s+1],a);return a&&gr(a,a.next)&&(gs(a),a=a.next),a}function ui(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(gr(e,e.next)||fe(e.prev,e,e.next)===0)){if(gs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ps(i,t,e,n,r,s,a){if(!i)return;!a&&s&&Ju(i,n,r,s);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,s?Vu(i,n,r,s):Hu(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),gs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Wu(ui(i),t,e),ps(i,t,e,n,r,s,2)):a===2&&Xu(i,t,e,n,r,s):ps(ui(i),t,e,n,r,s,1);break}}}function Hu(i){const t=i.prev,e=i,n=i.next;if(fe(t,e,n)>=0)return!1;const r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,f=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Fi(r,o,s,l,a,c,g.x,g.y)&&fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vu(i,t,e,n){const r=i.prev,s=i,a=i.next;if(fe(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=$a(f,g,t,e,n),S=$a(_,m,t,e,n);let M=i.prevZ,y=i.nextZ;for(;M&&M.z>=p&&y&&y.z<=S;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==r&&M!==a&&Fi(o,h,l,u,c,d,M.x,M.y)&&fe(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==r&&y!==a&&Fi(o,h,l,u,c,d,y.x,y.y)&&fe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==r&&M!==a&&Fi(o,h,l,u,c,d,M.x,M.y)&&fe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=S;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==r&&y!==a&&Fi(o,h,l,u,c,d,y.x,y.y)&&fe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Wu(i,t,e){let n=i;do{const r=n.prev,s=n.next.next;!gr(r,s)&&Tc(r,n,n.next,s)&&ms(r,s)&&ms(s,r)&&(t.push(r.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),gs(n),gs(n.next),n=i=s),n=n.next}while(n!==i);return ui(n)}function Xu(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&td(a,o)){let l=Ac(a,o);a=ui(a,a.next),l=ui(l,l.next),ps(a,t,e,n,r,s,0),ps(l,t,e,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function qu(i,t,e,n){const r=[];let s,a,o,l,c;for(s=0,a=t.length;s<a;s++)o=t[s]*n,l=s<a-1?t[s+1]*n:i.length,c=Ec(i,o,l,n,!1),c===c.next&&(c.steiner=!0),r.push(Qu(c));for(r.sort(Yu),s=0;s<r.length;s++)e=Zu(r[s],e);return e}function Yu(i,t){return i.x-t.x}function Zu(i,t){const e=Ku(i,t);if(!e)return t;const n=Ac(e,i);return ui(n,n.next),ui(e,e.next)}function Ku(i,t){let e=t,n=-1/0,r;const s=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>n&&(n=d,r=e.x<e.next.x?e:e.next,d===s))return r}e=e.next}while(e!==t);if(!r)return null;const o=r,l=r.x,c=r.y;let h=1/0,u;e=r;do s>=e.x&&e.x>=l&&s!==e.x&&Fi(a<c?s:n,a,l,c,a<c?n:s,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(s-e.x),ms(e,i)&&(u<h||u===h&&(e.x>r.x||e.x===r.x&&$u(r,e)))&&(r=e,h=u)),e=e.next;while(e!==o);return r}function $u(i,t){return fe(i.prev,i,t.prev)<0&&fe(t.next,i,i.next)<0}function Ju(i,t,e,n){let r=i;do r.z===0&&(r.z=$a(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,ju(r)}function ju(i){let t,e,n,r,s,a,o,l,c=1;do{for(e=i,i=null,s=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(r=e,e=e.nextZ,o--):(r=n,n=n.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;e=n}s.nextZ=null,c*=2}while(a>1);return i}function $a(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Qu(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Fi(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function td(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ed(i,t)&&(ms(i,t)&&ms(t,i)&&nd(i,t)&&(fe(i.prev,i,t.prev)||fe(i,t.prev,t))||gr(i,t)&&fe(i.prev,i,i.next)>0&&fe(t.prev,t,t.next)>0)}function fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function gr(i,t){return i.x===t.x&&i.y===t.y}function Tc(i,t,e,n){const r=qs(fe(i,t,e)),s=qs(fe(i,t,n)),a=qs(fe(e,n,i)),o=qs(fe(e,n,t));return!!(r!==s&&a!==o||r===0&&Xs(i,e,t)||s===0&&Xs(i,n,t)||a===0&&Xs(e,i,n)||o===0&&Xs(e,t,n))}function Xs(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function qs(i){return i>0?1:i<0?-1:0}function ed(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Tc(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ms(i,t){return fe(i.prev,i,i.next)<0?fe(i,t,i.next)>=0&&fe(i,i.prev,t)>=0:fe(i,t,i.prev)<0||fe(i,i.next,t)<0}function nd(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ac(i,t){const e=new Ja(i.i,i.x,i.y),n=new Ja(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function sl(i,t,e,n){const r=new Ja(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function gs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ja(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function id(i,t,e,n){let r=0;for(let s=t,a=e-n;s<e;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}class ds{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return ds.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];rl(t),al(n,t);let a=t.length;e.forEach(rl);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,al(n,e[l]);const o=Gu.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function rl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function al(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class ki extends ke{constructor(t=new Zi([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new de(r,3)),this.setAttribute("uv",new de(s,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:sd;let M,y=!1,L,R,C,P;p&&(M=p.getSpacedPoints(h),y=!0,d=!1,L=p.computeFrenetFrames(h,!1),R=new I,C=new I,P=new I),d||(m=0,f=0,g=0,_=0);const x=o.extractPoints(c);let v=x.shape;const w=x.holes;if(!ds.isClockWise(v)){v=v.reverse();for(let X=0,z=w.length;X<z;X++){const A=w[X];ds.isClockWise(A)&&(w[X]=A.reverse())}}const D=ds.triangulateShape(v,w),N=v;for(let X=0,z=w.length;X<z;X++){const A=w[X];v=v.concat(A)}function G(X,z,A){return z||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(z,A)}const B=v.length,W=D.length;function H(X,z,A){let bt,it,ft;const rt=X.x-z.x,Pt=X.y-z.y,pt=A.x-X.x,T=A.y-X.y,b=rt*rt+Pt*Pt,V=rt*T-Pt*pt;if(Math.abs(V)>Number.EPSILON){const $=Math.sqrt(b),et=Math.sqrt(pt*pt+T*T),j=z.x-Pt/$,Rt=z.y+rt/$,gt=A.x-T/et,St=A.y+pt/et,Yt=((gt-j)*T-(St-Rt)*pt)/(rt*T-Pt*pt);bt=j+rt*Yt-X.x,it=Rt+Pt*Yt-X.y;const ct=bt*bt+it*it;if(ct<=2)return new tt(bt,it);ft=Math.sqrt(ct/2)}else{let $=!1;rt>Number.EPSILON?pt>Number.EPSILON&&($=!0):rt<-Number.EPSILON?pt<-Number.EPSILON&&($=!0):Math.sign(Pt)===Math.sign(T)&&($=!0),$?(bt=-Pt,it=rt,ft=Math.sqrt(b)):(bt=rt,it=Pt,ft=Math.sqrt(b/2))}return new tt(bt/ft,it/ft)}const J=[];for(let X=0,z=N.length,A=z-1,bt=X+1;X<z;X++,A++,bt++)A===z&&(A=0),bt===z&&(bt=0),J[X]=H(N[X],N[A],N[bt]);const Q=[];let ot,ut=J.concat();for(let X=0,z=w.length;X<z;X++){const A=w[X];ot=[];for(let bt=0,it=A.length,ft=it-1,rt=bt+1;bt<it;bt++,ft++,rt++)ft===it&&(ft=0),rt===it&&(rt=0),ot[bt]=H(A[bt],A[ft],A[rt]);Q.push(ot),ut=ut.concat(ot)}for(let X=0;X<m;X++){const z=X/m,A=f*Math.cos(z*Math.PI/2),bt=g*Math.sin(z*Math.PI/2)+_;for(let it=0,ft=N.length;it<ft;it++){const rt=G(N[it],J[it],bt);st(rt.x,rt.y,-A)}for(let it=0,ft=w.length;it<ft;it++){const rt=w[it];ot=Q[it];for(let Pt=0,pt=rt.length;Pt<pt;Pt++){const T=G(rt[Pt],ot[Pt],bt);st(T.x,T.y,-A)}}}const Lt=g+_;for(let X=0;X<B;X++){const z=d?G(v[X],ut[X],Lt):v[X];y?(C.copy(L.normals[0]).multiplyScalar(z.x),R.copy(L.binormals[0]).multiplyScalar(z.y),P.copy(M[0]).add(C).add(R),st(P.x,P.y,P.z)):st(z.x,z.y,0)}for(let X=1;X<=h;X++)for(let z=0;z<B;z++){const A=d?G(v[z],ut[z],Lt):v[z];y?(C.copy(L.normals[X]).multiplyScalar(A.x),R.copy(L.binormals[X]).multiplyScalar(A.y),P.copy(M[X]).add(C).add(R),st(P.x,P.y,P.z)):st(A.x,A.y,u/h*X)}for(let X=m-1;X>=0;X--){const z=X/m,A=f*Math.cos(z*Math.PI/2),bt=g*Math.sin(z*Math.PI/2)+_;for(let it=0,ft=N.length;it<ft;it++){const rt=G(N[it],J[it],bt);st(rt.x,rt.y,u+A)}for(let it=0,ft=w.length;it<ft;it++){const rt=w[it];ot=Q[it];for(let Pt=0,pt=rt.length;Pt<pt;Pt++){const T=G(rt[Pt],ot[Pt],bt);y?st(T.x,T.y+M[h-1].y,M[h-1].x+A):st(T.x,T.y,u+A)}}}Y(),at();function Y(){const X=r.length/3;if(d){let z=0,A=B*z;for(let bt=0;bt<W;bt++){const it=D[bt];dt(it[2]+A,it[1]+A,it[0]+A)}z=h+m*2,A=B*z;for(let bt=0;bt<W;bt++){const it=D[bt];dt(it[0]+A,it[1]+A,it[2]+A)}}else{for(let z=0;z<W;z++){const A=D[z];dt(A[2],A[1],A[0])}for(let z=0;z<W;z++){const A=D[z];dt(A[0]+B*h,A[1]+B*h,A[2]+B*h)}}n.addGroup(X,r.length/3-X,0)}function at(){const X=r.length/3;let z=0;ht(N,z),z+=N.length;for(let A=0,bt=w.length;A<bt;A++){const it=w[A];ht(it,z),z+=it.length}n.addGroup(X,r.length/3-X,1)}function ht(X,z){let A=X.length;for(;--A>=0;){const bt=A;let it=A-1;it<0&&(it=X.length-1);for(let ft=0,rt=h+m*2;ft<rt;ft++){const Pt=B*ft,pt=B*(ft+1),T=z+bt+Pt,b=z+it+Pt,V=z+it+pt,$=z+bt+pt;Dt(T,b,V,$)}}}function st(X,z,A){l.push(X),l.push(z),l.push(A)}function dt(X,z,A){yt(X),yt(z),yt(A);const bt=r.length/3,it=S.generateTopUV(n,r,bt-3,bt-2,bt-1);Gt(it[0]),Gt(it[1]),Gt(it[2])}function Dt(X,z,A,bt){yt(X),yt(z),yt(bt),yt(z),yt(A),yt(bt);const it=r.length/3,ft=S.generateSideWallUV(n,r,it-6,it-3,it-2,it-1);Gt(ft[0]),Gt(ft[1]),Gt(ft[3]),Gt(ft[1]),Gt(ft[2]),Gt(ft[3])}function yt(X){r.push(l[X*3+0]),r.push(l[X*3+1]),r.push(l[X*3+2])}function Gt(X){s.push(X.x),s.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return rd(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,a=t.shapes.length;s<a;s++){const o=e[t.shapes[s]];n.push(o)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Ka[r.type]().fromJSON(r)),new ki(n,t.options)}}const sd={generateTopUV:function(i,t,e,n,r){const s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[r*3],h=t[r*3+1];return[new tt(s,a),new tt(o,l),new tt(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[r*3],f=t[r*3+1],g=t[r*3+2],_=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new tt(a,1-l),new tt(c,1-u),new tt(d,1-g),new tt(_,1-p)]:[new tt(o,1-l),new tt(h,1-u),new tt(f,1-g),new tt(m,1-p)]}};function rd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Dn extends ke{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const S=p*d-a;for(let M=0;M<c;M++){const y=M*u-s;g.push(y,-S,0),_.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){const M=S+c*p,y=S+c*(p+1),L=S+1+c*(p+1),R=S+1+c*p;f.push(M,y,R),f.push(y,L,R)}this.setIndex(f),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dn(t.width,t.height,t.widthSegments,t.heightSegments)}}class dr extends ke{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new I,d=new I,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const S=[],M=p/n;let y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let L=0;L<=e;L++){const R=L/e;u.x=-t*Math.cos(r+R*s)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(r+R*s)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(R+y,1-M),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const M=h[p][S+1],y=h[p][S],L=h[p+1][S],R=h[p+1][S+1];(p!==0||a>0)&&f.push(M,y,R),(p!==n-1||l<Math.PI)&&f.push(y,L,R)}this.setIndex(f),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class wn extends ke{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const a=[],o=[],l=[],c=[],h=new I,u=new I,d=new I;for(let f=0;f<=n;f++)for(let g=0;g<=r;g++){const _=g/r*s,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/r),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=r;g++){const _=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,p=(r+1)*(f-1)+g,S=(r+1)*f+g;a.push(_,m,S),a.push(m,p,S)}this.setIndex(a),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ve extends di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ad extends Ve{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class ge extends di{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ct(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class od extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Oh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ld extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class go extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class cd extends go{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Kr=new ce,ol=new I,ll=new I;class wc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fo,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ol.setFromMatrixPosition(t.matrixWorld),e.position.copy(ol),ll.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ll),e.updateMatrixWorld(),Kr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const cl=new ce,rs=new I,$r=new I;class hd extends wc{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),rs.setFromMatrixPosition(t.matrixWorld),n.position.copy(rs),$r.copy(n.position),$r.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt($r),n.updateMatrixWorld(),r.makeTranslation(-rs.x,-rs.y,-rs.z),cl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cl)}}class Cc extends go{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new hd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class _o extends mc{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ud extends wc{constructor(){super(new _o(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hl extends go{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new ud}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class dd extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function ul(i,t,e,n){const r=fd(n);switch(e){case tc:return i*t;case nc:return i*t;case ic:return i*t*2;case sc:return i*t/r.components*r.byteLength;case ao:return i*t/r.components*r.byteLength;case rc:return i*t*2/r.components*r.byteLength;case oo:return i*t*2/r.components*r.byteLength;case ec:return i*t*3/r.components*r.byteLength;case en:return i*t*4/r.components*r.byteLength;case lo:return i*t*4/r.components*r.byteLength;case js:case Qs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tr:case er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ya:case ba:return Math.max(i,16)*Math.max(t,8)/4;case Ma:case Sa:return Math.max(i,8)*Math.max(t,8)/2;case Ea:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Da:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case za:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ka:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case nr:case Ga:case Ha:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ac:case Va:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wa:case Xa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fd(i){switch(i){case gn:case Jl:return{byteLength:1,components:1};case fs:case jl:case _s:return{byteLength:2,components:1};case so:case ro:return{byteLength:2,components:4};case hi:case io:case Pn:return{byteLength:4,components:1};case Ql:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:no}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=no);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rc(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function pd(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var md=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gd=`#ifdef USE_ALPHAHASH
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
#endif`,_d=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Md=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yd=`#ifdef USE_AOMAP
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
#endif`,Sd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bd=`#ifdef USE_BATCHING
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
#endif`,Ed=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Td=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ad=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cd=`#ifdef USE_IRIDESCENCE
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
#endif`,Rd=`#ifdef USE_BUMPMAP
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
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bd=`#define PI 3.141592653589793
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
} // validated`,zd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kd=`vec3 transformedNormal = objectNormal;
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
#endif`,Gd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xd="gl_FragColor = linearToOutputTexel( gl_FragColor );",qd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kd=`#ifdef USE_ENVMAP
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
#endif`,$d=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ef=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nf=`#ifdef USE_GRADIENTMAP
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
}`,sf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,of=`uniform bool receiveShadow;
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
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ff=`PhysicalMaterial material;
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
#endif`,pf=`struct PhysicalMaterial {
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
}`,mf=`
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
#endif`,gf=`#if defined( RE_IndirectDiffuse )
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
#endif`,_f=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ef=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tf=`#if defined( USE_POINTS_UV )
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
#endif`,Af=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lf=`#ifdef USE_MORPHTARGETS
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
#endif`,Df=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,If=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Uf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Of=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bf=`#ifdef USE_NORMALMAP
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
#endif`,zf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$f=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tp=`float getShadowMask() {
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
}`,ep=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,np=`#ifdef USE_SKINNING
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
#endif`,ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sp=`#ifdef USE_SKINNING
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
#endif`,rp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ap=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,op=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cp=`#ifdef USE_TRANSMISSION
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
#endif`,hp=`#ifdef USE_TRANSMISSION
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gp=`uniform sampler2D t2D;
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`#include <common>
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
}`,Sp=`#if DEPTH_PACKING == 3200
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
}`,bp=`#define DISTANCE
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
}`,Ep=`#define DISTANCE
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ap=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`uniform float scale;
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Rp=`#include <common>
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Lp=`#define LAMBERT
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
}`,Dp=`#define LAMBERT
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
}`,Ip=`#define MATCAP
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
}`,Up=`#define MATCAP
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
}`,Fp=`#define NORMAL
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
}`,Np=`#define NORMAL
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
}`,Op=`#define PHONG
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
}`,Bp=`#define PHONG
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
}`,zp=`#define STANDARD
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
}`,kp=`#define STANDARD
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
}`,Gp=`#define TOON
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
}`,Hp=`#define TOON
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
}`,Vp=`uniform float size;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,qp=`uniform vec3 color;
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
}`,Yp=`uniform float rotation;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:md,alphahash_pars_fragment:gd,alphamap_fragment:_d,alphamap_pars_fragment:xd,alphatest_fragment:vd,alphatest_pars_fragment:Md,aomap_fragment:yd,aomap_pars_fragment:Sd,batching_pars_vertex:bd,batching_vertex:Ed,begin_vertex:Td,beginnormal_vertex:Ad,bsdfs:wd,iridescence_fragment:Cd,bumpmap_pars_fragment:Rd,clipping_planes_fragment:Pd,clipping_planes_pars_fragment:Ld,clipping_planes_pars_vertex:Dd,clipping_planes_vertex:Id,color_fragment:Ud,color_pars_fragment:Fd,color_pars_vertex:Nd,color_vertex:Od,common:Bd,cube_uv_reflection_fragment:zd,defaultnormal_vertex:kd,displacementmap_pars_vertex:Gd,displacementmap_vertex:Hd,emissivemap_fragment:Vd,emissivemap_pars_fragment:Wd,colorspace_fragment:Xd,colorspace_pars_fragment:qd,envmap_fragment:Yd,envmap_common_pars_fragment:Zd,envmap_pars_fragment:Kd,envmap_pars_vertex:$d,envmap_physical_pars_fragment:lf,envmap_vertex:Jd,fog_vertex:jd,fog_pars_vertex:Qd,fog_fragment:tf,fog_pars_fragment:ef,gradientmap_pars_fragment:nf,lightmap_pars_fragment:sf,lights_lambert_fragment:rf,lights_lambert_pars_fragment:af,lights_pars_begin:of,lights_toon_fragment:cf,lights_toon_pars_fragment:hf,lights_phong_fragment:uf,lights_phong_pars_fragment:df,lights_physical_fragment:ff,lights_physical_pars_fragment:pf,lights_fragment_begin:mf,lights_fragment_maps:gf,lights_fragment_end:_f,logdepthbuf_fragment:xf,logdepthbuf_pars_fragment:vf,logdepthbuf_pars_vertex:Mf,logdepthbuf_vertex:yf,map_fragment:Sf,map_pars_fragment:bf,map_particle_fragment:Ef,map_particle_pars_fragment:Tf,metalnessmap_fragment:Af,metalnessmap_pars_fragment:wf,morphinstance_vertex:Cf,morphcolor_vertex:Rf,morphnormal_vertex:Pf,morphtarget_pars_vertex:Lf,morphtarget_vertex:Df,normal_fragment_begin:If,normal_fragment_maps:Uf,normal_pars_fragment:Ff,normal_pars_vertex:Nf,normal_vertex:Of,normalmap_pars_fragment:Bf,clearcoat_normal_fragment_begin:zf,clearcoat_normal_fragment_maps:kf,clearcoat_pars_fragment:Gf,iridescence_pars_fragment:Hf,opaque_fragment:Vf,packing:Wf,premultiplied_alpha_fragment:Xf,project_vertex:qf,dithering_fragment:Yf,dithering_pars_fragment:Zf,roughnessmap_fragment:Kf,roughnessmap_pars_fragment:$f,shadowmap_pars_fragment:Jf,shadowmap_pars_vertex:jf,shadowmap_vertex:Qf,shadowmask_pars_fragment:tp,skinbase_vertex:ep,skinning_pars_vertex:np,skinning_vertex:ip,skinnormal_vertex:sp,specularmap_fragment:rp,specularmap_pars_fragment:ap,tonemapping_fragment:op,tonemapping_pars_fragment:lp,transmission_fragment:cp,transmission_pars_fragment:hp,uv_pars_fragment:up,uv_pars_vertex:dp,uv_vertex:fp,worldpos_vertex:pp,background_vert:mp,background_frag:gp,backgroundCube_vert:_p,backgroundCube_frag:xp,cube_vert:vp,cube_frag:Mp,depth_vert:yp,depth_frag:Sp,distanceRGBA_vert:bp,distanceRGBA_frag:Ep,equirect_vert:Tp,equirect_frag:Ap,linedashed_vert:wp,linedashed_frag:Cp,meshbasic_vert:Rp,meshbasic_frag:Pp,meshlambert_vert:Lp,meshlambert_frag:Dp,meshmatcap_vert:Ip,meshmatcap_frag:Up,meshnormal_vert:Fp,meshnormal_frag:Np,meshphong_vert:Op,meshphong_frag:Bp,meshphysical_vert:zp,meshphysical_frag:kp,meshtoon_vert:Gp,meshtoon_frag:Hp,points_vert:Vp,points_frag:Wp,shadow_vert:Xp,shadow_frag:qp,sprite_vert:Yp,sprite_frag:Zp},mt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},dn={basic:{uniforms:Oe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Oe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Oe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Oe([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Oe([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Oe([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Oe([mt.points,mt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Oe([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Oe([mt.common,mt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Oe([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Oe([mt.sprite,mt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Oe([mt.common,mt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Oe([mt.lights,mt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};dn.physical={uniforms:Oe([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const Ys={r:0,b:0,g:0},ei=new _n,Kp=new ce;function $p(i,t,e,n,r,s,a){const o=new Ct(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function _(M){let y=!1;const L=g(M);L===null?p(o,l):L&&L.isColor&&(p(L,1),y=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,y){const L=g(y);L&&(L.isCubeTexture||L.mapping===mr)?(h===void 0&&(h=new kt(new Fn(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Yi(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:Pe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),ei.copy(y.backgroundRotation),ei.x*=-1,ei.y*=-1,ei.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Kp.makeRotationFromEuler(ei)),h.material.toneMapped=jt.getTransfer(L.colorSpace)!==se,(u!==L||d!==L.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=L,d=L.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new kt(new Dn(2,2),new On({name:"BackgroundMaterial",uniforms:Yi(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=jt.getTransfer(L.colorSpace)!==se,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||d!==L.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=L,d=L.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(Ys,pc(i)),n.buffers.color.setClear(Ys.r,Ys.g,Ys.b,y,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:_,addToRenderList:m,dispose:S}}function Jp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,a=!1;function o(v,w,U,D,N){let G=!1;const B=u(D,U,w);s!==B&&(s=B,c(s.object)),G=f(v,D,U,N),G&&g(v,D,U,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,y(v,w,U,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,w,U){const D=U.wireframe===!0;let N=n[v.id];N===void 0&&(N={},n[v.id]=N);let G=N[w.id];G===void 0&&(G={},N[w.id]=G);let B=G[D];return B===void 0&&(B=d(l()),G[D]=B),B}function d(v){const w=[],U=[],D=[];for(let N=0;N<e;N++)w[N]=0,U[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:U,attributeDivisors:D,object:v,attributes:{},index:null}}function f(v,w,U,D){const N=s.attributes,G=w.attributes;let B=0;const W=U.getAttributes();for(const H in W)if(W[H].location>=0){const Q=N[H];let ot=G[H];if(ot===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(ot=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(ot=v.instanceColor)),Q===void 0||Q.attribute!==ot||ot&&Q.data!==ot.data)return!0;B++}return s.attributesNum!==B||s.index!==D}function g(v,w,U,D){const N={},G=w.attributes;let B=0;const W=U.getAttributes();for(const H in W)if(W[H].location>=0){let Q=G[H];Q===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(Q=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(Q=v.instanceColor));const ot={};ot.attribute=Q,Q&&Q.data&&(ot.data=Q.data),N[H]=ot,B++}s.attributes=N,s.attributesNum=B,s.index=D}function _(){const v=s.newAttributes;for(let w=0,U=v.length;w<U;w++)v[w]=0}function m(v){p(v,0)}function p(v,w){const U=s.newAttributes,D=s.enabledAttributes,N=s.attributeDivisors;U[v]=1,D[v]===0&&(i.enableVertexAttribArray(v),D[v]=1),N[v]!==w&&(i.vertexAttribDivisor(v,w),N[v]=w)}function S(){const v=s.newAttributes,w=s.enabledAttributes;for(let U=0,D=w.length;U<D;U++)w[U]!==v[U]&&(i.disableVertexAttribArray(U),w[U]=0)}function M(v,w,U,D,N,G,B){B===!0?i.vertexAttribIPointer(v,w,U,N,G):i.vertexAttribPointer(v,w,U,D,N,G)}function y(v,w,U,D){_();const N=D.attributes,G=U.getAttributes(),B=w.defaultAttributeValues;for(const W in G){const H=G[W];if(H.location>=0){let J=N[W];if(J===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(J=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(J=v.instanceColor)),J!==void 0){const Q=J.normalized,ot=J.itemSize,ut=t.get(J);if(ut===void 0)continue;const Lt=ut.buffer,Y=ut.type,at=ut.bytesPerElement,ht=Y===i.INT||Y===i.UNSIGNED_INT||J.gpuType===io;if(J.isInterleavedBufferAttribute){const st=J.data,dt=st.stride,Dt=J.offset;if(st.isInstancedInterleavedBuffer){for(let yt=0;yt<H.locationSize;yt++)p(H.location+yt,st.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let yt=0;yt<H.locationSize;yt++)m(H.location+yt);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let yt=0;yt<H.locationSize;yt++)M(H.location+yt,ot/H.locationSize,Y,Q,dt*at,(Dt+ot/H.locationSize*yt)*at,ht)}else{if(J.isInstancedBufferAttribute){for(let st=0;st<H.locationSize;st++)p(H.location+st,J.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let st=0;st<H.locationSize;st++)m(H.location+st);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let st=0;st<H.locationSize;st++)M(H.location+st,ot/H.locationSize,Y,Q,ot*at,ot/H.locationSize*st*at,ht)}}else if(B!==void 0){const Q=B[W];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(H.location,Q);break;case 3:i.vertexAttrib3fv(H.location,Q);break;case 4:i.vertexAttrib4fv(H.location,Q);break;default:i.vertexAttrib1fv(H.location,Q)}}}}S()}function L(){P();for(const v in n){const w=n[v];for(const U in w){const D=w[U];for(const N in D)h(D[N].object),delete D[N];delete w[U]}delete n[v]}}function R(v){if(n[v.id]===void 0)return;const w=n[v.id];for(const U in w){const D=w[U];for(const N in D)h(D[N].object),delete D[N];delete w[U]}delete n[v.id]}function C(v){for(const w in n){const U=n[w];if(U[v.id]===void 0)continue;const D=U[v.id];for(const N in D)h(D[N].object),delete D[N];delete U[v.id]}}function P(){x(),a=!0,s!==r&&(s=r,c(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:x,dispose:L,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function jp(i,t,e){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Qp(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==en&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const P=C===_s&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==gn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Pn&&!P)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:L,maxSamples:R}}function tm(i){const t=this;let e=null,n=0,r=!1,s=!1;const a=new ri,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||r;return r=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{const S=s?0:n,M=S*4;let y=p.clippingState||null;l.value=y,y=h(g,d,M,f);for(let L=0;L!==M;++L)y[L]=e[L];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=f;M!==_;++M,y+=4)a.copy(u[M]).applyMatrix4(S,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function em(i){let t=new WeakMap;function e(a,o){return o===_a?a.mapping=Hi:o===xa&&(a.mapping=Vi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===_a||o===xa)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new yu(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",r),e(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Ni=4,dl=[.125,.215,.35,.446,.526,.582],li=20,Jr=new _o,fl=new Ct;let jr=null,Qr=0,ta=0,ea=!1;const ai=(1+Math.sqrt(5))/2,Li=1/ai,pl=[new I(-ai,Li,0),new I(ai,Li,0),new I(-Li,0,ai),new I(Li,0,ai),new I(0,ai,-Li),new I(0,ai,Li),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],nm=new I;class ja{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:a=256,position:o=nm}=s;jr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel(),ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_l(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jr,Qr,ta),this._renderer.xr.enabled=ea,t.scissorTest=!1,Zs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hi||t.mapping===Vi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel(),ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:We,minFilter:We,generateMipmaps:!1,type:_s,format:en,colorSpace:qi,depthBuffer:!1},r=ml(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ml(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=im(s)),this._blurMaterial=sm(s,t,e)}return r}_compileMaterial(t){const e=new kt(this._lodPlanes[0],t);this._renderer.compile(e,Jr)}_sceneToCubeUV(t,e,n,r,s){const l=new Ze(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(fl),u.toneMapping=mn,u.autoClear=!1;const g=new hn({name:"PMREM.Background",side:Pe,depthWrite:!1,depthTest:!1}),_=new kt(new Fn,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(fl),m=!0);for(let S=0;S<6;S++){const M=S%3;M===0?(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[S],s.y,s.z)):M===1?(l.up.set(0,0,c[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[S],s.z)):(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[S]));const y=this._cubeSize;Zs(r,M*y,S>2?y:0,y,y),u.setRenderTarget(r),m&&u.render(_,l),u.render(t,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===Hi||t.mapping===Vi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=_l()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gl());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new kt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Zs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Jr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=pl[(r-s-1)%pl.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new kt(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*li-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):li;m>li&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${li}`);const p=[];let S=0;for(let C=0;C<li;++C){const P=C/_,x=Math.exp(-P*P/2);p.push(x),C===0?S+=x:C<m&&(S+=2*x)}for(let C=0;C<p.length;C++)p[C]=p[C]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const y=this._sizeLods[r],L=3*y*(r>M-Ni?r-M+Ni:0),R=4*(this._cubeSize-y);Zs(e,L,R,3*y,2*y),l.setRenderTarget(e),l.render(u,Jr)}}function im(i){const t=[],e=[],n=[];let r=i;const s=i-Ni+1+dl.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let l=1/o;a>i-Ni?l=dl[a-i+Ni-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*f),M=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let R=0;R<f;R++){const C=R%3*2/3-1,P=R>2?0:-1,x=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];S.set(x,_*g*R),M.set(d,m*g*R);const v=[R,R,R,R,R,R];y.set(v,p*g*R)}const L=new ke;L.setAttribute("position",new ze(S,_)),L.setAttribute("uv",new ze(M,m)),L.setAttribute("faceIndex",new ze(y,p)),t.push(L),r>Ni&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ml(i,t,e){const n=new Zn(i,t,e);return n.texture.mapping=mr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zs(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function sm(i,t,e){const n=new Float32Array(li),r=new I(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:xo(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function gl(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xo(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function _l(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function xo(){return`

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
	`}function rm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===_a||l===xa,h=l===Hi||l===Vi;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new ja(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&r(f)?(e===null&&(e=new ja(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function am(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&si("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function om(i,t,e,n){const r={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const S=f.array;_=f.version;for(let M=0,y=S.length;M<y;M+=3){const L=S[M+0],R=S[M+1],C=S[M+2];d.push(L,R,R,C,C,L)}}else if(g!==void 0){const S=g.array;_=g.version;for(let M=0,y=S.length/3-1;M<y;M+=3){const L=M+0,R=M+1,C=M+2;d.push(L,R,R,C,C,L)}}else return;const m=new(lc(d)?fc:dc)(d,1);m.version=_;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function lm(i,t,e){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,s,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*_[S];e.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function hm(i,t,e){const n=new WeakMap,r=new ae;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let v=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",v)};var f=v;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let L=o.attributes.position.count*y,R=1;L>t.maxTextureSize&&(R=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const C=new Float32Array(L*R*4*u),P=new cc(C,L,R,u);P.type=Pn,P.needsUpdate=!0;const x=y*4;for(let w=0;w<u;w++){const U=p[w],D=S[w],N=M[w],G=L*R*4*w;for(let B=0;B<U.count;B++){const W=B*x;g===!0&&(r.fromBufferAttribute(U,B),C[G+W+0]=r.x,C[G+W+1]=r.y,C[G+W+2]=r.z,C[G+W+3]=0),_===!0&&(r.fromBufferAttribute(D,B),C[G+W+4]=r.x,C[G+W+5]=r.y,C[G+W+6]=r.z,C[G+W+7]=0),m===!0&&(r.fromBufferAttribute(N,B),C[G+W+8]=r.x,C[G+W+9]=r.y,C[G+W+10]=r.z,C[G+W+11]=N.itemSize===4?r.w:1)}}d={count:u,texture:P,size:new tt(L,R)},n.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function um(i,t,e,n){let r=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const Pc=new Ue,xl=new vc(1,1),Lc=new cc,Dc=new iu,Ic=new gc,vl=[],Ml=[],yl=new Float32Array(16),Sl=new Float32Array(9),bl=new Float32Array(4);function $i(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=vl[r];if(s===void 0&&(s=new Float32Array(r),vl[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Se(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _r(i,t){let e=Ml[t];e===void 0&&(e=new Int32Array(t),Ml[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2fv(this.addr,t),be(e,t)}}function pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;i.uniform3fv(this.addr,t),be(e,t)}}function mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4fv(this.addr,t),be(e,t)}}function gm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Se(e,n))return;bl.set(n),i.uniformMatrix2fv(this.addr,!1,bl),be(e,n)}}function _m(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Se(e,n))return;Sl.set(n),i.uniformMatrix3fv(this.addr,!1,Sl),be(e,n)}}function xm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Se(e,n))return;yl.set(n),i.uniformMatrix4fv(this.addr,!1,yl),be(e,n)}}function vm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2iv(this.addr,t),be(e,t)}}function ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3iv(this.addr,t),be(e,t)}}function Sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4iv(this.addr,t),be(e,t)}}function bm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2uiv(this.addr,t),be(e,t)}}function Tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3uiv(this.addr,t),be(e,t)}}function Am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4uiv(this.addr,t),be(e,t)}}function wm(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(xl.compareFunction=oc,s=xl):s=Pc,e.setTexture2D(t||s,r)}function Cm(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Dc,r)}function Rm(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Ic,r)}function Pm(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Lc,r)}function Lm(i){switch(i){case 5126:return dm;case 35664:return fm;case 35665:return pm;case 35666:return mm;case 35674:return gm;case 35675:return _m;case 35676:return xm;case 5124:case 35670:return vm;case 35667:case 35671:return Mm;case 35668:case 35672:return ym;case 35669:case 35673:return Sm;case 5125:return bm;case 36294:return Em;case 36295:return Tm;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return Rm;case 36289:case 36303:case 36311:case 36292:return Pm}}function Dm(i,t){i.uniform1fv(this.addr,t)}function Im(i,t){const e=$i(t,this.size,2);i.uniform2fv(this.addr,e)}function Um(i,t){const e=$i(t,this.size,3);i.uniform3fv(this.addr,e)}function Fm(i,t){const e=$i(t,this.size,4);i.uniform4fv(this.addr,e)}function Nm(i,t){const e=$i(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Om(i,t){const e=$i(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bm(i,t){const e=$i(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zm(i,t){i.uniform1iv(this.addr,t)}function km(i,t){i.uniform2iv(this.addr,t)}function Gm(i,t){i.uniform3iv(this.addr,t)}function Hm(i,t){i.uniform4iv(this.addr,t)}function Vm(i,t){i.uniform1uiv(this.addr,t)}function Wm(i,t){i.uniform2uiv(this.addr,t)}function Xm(i,t){i.uniform3uiv(this.addr,t)}function qm(i,t){i.uniform4uiv(this.addr,t)}function Ym(i,t,e){const n=this.cache,r=t.length,s=_r(e,r);Se(n,s)||(i.uniform1iv(this.addr,s),be(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||Pc,s[a])}function Zm(i,t,e){const n=this.cache,r=t.length,s=_r(e,r);Se(n,s)||(i.uniform1iv(this.addr,s),be(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Dc,s[a])}function Km(i,t,e){const n=this.cache,r=t.length,s=_r(e,r);Se(n,s)||(i.uniform1iv(this.addr,s),be(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Ic,s[a])}function $m(i,t,e){const n=this.cache,r=t.length,s=_r(e,r);Se(n,s)||(i.uniform1iv(this.addr,s),be(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Lc,s[a])}function Jm(i){switch(i){case 5126:return Dm;case 35664:return Im;case 35665:return Um;case 35666:return Fm;case 35674:return Nm;case 35675:return Om;case 35676:return Bm;case 5124:case 35670:return zm;case 35667:case 35671:return km;case 35668:case 35672:return Gm;case 35669:case 35673:return Hm;case 5125:return Vm;case 36294:return Wm;case 36295:return Xm;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return $m}}class jm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lm(e.type)}}class Qm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jm(e.type)}}class t0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],n)}}}const na=/(\w+)(\])?(\[|\.)?/g;function El(i,t){i.seq.push(t),i.map[t.id]=t}function e0(i,t,e){const n=i.name,r=n.length;for(na.lastIndex=0;;){const s=na.exec(n),a=na.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){El(e,c===void 0?new jm(o,i,t):new Qm(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new t0(o),El(e,u)),e=u}}}class ir{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);e0(s,a,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&n.push(a)}return n}}function Tl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const n0=37297;let i0=0;function s0(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Al=new Vt;function r0(i){jt._getMatrix(Al,jt.workingColorSpace,i);const t=`mat3( ${Al.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case or:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+s0(i.getShaderSource(t),a)}else return r}function a0(i,t){const e=r0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function o0(i,t){let e;switch(t){case Ph:e="Linear";break;case Lh:e="Reinhard";break;case Dh:e="Cineon";break;case ga:e="ACESFilmic";break;case Uh:e="AgX";break;case Fh:e="Neutral";break;case Ih:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ks=new I;function l0(){jt.getLuminanceCoefficients(Ks);const i=Ks.x.toFixed(4),t=Ks.y.toFixed(4),e=Ks.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(as).join(`
`)}function h0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function u0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function as(i){return i!==""}function Cl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const d0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(i){return i.replace(d0,p0)}const f0=new Map;function p0(i,t){let e=Xt[t];if(e===void 0){const n=f0.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qa(e)}const m0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pl(i){return i.replace(m0,g0)}function g0(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ll(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function _0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Tn&&(t="SHADOWMAP_TYPE_VSM"),t}function x0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hi:case Vi:t="ENVMAP_TYPE_CUBE";break;case mr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function v0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Vi:t="ENVMAP_MODE_REFRACTION";break}return t}function M0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Kl:t="ENVMAP_BLENDING_MULTIPLY";break;case Ch:t="ENVMAP_BLENDING_MIX";break;case Rh:t="ENVMAP_BLENDING_ADD";break}return t}function y0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function S0(i,t,e,n){const r=i.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=_0(e),c=x0(e),h=v0(e),u=M0(e),d=y0(e),f=c0(e),g=h0(s),_=r.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(as).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(as).join(`
`),p.length>0&&(p+=`
`)):(m=[Ll(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(as).join(`
`),p=[Ll(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mn?"#define TONE_MAPPING":"",e.toneMapping!==mn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==mn?o0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,a0("linearToOutputTexel",e.outputColorSpace),l0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(as).join(`
`)),a=Qa(a),a=Cl(a,e),a=Rl(a,e),o=Qa(o),o=Cl(o,e),o=Rl(o,e),a=Pl(a),o=Pl(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Oo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=S+m+a,y=S+p+o,L=Tl(r,r.VERTEX_SHADER,M),R=Tl(r,r.FRAGMENT_SHADER,y);r.attachShader(_,L),r.attachShader(_,R),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function C(w){if(i.debug.checkShaderErrors){const U=r.getProgramInfoLog(_).trim(),D=r.getShaderInfoLog(L).trim(),N=r.getShaderInfoLog(R).trim();let G=!0,B=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,L,R);else{const W=wl(r,L,"vertex"),H=wl(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+W+`
`+H)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(D===""||N==="")&&(B=!1);B&&(w.diagnostics={runnable:G,programLog:U,vertexShader:{log:D,prefix:m},fragmentShader:{log:N,prefix:p}})}r.deleteShader(L),r.deleteShader(R),P=new ir(r,_),x=u0(r,_)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let x;this.getAttributes=function(){return x===void 0&&C(this),x};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(_,n0)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=R,this}let b0=0;class E0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new T0(t),e.set(t,n)),n}}class T0{constructor(t){this.id=b0++,this.code=t,this.usedTimes=0}}function A0(i,t,e,n,r,s,a){const o=new hc,l=new E0,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,v,w,U,D){const N=U.fog,G=D.geometry,B=x.isMeshStandardMaterial?U.environment:null,W=(x.isMeshStandardMaterial?e:t).get(x.envMap||B),H=W&&W.mapping===mr?W.image.height:null,J=g[x.type];x.precision!==null&&(f=r.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));const Q=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ot=Q!==void 0?Q.length:0;let ut=0;G.morphAttributes.position!==void 0&&(ut=1),G.morphAttributes.normal!==void 0&&(ut=2),G.morphAttributes.color!==void 0&&(ut=3);let Lt,Y,at,ht;if(J){const ne=dn[J];Lt=ne.vertexShader,Y=ne.fragmentShader}else Lt=x.vertexShader,Y=x.fragmentShader,l.update(x),at=l.getVertexShaderID(x),ht=l.getFragmentShaderID(x);const st=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Dt=D.isInstancedMesh===!0,yt=D.isBatchedMesh===!0,Gt=!!x.map,X=!!x.matcap,z=!!W,A=!!x.aoMap,bt=!!x.lightMap,it=!!x.bumpMap,ft=!!x.normalMap,rt=!!x.displacementMap,Pt=!!x.emissiveMap,pt=!!x.metalnessMap,T=!!x.roughnessMap,b=x.anisotropy>0,V=x.clearcoat>0,$=x.dispersion>0,et=x.iridescence>0,j=x.sheen>0,Rt=x.transmission>0,gt=b&&!!x.anisotropyMap,St=V&&!!x.clearcoatMap,Yt=V&&!!x.clearcoatNormalMap,ct=V&&!!x.clearcoatRoughnessMap,Tt=et&&!!x.iridescenceMap,Nt=et&&!!x.iridescenceThicknessMap,Ot=j&&!!x.sheenColorMap,At=j&&!!x.sheenRoughnessMap,Zt=!!x.specularMap,Wt=!!x.specularColorMap,oe=!!x.specularIntensityMap,F=Rt&&!!x.transmissionMap,_t=Rt&&!!x.thicknessMap,K=!!x.gradientMap,nt=!!x.alphaMap,Mt=x.alphaTest>0,vt=!!x.alphaHash,Ht=!!x.extensions;let pe=mn;x.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(pe=i.toneMapping);const Le={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:Lt,fragmentShader:Y,defines:x.defines,customVertexShaderID:at,customFragmentShaderID:ht,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:yt,batchingColor:yt&&D._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&D.instanceColor!==null,instancingMorph:Dt&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:qi,alphaToCoverage:!!x.alphaToCoverage,map:Gt,matcap:X,envMap:z,envMapMode:z&&W.mapping,envMapCubeUVHeight:H,aoMap:A,lightMap:bt,bumpMap:it,normalMap:ft,displacementMap:d&&rt,emissiveMap:Pt,normalMapObjectSpace:ft&&x.normalMapType===zh,normalMapTangentSpace:ft&&x.normalMapType===co,metalnessMap:pt,roughnessMap:T,anisotropy:b,anisotropyMap:gt,clearcoat:V,clearcoatMap:St,clearcoatNormalMap:Yt,clearcoatRoughnessMap:ct,dispersion:$,iridescence:et,iridescenceMap:Tt,iridescenceThicknessMap:Nt,sheen:j,sheenColorMap:Ot,sheenRoughnessMap:At,specularMap:Zt,specularColorMap:Wt,specularIntensityMap:oe,transmission:Rt,transmissionMap:F,thicknessMap:_t,gradientMap:K,opaque:x.transparent===!1&&x.blending===Oi&&x.alphaToCoverage===!1,alphaMap:nt,alphaTest:Mt,alphaHash:vt,combine:x.combine,mapUv:Gt&&_(x.map.channel),aoMapUv:A&&_(x.aoMap.channel),lightMapUv:bt&&_(x.lightMap.channel),bumpMapUv:it&&_(x.bumpMap.channel),normalMapUv:ft&&_(x.normalMap.channel),displacementMapUv:rt&&_(x.displacementMap.channel),emissiveMapUv:Pt&&_(x.emissiveMap.channel),metalnessMapUv:pt&&_(x.metalnessMap.channel),roughnessMapUv:T&&_(x.roughnessMap.channel),anisotropyMapUv:gt&&_(x.anisotropyMap.channel),clearcoatMapUv:St&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:At&&_(x.sheenRoughnessMap.channel),specularMapUv:Zt&&_(x.specularMap.channel),specularColorMapUv:Wt&&_(x.specularColorMap.channel),specularIntensityMapUv:oe&&_(x.specularIntensityMap.channel),transmissionMapUv:F&&_(x.transmissionMap.channel),thicknessMapUv:_t&&_(x.thicknessMap.channel),alphaMapUv:nt&&_(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ft||b),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(Gt||nt),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:dt,skinning:D.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:ut,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:Gt&&x.map.isVideoTexture===!0&&jt.getTransfer(x.map.colorSpace)===se,decodeVideoTextureEmissive:Pt&&x.emissiveMap.isVideoTexture===!0&&jt.getTransfer(x.emissiveMap.colorSpace)===se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===fn,flipSided:x.side===Pe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ht&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&x.extensions.multiDraw===!0||yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function p(x){const v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(const w in x.defines)v.push(w),v.push(x.defines[w]);return x.isRawShaderMaterial===!1&&(S(v,x),M(v,x),v.push(i.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function S(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function M(x,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),x.push(o.mask)}function y(x){const v=g[x.type];let w;if(v){const U=dn[v];w=_u.clone(U.uniforms)}else w=x.uniforms;return w}function L(x,v){let w;for(let U=0,D=h.length;U<D;U++){const N=h[U];if(N.cacheKey===v){w=N,++w.usedTimes;break}}return w===void 0&&(w=new S0(i,v,x,s),h.push(w)),w}function R(x){if(--x.usedTimes===0){const v=h.indexOf(x);h[v]=h[h.length-1],h.pop(),x.destroy()}}function C(x){l.remove(x)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:L,releaseProgram:R,releaseShaderCache:C,programs:h,dispose:P}}function w0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function C0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Dl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Il(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(u,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):e.push(p)}function l(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||C0),n.length>1&&n.sort(d||Dl),r.length>1&&r.sort(d||Dl)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function R0(){let i=new WeakMap;function t(n,r){const s=i.get(n);let a;return s===void 0?(a=new Il,i.set(n,[a])):r>=s.length?(a=new Il,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function P0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Ct};break;case"SpotLight":e={position:new I,direction:new I,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function L0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let D0=0;function I0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function U0(i){const t=new P0,e=L0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const r=new I,s=new ce,a=new ce;function o(c){let h=0,u=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,S=0,M=0,y=0,L=0,R=0,C=0;c.sort(I0);for(let x=0,v=c.length;x<v;x++){const w=c[x],U=w.color,D=w.intensity,N=w.distance,G=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=U.r*D,u+=U.g*D,d+=U.b*D;else if(w.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(w.sh.coefficients[B],D);C++}else if(w.isDirectionalLight){const B=t.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const W=w.shadow,H=e.get(w);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=w.shadow.matrix,S++}n.directional[f]=B,f++}else if(w.isSpotLight){const B=t.get(w);B.position.setFromMatrixPosition(w.matrixWorld),B.color.copy(U).multiplyScalar(D),B.distance=N,B.coneCos=Math.cos(w.angle),B.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),B.decay=w.decay,n.spot[_]=B;const W=w.shadow;if(w.map&&(n.spotLightMap[L]=w.map,L++,W.updateMatrices(w),w.castShadow&&R++),n.spotLightMatrix[_]=W.matrix,w.castShadow){const H=e.get(w);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=G,y++}_++}else if(w.isRectAreaLight){const B=t.get(w);B.color.copy(U).multiplyScalar(D),B.halfWidth.set(w.width*.5,0,0),B.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=B,m++}else if(w.isPointLight){const B=t.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),B.distance=w.distance,B.decay=w.decay,w.castShadow){const W=w.shadow,H=e.get(w);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,H.shadowCameraNear=W.camera.near,H.shadowCameraFar=W.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=w.shadow.matrix,M++}n.point[g]=B,g++}else if(w.isHemisphereLight){const B=t.get(w);B.skyColor.copy(w.color).multiplyScalar(D),B.groundColor.copy(w.groundColor).multiplyScalar(D),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==S||P.numPointShadows!==M||P.numSpotShadows!==y||P.numSpotMaps!==L||P.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+L-R,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=S,P.numPointShadows=M,P.numSpotShadows=y,P.numSpotMaps=L,P.numLightProbes=C,n.version=D0++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const M=c[p];if(M.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(M.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Ul(i){const t=new U0(i),e=[],n=[];function r(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function F0(i){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new Ul(i),t.set(r,[o])):s>=a.length?(o=new Ul(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const N0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O0=`uniform sampler2D shadow_pass;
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
}`;function B0(i,t,e){let n=new fo;const r=new tt,s=new tt,a=new ae,o=new od({depthPacking:Bh}),l=new ld,c={},h=e.maxTextureSize,u={[Nn]:Pe,[Pe]:Nn,[fn]:fn},d=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:N0,fragmentShader:O0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ke;g.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new kt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yl;let p=this.type;this.render=function(R,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const x=i.getRenderTarget(),v=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Yn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const D=p!==Tn&&this.type===Tn,N=p===Tn&&this.type!==Tn;for(let G=0,B=R.length;G<B;G++){const W=R[G],H=W.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const J=H.getFrameExtents();if(r.multiply(J),s.copy(H.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/J.x),r.x=s.x*J.x,H.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/J.y),r.y=s.y*J.y,H.mapSize.y=s.y)),H.map===null||D===!0||N===!0){const ot=this.type!==Tn?{minFilter:$t,magFilter:$t}:{};H.map!==null&&H.map.dispose(),H.map=new Zn(r.x,r.y,ot),H.map.texture.name=W.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const Q=H.getViewportCount();for(let ot=0;ot<Q;ot++){const ut=H.getViewport(ot);a.set(s.x*ut.x,s.y*ut.y,s.x*ut.z,s.y*ut.w),U.viewport(a),H.updateMatrices(W,ot),n=H.getFrustum(),y(C,P,H.camera,W,this.type)}H.isPointLightShadow!==!0&&this.type===Tn&&S(H,P),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(x,v,w)};function S(R,C){const P=t.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Zn(r.x,r.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,P,d,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,P,f,_,null)}function M(R,C,P,x){let v=null;const w=P.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(w!==void 0)v=w;else if(v=P.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const U=v.uuid,D=C.uuid;let N=c[U];N===void 0&&(N={},c[U]=N);let G=N[D];G===void 0&&(G=v.clone(),N[D]=G,C.addEventListener("dispose",L)),v=G}if(v.visible=C.visible,v.wireframe=C.wireframe,x===Tn?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:u[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const U=i.properties.get(v);U.light=P}return v}function y(R,C,P,x,v){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&v===Tn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,R.matrixWorld);const D=t.update(R),N=R.material;if(Array.isArray(N)){const G=D.groups;for(let B=0,W=G.length;B<W;B++){const H=G[B],J=N[H.materialIndex];if(J&&J.visible){const Q=M(R,J,x,v);R.onBeforeShadow(i,R,C,P,D,Q,H),i.renderBufferDirect(P,null,D,Q,R,H),R.onAfterShadow(i,R,C,P,D,Q,H)}}}else if(N.visible){const G=M(R,N,x,v);R.onBeforeShadow(i,R,C,P,D,G,null),i.renderBufferDirect(P,null,D,G,R,null),R.onAfterShadow(i,R,C,P,D,G,null)}}const U=R.children;for(let D=0,N=U.length;D<N;D++)y(U[D],C,P,x,v)}function L(R){R.target.removeEventListener("dispose",L);for(const P in c){const x=c[P],v=R.target.uuid;v in x&&(x[v].dispose(),delete x[v])}}}const z0={[ca]:ha,[ua]:pa,[da]:ma,[Gi]:fa,[ha]:ca,[pa]:ua,[ma]:da,[fa]:Gi};function k0(i,t){function e(){let F=!1;const _t=new ae;let K=null;const nt=new ae(0,0,0,0);return{setMask:function(Mt){K!==Mt&&!F&&(i.colorMask(Mt,Mt,Mt,Mt),K=Mt)},setLocked:function(Mt){F=Mt},setClear:function(Mt,vt,Ht,pe,Le){Le===!0&&(Mt*=pe,vt*=pe,Ht*=pe),_t.set(Mt,vt,Ht,pe),nt.equals(_t)===!1&&(i.clearColor(Mt,vt,Ht,pe),nt.copy(_t))},reset:function(){F=!1,K=null,nt.set(-1,0,0,0)}}}function n(){let F=!1,_t=!1,K=null,nt=null,Mt=null;return{setReversed:function(vt){if(_t!==vt){const Ht=t.get("EXT_clip_control");_t?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);const pe=Mt;Mt=null,this.setClear(pe)}_t=vt},getReversed:function(){return _t},setTest:function(vt){vt?st(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(vt){K!==vt&&!F&&(i.depthMask(vt),K=vt)},setFunc:function(vt){if(_t&&(vt=z0[vt]),nt!==vt){switch(vt){case ca:i.depthFunc(i.NEVER);break;case ha:i.depthFunc(i.ALWAYS);break;case ua:i.depthFunc(i.LESS);break;case Gi:i.depthFunc(i.LEQUAL);break;case da:i.depthFunc(i.EQUAL);break;case fa:i.depthFunc(i.GEQUAL);break;case pa:i.depthFunc(i.GREATER);break;case ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=vt}},setLocked:function(vt){F=vt},setClear:function(vt){Mt!==vt&&(_t&&(vt=1-vt),i.clearDepth(vt),Mt=vt)},reset:function(){F=!1,K=null,nt=null,Mt=null,_t=!1}}}function r(){let F=!1,_t=null,K=null,nt=null,Mt=null,vt=null,Ht=null,pe=null,Le=null;return{setTest:function(ne){F||(ne?st(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(ne){_t!==ne&&!F&&(i.stencilMask(ne),_t=ne)},setFunc:function(ne,nn,vn){(K!==ne||nt!==nn||Mt!==vn)&&(i.stencilFunc(ne,nn,vn),K=ne,nt=nn,Mt=vn)},setOp:function(ne,nn,vn){(vt!==ne||Ht!==nn||pe!==vn)&&(i.stencilOp(ne,nn,vn),vt=ne,Ht=nn,pe=vn)},setLocked:function(ne){F=ne},setClear:function(ne){Le!==ne&&(i.clearStencil(ne),Le=ne)},reset:function(){F=!1,_t=null,K=null,nt=null,Mt=null,vt=null,Ht=null,pe=null,Le=null}}}const s=new e,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,M=null,y=null,L=null,R=null,C=new Ct(0,0,0),P=0,x=!1,v=null,w=null,U=null,D=null,N=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,W=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=W>=1):H.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=W>=2);let J=null,Q={};const ot=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),Lt=new ae().fromArray(ot),Y=new ae().fromArray(ut);function at(F,_t,K,nt){const Mt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(F,vt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<K;Ht++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(_t+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return vt}const ht={};ht[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(Gi),it(!1),ft(Io),st(i.CULL_FACE),A(Yn);function st(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function dt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Dt(F,_t){return u[F]!==_t?(i.bindFramebuffer(F,_t),u[F]=_t,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_t),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function yt(F,_t){let K=f,nt=!1;if(F){K=d.get(_t),K===void 0&&(K=[],d.set(_t,K));const Mt=F.textures;if(K.length!==Mt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Ht=Mt.length;vt<Ht;vt++)K[vt]=i.COLOR_ATTACHMENT0+vt;K.length=Mt.length,nt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,nt=!0);nt&&i.drawBuffers(K)}function Gt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const X={[oi]:i.FUNC_ADD,[uh]:i.FUNC_SUBTRACT,[dh]:i.FUNC_REVERSE_SUBTRACT};X[fh]=i.MIN,X[ph]=i.MAX;const z={[mh]:i.ZERO,[gh]:i.ONE,[_h]:i.SRC_COLOR,[oa]:i.SRC_ALPHA,[bh]:i.SRC_ALPHA_SATURATE,[yh]:i.DST_COLOR,[vh]:i.DST_ALPHA,[xh]:i.ONE_MINUS_SRC_COLOR,[la]:i.ONE_MINUS_SRC_ALPHA,[Sh]:i.ONE_MINUS_DST_COLOR,[Mh]:i.ONE_MINUS_DST_ALPHA,[Eh]:i.CONSTANT_COLOR,[Th]:i.ONE_MINUS_CONSTANT_COLOR,[Ah]:i.CONSTANT_ALPHA,[wh]:i.ONE_MINUS_CONSTANT_ALPHA};function A(F,_t,K,nt,Mt,vt,Ht,pe,Le,ne){if(F===Yn){_===!0&&(dt(i.BLEND),_=!1);return}if(_===!1&&(st(i.BLEND),_=!0),F!==hh){if(F!==m||ne!==x){if((p!==oi||y!==oi)&&(i.blendEquation(i.FUNC_ADD),p=oi,y=oi),ne)switch(F){case Oi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ar:i.blendFunc(i.ONE,i.ONE);break;case Uo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ar:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Uo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}S=null,M=null,L=null,R=null,C.set(0,0,0),P=0,m=F,x=ne}return}Mt=Mt||_t,vt=vt||K,Ht=Ht||nt,(_t!==p||Mt!==y)&&(i.blendEquationSeparate(X[_t],X[Mt]),p=_t,y=Mt),(K!==S||nt!==M||vt!==L||Ht!==R)&&(i.blendFuncSeparate(z[K],z[nt],z[vt],z[Ht]),S=K,M=nt,L=vt,R=Ht),(pe.equals(C)===!1||Le!==P)&&(i.blendColor(pe.r,pe.g,pe.b,Le),C.copy(pe),P=Le),m=F,x=!1}function bt(F,_t){F.side===fn?dt(i.CULL_FACE):st(i.CULL_FACE);let K=F.side===Pe;_t&&(K=!K),it(K),F.blending===Oi&&F.transparent===!1?A(Yn):A(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);const nt=F.stencilWrite;o.setTest(nt),nt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Pt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(F){v!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),v=F)}function ft(F){F!==lh?(st(i.CULL_FACE),F!==w&&(F===Io?i.cullFace(i.BACK):F===ch?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),w=F}function rt(F){F!==U&&(B&&i.lineWidth(F),U=F)}function Pt(F,_t,K){F?(st(i.POLYGON_OFFSET_FILL),(D!==_t||N!==K)&&(i.polygonOffset(_t,K),D=_t,N=K)):dt(i.POLYGON_OFFSET_FILL)}function pt(F){F?st(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function T(F){F===void 0&&(F=i.TEXTURE0+G-1),J!==F&&(i.activeTexture(F),J=F)}function b(F,_t,K){K===void 0&&(J===null?K=i.TEXTURE0+G-1:K=J);let nt=Q[K];nt===void 0&&(nt={type:void 0,texture:void 0},Q[K]=nt),(nt.type!==F||nt.texture!==_t)&&(J!==K&&(i.activeTexture(K),J=K),i.bindTexture(F,_t||ht[F]),nt.type=F,nt.texture=_t)}function V(){const F=Q[J];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function $(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Yt(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ot(F){Lt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Lt.copy(F))}function At(F){Y.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Y.copy(F))}function Zt(F,_t){let K=c.get(_t);K===void 0&&(K=new WeakMap,c.set(_t,K));let nt=K.get(F);nt===void 0&&(nt=i.getUniformBlockIndex(_t,F.name),K.set(F,nt))}function Wt(F,_t){const nt=c.get(_t).get(F);l.get(_t)!==nt&&(i.uniformBlockBinding(_t,nt,F.__bindingPointIndex),l.set(_t,nt))}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},J=null,Q={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,M=null,y=null,L=null,R=null,C=new Ct(0,0,0),P=0,x=!1,v=null,w=null,U=null,D=null,N=null,Lt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:st,disable:dt,bindFramebuffer:Dt,drawBuffers:yt,useProgram:Gt,setBlending:A,setMaterial:bt,setFlipSided:it,setCullFace:ft,setLineWidth:rt,setPolygonOffset:Pt,setScissorTest:pt,activeTexture:T,bindTexture:b,unbindTexture:V,compressedTexImage2D:$,compressedTexImage3D:et,texImage2D:Tt,texImage3D:Nt,updateUBOMapping:Zt,uniformBlockBinding:Wt,texStorage2D:Yt,texStorage3D:ct,texSubImage2D:j,texSubImage3D:Rt,compressedTexSubImage2D:gt,compressedTexSubImage3D:St,scissor:Ot,viewport:At,reset:oe}}function G0(i,t,e,n,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,b){return f?new OffscreenCanvas(T,b):cr("canvas")}function _(T,b,V){let $=1;const et=pt(T);if((et.width>V||et.height>V)&&($=V/Math.max(et.width,et.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const j=Math.floor($*et.width),Rt=Math.floor($*et.height);u===void 0&&(u=g(j,Rt));const gt=b?g(j,Rt):u;return gt.width=j,gt.height=Rt,gt.getContext("2d").drawImage(T,0,0,j,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+j+"x"+Rt+")."),gt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,b,V,$,et=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let j=b;if(b===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),b===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),b===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),b===i.RGBA){const Rt=et?or:jt.getTransfer($);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=Rt===se?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function y(T,b){let V;return T?b===null||b===hi||b===Wi?V=i.DEPTH24_STENCIL8:b===Pn?V=i.DEPTH32F_STENCIL8:b===fs&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===hi||b===Wi?V=i.DEPTH_COMPONENT24:b===Pn?V=i.DEPTH_COMPONENT32F:b===fs&&(V=i.DEPTH_COMPONENT16),V}function L(T,b){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==$t&&T.minFilter!==We?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function R(T){const b=T.target;b.removeEventListener("dispose",R),P(b),b.isVideoTexture&&h.delete(b)}function C(T){const b=T.target;b.removeEventListener("dispose",C),v(b)}function P(T){const b=n.get(T);if(b.__webglInit===void 0)return;const V=T.source,$=d.get(V);if($){const et=$[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&x(T),Object.keys($).length===0&&d.delete(V)}n.remove(T)}function x(T){const b=n.get(T);i.deleteTexture(b.__webglTexture);const V=T.source,$=d.get(V);delete $[b.__cacheKey],a.memory.textures--}function v(T){const b=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let et=0;et<b.__webglFramebuffer[$].length;et++)i.deleteFramebuffer(b.__webglFramebuffer[$][et]);else i.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)i.deleteFramebuffer(b.__webglFramebuffer[$]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=T.textures;for(let $=0,et=V.length;$<et;$++){const j=n.get(V[$]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(V[$])}n.remove(T)}let w=0;function U(){w=0}function D(){const T=w;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),w+=1,T}function N(T){const b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function G(T,b){const V=n.get(T);if(T.isVideoTexture&&rt(T),T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){const $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,T,b);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function B(T,b){const V=n.get(T);if(T.version>0&&V.__version!==T.version){Y(V,T,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function W(T,b){const V=n.get(T);if(T.version>0&&V.__version!==T.version){Y(V,T,b);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function H(T,b){const V=n.get(T);if(T.version>0&&V.__version!==T.version){at(V,T,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}const J={[ye]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[va]:i.MIRRORED_REPEAT},Q={[$t]:i.NEAREST,[Nh]:i.NEAREST_MIPMAP_NEAREST,[bs]:i.NEAREST_MIPMAP_LINEAR,[We]:i.LINEAR,[yr]:i.LINEAR_MIPMAP_NEAREST,[cn]:i.LINEAR_MIPMAP_LINEAR},ot={[kh]:i.NEVER,[qh]:i.ALWAYS,[Gh]:i.LESS,[oc]:i.LEQUAL,[Hh]:i.EQUAL,[Xh]:i.GEQUAL,[Vh]:i.GREATER,[Wh]:i.NOTEQUAL};function ut(T,b){if(b.type===Pn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===We||b.magFilter===yr||b.magFilter===bs||b.magFilter===cn||b.minFilter===We||b.minFilter===yr||b.minFilter===bs||b.minFilter===cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,J[b.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,J[b.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,J[b.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Q[b.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Q[b.minFilter]),b.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ot[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===$t||b.minFilter!==bs&&b.minFilter!==cn||b.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Lt(T,b){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",R));const $=b.source;let et=d.get($);et===void 0&&(et={},d.set($,et));const j=N(b);if(j!==T.__cacheKey){et[j]===void 0&&(et[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),et[j].usedTimes++;const Rt=et[T.__cacheKey];Rt!==void 0&&(et[T.__cacheKey].usedTimes--,Rt.usedTimes===0&&x(b)),T.__cacheKey=j,T.__webglTexture=et[j].texture}return V}function Y(T,b,V){let $=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=i.TEXTURE_3D);const et=Lt(T,b),j=b.source;e.bindTexture($,T.__webglTexture,i.TEXTURE0+V);const Rt=n.get(j);if(j.version!==Rt.__version||et===!0){e.activeTexture(i.TEXTURE0+V);const gt=jt.getPrimaries(jt.workingColorSpace),St=b.colorSpace===Rn?null:jt.getPrimaries(b.colorSpace),Yt=b.colorSpace===Rn||gt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let ct=_(b.image,!1,r.maxTextureSize);ct=Pt(b,ct);const Tt=s.convert(b.format,b.colorSpace),Nt=s.convert(b.type);let Ot=M(b.internalFormat,Tt,Nt,b.colorSpace,b.isVideoTexture);ut($,b);let At;const Zt=b.mipmaps,Wt=b.isVideoTexture!==!0,oe=Rt.__version===void 0||et===!0,F=j.dataReady,_t=L(b,ct);if(b.isDepthTexture)Ot=y(b.format===Xi,b.type),oe&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,Ot,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Ot,ct.width,ct.height,0,Tt,Nt,null));else if(b.isDataTexture)if(Zt.length>0){Wt&&oe&&e.texStorage2D(i.TEXTURE_2D,_t,Ot,Zt[0].width,Zt[0].height);for(let K=0,nt=Zt.length;K<nt;K++)At=Zt[K],Wt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,At.width,At.height,Tt,Nt,At.data):e.texImage2D(i.TEXTURE_2D,K,Ot,At.width,At.height,0,Tt,Nt,At.data);b.generateMipmaps=!1}else Wt?(oe&&e.texStorage2D(i.TEXTURE_2D,_t,Ot,ct.width,ct.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,Tt,Nt,ct.data)):e.texImage2D(i.TEXTURE_2D,0,Ot,ct.width,ct.height,0,Tt,Nt,ct.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Wt&&oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Ot,Zt[0].width,Zt[0].height,ct.depth);for(let K=0,nt=Zt.length;K<nt;K++)if(At=Zt[K],b.format!==en)if(Tt!==null)if(Wt){if(F)if(b.layerUpdates.size>0){const Mt=ul(At.width,At.height,b.format,b.type);for(const vt of b.layerUpdates){const Ht=At.data.subarray(vt*Mt/At.data.BYTES_PER_ELEMENT,(vt+1)*Mt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,vt,At.width,At.height,1,Tt,Ht)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,At.width,At.height,ct.depth,Tt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Ot,At.width,At.height,ct.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,At.width,At.height,ct.depth,Tt,Nt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Ot,At.width,At.height,ct.depth,0,Tt,Nt,At.data)}else{Wt&&oe&&e.texStorage2D(i.TEXTURE_2D,_t,Ot,Zt[0].width,Zt[0].height);for(let K=0,nt=Zt.length;K<nt;K++)At=Zt[K],b.format!==en?Tt!==null?Wt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Ot,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,At.width,At.height,Tt,Nt,At.data):e.texImage2D(i.TEXTURE_2D,K,Ot,At.width,At.height,0,Tt,Nt,At.data)}else if(b.isDataArrayTexture)if(Wt){if(oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Ot,ct.width,ct.height,ct.depth),F)if(b.layerUpdates.size>0){const K=ul(ct.width,ct.height,b.format,b.type);for(const nt of b.layerUpdates){const Mt=ct.data.subarray(nt*K/ct.data.BYTES_PER_ELEMENT,(nt+1)*K/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,ct.width,ct.height,1,Tt,Nt,Mt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Tt,Nt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,ct.width,ct.height,ct.depth,0,Tt,Nt,ct.data);else if(b.isData3DTexture)Wt?(oe&&e.texStorage3D(i.TEXTURE_3D,_t,Ot,ct.width,ct.height,ct.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Tt,Nt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,ct.width,ct.height,ct.depth,0,Tt,Nt,ct.data);else if(b.isFramebufferTexture){if(oe)if(Wt)e.texStorage2D(i.TEXTURE_2D,_t,Ot,ct.width,ct.height);else{let K=ct.width,nt=ct.height;for(let Mt=0;Mt<_t;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,Ot,K,nt,0,Tt,Nt,null),K>>=1,nt>>=1}}else if(Zt.length>0){if(Wt&&oe){const K=pt(Zt[0]);e.texStorage2D(i.TEXTURE_2D,_t,Ot,K.width,K.height)}for(let K=0,nt=Zt.length;K<nt;K++)At=Zt[K],Wt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Tt,Nt,At):e.texImage2D(i.TEXTURE_2D,K,Ot,Tt,Nt,At);b.generateMipmaps=!1}else if(Wt){if(oe){const K=pt(ct);e.texStorage2D(i.TEXTURE_2D,_t,Ot,K.width,K.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Nt,ct)}else e.texImage2D(i.TEXTURE_2D,0,Ot,Tt,Nt,ct);m(b)&&p($),Rt.__version=j.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function at(T,b,V){if(b.image.length!==6)return;const $=Lt(T,b),et=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+V);const j=n.get(et);if(et.version!==j.__version||$===!0){e.activeTexture(i.TEXTURE0+V);const Rt=jt.getPrimaries(jt.workingColorSpace),gt=b.colorSpace===Rn?null:jt.getPrimaries(b.colorSpace),St=b.colorSpace===Rn||Rt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const Yt=b.isCompressedTexture||b.image[0].isCompressedTexture,ct=b.image[0]&&b.image[0].isDataTexture,Tt=[];for(let nt=0;nt<6;nt++)!Yt&&!ct?Tt[nt]=_(b.image[nt],!0,r.maxCubemapSize):Tt[nt]=ct?b.image[nt].image:b.image[nt],Tt[nt]=Pt(b,Tt[nt]);const Nt=Tt[0],Ot=s.convert(b.format,b.colorSpace),At=s.convert(b.type),Zt=M(b.internalFormat,Ot,At,b.colorSpace),Wt=b.isVideoTexture!==!0,oe=j.__version===void 0||$===!0,F=et.dataReady;let _t=L(b,Nt);ut(i.TEXTURE_CUBE_MAP,b);let K;if(Yt){Wt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Zt,Nt.width,Nt.height);for(let nt=0;nt<6;nt++){K=Tt[nt].mipmaps;for(let Mt=0;Mt<K.length;Mt++){const vt=K[Mt];b.format!==en?Ot!==null?Wt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,0,0,vt.width,vt.height,Ot,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,Zt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,0,0,vt.width,vt.height,Ot,At,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,Zt,vt.width,vt.height,0,Ot,At,vt.data)}}}else{if(K=b.mipmaps,Wt&&oe){K.length>0&&_t++;const nt=pt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Zt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ct){Wt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Tt[nt].width,Tt[nt].height,Ot,At,Tt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Zt,Tt[nt].width,Tt[nt].height,0,Ot,At,Tt[nt].data);for(let Mt=0;Mt<K.length;Mt++){const Ht=K[Mt].image[nt].image;Wt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,0,0,Ht.width,Ht.height,Ot,At,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,Zt,Ht.width,Ht.height,0,Ot,At,Ht.data)}}else{Wt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ot,At,Tt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Zt,Ot,At,Tt[nt]);for(let Mt=0;Mt<K.length;Mt++){const vt=K[Mt];Wt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,0,0,Ot,At,vt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,Zt,Ot,At,vt.image[nt])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),j.__version=et.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function ht(T,b,V,$,et,j){const Rt=s.convert(V.format,V.colorSpace),gt=s.convert(V.type),St=M(V.internalFormat,Rt,gt,V.colorSpace),Yt=n.get(b),ct=n.get(V);if(ct.__renderTarget=b,!Yt.__hasExternalTextures){const Tt=Math.max(1,b.width>>j),Nt=Math.max(1,b.height>>j);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,j,St,Tt,Nt,b.depth,0,Rt,gt,null):e.texImage2D(et,j,St,Tt,Nt,0,Rt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),ft(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,et,ct.__webglTexture,0,it(b)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,et,ct.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(T,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,T),b.depthBuffer){const $=b.depthTexture,et=$&&$.isDepthTexture?$.type:null,j=y(b.stencilBuffer,et),Rt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=it(b);ft(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,j,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,T)}else{const $=b.textures;for(let et=0;et<$.length;et++){const j=$[et],Rt=s.convert(j.format,j.colorSpace),gt=s.convert(j.type),St=M(j.internalFormat,Rt,gt,j.colorSpace),Yt=it(b);V&&ft(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,St,b.width,b.height):ft(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt,St,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,St,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(T,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(b.depthTexture);$.__renderTarget=b,(!$.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);const et=$.__webglTexture,j=it(b);if(b.depthTexture.format===Bi)ft(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(b.depthTexture.format===Xi)ft(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Dt(T){const b=n.get(T),V=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){const $=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){const et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",et)};$.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=$}if(T.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");dt(b.__webglFramebuffer,T)}else if(V){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=i.createRenderbuffer(),st(b.__webglDepthbuffer[$],T,!1);else{const et=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),st(b.__webglDepthbuffer,T,!1);else{const $=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(T,b,V){const $=n.get(T);b!==void 0&&ht($.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Dt(T)}function Gt(T){const b=T.texture,V=n.get(T),$=n.get(b);T.addEventListener("dispose",C);const et=T.textures,j=T.isWebGLCubeRenderTarget===!0,Rt=et.length>1;if(Rt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=b.version,a.memory.textures++),j){V.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[gt]=[];for(let St=0;St<b.mipmaps.length;St++)V.__webglFramebuffer[gt][St]=i.createFramebuffer()}else V.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let gt=0;gt<b.mipmaps.length;gt++)V.__webglFramebuffer[gt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let gt=0,St=et.length;gt<St;gt++){const Yt=n.get(et[gt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ft(T)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let gt=0;gt<et.length;gt++){const St=et[gt];V.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[gt]);const Yt=s.convert(St.format,St.colorSpace),ct=s.convert(St.type),Tt=M(St.internalFormat,Yt,ct,St.colorSpace,T.isXRRenderTarget===!0),Nt=it(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,Tt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,V.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),st(V.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),ut(i.TEXTURE_CUBE_MAP,b);for(let gt=0;gt<6;gt++)if(b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)ht(V.__webglFramebuffer[gt][St],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,St);else ht(V.__webglFramebuffer[gt],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let gt=0,St=et.length;gt<St;gt++){const Yt=et[gt],ct=n.get(Yt);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),ut(i.TEXTURE_2D,Yt),ht(V.__webglFramebuffer,T,Yt,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,0),m(Yt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(gt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,$.__webglTexture),ut(gt,b),b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)ht(V.__webglFramebuffer[St],T,b,i.COLOR_ATTACHMENT0,gt,St);else ht(V.__webglFramebuffer,T,b,i.COLOR_ATTACHMENT0,gt,0);m(b)&&p(gt),e.unbindTexture()}T.depthBuffer&&Dt(T)}function X(T){const b=T.textures;for(let V=0,$=b.length;V<$;V++){const et=b[V];if(m(et)){const j=S(T),Rt=n.get(et).__webglTexture;e.bindTexture(j,Rt),p(j),e.unbindTexture()}}}const z=[],A=[];function bt(T){if(T.samples>0){if(ft(T)===!1){const b=T.textures,V=T.width,$=T.height;let et=i.COLOR_BUFFER_BIT;const j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(T),gt=b.length>1;if(gt)for(let St=0;St<b.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let St=0;St<b.length;St++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[St]);const Yt=n.get(b[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Yt,0)}i.blitFramebuffer(0,0,V,$,0,0,V,$,et,i.NEAREST),l===!0&&(z.length=0,A.length=0,z.push(i.COLOR_ATTACHMENT0+St),T.depthBuffer&&T.resolveDepthBuffer===!1&&(z.push(j),A.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,z))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let St=0;St<b.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[St]);const Yt=n.get(b[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const b=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function it(T){return Math.min(r.maxSamples,T.samples)}function ft(T){const b=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function rt(T){const b=a.render.frame;h.get(T)!==b&&(h.set(T,b),T.update())}function Pt(T,b){const V=T.colorSpace,$=T.format,et=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==qi&&V!==Rn&&(jt.getTransfer(V)===se?($!==en||et!==gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function pt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=U,this.setTexture2D=G,this.setTexture2DArray=B,this.setTexture3D=W,this.setTextureCube=H,this.rebindTextures=yt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=ft}function H0(i,t){function e(n,r=Rn){let s;const a=jt.getTransfer(r);if(n===gn)return i.UNSIGNED_BYTE;if(n===so)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ro)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jl)return i.BYTE;if(n===jl)return i.SHORT;if(n===fs)return i.UNSIGNED_SHORT;if(n===io)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===_s)return i.HALF_FLOAT;if(n===tc)return i.ALPHA;if(n===ec)return i.RGB;if(n===en)return i.RGBA;if(n===nc)return i.LUMINANCE;if(n===ic)return i.LUMINANCE_ALPHA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===sc)return i.RED;if(n===ao)return i.RED_INTEGER;if(n===rc)return i.RG;if(n===oo)return i.RG_INTEGER;if(n===lo)return i.RGBA_INTEGER;if(n===js||n===Qs||n===tr||n===er)if(a===se)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===js)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===er)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===js)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===er)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ma||n===ya||n===Sa||n===ba)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ma)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ya)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ba)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ea||n===Ta||n===Aa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ea||n===Ta)return a===se?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Aa)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wa||n===Ca||n===Ra||n===Pa||n===La||n===Da||n===Ia||n===Ua||n===Fa||n===Na||n===Oa||n===Ba||n===za||n===ka)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===wa)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ca)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ra)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pa)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===La)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Da)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ia)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ua)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fa)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Na)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oa)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ba)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===za)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ka)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nr||n===Ga||n===Ha)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===nr)return a===se?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ga)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ha)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ac||n===Va||n===Wa||n===Xa)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===nr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Va)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const V0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W0=`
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

}`;class X0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const r=new Ue,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new On({vertexShader:V0,fragmentShader:W0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class q0 extends Ki{constructor(t,e){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new X0,m=e.getContextAttributes();let p=null,S=null;const M=[],y=[],L=new tt;let R=null;const C=new Ze;C.viewport=new ae;const P=new Ze;P.viewport=new ae;const x=[C,P],v=new dd;let w=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let at=M[Y];return at===void 0&&(at=new Vr,M[Y]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Y){let at=M[Y];return at===void 0&&(at=new Vr,M[Y]=at),at.getGripSpace()},this.getHand=function(Y){let at=M[Y];return at===void 0&&(at=new Vr,M[Y]=at),at.getHandSpace()};function D(Y){const at=y.indexOf(Y.inputSource);if(at===-1)return;const ht=M[at];ht!==void 0&&(ht.update(Y.inputSource,Y.frame,c||a),ht.dispatchEvent({type:Y.type,data:Y.inputSource}))}function N(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",G);for(let Y=0;Y<M.length;Y++){const at=y[Y];at!==null&&(y[Y]=null,M[Y].disconnect(at))}w=null,U=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,r=null,S=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(p=t.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",N),r.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(L),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,st=null,dt=null;m.depth&&(dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=m.stencil?Xi:Bi,st=m.stencil?Wi:hi);const Dt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:s};u=new XRWebGLBinding(r,e),d=u.createProjectionLayer(Dt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Zn(d.textureWidth,d.textureHeight,{format:en,type:gn,depthTexture:new vc(d.textureWidth,d.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ht={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,ht),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Zn(f.framebufferWidth,f.framebufferHeight,{format:en,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Lt.setContext(r),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(Y){for(let at=0;at<Y.removed.length;at++){const ht=Y.removed[at],st=y.indexOf(ht);st>=0&&(y[st]=null,M[st].disconnect(ht))}for(let at=0;at<Y.added.length;at++){const ht=Y.added[at];let st=y.indexOf(ht);if(st===-1){for(let Dt=0;Dt<M.length;Dt++)if(Dt>=y.length){y.push(ht),st=Dt;break}else if(y[Dt]===null){y[Dt]=ht,st=Dt;break}if(st===-1)break}const dt=M[st];dt&&dt.connect(ht)}}const B=new I,W=new I;function H(Y,at,ht){B.setFromMatrixPosition(at.matrixWorld),W.setFromMatrixPosition(ht.matrixWorld);const st=B.distanceTo(W),dt=at.projectionMatrix.elements,Dt=ht.projectionMatrix.elements,yt=dt[14]/(dt[10]-1),Gt=dt[14]/(dt[10]+1),X=(dt[9]+1)/dt[5],z=(dt[9]-1)/dt[5],A=(dt[8]-1)/dt[0],bt=(Dt[8]+1)/Dt[0],it=yt*A,ft=yt*bt,rt=st/(-A+bt),Pt=rt*-A;if(at.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Pt),Y.translateZ(rt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),dt[10]===-1)Y.projectionMatrix.copy(at.projectionMatrix),Y.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const pt=yt+rt,T=Gt+rt,b=it-Pt,V=ft+(st-Pt),$=X*Gt/T*pt,et=z*Gt/T*pt;Y.projectionMatrix.makePerspective(b,V,$,et,pt,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function J(Y,at){at===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(at.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let at=Y.near,ht=Y.far;_.texture!==null&&(_.depthNear>0&&(at=_.depthNear),_.depthFar>0&&(ht=_.depthFar)),v.near=P.near=C.near=at,v.far=P.far=C.far=ht,(w!==v.near||U!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),w=v.near,U=v.far),C.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,v.layers.mask=C.layers.mask|P.layers.mask;const st=Y.parent,dt=v.cameras;J(v,st);for(let Dt=0;Dt<dt.length;Dt++)J(dt[Dt],st);dt.length===2?H(v,C,P):v.projectionMatrix.copy(C.projectionMatrix),Q(Y,v,st)};function Q(Y,at,ht){ht===null?Y.matrix.copy(at.matrixWorld):(Y.matrix.copy(ht.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(at.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(at.projectionMatrix),Y.projectionMatrixInverse.copy(at.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ya*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let ot=null;function ut(Y,at){if(h=at.getViewerPose(c||a),g=at,h!==null){const ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let st=!1;ht.length!==v.cameras.length&&(v.cameras.length=0,st=!0);for(let yt=0;yt<ht.length;yt++){const Gt=ht[yt];let X=null;if(f!==null)X=f.getViewport(Gt);else{const A=u.getViewSubImage(d,Gt);X=A.viewport,yt===0&&(t.setRenderTargetTextures(S,A.colorTexture,d.ignoreDepthValues?void 0:A.depthStencilTexture),t.setRenderTarget(S))}let z=x[yt];z===void 0&&(z=new Ze,z.layers.enable(yt),z.viewport=new ae,x[yt]=z),z.matrix.fromArray(Gt.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(Gt.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(X.x,X.y,X.width,X.height),yt===0&&(v.matrix.copy(z.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),st===!0&&v.cameras.push(z)}const dt=r.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){const yt=u.getDepthInformation(ht[0]);yt&&yt.isValid&&yt.texture&&_.init(t,yt,r.renderState)}}for(let ht=0;ht<M.length;ht++){const st=y[ht],dt=M[ht];st!==null&&dt!==void 0&&dt.update(st,at,c||a)}ot&&ot(Y,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),g=null}const Lt=new Rc;Lt.setAnimationLoop(ut),this.setAnimationLoop=function(Y){ot=Y},this.dispose=function(){}}}const ni=new _n,Y0=new ce;function Z0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,pc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,S,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Pe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Pe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),M=S.envMap,y=S.envMapRotation;M&&(m.envMap.value=M,ni.copy(y),ni.x*=-1,ni.y*=-1,ni.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),m.envMapRotation.value.setFromMatrix4(Y0.makeRotationFromEuler(ni)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function K0(i,t,e,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){const y=M.program;n.uniformBlockBinding(S,y)}function c(S,M){let y=r[S.id];y===void 0&&(g(S),y=h(S),r[S.id]=y,S.addEventListener("dispose",m));const L=M.program;n.updateUBOMapping(S,L);const R=t.render.frame;s[S.id]!==R&&(d(S),s[S.id]=R)}function h(S){const M=u();S.__bindingPointIndex=M;const y=i.createBuffer(),L=S.__size,R=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,L,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const M=r[S.id],y=S.uniforms,L=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let R=0,C=y.length;R<C;R++){const P=Array.isArray(y[R])?y[R]:[y[R]];for(let x=0,v=P.length;x<v;x++){const w=P[x];if(f(w,R,x,L)===!0){const U=w.__offset,D=Array.isArray(w.value)?w.value:[w.value];let N=0;for(let G=0;G<D.length;G++){const B=D[G],W=_(B);typeof B=="number"||typeof B=="boolean"?(w.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,U+N,w.__data)):B.isMatrix3?(w.__data[0]=B.elements[0],w.__data[1]=B.elements[1],w.__data[2]=B.elements[2],w.__data[3]=0,w.__data[4]=B.elements[3],w.__data[5]=B.elements[4],w.__data[6]=B.elements[5],w.__data[7]=0,w.__data[8]=B.elements[6],w.__data[9]=B.elements[7],w.__data[10]=B.elements[8],w.__data[11]=0):(B.toArray(w.__data,N),N+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,M,y,L){const R=S.value,C=M+"_"+y;if(L[C]===void 0)return typeof R=="number"||typeof R=="boolean"?L[C]=R:L[C]=R.clone(),!0;{const P=L[C];if(typeof R=="number"||typeof R=="boolean"){if(P!==R)return L[C]=R,!0}else if(P.equals(R)===!1)return P.copy(R),!0}return!1}function g(S){const M=S.uniforms;let y=0;const L=16;for(let C=0,P=M.length;C<P;C++){const x=Array.isArray(M[C])?M[C]:[M[C]];for(let v=0,w=x.length;v<w;v++){const U=x[v],D=Array.isArray(U.value)?U.value:[U.value];for(let N=0,G=D.length;N<G;N++){const B=D[N],W=_(B),H=y%L,J=H%W.boundary,Q=H+J;y+=J,Q!==0&&L-Q<W.storage&&(y+=L-Q),U.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=W.storage}}}const R=y%L;return R>0&&(y+=L-R),S.__size=y,S.__cache={},this}function _(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){const M=S.target;M.removeEventListener("dispose",m);const y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(const S in r)i.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}class $0{constructor(t={}){const{canvas:e=Zh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ie,this.toneMapping=mn,this.toneMappingExposure=1;const y=this;let L=!1,R=0,C=0,P=null,x=-1,v=null;const w=new ae,U=new ae;let D=null;const N=new Ct(0);let G=0,B=e.width,W=e.height,H=1,J=null,Q=null;const ot=new ae(0,0,B,W),ut=new ae(0,0,B,W);let Lt=!1;const Y=new fo;let at=!1,ht=!1;this.transmissionResolutionScale=1;const st=new ce,dt=new ce,Dt=new I,yt=new ae,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let X=!1;function z(){return P===null?H:1}let A=n;function bt(E,O){return e.getContext(E,O)}try{const E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${no}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),A===null){const O="webgl2";if(A=bt(O,E),A===null)throw bt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let it,ft,rt,Pt,pt,T,b,V,$,et,j,Rt,gt,St,Yt,ct,Tt,Nt,Ot,At,Zt,Wt,oe,F;function _t(){it=new am(A),it.init(),Wt=new H0(A,it),ft=new Qp(A,it,t,Wt),rt=new k0(A,it),ft.reverseDepthBuffer&&d&&rt.buffers.depth.setReversed(!0),Pt=new cm(A),pt=new w0,T=new G0(A,it,rt,pt,ft,Wt,Pt),b=new em(y),V=new rm(y),$=new pd(A),oe=new Jp(A,$),et=new om(A,$,Pt,oe),j=new um(A,et,$,Pt),Ot=new hm(A,ft,T),ct=new tm(pt),Rt=new A0(y,b,V,it,ft,oe,ct),gt=new Z0(y,pt),St=new R0,Yt=new F0(it),Nt=new $p(y,b,V,rt,j,f,l),Tt=new B0(y,j,ft),F=new K0(A,Pt,ft,rt),At=new jp(A,it,Pt),Zt=new lm(A,it,Pt),Pt.programs=Rt.programs,y.capabilities=ft,y.extensions=it,y.properties=pt,y.renderLists=St,y.shadowMap=Tt,y.state=rt,y.info=Pt}_t();const K=new q0(y,A);this.xr=K,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const E=it.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=it.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(B,W,!1))},this.getSize=function(E){return E.set(B,W)},this.setSize=function(E,O,q=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=E,W=O,e.width=Math.floor(E*H),e.height=Math.floor(O*H),q===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(B*H,W*H).floor()},this.setDrawingBufferSize=function(E,O,q){B=E,W=O,H=q,e.width=Math.floor(E*q),e.height=Math.floor(O*q),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(w)},this.getViewport=function(E){return E.copy(ot)},this.setViewport=function(E,O,q,Z){E.isVector4?ot.set(E.x,E.y,E.z,E.w):ot.set(E,O,q,Z),rt.viewport(w.copy(ot).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(ut)},this.setScissor=function(E,O,q,Z){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,O,q,Z),rt.scissor(U.copy(ut).multiplyScalar(H).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(E){rt.setScissorTest(Lt=E)},this.setOpaqueSort=function(E){J=E},this.setTransparentSort=function(E){Q=E},this.getClearColor=function(E){return E.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,q=!0){let Z=0;if(E){let k=!1;if(P!==null){const lt=P.texture.format;k=lt===lo||lt===oo||lt===ao}if(k){const lt=P.texture.type,xt=lt===gn||lt===hi||lt===fs||lt===Wi||lt===so||lt===ro,Et=Nt.getClearColor(),wt=Nt.getClearAlpha(),Bt=Et.r,zt=Et.g,It=Et.b;xt?(g[0]=Bt,g[1]=zt,g[2]=It,g[3]=wt,A.clearBufferuiv(A.COLOR,0,g)):(_[0]=Bt,_[1]=zt,_[2]=It,_[3]=wt,A.clearBufferiv(A.COLOR,0,_))}else Z|=A.COLOR_BUFFER_BIT}O&&(Z|=A.DEPTH_BUFFER_BIT),q&&(Z|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Nt.dispose(),St.dispose(),Yt.dispose(),pt.dispose(),b.dispose(),V.dispose(),j.dispose(),oe.dispose(),F.dispose(),Rt.dispose(),K.dispose(),K.removeEventListener("sessionstart",Mo),K.removeEventListener("sessionend",yo),Kn.stop()};function nt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const E=Pt.autoReset,O=Tt.enabled,q=Tt.autoUpdate,Z=Tt.needsUpdate,k=Tt.type;_t(),Pt.autoReset=E,Tt.enabled=O,Tt.autoUpdate=q,Tt.needsUpdate=Z,Tt.type=k}function vt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ht(E){const O=E.target;O.removeEventListener("dispose",Ht),pe(O)}function pe(E){Le(E),pt.remove(E)}function Le(E){const O=pt.get(E).programs;O!==void 0&&(O.forEach(function(q){Rt.releaseProgram(q)}),E.isShaderMaterial&&Rt.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,q,Z,k,lt){O===null&&(O=Gt);const xt=k.isMesh&&k.matrixWorld.determinant()<0,Et=zc(E,O,q,Z,k);rt.setMaterial(Z,xt);let wt=q.index,Bt=1;if(Z.wireframe===!0){if(wt=et.getWireframeAttribute(q),wt===void 0)return;Bt=2}const zt=q.drawRange,It=q.attributes.position;let Kt=zt.start*Bt,te=(zt.start+zt.count)*Bt;lt!==null&&(Kt=Math.max(Kt,lt.start*Bt),te=Math.min(te,(lt.start+lt.count)*Bt)),wt!==null?(Kt=Math.max(Kt,0),te=Math.min(te,wt.count)):It!=null&&(Kt=Math.max(Kt,0),te=Math.min(te,It.count));const _e=te-Kt;if(_e<0||_e===1/0)return;oe.setup(k,Z,Et,q,wt);let me,Jt=At;if(wt!==null&&(me=$.get(wt),Jt=Zt,Jt.setIndex(me)),k.isMesh)Z.wireframe===!0?(rt.setLineWidth(Z.wireframeLinewidth*z()),Jt.setMode(A.LINES)):Jt.setMode(A.TRIANGLES);else if(k.isLine){let Ut=Z.linewidth;Ut===void 0&&(Ut=1),rt.setLineWidth(Ut*z()),k.isLineSegments?Jt.setMode(A.LINES):k.isLineLoop?Jt.setMode(A.LINE_LOOP):Jt.setMode(A.LINE_STRIP)}else k.isPoints?Jt.setMode(A.POINTS):k.isSprite&&Jt.setMode(A.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)si("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Jt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))Jt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ut=k._multiDrawStarts,Ce=k._multiDrawCounts,ee=k._multiDrawCount,sn=wt?$.get(wt).bytesPerElement:1,fi=pt.get(Z).currentProgram.getUniforms();for(let Xe=0;Xe<ee;Xe++)fi.setValue(A,"_gl_DrawID",Xe),Jt.render(Ut[Xe]/sn,Ce[Xe])}else if(k.isInstancedMesh)Jt.renderInstances(Kt,_e,k.count);else if(q.isInstancedBufferGeometry){const Ut=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ce=Math.min(q.instanceCount,Ut);Jt.renderInstances(Kt,_e,Ce)}else Jt.render(Kt,_e)};function ne(E,O,q){E.transparent===!0&&E.side===fn&&E.forceSinglePass===!1?(E.side=Pe,E.needsUpdate=!0,ys(E,O,q),E.side=Nn,E.needsUpdate=!0,ys(E,O,q),E.side=fn):ys(E,O,q)}this.compile=function(E,O,q=null){q===null&&(q=E),p=Yt.get(q),p.init(O),M.push(p),q.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==q&&E.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const Z=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const lt=k.material;if(lt)if(Array.isArray(lt))for(let xt=0;xt<lt.length;xt++){const Et=lt[xt];ne(Et,q,k),Z.add(Et)}else ne(lt,q,k),Z.add(lt)}),p=M.pop(),Z},this.compileAsync=function(E,O,q=null){const Z=this.compile(E,O,q);return new Promise(k=>{function lt(){if(Z.forEach(function(xt){pt.get(xt).currentProgram.isReady()&&Z.delete(xt)}),Z.size===0){k(E);return}setTimeout(lt,10)}it.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let nn=null;function vn(E){nn&&nn(E)}function Mo(){Kn.stop()}function yo(){Kn.start()}const Kn=new Rc;Kn.setAnimationLoop(vn),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(E){nn=E,K.setAnimationLoop(E),E===null?Kn.stop():Kn.start()},K.addEventListener("sessionstart",Mo),K.addEventListener("sessionend",yo),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(O),O=K.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,O,P),p=Yt.get(E,M.length),p.init(O),M.push(p),dt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Y.setFromProjectionMatrix(dt),ht=this.localClippingEnabled,at=ct.init(this.clippingPlanes,ht),m=St.get(E,S.length),m.init(),S.push(m),K.enabled===!0&&K.isPresenting===!0){const lt=y.xr.getDepthSensingMesh();lt!==null&&xr(lt,O,-1/0,y.sortObjects)}xr(E,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(J,Q),X=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,X&&Nt.addToRenderList(m,E),this.info.render.frame++,at===!0&&ct.beginShadows();const q=p.state.shadowsArray;Tt.render(q,E,O),at===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=m.opaque,k=m.transmissive;if(p.setupLights(),O.isArrayCamera){const lt=O.cameras;if(k.length>0)for(let xt=0,Et=lt.length;xt<Et;xt++){const wt=lt[xt];bo(Z,k,E,wt)}X&&Nt.render(E);for(let xt=0,Et=lt.length;xt<Et;xt++){const wt=lt[xt];So(m,E,wt,wt.viewport)}}else k.length>0&&bo(Z,k,E,O),X&&Nt.render(E),So(m,E,O);P!==null&&C===0&&(T.updateMultisampleRenderTarget(P),T.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(y,E,O),oe.resetDefaultState(),x=-1,v=null,M.pop(),M.length>0?(p=M[M.length-1],at===!0&&ct.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function xr(E,O,q,Z){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){Z&&yt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(dt);const xt=j.update(E),Et=E.material;Et.visible&&m.push(E,xt,Et,q,yt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Y.intersectsObject(E))){const xt=j.update(E),Et=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),yt.copy(E.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),yt.copy(xt.boundingSphere.center)),yt.applyMatrix4(E.matrixWorld).applyMatrix4(dt)),Array.isArray(Et)){const wt=xt.groups;for(let Bt=0,zt=wt.length;Bt<zt;Bt++){const It=wt[Bt],Kt=Et[It.materialIndex];Kt&&Kt.visible&&m.push(E,xt,Kt,q,yt.z,It)}}else Et.visible&&m.push(E,xt,Et,q,yt.z,null)}}const lt=E.children;for(let xt=0,Et=lt.length;xt<Et;xt++)xr(lt[xt],O,q,Z)}function So(E,O,q,Z){const k=E.opaque,lt=E.transmissive,xt=E.transparent;p.setupLightsView(q),at===!0&&ct.setGlobalState(y.clippingPlanes,q),Z&&rt.viewport(w.copy(Z)),k.length>0&&Ms(k,O,q),lt.length>0&&Ms(lt,O,q),xt.length>0&&Ms(xt,O,q),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function bo(E,O,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new Zn(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?_s:gn,minFilter:cn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const lt=p.state.transmissionRenderTarget[Z.id],xt=Z.viewport||w;lt.setSize(xt.z*y.transmissionResolutionScale,xt.w*y.transmissionResolutionScale);const Et=y.getRenderTarget();y.setRenderTarget(lt),y.getClearColor(N),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),X&&Nt.render(q);const wt=y.toneMapping;y.toneMapping=mn;const Bt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),at===!0&&ct.setGlobalState(y.clippingPlanes,Z),Ms(E,q,Z),T.updateMultisampleRenderTarget(lt),T.updateRenderTargetMipmap(lt),it.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let It=0,Kt=O.length;It<Kt;It++){const te=O[It],_e=te.object,me=te.geometry,Jt=te.material,Ut=te.group;if(Jt.side===fn&&_e.layers.test(Z.layers)){const Ce=Jt.side;Jt.side=Pe,Jt.needsUpdate=!0,Eo(_e,q,Z,me,Jt,Ut),Jt.side=Ce,Jt.needsUpdate=!0,zt=!0}}zt===!0&&(T.updateMultisampleRenderTarget(lt),T.updateRenderTargetMipmap(lt))}y.setRenderTarget(Et),y.setClearColor(N,G),Bt!==void 0&&(Z.viewport=Bt),y.toneMapping=wt}function Ms(E,O,q){const Z=O.isScene===!0?O.overrideMaterial:null;for(let k=0,lt=E.length;k<lt;k++){const xt=E[k],Et=xt.object,wt=xt.geometry,Bt=Z===null?xt.material:Z,zt=xt.group;Et.layers.test(q.layers)&&Eo(Et,O,q,wt,Bt,zt)}}function Eo(E,O,q,Z,k,lt){E.onBeforeRender(y,O,q,Z,k,lt),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(y,O,q,Z,E,lt),k.transparent===!0&&k.side===fn&&k.forceSinglePass===!1?(k.side=Pe,k.needsUpdate=!0,y.renderBufferDirect(q,O,Z,k,E,lt),k.side=Nn,k.needsUpdate=!0,y.renderBufferDirect(q,O,Z,k,E,lt),k.side=fn):y.renderBufferDirect(q,O,Z,k,E,lt),E.onAfterRender(y,O,q,Z,k,lt)}function ys(E,O,q){O.isScene!==!0&&(O=Gt);const Z=pt.get(E),k=p.state.lights,lt=p.state.shadowsArray,xt=k.state.version,Et=Rt.getParameters(E,k.state,lt,O,q),wt=Rt.getProgramCacheKey(Et);let Bt=Z.programs;Z.environment=E.isMeshStandardMaterial?O.environment:null,Z.fog=O.fog,Z.envMap=(E.isMeshStandardMaterial?V:b).get(E.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Bt===void 0&&(E.addEventListener("dispose",Ht),Bt=new Map,Z.programs=Bt);let zt=Bt.get(wt);if(zt!==void 0){if(Z.currentProgram===zt&&Z.lightsStateVersion===xt)return Ao(E,Et),zt}else Et.uniforms=Rt.getUniforms(E),E.onBeforeCompile(Et,y),zt=Rt.acquireProgram(Et,wt),Bt.set(wt,zt),Z.uniforms=Et.uniforms;const It=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(It.clippingPlanes=ct.uniform),Ao(E,Et),Z.needsLights=Gc(E),Z.lightsStateVersion=xt,Z.needsLights&&(It.ambientLightColor.value=k.state.ambient,It.lightProbe.value=k.state.probe,It.directionalLights.value=k.state.directional,It.directionalLightShadows.value=k.state.directionalShadow,It.spotLights.value=k.state.spot,It.spotLightShadows.value=k.state.spotShadow,It.rectAreaLights.value=k.state.rectArea,It.ltc_1.value=k.state.rectAreaLTC1,It.ltc_2.value=k.state.rectAreaLTC2,It.pointLights.value=k.state.point,It.pointLightShadows.value=k.state.pointShadow,It.hemisphereLights.value=k.state.hemi,It.directionalShadowMap.value=k.state.directionalShadowMap,It.directionalShadowMatrix.value=k.state.directionalShadowMatrix,It.spotShadowMap.value=k.state.spotShadowMap,It.spotLightMatrix.value=k.state.spotLightMatrix,It.spotLightMap.value=k.state.spotLightMap,It.pointShadowMap.value=k.state.pointShadowMap,It.pointShadowMatrix.value=k.state.pointShadowMatrix),Z.currentProgram=zt,Z.uniformsList=null,zt}function To(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=ir.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Ao(E,O){const q=pt.get(E);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function zc(E,O,q,Z,k){O.isScene!==!0&&(O=Gt),T.resetTextureUnits();const lt=O.fog,xt=Z.isMeshStandardMaterial?O.environment:null,Et=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:qi,wt=(Z.isMeshStandardMaterial?V:b).get(Z.envMap||xt),Bt=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,zt=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),It=!!q.morphAttributes.position,Kt=!!q.morphAttributes.normal,te=!!q.morphAttributes.color;let _e=mn;Z.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(_e=y.toneMapping);const me=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Jt=me!==void 0?me.length:0,Ut=pt.get(Z),Ce=p.state.lights;if(at===!0&&(ht===!0||E!==v)){const Fe=E===v&&Z.id===x;ct.setState(Z,E,Fe)}let ee=!1;Z.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Ce.state.version||Ut.outputColorSpace!==Et||k.isBatchedMesh&&Ut.batching===!1||!k.isBatchedMesh&&Ut.batching===!0||k.isBatchedMesh&&Ut.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ut.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ut.instancing===!1||!k.isInstancedMesh&&Ut.instancing===!0||k.isSkinnedMesh&&Ut.skinning===!1||!k.isSkinnedMesh&&Ut.skinning===!0||k.isInstancedMesh&&Ut.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ut.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ut.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ut.instancingMorph===!1&&k.morphTexture!==null||Ut.envMap!==wt||Z.fog===!0&&Ut.fog!==lt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==ct.numPlanes||Ut.numIntersection!==ct.numIntersection)||Ut.vertexAlphas!==Bt||Ut.vertexTangents!==zt||Ut.morphTargets!==It||Ut.morphNormals!==Kt||Ut.morphColors!==te||Ut.toneMapping!==_e||Ut.morphTargetsCount!==Jt)&&(ee=!0):(ee=!0,Ut.__version=Z.version);let sn=Ut.currentProgram;ee===!0&&(sn=ys(Z,O,k));let fi=!1,Xe=!1,Ji=!1;const he=sn.getUniforms(),$e=Ut.uniforms;if(rt.useProgram(sn.program)&&(fi=!0,Xe=!0,Ji=!0),Z.id!==x&&(x=Z.id,Xe=!0),fi||v!==E){rt.buffers.depth.getReversed()?(st.copy(E.projectionMatrix),$h(st),Jh(st),he.setValue(A,"projectionMatrix",st)):he.setValue(A,"projectionMatrix",E.projectionMatrix),he.setValue(A,"viewMatrix",E.matrixWorldInverse);const Ge=he.map.cameraPosition;Ge!==void 0&&Ge.setValue(A,Dt.setFromMatrixPosition(E.matrixWorld)),ft.logarithmicDepthBuffer&&he.setValue(A,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&he.setValue(A,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,Xe=!0,Ji=!0)}if(k.isSkinnedMesh){he.setOptional(A,k,"bindMatrix"),he.setOptional(A,k,"bindMatrixInverse");const Fe=k.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),he.setValue(A,"boneTexture",Fe.boneTexture,T))}k.isBatchedMesh&&(he.setOptional(A,k,"batchingTexture"),he.setValue(A,"batchingTexture",k._matricesTexture,T),he.setOptional(A,k,"batchingIdTexture"),he.setValue(A,"batchingIdTexture",k._indirectTexture,T),he.setOptional(A,k,"batchingColorTexture"),k._colorsTexture!==null&&he.setValue(A,"batchingColorTexture",k._colorsTexture,T));const Je=q.morphAttributes;if((Je.position!==void 0||Je.normal!==void 0||Je.color!==void 0)&&Ot.update(k,q,sn),(Xe||Ut.receiveShadow!==k.receiveShadow)&&(Ut.receiveShadow=k.receiveShadow,he.setValue(A,"receiveShadow",k.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&($e.envMap.value=wt,$e.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&O.environment!==null&&($e.envMapIntensity.value=O.environmentIntensity),Xe&&(he.setValue(A,"toneMappingExposure",y.toneMappingExposure),Ut.needsLights&&kc($e,Ji),lt&&Z.fog===!0&&gt.refreshFogUniforms($e,lt),gt.refreshMaterialUniforms($e,Z,H,W,p.state.transmissionRenderTarget[E.id]),ir.upload(A,To(Ut),$e,T)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ir.upload(A,To(Ut),$e,T),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&he.setValue(A,"center",k.center),he.setValue(A,"modelViewMatrix",k.modelViewMatrix),he.setValue(A,"normalMatrix",k.normalMatrix),he.setValue(A,"modelMatrix",k.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Fe=Z.uniformsGroups;for(let Ge=0,vr=Fe.length;Ge<vr;Ge++){const $n=Fe[Ge];F.update($n,sn),F.bind($n,sn)}}return sn}function kc(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Gc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,O,q){pt.get(E.texture).__webglTexture=O,pt.get(E.depthTexture).__webglTexture=q;const Z=pt.get(E);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=q===void 0,Z.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,O){const q=pt.get(E);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0};const Hc=A.createFramebuffer();this.setRenderTarget=function(E,O=0,q=0){P=E,R=O,C=q;let Z=!0,k=null,lt=!1,xt=!1;if(E){const wt=pt.get(E);if(wt.__useDefaultFramebuffer!==void 0)rt.bindFramebuffer(A.FRAMEBUFFER,null),Z=!1;else if(wt.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(wt.__hasExternalTextures)T.rebindTextures(E,pt.get(E.texture).__webglTexture,pt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const It=E.depthTexture;if(wt.__boundDepthTexture!==It){if(It!==null&&pt.has(It)&&(E.width!==It.image.width||E.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}const Bt=E.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(xt=!0);const zt=pt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(zt[O])?k=zt[O][q]:k=zt[O],lt=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?k=pt.get(E).__webglMultisampledFramebuffer:Array.isArray(zt)?k=zt[q]:k=zt,w.copy(E.viewport),U.copy(E.scissor),D=E.scissorTest}else w.copy(ot).multiplyScalar(H).floor(),U.copy(ut).multiplyScalar(H).floor(),D=Lt;if(q!==0&&(k=Hc),rt.bindFramebuffer(A.FRAMEBUFFER,k)&&Z&&rt.drawBuffers(E,k),rt.viewport(w),rt.scissor(U),rt.setScissorTest(D),lt){const wt=pt.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+O,wt.__webglTexture,q)}else if(xt){const wt=pt.get(E.texture),Bt=O;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,wt.__webglTexture,q,Bt)}else if(E!==null&&q!==0){const wt=pt.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,wt.__webglTexture,q)}x=-1},this.readRenderTargetPixels=function(E,O,q,Z,k,lt,xt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xt!==void 0&&(Et=Et[xt]),Et){rt.bindFramebuffer(A.FRAMEBUFFER,Et);try{const wt=E.texture,Bt=wt.format,zt=wt.type;if(!ft.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-Z&&q>=0&&q<=E.height-k&&A.readPixels(O,q,Z,k,Wt.convert(Bt),Wt.convert(zt),lt)}finally{const wt=P!==null?pt.get(P).__webglFramebuffer:null;rt.bindFramebuffer(A.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(E,O,q,Z,k,lt,xt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xt!==void 0&&(Et=Et[xt]),Et){const wt=E.texture,Bt=wt.format,zt=wt.type;if(!ft.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=E.width-Z&&q>=0&&q<=E.height-k){rt.bindFramebuffer(A.FRAMEBUFFER,Et);const It=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,It),A.bufferData(A.PIXEL_PACK_BUFFER,lt.byteLength,A.STREAM_READ),A.readPixels(O,q,Z,k,Wt.convert(Bt),Wt.convert(zt),0);const Kt=P!==null?pt.get(P).__webglFramebuffer:null;rt.bindFramebuffer(A.FRAMEBUFFER,Kt);const te=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Kh(A,te,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,It),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,lt),A.deleteBuffer(It),A.deleteSync(te),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,O=null,q=0){E.isTexture!==!0&&(si("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,E=arguments[1]);const Z=Math.pow(2,-q),k=Math.floor(E.image.width*Z),lt=Math.floor(E.image.height*Z),xt=O!==null?O.x:0,Et=O!==null?O.y:0;T.setTexture2D(E,0),A.copyTexSubImage2D(A.TEXTURE_2D,q,0,0,xt,Et,k,lt),rt.unbindTexture()};const Vc=A.createFramebuffer(),Wc=A.createFramebuffer();this.copyTextureToTexture=function(E,O,q=null,Z=null,k=0,lt=null){E.isTexture!==!0&&(si("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,E=arguments[1],O=arguments[2],lt=arguments[3]||0,q=null),lt===null&&(k!==0?(si("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=k,k=0):lt=0);let xt,Et,wt,Bt,zt,It,Kt,te,_e;const me=E.isCompressedTexture?E.mipmaps[lt]:E.image;if(q!==null)xt=q.max.x-q.min.x,Et=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,Bt=q.min.x,zt=q.min.y,It=q.isBox3?q.min.z:0;else{const Je=Math.pow(2,-k);xt=Math.floor(me.width*Je),Et=Math.floor(me.height*Je),E.isDataArrayTexture?wt=me.depth:E.isData3DTexture?wt=Math.floor(me.depth*Je):wt=1,Bt=0,zt=0,It=0}Z!==null?(Kt=Z.x,te=Z.y,_e=Z.z):(Kt=0,te=0,_e=0);const Jt=Wt.convert(O.format),Ut=Wt.convert(O.type);let Ce;O.isData3DTexture?(T.setTexture3D(O,0),Ce=A.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(T.setTexture2DArray(O,0),Ce=A.TEXTURE_2D_ARRAY):(T.setTexture2D(O,0),Ce=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,O.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,O.unpackAlignment);const ee=A.getParameter(A.UNPACK_ROW_LENGTH),sn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),fi=A.getParameter(A.UNPACK_SKIP_PIXELS),Xe=A.getParameter(A.UNPACK_SKIP_ROWS),Ji=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,me.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,me.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Bt),A.pixelStorei(A.UNPACK_SKIP_ROWS,zt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,It);const he=E.isDataArrayTexture||E.isData3DTexture,$e=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const Je=pt.get(E),Fe=pt.get(O),Ge=pt.get(Je.__renderTarget),vr=pt.get(Fe.__renderTarget);rt.bindFramebuffer(A.READ_FRAMEBUFFER,Ge.__webglFramebuffer),rt.bindFramebuffer(A.DRAW_FRAMEBUFFER,vr.__webglFramebuffer);for(let $n=0;$n<wt;$n++)he&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,pt.get(E).__webglTexture,k,It+$n),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,pt.get(O).__webglTexture,lt,_e+$n)),A.blitFramebuffer(Bt,zt,xt,Et,Kt,te,xt,Et,A.DEPTH_BUFFER_BIT,A.NEAREST);rt.bindFramebuffer(A.READ_FRAMEBUFFER,null),rt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(k!==0||E.isRenderTargetTexture||pt.has(E)){const Je=pt.get(E),Fe=pt.get(O);rt.bindFramebuffer(A.READ_FRAMEBUFFER,Vc),rt.bindFramebuffer(A.DRAW_FRAMEBUFFER,Wc);for(let Ge=0;Ge<wt;Ge++)he?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Je.__webglTexture,k,It+Ge):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Je.__webglTexture,k),$e?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Fe.__webglTexture,lt,_e+Ge):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Fe.__webglTexture,lt),k!==0?A.blitFramebuffer(Bt,zt,xt,Et,Kt,te,xt,Et,A.COLOR_BUFFER_BIT,A.NEAREST):$e?A.copyTexSubImage3D(Ce,lt,Kt,te,_e+Ge,Bt,zt,xt,Et):A.copyTexSubImage2D(Ce,lt,Kt,te,Bt,zt,xt,Et);rt.bindFramebuffer(A.READ_FRAMEBUFFER,null),rt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else $e?E.isDataTexture||E.isData3DTexture?A.texSubImage3D(Ce,lt,Kt,te,_e,xt,Et,wt,Jt,Ut,me.data):O.isCompressedArrayTexture?A.compressedTexSubImage3D(Ce,lt,Kt,te,_e,xt,Et,wt,Jt,me.data):A.texSubImage3D(Ce,lt,Kt,te,_e,xt,Et,wt,Jt,Ut,me):E.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,lt,Kt,te,xt,Et,Jt,Ut,me.data):E.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,lt,Kt,te,me.width,me.height,Jt,me.data):A.texSubImage2D(A.TEXTURE_2D,lt,Kt,te,xt,Et,Jt,Ut,me);A.pixelStorei(A.UNPACK_ROW_LENGTH,ee),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,sn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,fi),A.pixelStorei(A.UNPACK_SKIP_ROWS,Xe),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ji),lt===0&&O.generateMipmaps&&A.generateMipmap(Ce),rt.unbindTexture()},this.copyTextureToTexture3D=function(E,O,q=null,Z=null,k=0){return E.isTexture!==!0&&(si("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Z=arguments[1]||null,E=arguments[2],O=arguments[3],k=arguments[4]||0),si('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,O,q,Z,k)},this.initRenderTarget=function(E){pt.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),rt.unbindTexture()},this.resetState=function(){R=0,C=0,P=null,rt.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}class J0 extends Za{constructor(){super();const t=new Fn;t.deleteAttribute("uv");const e=new Ve({side:Pe}),n=new Ve,r=new Cc(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new kt(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new kt(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new kt(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new kt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new kt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new kt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new kt(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new kt(t,Di(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new kt(t,Di(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new kt(t,Di(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new kt(t,Di(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new kt(t,Di(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new kt(t,Di(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Di(i){const t=new hn;return t.color.setScalar(i),t}const j0=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];function Ke(i,t,e){return i+(t-i)*e}function Ft(i,t,e){return i<t?t:i>e?e:i}function ue(i,t,e){const n=Ft(e,0,1);return{r:Ke(i.r,t.r,n),g:Ke(i.g,t.g,n),b:Ke(i.b,t.b,n)}}function qn(i,t,e){const n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453123;return n-Math.floor(n)}function sr(i,t,e){const n=Math.floor(i),r=Math.floor(t),s=i-n,a=t-r,o=s*s*(3-2*s),l=a*a*(3-2*a),c=qn(n,r,e),h=qn(n+1,r,e),u=qn(n,r+1,e),d=qn(n+1,r+1,e);return Ke(Ke(c,h,o),Ke(u,d,o),l)}function ia(i,t,e){let n=0,r=.54,s=1;for(let a=0;a<3;a+=1)n+=r*sr(i*s,t*s,e+a*19.3),s*=2.08,r*=.48;return n}function ve(i,t,e,n,r,s){const a=Math.min(s,n*.5,r*.5);i.beginPath(),i.moveTo(t+a,e),i.lineTo(t+n-a,e),i.quadraticCurveTo(t+n,e,t+n,e+a),i.lineTo(t+n,e+r-a),i.quadraticCurveTo(t+n,e+r,t+n-a,e+r),i.lineTo(t+a,e+r),i.quadraticCurveTo(t,e+r,t,e+r-a),i.lineTo(t,e+a),i.quadraticCurveTo(t,e,t+a,e),i.closePath()}const Q0={steak:[{stop:0,color:{r:190,g:64,b:58}},{stop:.4,color:{r:162,g:82,b:62}},{stop:.72,color:{r:158,g:88,b:32}},{stop:.96,color:{r:114,g:54,b:18}},{stop:1.15,color:{r:62,g:29,b:14}},{stop:1.32,color:{r:24,g:20,b:18}}],gyoza:[{stop:0,color:{r:246,g:237,b:217}},{stop:.42,color:{r:238,g:212,b:152}},{stop:.74,color:{r:212,g:138,b:42}},{stop:.98,color:{r:158,g:82,b:20}},{stop:1.16,color:{r:82,g:38,b:14}},{stop:1.34,color:{r:24,g:19,b:17}}],phone:[{stop:0,color:{r:162,g:172,b:166}},{stop:.42,color:{r:196,g:168,b:120}},{stop:.76,color:{r:204,g:132,b:44}},{stop:1,color:{r:146,g:76,b:22}},{stop:1.16,color:{r:66,g:32,b:16}},{stop:1.34,color:{r:22,g:18,b:18}}],tv:[{stop:0,color:{r:214,g:198,b:168}},{stop:.42,color:{r:224,g:186,b:116}},{stop:.76,color:{r:206,g:132,b:42}},{stop:1,color:{r:146,g:74,b:22}},{stop:1.16,color:{r:72,g:34,b:15}},{stop:1.34,color:{r:24,g:19,b:17}}],"mini-pan":[{stop:0,color:{r:52,g:57,b:64}},{stop:.45,color:{r:112,g:82,b:48}},{stop:.78,color:{r:194,g:120,b:38}},{stop:1.02,color:{r:156,g:76,b:22}},{stop:1.18,color:{r:68,g:32,b:16}},{stop:1.34,color:{r:22,g:18,b:17}}]},tg={steak:[{maxCook:.35,color:{r:228,g:92,b:86}},{maxCook:.66,color:{r:204,g:116,b:68}},{maxCook:.95,color:{r:176,g:94,b:32}},{maxCook:1.14,color:{r:116,g:56,b:22}},{maxCook:9.9,color:{r:42,g:32,b:30}}],gyoza:[{maxCook:.36,color:{r:254,g:244,b:220}},{maxCook:.66,color:{r:248,g:214,b:132}},{maxCook:.98,color:{r:224,g:142,b:38}},{maxCook:1.16,color:{r:146,g:74,b:22}},{maxCook:9.9,color:{r:40,g:31,b:28}}],phone:[{maxCook:.36,color:{r:174,g:188,b:180}},{maxCook:.68,color:{r:234,g:188,b:108}},{maxCook:1,color:{r:218,g:136,b:42}},{maxCook:1.16,color:{r:126,g:64,b:24}},{maxCook:9.9,color:{r:36,g:28,b:28}}],tv:[{maxCook:.36,color:{r:232,g:216,b:184}},{maxCook:.68,color:{r:242,g:194,b:104}},{maxCook:1,color:{r:218,g:138,b:40}},{maxCook:1.16,color:{r:132,g:66,b:24}},{maxCook:9.9,color:{r:38,g:30,b:28}}],"mini-pan":[{maxCook:.38,color:{r:66,g:72,b:82}},{maxCook:.7,color:{r:158,g:112,b:56}},{maxCook:1.02,color:{r:216,g:134,b:42}},{maxCook:1.18,color:{r:118,g:58,b:24}},{maxCook:9.9,color:{r:34,g:28,b:26}}]},eg={steak:[{r:212,g:76,b:72},{r:184,g:100,b:64},{r:168,g:92,b:32},{r:112,g:52,b:20},{r:58,g:28,b:16},{r:28,g:22,b:22}],gyoza:[{r:250,g:240,b:214},{r:242,g:208,b:136},{r:218,g:140,b:40},{r:154,g:80,b:22},{r:82,g:40,b:16},{r:28,g:22,b:20}],phone:[{r:168,g:180,b:174},{r:220,g:178,b:104},{r:208,g:132,b:42},{r:142,g:72,b:22},{r:68,g:32,b:18},{r:24,g:20,b:20}],tv:[{r:222,g:206,b:174},{r:234,g:188,b:106},{r:212,g:134,b:40},{r:144,g:72,b:22},{r:72,g:34,b:16},{r:26,g:20,b:18}],"mini-pan":[{r:60,g:66,b:76},{r:140,g:98,b:50},{r:204,g:126,b:40},{r:144,g:70,b:22},{r:68,g:32,b:16},{r:24,g:20,b:18}]};function Fl(i,t){const e=Q0[i];if(t<=e[0].stop){const r=e[0].color;return{r:r.r,g:r.g,b:r.b}}for(let r=1;r<e.length;r+=1)if(t<=e[r].stop){const s=e[r-1],a=e[r],o=(t-s.stop)/Math.max(1e-4,a.stop-s.stop);return ue(s.color,a.color,o)}const n=e[e.length-1].color;return{r:n.r,g:n.g,b:n.b}}function Nl(i,t){const e=tg[i];for(let r=0;r<e.length;r+=1)if(t<=e[r].maxCook){const s=e[r].color;return{r:s.r,g:s.g,b:s.b}}const n=e[e.length-1].color;return{r:n.r,g:n.g,b:n.b}}function Ol(i,t,e,n){const r=eg[i],s=Ft(t/1.34,0,1)*(r.length-1),a=Math.floor(s),o=Math.min(r.length-1,a+1),l=s-a,c=(j0[(n&3)*4+(e&3)]+.5)/16,h=l>c?r[o]:r[a];return{r:h.r,g:h.g,b:h.b}}function ng(i,t,e,n,r){const s=Ft(n,0,1)*(t-1),a=Ft(r,0,1)*(e-1),o=Math.floor(s),l=Math.floor(a),c=Math.min(t-1,o+1),h=Math.min(e-1,l+1),u=s-o,d=a-l,f=i[l*t+o],g=i[l*t+c],_=i[h*t+o],m=i[h*t+c];return Ke(Ke(f,g,u),Ke(_,m,u),d)}function ig(i,t,e,n){if(i!=="phone"&&i!=="tv"&&i!=="mini-pan"&&i!=="gyoza")return null;const r=document.createElement("canvas");r.width=e,r.height=n;const s=r.getContext("2d"),a=new Uint8Array(e*n);if(i==="gyoza"&&t==="B"){s.fillStyle="#F5EAD2",s.fillRect(0,0,e,n);const o=s.createRadialGradient(e*.5,n*.62,e*.04,e*.5,n*.62,e*.44);o.addColorStop(0,"rgba(232, 198, 152, 0.42)"),o.addColorStop(.55,"rgba(240, 218, 178, 0.22)"),o.addColorStop(1,"rgba(245, 234, 210, 0)"),s.fillStyle=o,s.fillRect(0,0,e,n),s.strokeStyle="#C9AE82",s.lineWidth=Math.max(3,n*.055),s.beginPath(),s.moveTo(e*.04,n*.66),s.quadraticCurveTo(e*.5,n*.04,e*.96,n*.66),s.stroke();const l=7;for(let h=0;h<l;h+=1){const d=.12+(h+.5)/l*.76,f=.14+Math.pow((d-.5)*2,2)*.36,g=e*d,_=n*f,m=(d-.5)*.14,p=e*(d-m),S=n*(f+.36);s.strokeStyle="rgba(154, 118, 72, 0.76)",s.lineWidth=Math.max(2.6,e*.025),s.lineCap="round",s.beginPath(),s.moveTo(g,_),s.quadraticCurveTo(g+e*.025,(_+S)*.52,p,S),s.stroke(),s.strokeStyle="rgba(255, 251, 240, 0.9)",s.lineWidth=Math.max(2,e*.018),s.beginPath(),s.moveTo(g+e*.024,_+1),s.quadraticCurveTo(g+e*.046,(_+S)*.52,p+e*.018,S-2),s.stroke()}return{baseCool:new Uint8ClampedArray(s.getImageData(0,0,e,n).data)}}if(i==="gyoza"&&t==="A"){s.fillStyle="#F3E7CC",s.fillRect(0,0,e,n);const o=s.createRadialGradient(e*.5,n*.52,e*.08,e*.5,n*.52,e*.44);o.addColorStop(0,"rgba(235, 214, 174, 0.55)"),o.addColorStop(.7,"rgba(240, 224, 188, 0.2)"),o.addColorStop(1,"rgba(210, 184, 138, 0.45)"),s.fillStyle=o,s.fillRect(0,0,e,n),s.strokeStyle="rgba(182, 146, 92, 0.42)",s.lineWidth=1.4;for(let c=0;c<14;c+=1){const h=c/14*Math.PI*2,u=e*(.5+Math.cos(h)*.36),d=n*(.54+Math.sin(h)*.28);s.beginPath(),s.arc(u,d,Math.max(2.5,e*.028),0,Math.PI*2),s.stroke()}return{baseCool:new Uint8ClampedArray(s.getImageData(0,0,e,n).data)}}if(i==="phone"&&t==="A"){const o=_=>{s.fillStyle="#181C22",s.fillRect(0,0,e,n);const m=Math.max(4,Math.round(e*.055)),p=Math.max(5,Math.round(n*.036)),S=e-m*2,M=n-p*2;ve(s,m,p,S,M,Math.round(e*.12));const y=s.createLinearGradient(0,p,S,p+M);_?(y.addColorStop(0,"#2B1726"),y.addColorStop(.45,"#592338"),y.addColorStop(.8,"#9A3D2C"),y.addColorStop(1,"#261420")):(y.addColorStop(0,"#162447"),y.addColorStop(.45,"#26437A"),y.addColorStop(.78,"#C86D4A"),y.addColorStop(1,"#1E2544")),s.fillStyle=y,s.fill(),s.save(),ve(s,m,p,S,M,Math.round(e*.12)),s.clip();const L=s.createRadialGradient(e*.28,n*.42,2,e*.28,n*.42,e*.42);L.addColorStop(0,_?"rgba(255, 118, 66, 0.55)":"rgba(110, 198, 255, 0.44)"),L.addColorStop(1,"rgba(0, 0, 0, 0)"),s.fillStyle=L,s.fillRect(m,p,S,M);const R=s.createRadialGradient(e*.78,n*.68,2,e*.78,n*.68,e*.44);R.addColorStop(0,"rgba(255, 186, 102, 0.42)"),R.addColorStop(1,"rgba(0, 0, 0, 0)"),s.fillStyle=R,s.fillRect(m,p,S,M);const C=S*.31,P=Math.max(6,M*.036);ve(s,(e-C)*.5,p+M*.022,C,P,P*.5),s.fillStyle="#090B0E",s.fill();const x=p+M*.048,v=m+S*.075;s.fillStyle="#F5F8FF";for(let ut=0;ut<4;ut+=1){const Lt=Math.max(2,Math.round((ut+1)*M*.0065)),Y=Math.max(2,Math.round(S*.02));s.fillRect(v+ut*(Y+1.5),x-Lt,Y,Lt)}const w=S*.145,U=Math.max(5,M*.028),D=m+S-w-S*.08,N=x-U+1;s.strokeStyle=_?"#FF5247":"#F2F6FF",s.lineWidth=Math.max(1.2,e*.01),ve(s,D,N,w,U,2.5),s.stroke(),s.fillStyle=_?"#FF4136":"#57E37A";const G=_?.28:.82;if(s.fillRect(D+2,N+2,Math.max(2,(w-4)*G),Math.max(2,U-4)),s.fillStyle=_?"#FF5247":"#F2F6FF",s.fillRect(D+w+1,N+U*.26,2,U*.48),s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(240, 245, 255, 0.88)",s.font=`600 ${Math.max(8,Math.round(e*.072))}px Inter, -apple-system, sans-serif`,s.fillText("FRI  DEC 18",e*.5,p+M*.145),s.fillStyle="#FFFFFF",s.font=`800 ${Math.max(18,Math.round(e*.255))}px Inter, -apple-system, sans-serif`,s.fillText("02:52",e*.5,p+M*.255),_){const ut=m+S*.08,Lt=p+M*.355,Y=S*.84,at=M*.12;ve(s,ut,Lt,Y,at,10),s.fillStyle="rgba(224, 46, 36, 0.92)",s.fill(),s.strokeStyle="rgba(255, 214, 130, 0.9)",s.lineWidth=1.5,s.stroke(),s.fillStyle="#FFF9E8",s.font=`800 ${Math.max(8,Math.round(e*.075))}px Inter, sans-serif`,s.fillText("⚠ TEMP HIGH",e*.5,Lt+at*.42),s.fillStyle="#FFE4A8",s.font=`600 ${Math.max(6,Math.round(e*.056))}px Inter, sans-serif`,s.fillText("机身过热 · 195°C",e*.5,Lt+at*.76)}const B=_?.515:.465;[{accent:"#F29F38",title:"Sizzle",sub:"油温已就绪 · 翻面提醒"},{accent:"#48C774",title:"Battery",sub:_?"温度过高暂停充电":"98% · 正在待机"}].forEach((ut,Lt)=>{const Y=p+M*(B+Lt*.155),at=m+S*.07,ht=S*.86,st=M*.13;ve(s,at,Y,ht,st,10),s.fillStyle="rgba(255, 255, 255, 0.22)",s.fill(),s.strokeStyle="rgba(255, 255, 255, 0.28)",s.lineWidth=1,s.stroke();const dt=st*.56;ve(s,at+8,Y+(st-dt)*.5,dt,dt,4),s.fillStyle=ut.accent,s.fill(),s.textAlign="left",s.fillStyle="#FFFFFF",s.font=`700 ${Math.max(7,Math.round(e*.064))}px Inter, sans-serif`,s.fillText(ut.title,at+dt+14,Y+st*.36),s.fillStyle="rgba(245, 248, 255, 0.84)",s.font=`500 ${Math.max(6,Math.round(e*.05))}px Inter, sans-serif`,s.fillText(ut.sub,at+dt+14,Y+st*.72)});const H=Math.max(5,S*.072),J=p+M*.885;for(const ut of[m+S*.18,m+S*.82])s.beginPath(),s.arc(ut,J,H,0,Math.PI*2),s.fillStyle="rgba(15, 20, 32, 0.52)",s.fill(),s.strokeStyle="rgba(255, 255, 255, 0.28)",s.lineWidth=1,s.stroke(),s.beginPath(),s.arc(ut,J,H*.34,0,Math.PI*2),s.fillStyle="rgba(255, 255, 255, 0.82)",s.fill();const Q=S*.36,ot=Math.max(2.5,M*.014);ve(s,(e-Q)*.5,p+M*.955,Q,ot,ot*.5),s.fillStyle="rgba(255, 255, 255, 0.9)",s.fill(),s.restore()};o(!1);const l=new Uint8ClampedArray(s.getImageData(0,0,e,n).data);o(!0);const c=new Uint8ClampedArray(s.getImageData(0,0,e,n).data),h=document.createElement("canvas");h.width=e,h.height=n;const u=h.getContext("2d");u.fillStyle="#000000",u.fillRect(0,0,e,n);const d=[{cx:e*.42,cy:n*.38,rays:11,maxR:e*.65},{cx:e*.66,cy:n*.68,rays:9,maxR:e*.52}];u.strokeStyle="#FFFFFF";for(const _ of d){for(let m=0;m<_.rays;m+=1){const p=m/_.rays*Math.PI*2+.21;u.lineWidth=m%3===0?1.8:1.1,u.beginPath(),u.moveTo(_.cx,_.cy);let S=_.cx,M=_.cy;for(let y=1;y<=6;y+=1){const L=(qn(m*13+y,_.rays,91)-.5)*.36,R=_.maxR/6*(.75+qn(y,m,44)*.5);S+=Math.cos(p+L)*R,M+=Math.sin(p+L)*R,u.lineTo(S,M)}u.stroke()}u.lineWidth=.95;for(const m of[_.maxR*.18,_.maxR*.36,_.maxR*.56]){u.beginPath();for(let p=0;p<=_.rays;p+=1){const S=p/_.rays*Math.PI*2+.21,M=.86+qn(p,Math.round(m),77)*.28,y=_.cx+Math.cos(S)*m*M,L=_.cy+Math.sin(S)*m*M;p===0?u.moveTo(y,L):u.lineTo(y,L)}u.stroke()}}const f=u.getImageData(0,0,e,n).data,g=new Float32Array(e*n);for(let _=0;_<e*n;_+=1){g[_]=f[_*4]/255;const m=_%e,p=Math.floor(_/e);m>e*.05&&m<e*.95&&p>n*.035&&p<n*.965&&(a[_]=1)}return{baseCool:l,baseHot:c,crackMap:g,screenRegion:a}}if(i==="phone"&&t==="B"){const o=s.createLinearGradient(0,0,e,n);o.addColorStop(0,"#A9B5AE"),o.addColorStop(.5,"#9BA8A0"),o.addColorStop(1,"#8A9890"),s.fillStyle=o,s.fillRect(0,0,e,n),s.strokeStyle="rgba(54, 62, 58, 0.45)",s.lineWidth=Math.max(3,e*.025),ve(s,4,4,e-8,n-8,e*.14),s.stroke();const l=e*.095,c=n*.055,h=e*.44,u=e*.46;ve(s,l,c,h,u,e*.08),s.fillStyle="#87948C",s.fill(),s.strokeStyle="#55605A",s.lineWidth=2,s.stroke();const d=[[l+h*.29,c+u*.28],[l+h*.29,c+u*.72],[l+h*.72,c+u*.5]],f=h*.21;for(const[_,m]of d)s.beginPath(),s.arc(_,m,f+2.5,0,Math.PI*2),s.fillStyle="#626C66",s.fill(),s.beginPath(),s.arc(_,m,f,0,Math.PI*2),s.fillStyle="#141922",s.fill(),s.beginPath(),s.arc(_,m,f*.52,0,Math.PI*2),s.fillStyle="#203252",s.fill(),s.beginPath(),s.arc(_-f*.28,m-f*.28,f*.22,0,Math.PI*2),s.fillStyle="rgba(210, 232, 255, 0.78)",s.fill();return s.beginPath(),s.arc(l+h*.72,c+u*.22,f*.36,0,Math.PI*2),s.fillStyle="#F7E9C8",s.fill(),s.beginPath(),s.arc(l+h*.72,c+u*.78,f*.32,0,Math.PI*2),s.fillStyle="#20242A",s.fill(),s.strokeStyle="rgba(244, 248, 244, 0.36)",s.lineWidth=Math.max(3,e*.025),s.beginPath(),s.arc(e*.5,n*.52,e*.23,0,Math.PI*2),s.stroke(),s.beginPath(),s.moveTo(e*.5,n*.52+e*.29),s.lineTo(e*.5,n*.52+e*.42),s.stroke(),s.beginPath(),s.arc(e*.5,n*.52,e*.085,0,Math.PI*2),s.fillStyle="rgba(72, 82, 78, 0.45)",s.fill(),{baseCool:new Uint8ClampedArray(s.getImageData(0,0,e,n).data)}}if(i==="tv"&&t==="A"){s.fillStyle="#D4C3A3",s.fillRect(0,0,e,n),s.strokeStyle="#6B5C49",s.lineWidth=Math.max(3,e*.024),ve(s,5,5,e-10,n-10,14),s.stroke();const o=Math.round(e*.085),l=Math.round(n*.11),c=Math.round(e*.635),h=Math.round(n*.78);ve(s,o-5,l-5,c+10,h+10,16),s.fillStyle="#25262B",s.fill(),s.save(),ve(s,o,l,c,h,13),s.clip();const u=["#EBEBEB","#F2DC38","#36DCE4","#40D450","#DE44D4","#E03B34","#2C52E2"],d=c/u.length,f=h*.72;u.forEach((v,w)=>{s.fillStyle=v,s.fillRect(o+w*d,l,Math.ceil(d)+1,f)});const g=["#2C52E2","#1D1E22","#DE44D4","#1D1E22","#36DCE4","#1D1E22","#EBEBEB"],_=h*.1;g.forEach((v,w)=>{s.fillStyle=v,s.fillRect(o+w*d,l+f,Math.ceil(d)+1,_)});const m=l+f+_,p=h-f-_,S=["#1A3868","#FFFFFF","#46267C","#1D1E22","#2E3036","#16171A"],M=c/S.length;S.forEach((v,w)=>{s.fillStyle=v,s.fillRect(o+w*M,m,Math.ceil(M)+1,p+1)}),s.fillStyle="rgba(0, 0, 0, 0.16)";for(let v=l;v<l+h;v+=3)s.fillRect(o,v,c,1);const y=s.createRadialGradient(o+c*.45,l+h*.45,c*.18,o+c*.5,l+h*.5,c*.68);y.addColorStop(0,"rgba(255, 255, 255, 0.10)"),y.addColorStop(.7,"rgba(0, 0, 0, 0.06)"),y.addColorStop(1,"rgba(10, 12, 16, 0.52)"),s.fillStyle=y,s.fillRect(o,l,c,h),s.fillStyle="rgba(255, 255, 255, 0.24)",s.beginPath(),s.ellipse(o+c*.25,l+h*.22,c*.18,h*.08,-.35,0,Math.PI*2),s.fill(),s.restore();const L=Math.round(e*.765),R=l-2,C=Math.round(e*.165),P=h+4;ve(s,L,R,C,P,7),s.fillStyle="#3B3936",s.fill(),s.strokeStyle="#1E1D1B",s.lineWidth=1.5,s.stroke();for(const v of[R+P*.2,R+P*.44]){const w=L+C*.5,U=C*.34;s.beginPath(),s.arc(w,v,U+2.5,0,Math.PI*2),s.fillStyle="#C9BFA8",s.fill(),s.beginPath(),s.arc(w,v,U,0,Math.PI*2),s.fillStyle="#262523",s.fill(),s.strokeStyle="#F2EAD8",s.lineWidth=2,s.beginPath(),s.moveTo(w,v),s.lineTo(w+U*.68,v-U*.5),s.stroke()}s.beginPath(),s.arc(L+C*.5,R+P*.6,Math.max(2.5,C*.12),0,Math.PI*2),s.fillStyle="#FF4B3A",s.fill(),s.fillStyle="#181716";for(let v=0;v<6;v+=1){const w=R+P*.68+v*(P*.045);s.fillRect(L+C*.16,w,C*.68,Math.max(2,P*.022))}for(let v=l;v<l+h;v+=1)for(let w=o;w<o+c;w+=1)a[v*e+w]=1;return{baseCool:new Uint8ClampedArray(s.getImageData(0,0,e,n).data),screenRegion:a}}if(i==="tv"&&t==="B"){s.fillStyle="#B8AA92",s.fillRect(0,0,e,n),s.strokeStyle="#6D6150",s.lineWidth=Math.max(3,e*.022),ve(s,6,6,e-12,n-12,12),s.stroke();const o=(c,h)=>{for(let u=0;u<h;u+=1){const d=c+u*Math.round(n*.055);for(const f of[.12,.53])ve(s,e*f,d,e*.35,Math.max(3,n*.026),2),s.fillStyle="#36312C",s.fill()}};return o(n*.13,4),o(n*.68,4),ve(s,e*.24,n*.39,e*.52,n*.23,8),s.fillStyle="#423E39",s.fill(),s.strokeStyle="#E8D9BA",s.lineWidth=1.5,s.stroke(),s.beginPath(),s.moveTo(e*.34,n*.44),s.lineTo(e*.39,n*.56),s.lineTo(e*.29,n*.56),s.closePath(),s.fillStyle="#F2C13A",s.fill(),s.fillStyle="#F2EAD8",s.font=`700 ${Math.max(8,Math.round(e*.058))}px Inter, monospace`,s.textAlign="left",s.textBaseline="middle",s.fillText("CRT-TV",e*.43,n*.48),s.font=`600 ${Math.max(7,Math.round(e*.044))}px Inter, monospace`,s.fillStyle="#D6C6A8",s.fillText("220V · SIZZLE",e*.43,n*.56),{baseCool:new Uint8ClampedArray(s.getImageData(0,0,e,n).data)}}if(i==="mini-pan"&&t==="A"){const o=e*.5,l=n*.5,c=Math.min(e,n)*.48;s.fillStyle="#23272D",s.fillRect(0,0,e,n);const h=s.createRadialGradient(o,l,c*.08,o,l,c);h.addColorStop(0,"#323740"),h.addColorStop(.68,"#23272E"),h.addColorStop(.88,"#171A1F"),h.addColorStop(1,"#3D434D"),s.fillStyle=h,s.beginPath(),s.arc(o,l,c,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(255, 255, 255, 0.05)",s.lineWidth=1;for(let f=c*.16;f<c*.84;f+=c*.11)s.beginPath(),s.arc(o,l,f,0,Math.PI*2),s.stroke();s.strokeStyle="rgba(242, 184, 75, 0.72)",s.lineWidth=Math.max(3,c*.08),s.beginPath(),s.arc(o-c*.04,l+c*.03,c*.44,0,Math.PI*2),s.stroke();const u=s.createRadialGradient(o-c*.05,l,2,o,l,c*.48);return u.addColorStop(0,"rgba(242, 184, 75, 0.42)"),u.addColorStop(.75,"rgba(224, 148, 42, 0.24)"),u.addColorStop(1,"rgba(242, 184, 75, 0)"),s.fillStyle=u,s.beginPath(),s.arc(o,l,c*.5,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(130, 140, 154, 0.55)",s.lineWidth=Math.max(2,c*.06),s.beginPath(),s.arc(o,l,c*.9,0,Math.PI*2),s.stroke(),{baseCool:new Uint8ClampedArray(s.getImageData(0,0,e,n).data)}}if(i==="mini-pan"&&t==="B"){const o=e*.5,l=n*.5,c=Math.min(e,n)*.48;s.fillStyle="#262A30",s.fillRect(0,0,e,n);const h=s.createRadialGradient(o,l,c*.1,o,l,c);h.addColorStop(0,"#363C45"),h.addColorStop(.72,"#282C33"),h.addColorStop(1,"#1D2026"),s.fillStyle=h,s.beginPath(),s.arc(o,l,c,0,Math.PI*2),s.fill();for(const d of[.84,.64,.42])s.strokeStyle="#15181C",s.lineWidth=Math.max(3,c*.06),s.beginPath(),s.arc(o,l,c*d,0,Math.PI*2),s.stroke(),s.strokeStyle="#525A66",s.lineWidth=Math.max(1.5,c*.028),s.beginPath(),s.arc(o,l,c*d-1.5,0,Math.PI*2),s.stroke();return s.textAlign="center",s.textBaseline="middle",s.fillStyle="#737D8B",s.font=`800 ${Math.max(12,Math.round(e*.15))}px Georgia, serif`,s.fillText("NO.3",o,l-c*.06),s.font=`700 ${Math.max(7,Math.round(e*.068))}px Inter, sans-serif`,s.fillStyle="#606976",s.fillText("CAST IRON",o,l+c*.18),{baseCool:new Uint8ClampedArray(s.getImageData(0,0,e,n).data)}}return null}function to(i,t,e=128,n=84,r="A"){const s=document.createElement("canvas");s.width=e,s.height=n;const a=s.getContext("2d"),o=a.createImageData(e,n),l=document.createElement("canvas");l.width=e,l.height=n;const c=l.getContext("2d"),h=c.createImageData(e,n),u=document.createElement("canvas");u.width=e,u.height=n;const d=u.getContext("2d"),f=d.createImageData(e,n),g=ig(i,r,e,n),_=e*n,m=new Float32Array(_),p=new Float32Array(_),S=new Float32Array(_),M=new Float32Array(_),y=new Float32Array(_),L=new Float32Array(_);for(let R=0;R<n;R+=1){const C=R/Math.max(1,n-1);for(let P=0;P<e;P+=1){const x=P/Math.max(1,e-1),v=R*e+P,w=ia(x*5,C*5,t),U=ia(x*13.5,C*13.5,t+51.2),D=sr(x*30,C*30,t+113.7);if(m[v]=w*.62+U*.38-.5,p[v]=D-.5,i==="steak"){const W=ia(x*4.4,C*4.4,t+12)*1.45,H=Math.abs(Math.sin((x*8.4+C*4.8+W*3.1)*Math.PI)),J=Math.abs(Math.sin((x*4.5-C*6.8+W*2.2)*Math.PI)),Q=(H<.13?(.13-H)/.13:0)*.8+(J<.08?(.08-J)/.08:0)*.5,ot=C<.16?Ft((.16-C)/.16,0,1)*.9:0,ut=Math.sin((x*26+C*9+W*4)*Math.PI)*.5+.5;S[v]=Ft(Q*.78+ot,0,1),M[v]=H<.045?(.045-H)/.045:0,y[v]=Ft(.45+ut*.25+S[v]*.15+p[v]*.25,0,1)}else if(i==="gyoza")if(r==="A"){const W=sr(x*22,C*18,t+29),H=Math.hypot((x-.5)*1.85,(C-.52)*1.95),J=Ft((H-.55)*2.4,0,1)*(W>.44?1:.35),Q=sr(x*14,C*12,t+88);S[v]=Ft(J*.72+Q*.28,0,1),M[v]=Ft(J*(W<.42?.55:0),0,1),y[v]=Ft(.48+Q*.3+J*.18+p[v]*.2,0,1)}else{const W=.2+Math.pow((x-.5)*2,2)*.34,H=C-W,J=Ft(1-Math.abs(H-.08)/.36,0,1)*(x>.1&&x<.9?1:.35),Q=(x-.5)*7.2*Math.PI+H*3.2,ot=Math.sin(Q)*.5+.5,ut=Math.pow(Math.max(0,-Math.sin(Q)),4.5)*J,Lt=Ft(1-Math.hypot((x-.5)*1.9,(C-.64)*2.3),0,1);S[v]=Ft(ot*J*.65+Lt*.24,0,1),M[v]=Ft(ut*.96,0,1),y[v]=Ft(.42+ot*J*.42-ut*.32+Lt*.18,0,1)}else if(i==="phone")S[v]=0,M[v]=g?.crackMap?g.crackMap[v]:0,y[v]=r==="A"?.52+p[v]*.04:.5+p[v]*.1;else if(i==="tv"){const W=g?.screenRegion?g.screenRegion[v]===1:!1;S[v]=W?1:0,M[v]=0,y[v]=W?.38:.58+p[v]*.12}else{const W=Math.hypot((x-.5)*2,(C-.5)*2),H=Math.sin(W*28)*.5+.5;S[v]=Ft(H*.4,0,1),M[v]=0,y[v]=Ft(.48+p[v]*.32+H*.18,0,1)}const N=(x-.5)*2,G=(C-.5)*2,B=Math.hypot(N,G);L[v]=Ft(1-(B-.86)/.16,0,1)}}return{width:e,height:n,face:r,mottle:m,fineGrain:p,detail:S,crease:M,relief:y,mask:L,baseCool:g?.baseCool??null,baseHot:g?.baseHot??null,crackMap:g?.crackMap??null,screenRegion:g?.screenRegion??null,canvas:s,ctx:a,imageData:o,bumpCanvas:l,bumpCtx:c,bumpImageData:h,roughCanvas:u,roughCtx:d,roughImageData:f}}function os(i,t,e,n,r,s=.5,a=!1,o="pbr",l=0){const{width:c,height:h,face:u,mottle:d,fineGrain:f,detail:g,crease:_,relief:m,mask:p,baseCool:S,baseHot:M,crackMap:y,screenRegion:L,imageData:R,ctx:C,bumpImageData:P,bumpCtx:x,roughImageData:v,roughCtx:w}=i,U=R.data,D=P.data,N=v.data,G=o==="pbr"&&!a,B=o==="pixel"?3:1;let W=0;for(let Q=0;Q<e.length;Q+=1)e[Q]>W&&(W=e[Q]);const J=t==="phone"&&u==="A"&&Math.max(W,l)>.24&&M?M:S;for(let Q=0;Q<h;Q+=1){const ot=B>1?Math.floor(Q/B)*B:Q,ut=ot/Math.max(1,h-1),Lt=B>1?Math.floor(Q/B):Q;for(let Y=0;Y<c;Y+=1){const at=B>1?Math.floor(Y/B)*B:Y,ht=at/Math.max(1,c-1),st=B>1?Math.floor(Y/B):Y,dt=Q*c+Y,Dt=ot*c+at,yt=ng(e,n,r,ht,ut),Gt=Ft((yt-.18)/.54,0,1),X=Ft(yt+d[Dt]*(.11+Gt*.26)+f[Dt]*Gt*.08,0,1.5);let z;const A=g[Dt],bt=_[Dt];if(J){const ft=Dt*4,rt={r:J[ft],g:J[ft+1],b:J[ft+2]},Pt=o==="cel"?Nl(t,X):o==="pixel"?Ol(t,X,st,Lt):Fl(t,X),pt=L!==null&&L[Dt]===1;if(t==="phone"&&u==="A"){const T=Ft((X-.22)/.78,0,.76),b=o==="cel"?X<.72?{r:238,g:184,b:84}:X<1.08?{r:214,g:132,b:36}:{r:34,g:24,b:22}:ue({r:224,g:158,b:56},{r:148,g:76,b:20},Ft((X-.45)/.62,0,1));if(z=ue(rt,b,T),X>1.02){const V=Ft((X-1.02)/.24,0,1),$=Ft(V*1.18+d[Dt]*.5,0,1);$>.28&&(z=ue(z,{r:16,g:14,b:16},Ft(($-.28)*1.45,0,.96))),pt&&$>.22&&$<.44&&Math.abs(f[Dt])>.32&&(z=f[Dt]>0?{r:64,g:255,b:142}:{r:255,g:64,b:168});const et=y?y[Dt]:0;et>.16&&V>.08&&(z=ue(z,{r:242,g:246,b:255},Ft(et*(.65+V*.55),0,.94)))}}else if(t==="tv"&&u==="A")if(pt){const T=qn(st+Math.round(yt*7),Lt,303),b=Ft((X-.24)/.52,0,.72),V=T>.5?235:46,$=ue(rt,{r:V,g:V*.96,b:V*.88},b*.55),et=Ft((X-.34)/.68,0,.78);if(z=ue($,Pt,et),X>1.06){const j=Ft((X-1.06)/.24,0,1);z=ue(z,{r:20,g:18,b:18},j*.92)}}else{const T=Ft((X-.16)/.74,0,.88);z=ue(rt,Pt,T)}else if(t==="mini-pan"){const T=Ft((X-.18)/.66,0,.82);z=ue(rt,Pt,T),X>.65&&X<1.12&&(z=ue(z,{r:224,g:146,b:44},A*.28))}else if(t==="gyoza"){const T=Ft((X-.14)/.72,0,.88);if(z=ue(rt,Pt,T),bt>.22){const b=X>.72?{r:102,g:48,b:14}:{r:162,g:128,b:82};z=ue(z,b,Ft((bt-.22)*.65,0,.5))}}else{const T=Ft((X-.16)/.72,0,.84);z=ue(rt,Pt,T)}if(o==="cel"&&s>.1&&X<1.08)Math.exp(-Math.pow((ht-.28)*9.5,2)-Math.pow((ut-.24)*11.5,2))+Math.exp(-Math.pow((ht-.42)*15,2)-Math.pow((ut-.18)*15,2))*.65>.48&&(z=ue(z,{r:255,g:252,b:240},.52));else if(o==="pixel")z={r:Math.round(z.r/24)*24,g:Math.round(z.g/24)*24,b:Math.round(z.b/24)*24};else if(o==="pbr"){const T=f[Dt]*Gt*18;if(z.r=Ft(z.r+T,0,255),z.g=Ft(z.g+T*.84,0,255),z.b=Ft(z.b+T*.62,0,255),s>.05&&X<1.14){const b=Math.max(0,d[Dt]+.14)*s*(1-Ft((X-.9)/.28,0,1));z.r=Math.min(255,z.r+b*36),z.g=Math.min(255,z.g+b*26),z.b=Math.min(255,z.b+b*12)}}}else if(o==="cel"){if(z=Nl(t,X),t==="steak"&&A>.25){const ft=X<.7?{r:252,g:236,b:214}:X<1.15?{r:236,g:176,b:86}:{r:108,g:58,b:28};z=ue(z,ft,A>.48?.85:.45)}else if(t==="gyoza"&&A>.2){const ft=u==="A"?X>.56?{r:216,g:126,b:32}:{r:255,g:244,b:212}:X>.68?{r:204,g:112,b:28}:{r:255,g:250,b:236};z=ue(z,ft,.42)}bt>.3&&(z=ue(z,t==="gyoza"?{r:96,g:64,b:38}:{r:58,g:38,b:26},Ft((bt-.3)*1.45,0,.76))),s>.1&&X<1.08&&Math.exp(-Math.pow((ht-.32)*8.5,2)-Math.pow((ut-.32)*11,2))+Math.exp(-Math.pow((ht-.46)*15,2)-Math.pow((ut-.26)*15,2))*.7>.42&&(z=ue(z,{r:255,g:252,b:238},.75))}else if(o==="pixel")z=Ol(t,X,st,Lt),t==="steak"&&A>.38?z=X<.72?{r:244,g:226,b:204}:{r:218,g:158,b:74}:t==="gyoza"&&bt>.42&&(z=X>.7?{r:126,g:64,b:20}:{r:194,g:176,b:142}),s>.15&&X<1.12&&d[Dt]>.25&&(st+Lt&3)===0&&(z={r:Math.min(255,z.r+42),g:Math.min(255,z.g+34),b:Math.min(255,z.b+16)});else{if(z=Fl(t,X),t==="steak"&&A>.01){const rt=X<.72?ue({r:246,g:232,b:216},{r:222,g:164,b:84},X/.72):ue({r:222,g:164,b:84},{r:86,g:42,b:16},(X-.72)/.6);z=ue(z,rt,A*(X>1.2?.32:.82))}else if(t==="gyoza"&&A>.01){const rt=u==="A"?X>.5?{r:194,g:108,b:26}:{r:252,g:242,b:216}:X>.65?{r:184,g:98,b:24}:{r:255,g:249,b:236};if(z=ue(z,rt,A*.48),bt>.05){const Pt=X>.75?{r:106,g:50,b:16}:{r:178,g:158,b:126};z=ue(z,Pt,bt*.64)}}const ft=f[Dt]*Gt*26;if(z.r=Ft(z.r+ft,0,255),z.g=Ft(z.g+ft*.82,0,255),z.b=Ft(z.b+ft*.58,0,255),s>.05&&X<1.16){const rt=Math.max(0,d[Dt]+.16)*s*(1-Ft((X-.92)/.28,0,1));z.r=Math.min(255,z.r+rt*44),z.g=Math.min(255,z.g+rt*32),z.b=Math.min(255,z.b+rt*14)}}const it=dt*4;if(U[it]=z.r,U[it+1]=z.g,U[it+2]=z.b,U[it+3]=a?Math.round(p[dt]*255):255,G){const ft=Gt*(.35+f[dt]*.55+Math.abs(d[dt])*.45),rt=X>1.12?Ft((X-1.12)/.25,0,1)*(.28-f[dt]*.4):0,Pt=y&&X>1.04?y[dt]*.4:0,pt=Ft(m[dt]*.62+ft*.46-rt*.35-Pt,0,1),T=Math.round(pt*255);D[it]=T,D[it+1]=T,D[it+2]=T,D[it+3]=255;let b;t==="phone"&&u==="A"&&X<.4?b=Ke(.1,.26,X/.4):X<.45?b=Ke(.24,.34,X/.45):X<1.05?b=Ke(.34,.52,(X-.45)/.6):b=Ke(.52,.94,Ft((X-1.05)/.26,0,1)),t==="steak"?b=Ft(b-A*.12+f[dt]*.08,.16,.96):t==="mini-pan"?b=Ft(b+.16+f[dt]*.1-s*.08,.28,.96):b=Ft(b+f[dt]*.08-s*.06,.08,.96);const V=Math.round(b*255);N[it]=V,N[it+1]=V,N[it+2]=V,N[it+3]=255}}}C.putImageData(R,0,0),G&&(x.putImageData(P,0,0),w.putImageData(v,0,0))}function Bl(i,t,e,n="pbr"){const r=i.width,s=i.height,a=t.kind==="phone"?Math.max(r,120):Math.max(r,128),o=t.kind==="phone"?Math.max(s,210):Math.max(s,96),l=to(t.kind,t.seed+(e==="B"?77:0),a,o,e),c=e==="A"?t.faceA:t.faceB,h=e==="A"?t.faceB:t.faceA;let u=0;for(let _=0;_<h.length;_+=1)h[_]>u&&(u=h[_]);os(l,t.kind,c,t.cols,t.rows,.38,!1,n,u);const d=i.getContext("2d");if(!d)return;d.clearRect(0,0,r,s),d.imageSmoothingEnabled=n!=="pixel",d.save();const f=n==="cel"?"#1C1917":"rgba(28, 23, 21, 0.34)",g=n==="cel"?2.4:1.8;if(t.kind==="steak")d.beginPath(),d.moveTo(r*.12,s*.42),d.bezierCurveTo(r*.08,s*.14,r*.36,s*.05,r*.62,s*.12),d.bezierCurveTo(r*.88,s*.18,r*.96,s*.46,r*.88,s*.68),d.bezierCurveTo(r*.78,s*.92,r*.5,s*.88,r*.36,s*.82),d.bezierCurveTo(r*.18,s*.88,r*.06,s*.68,r*.12,s*.42),d.closePath(),d.clip(),d.drawImage(l.canvas,0,0,r,s),d.strokeStyle=f,d.lineWidth=g,d.stroke();else if(t.kind==="gyoza")d.beginPath(),d.moveTo(r*.04,s*.74),d.bezierCurveTo(r*.12,s*.18,r*.36,s*.06,r*.5,s*.08),d.bezierCurveTo(r*.64,s*.06,r*.88,s*.18,r*.96,s*.74),d.bezierCurveTo(r*.82,s*.88,r*.66,s*.64,r*.5,s*.64),d.bezierCurveTo(r*.34,s*.64,r*.18,s*.88,r*.04,s*.74),d.closePath(),d.clip(),d.drawImage(l.canvas,0,0,r,s),d.strokeStyle=f,d.lineWidth=g,d.stroke();else if(t.kind==="phone"){const _=Math.min(r*.58,s*.56),m=s*.92,p=(r-_)*.5,S=(s-m)*.5;ve(d,p,S,_,m,_*.18),d.clip(),d.drawImage(l.canvas,p,S,_,m),d.strokeStyle=f,d.lineWidth=g,d.stroke()}else if(t.kind==="tv"){d.strokeStyle="#383532",d.lineWidth=2,d.beginPath(),d.moveTo(r*.5,s*.22),d.lineTo(r*.34,s*.05),d.moveTo(r*.5,s*.22),d.lineTo(r*.66,s*.05),d.stroke(),d.fillStyle="#383532",d.beginPath(),d.arc(r*.34,s*.05,2.2,0,Math.PI*2),d.arc(r*.66,s*.05,2.2,0,Math.PI*2),d.fill();const _=r*.14,m=s*.2,p=r*.72,S=s*.72;ve(d,_,m,p,S,10),d.clip(),d.drawImage(l.canvas,_,m,p,S),d.strokeStyle=f,d.lineWidth=g,d.stroke()}else{const _=Math.min(r*.34,s*.42),m=r*.4,p=s*.5;ve(d,m+_*.76,p-_*.18,_*.92,_*.36,_*.16),d.fillStyle="#2B3037",d.fill(),d.strokeStyle=f,d.lineWidth=1.4,d.stroke(),d.beginPath(),d.ellipse(m+_*1.46,p,_*.11,_*.06,0,0,Math.PI*2),d.fillStyle="#ECE6DA",d.fill(),d.beginPath(),d.arc(m,p,_,0,Math.PI*2),d.clip(),d.drawImage(l.canvas,m-_,p-_,_*2,_*2),d.strokeStyle=f,d.lineWidth=g,d.stroke()}d.restore()}function Te(i,t,e){return i<t?t:i>e?e:i}function zl(i){const t=i.length,e=new Uint8Array(t*4);for(let r=0;r<t;r+=1){const s=Te(Math.round(i[r]),0,255);e[r*4]=s,e[r*4+1]=s,e[r*4+2]=s,e[r*4+3]=255}const n=new Tu(e,t,1,en);return n.minFilter=$t,n.magFilter=$t,n.generateMipmaps=!1,n.colorSpace=Rn,n.needsUpdate=!0,n}function sa(i,t){const e=i.getAttribute("position"),n=i.getAttribute("normal");let r=null,s=n;s||(r=i.clone(),r.computeVertexNormals(),s=r.getAttribute("normal"));const a=new Map,o=e.count,l=new Array(o);for(let u=0;u<o;u+=1){const d=e.getX(u),f=e.getY(u),g=e.getZ(u),_=`${Math.round(d*2e3)},${Math.round(f*2e3)},${Math.round(g*2e3)}`;l[u]=_;const m=s.getX(u),p=s.getY(u),S=s.getZ(u),M=a.get(_);M?(M[0]+=m,M[1]+=p,M[2]+=S):a.set(_,[m,p,S])}const c=new Float32Array(o*3);for(let u=0;u<o;u+=1){const d=a.get(l[u]),f=Math.hypot(d[0],d[1],d[2])||1;c[u*3]=e.getX(u)+d[0]/f*t,c[u*3+1]=e.getY(u)+d[1]/f*t,c[u*3+2]=e.getZ(u)+d[2]/f*t}const h=new ke;return h.setAttribute("position",new ze(c,3)),i.index&&h.setIndex(i.index.clone()),r&&r.dispose(),h}function sg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=256,n.height=256;const r=n.getContext("2d");e.fillStyle="#ECE6DA",e.fillRect(0,0,256,256),r.fillStyle="#808080",r.fillRect(0,0,256,256);for(let l=0;l<256;l+=3){const c=l%6===0;e.fillStyle=c?"rgba(126, 110, 90, 0.07)":"rgba(255, 252, 245, 0.2)",e.fillRect(0,l,256,1),r.fillStyle=c?"#6e6e6e":"#969696",r.fillRect(0,l,256,1)}for(let l=0;l<256;l+=3){const c=l%6===0;e.fillStyle=c?"rgba(122, 106, 86, 0.06)":"rgba(255, 250, 240, 0.16)",e.fillRect(l,0,1,256),r.fillStyle=c?"#707070":"#909090",r.fillRect(l,0,1,256)}let s=4219;for(let l=0;l<820;l+=1){s=s*16807%2147483647;const c=s%256;s=s*16807%2147483647;const h=s%256;e.fillStyle=l%2===0?"rgba(105, 90, 72, 0.08)":"rgba(255, 255, 255, 0.12)",e.fillRect(c,h,2,1)}const a=new le(t);a.wrapS=ye,a.wrapT=ye,a.repeat.set(9,9),a.colorSpace=ie;const o=new le(n);return o.wrapS=ye,o.wrapT=ye,o.repeat.set(9,9),{map:a,bumpMap:o}}function rg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#F6F0E1",e.fillRect(0,0,256,256),e.fillStyle="rgba(218, 194, 158, 0.34)",e.fillRect(0,0,256,64),e.fillRect(0,128,256,64),e.fillRect(0,0,64,256),e.fillRect(128,0,64,256),e.strokeStyle="rgba(92, 74, 58, 0.24)",e.lineWidth=1.6;for(const s of[0,64,128,192]){e.beginPath();for(let a=0;a<=256;a+=16){const o=Math.sin(a*.08+s)*1.1;a===0?e.moveTo(a,s+o):e.lineTo(a,s+o)}e.stroke(),e.beginPath();for(let a=0;a<=256;a+=16){const o=Math.cos(a*.08+s)*1.1;a===0?e.moveTo(s+o,a):e.lineTo(s+o,a)}e.stroke()}let n=31337;e.fillStyle="rgba(84, 68, 52, 0.08)";for(let s=0;s<420;s+=1){n=n*16807%2147483647;const a=n%256;n=n*16807%2147483647;const o=n%256;e.fillRect(a,o,2,2)}const r=new le(t);return r.wrapS=ye,r.wrapT=ye,r.repeat.set(8,8),r.colorSpace=ie,r}function ag(){const t=document.createElement("canvas");t.width=32,t.height=32;const e=t.getContext("2d"),n=16;for(let s=0;s<2;s+=1)for(let a=0;a<2;a+=1){const o=(a+s)%2===0;e.fillStyle=o?"#EFE4CF":"#DFCFAF",e.fillRect(a*n,s*n,n,n),e.fillStyle=o?"#F8F0DF":"#E9DCBE",e.fillRect(a*n,s*n,n,1),e.fillRect(a*n,s*n,1,n),e.fillStyle=o?"#D6C6A6":"#C8B592",e.fillRect(a*n,s*n+n-1,n,1),e.fillRect(a*n+n-1,s*n,1,n)}const r=new le(t);return r.wrapS=ye,r.wrapT=ye,r.repeat.set(14,14),r.minFilter=$t,r.magFilter=$t,r.generateMipmaps=!1,r.colorSpace=ie,r}function og(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=e.createImageData(256,256),r=document.createElement("canvas");r.width=256,r.height=256;const s=r.getContext("2d"),a=s.createImageData(256,256);let o=9001;for(let P=0;P<256;P+=1)for(let x=0;x<256;x+=1){o=o*16807%2147483647;const v=o%255/255,w=Math.sin(x*.22+Math.cos(P*.17)*2.1)*.5+Math.cos(P*.24-Math.sin(x*.19)*1.9)*.5,U=v<.08?-.35:0,D=Te(Math.round((.52+(v-.5)*.62+w*.14+U)*255),10,250),N=Te(Math.round((.54+(1-v)*.24-w*.06)*255),85,225),G=(P*256+x)*4;n.data[G]=D,n.data[G+1]=D,n.data[G+2]=D,n.data[G+3]=255,a.data[G]=N,a.data[G+1]=N,a.data[G+2]=N,a.data[G+3]=255}e.putImageData(n,0,0),s.putImageData(a,0,0);const l=new le(t);l.wrapS=ye,l.wrapT=ye,l.repeat.set(7,7);const c=new le(r);c.wrapS=ye,c.wrapT=ye,c.repeat.set(7,7);const h=256,u=document.createElement("canvas");u.width=h,u.height=h;const d=u.getContext("2d"),f=d.createImageData(h,h),g=document.createElement("canvas");g.width=h,g.height=h;const _=g.getContext("2d"),m=_.createImageData(h,h),p=document.createElement("canvas");p.width=h,p.height=h;const S=p.getContext("2d"),M=S.createImageData(h,h);let y=17731;for(let P=0;P<h;P+=1){const x=P/(h-1)*2-1;for(let v=0;v<h;v+=1){const w=v/(h-1)*2-1,U=Math.hypot(w,x),D=Math.atan2(x,w);y=y*16807%2147483647;const N=y%255/255,G=Math.sin(U*110)*.5+.5,B=Math.sin(w*5.2+Math.cos(x*4.4))*.5+.5,W=Te(1-U*.88,0,1),H=18+N*9+G*3+(1-W)*8,J=3,Q=(P*h+v)*4;f.data[Q]=Te(Math.round(H+W*2),14,46),f.data[Q+1]=Te(Math.round(H+1),15,48),f.data[Q+2]=Te(Math.round(H+J),18,54),f.data[Q+3]=255;const ot=Te(.26+(1-W)*.3+(N-.5)*.16-B*.06,.18,.8),ut=Math.round(ot*255);m.data[Q]=ut,m.data[Q+1]=ut,m.data[Q+2]=ut,m.data[Q+3]=255;const Lt=Te(.5+(N-.5)*.44+(G-.5)*.14+Math.sin(D*14+U*18)*.04,.08,.92),Y=Math.round(Lt*255);M.data[Q]=Y,M.data[Q+1]=Y,M.data[Q+2]=Y,M.data[Q+3]=255}}d.putImageData(f,0,0),_.putImageData(m,0,0),S.putImageData(M,0,0);const L=new le(u);L.colorSpace=ie;const R=new le(g),C=new le(p);return{bumpMap:l,roughnessMap:c,floorMap:L,floorRoughnessMap:R,floorBumpMap:C}}function lg(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=e.createImageData(64,64);let r=6021;for(let a=0;a<4096;a+=1){r=r*16807%2147483647;const o=r%100,l=o<18?30:o>84?58:42,c=a*4;n.data[c]=l,n.data[c+1]=l+2,n.data[c+2]=l+7,n.data[c+3]=255}e.putImageData(n,0,0);const s=new le(t);return s.wrapS=ye,s.wrapT=ye,s.repeat.set(3,3),s.minFilter=$t,s.magFilter=$t,s.generateMipmaps=!1,s.colorSpace=ie,s}function cg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=e.createImageData(256,256),r=document.createElement("canvas");r.width=256,r.height=256;const s=r.getContext("2d"),a=s.createImageData(256,256);for(let c=0;c<256;c+=1){const h=c/255*2-1;for(let u=0;u<256;u+=1){const d=u/255*2-1,f=Math.atan2(h,d),g=.048*Math.sin(f*3+.5)+.026*Math.cos(f*5-.9)+.014*Math.sin(f*7+1.7),_=Math.hypot(d,h)+g,m=Te((_-.88)/.06,0,1),p=1-m*m*(3-2*m),S=Te(1-_*.65,0,1),M=Math.exp(-Math.pow((_-.86)/.035,2)),y=Math.cos(f+2.25),L=Math.exp(-Math.pow((_-.78)/.028,2))*Math.pow(Math.max(0,y),5),R=Math.exp(-Math.pow((d+.34)*5.2,2)-Math.pow((h+.28)*6.2,2))*.9+Math.exp(-Math.pow((d-.18)*7.5,2)-Math.pow((h-.36)*7.5,2))*.45,C=Te(L*1.15+R,0,1.25),P=(Math.sin(_*24+Math.cos(f*4))*.5+.5)*.08,x=(c*256+u)*4,v=216+S*24-M*38+C*115+P*14,w=148+S*24-M*36+C*135+P*12,U=26+S*10-M*12+C*210;n.data[x]=Te(Math.round(v),0,255),n.data[x+1]=Te(Math.round(w),0,255),n.data[x+2]=Te(Math.round(U),0,255);const D=Te(.5+S*.08+M*.18+C*.45,0,1);n.data[x+3]=Math.round(p*D*255);const N=Math.sin(_*30+Math.sin(f*3)*1.4)*.15+Math.cos(d*14+h*11)*.1,G=Te(1-Math.pow(_/.92,4),0,1),B=Te(Math.round((.5+G*.25+N*G)*255),0,255);a.data[x]=B,a.data[x+1]=B,a.data[x+2]=B,a.data[x+3]=255}}e.putImageData(n,0,0),s.putImageData(a,0,0);const o=new le(t);o.colorSpace=ie;const l=new le(r);return{map:o,bumpMap:l}}function hg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=256/2,r=256/2,s=o=>{e.beginPath();const l=64;for(let c=0;c<=l;c+=1){const h=c/l*Math.PI*2,u=1+.055*Math.sin(h*3+.4)+.03*Math.cos(h*5-.7),d=256*.43*o*u,f=n+Math.cos(h)*d,g=r+Math.sin(h)*d;c===0?e.moveTo(f,g):e.lineTo(f,g)}e.closePath()};s(1),e.fillStyle="rgba(247, 190, 58, 0.88)",e.fill(),s(.76),e.fillStyle="rgba(235, 158, 36, 0.45)",e.fill(),s(1),e.lineWidth=5,e.strokeStyle="#5C320E",e.stroke(),e.save(),e.strokeStyle="#FFFDF5",e.lineWidth=10,e.lineCap="round",e.beginPath(),e.arc(n,r,256*.31,Math.PI*1.08,Math.PI*1.48),e.stroke(),e.lineWidth=7,e.beginPath(),e.arc(n,r,256*.31,Math.PI*1.58,Math.PI*1.66),e.stroke(),e.fillStyle="#FFFDF5",e.beginPath(),e.arc(n+256*.17,r+256*.21,7,0,Math.PI*2),e.fill(),e.lineWidth=2.5,e.strokeStyle="rgba(255, 250, 230, 0.85)";for(const[o,l,c]of[[-.16,.22,6],[.24,-.1,5],[-.02,-.25,4.5]])e.beginPath(),e.arc(n+o*256,r+l*256,c,0,Math.PI*2),e.stroke();e.restore();const a=new le(t);return a.colorSpace=ie,a}function ug(){const t=document.createElement("canvas");t.width=48,t.height=48;const e=t.getContext("2d"),n=e.createImageData(48,48);for(let s=0;s<48;s+=1){const a=s/47*2-1;for(let o=0;o<48;o+=1){const l=o/47*2-1,c=Math.atan2(a,l),h=Math.hypot(l,a)+.05*Math.sin(c*3+.5),u=(s*48+o)*4;if(h>.9){n.data[u+3]=0;continue}let d;h>.82?d=[180,108,24,235]:h>.62&&h<.74&&c>-2.65&&c<-1.45?d=[255,252,224,255]:h<.52&&(o+s&1)===0?d=[248,188,52,225]:d=[234,160,38,215],n.data[u]=d[0],n.data[u+1]=d[1],n.data[u+2]=d[2],n.data[u+3]=d[3]}}e.putImageData(n,0,0);const r=new le(t);return r.minFilter=$t,r.magFilter=$t,r.generateMipmaps=!1,r.colorSpace=ie,r}function Ii(i,t,e){const r=document.createElement("canvas");r.width=128,r.height=128;const s=r.getContext("2d"),a=s.createRadialGradient(128/2,128/2,2,128/2,128/2,128/2);a.addColorStop(0,i),a.addColorStop(.5,t),a.addColorStop(1,e),s.fillStyle=a,s.fillRect(0,0,128,128);const o=new le(r);return o.colorSpace=ie,o}function dg(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=64/2,r=e.createRadialGradient(n-4,n-4,2,n,n,n-4);r.addColorStop(0,"rgba(255, 252, 232, 0.92)"),r.addColorStop(.45,"rgba(255, 224, 134, 0.52)"),r.addColorStop(.82,"rgba(242, 184, 75, 0.85)"),r.addColorStop(1,"rgba(242, 184, 75, 0.0)"),e.fillStyle=r,e.beginPath(),e.arc(n,n,n-3,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255, 255, 255, 0.96)",e.beginPath(),e.arc(n-7,n-7,5,0,Math.PI*2),e.fill();const s=new le(t);return s.colorSpace=ie,s}function kl(i,t,e){const r=document.createElement("canvas");r.width=128,r.height=128;const s=r.getContext("2d"),a=[[64,58,30],[42,68,22],[86,68,22],[54,78,22],[76,78,20]];s.fillStyle=e;for(const[l,c,h]of a)s.beginPath(),s.arc(l,c,h+5,0,Math.PI*2),s.fill();s.fillStyle=i;for(const[l,c,h]of a)s.beginPath(),s.arc(l,c,h,0,Math.PI*2),s.fill();s.fillStyle=t,s.beginPath(),s.arc(64,80,26,.1*Math.PI,.9*Math.PI),s.fill();const o=new le(r);return o.colorSpace=ie,o}function fg(){const t=document.createElement("canvas");t.width=96,t.height=96;const e=t.getContext("2d"),n=96/2,r=(a,o)=>{e.beginPath();for(let l=0;l<8;l+=1){const c=l/8*Math.PI*2-Math.PI/2,h=l%2===0?a:o,u=n+Math.cos(c)*h,d=n+Math.sin(c)*h;l===0?e.moveTo(u,d):e.lineTo(u,d)}e.closePath()};r(42,16),e.fillStyle="#1C1917",e.fill(),r(34,12),e.fillStyle="#FFCE47",e.fill(),r(19,7),e.fillStyle="#FFFDF2",e.fill();const s=new le(t);return s.colorSpace=ie,s}function $s(i,t,e){const r=document.createElement("canvas");r.width=8,r.height=8;const s=r.getContext("2d");e==="square"?(s.fillStyle=t,s.fillRect(1,1,6,6),s.fillStyle=i,s.fillRect(2,2,4,4)):(s.fillStyle=t,s.fillRect(2,1,4,6),s.fillRect(1,2,6,4),s.fillStyle=i,s.fillRect(2,2,4,4));const a=new le(r);return a.minFilter=$t,a.magFilter=$t,a.generateMipmaps=!1,a.colorSpace=ie,a}function pg(i,t,e){return new On({uniforms:{tDiffuse:{value:i},uResolution:{value:new tt(t,e)},uColorSteps:{value:22},uDitherStrength:{value:.62}},vertexShader:`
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
    `,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Me(i,t,e){return i<t?t:i>e?e:i}function eo(i,t,e){const n=Math.min(e,i*.9,t*.9),r=new Zi;return r.moveTo(-i+n,-t),r.lineTo(i-n,-t),r.quadraticCurveTo(i,-t,i,-t+n),r.lineTo(i,t-n),r.quadraticCurveTo(i,t,i-n,t),r.lineTo(-i+n,t),r.quadraticCurveTo(-i,t,-i,t-n),r.lineTo(-i,-t+n),r.quadraticCurveTo(-i,-t,-i+n,-t),r}function mg(i,t,e){if(i==="phone")return eo(t,e,t*.28);if(i==="tv")return eo(t,e,Math.min(t,e)*.22);if(i==="mini-pan"){const r=new Zi;return r.absarc(0,0,t,0,Math.PI*2,!1),r}const n=new Zi;return i==="steak"?(n.moveTo(-t*.84,-e*.14),n.bezierCurveTo(-t*.96,e*.56,-t*.42,e*.98,t*.16,e*.86),n.bezierCurveTo(t*.78,e*.74,t*1.02,e*.22,t*.84,-e*.34),n.bezierCurveTo(t*.66,-e*.86,t*.08,-e*.78,-t*.22,-e*.68),n.bezierCurveTo(-t*.58,-e*.82,-t*.92,-e*.54,-t*.84,-e*.14)):(n.moveTo(-t*1.04,-e*.42),n.bezierCurveTo(-t*.9,e*.68,-t*.36,e*1.16,0,e*1.12),n.bezierCurveTo(t*.36,e*1.16,t*.9,e*.68,t*1.04,-e*.42),n.bezierCurveTo(t*.78,-e*.88,t*.38,-e*.48,0,-e*.44),n.bezierCurveTo(-t*.38,-e*.48,-t*.78,-e*.88,-t*1.04,-e*.42)),n}function gg(i){const t=mg(i.kind,i.halfW,i.halfH),e=i.kind==="phone"?.0085:i.kind==="tv"?.02:i.kind==="mini-pan"?.012:Math.min(i.thickness*.3,.024),n=Math.max(.008,i.thickness-e*2),r=new ki(t,{depth:n,bevelEnabled:!0,bevelThickness:e,bevelSize:e*(i.kind==="phone"?.65:.95),bevelSegments:i.kind==="phone"?2:3,curveSegments:i.kind==="gyoza"?32:i.kind==="mini-pan"?40:24});r.translate(0,0,-n*.5),r.rotateX(-Math.PI/2);const s=r.index!==null,a=s?r.toNonIndexed():r;if(s&&r.dispose(),i.kind==="gyoza"){const S=a.getAttribute("position");a.computeBoundingBox();const M=a.boundingBox,y=Math.max(.001,M.max.x-M.min.x),L=Math.max(.001,M.max.z-M.min.z),R=M.min.y,C=M.max.y,P=Math.max(.001,C-R);for(let x=0;x<S.count;x+=1){const v=S.getX(x),w=S.getY(x),U=S.getZ(x),D=Me((w-R)/P,0,1);if(D>.28){const N=Me((v-M.min.x)/y,0,1),G=Me((U-M.min.z)/L,0,1),B=Math.sin(N*Math.PI),W=Math.sin(Me(G,0,1)*Math.PI)*B,H=Me(1-Math.abs(G-.24)/.28,0,1)*B,J=Math.sin((N-.5)*7*Math.PI),Q=(.018+J*.0085)*H,ot=Me((D-.28)/.72,0,1),ut=w+(W*.038+Q)*ot;S.setY(x,ut),H>.1&&S.setZ(x,U+J*.0045*H*ot)}}S.needsUpdate=!0}a.computeVertexNormals();const o=a.getAttribute("position"),l=a.getAttribute("normal"),c=o.count/3;a.computeBoundingBox();const h=a.boundingBox,u=Math.max(.001,h.max.x-h.min.x),d=Math.max(.001,h.max.z-h.min.z),f=[[],[],[]];for(let S=0;S<c;S+=1){const M=S*3,y=(l.getY(M)+l.getY(M+1)+l.getY(M+2))/3;y<-.52?f[0].push(S):y>.42?f[1].push(S):f[2].push(S)}const g=new Float32Array(o.count*3),_=new Float32Array(o.count*3),m=new Float32Array(o.count*2);let p=0;a.clearGroups();for(let S=0;S<3;S+=1){const M=f[S],y=p;for(let L=0;L<M.length;L+=1){const R=M[L];for(let C=0;C<3;C+=1){const P=R*3+C,x=o.getX(P),v=o.getY(P),w=o.getZ(P);g[p*3]=x,g[p*3+1]=v,g[p*3+2]=w,_[p*3]=l.getX(P),_[p*3+1]=l.getY(P),_[p*3+2]=l.getZ(P);const U=(x-h.min.x)/u,D=(w-h.min.z)/d,N=S===0?1-U:U,G=1-D;m[p*2]=Me(N,0,1),m[p*2+1]=Me(G,0,1),p+=1}}M.length>0&&a.addGroup(y,M.length*3,S)}return a.setAttribute("position",new ze(g,3)),a.setAttribute("normal",new ze(_,3)),a.setAttribute("uv",new ze(m,2)),a}function Js(i,t){const e=t==="cel"?1.1:1,n=i==="steak"?new Ct(12078148):i==="gyoza"?new Ct(15919314):i==="phone"?new Ct(10266272):i==="tv"?new Ct(12956562):new Ct(2632755);return e!==1&&n.multiplyScalar(e),n}function _g(i,t){if(t==="cel")switch(i){case"steak":return new Ct(10112286);case"gyoza":return new Ct(14192180);case"phone":return new Ct(12877872);case"tv":return new Ct(13139500);case"mini-pan":return new Ct(12086820)}switch(i){case"steak":return new Ct(7223834);case"gyoza":return new Ct(12944696);case"phone":return new Ct(10906152);case"tv":return new Ct(10905636);case"mini-pan":return new Ct(10246687)}}function xg(i){switch(i){case"phone":return[160,288];case"tv":return[192,160];case"mini-pan":return[160,160];case"gyoza":return[160,108];default:return[128,84]}}function vg(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=128*.5,r=128*.52;e.fillStyle="#FFFFFF",e.beginPath();for(let o=0;o<=48;o+=1){const l=o/48*Math.PI*2,c=.92+.08*Math.sin(l*7)+.05*Math.cos(l*11),h=128*.45*c,u=128*.36*c,d=n+Math.cos(l)*h,f=r+Math.sin(l)*u;o===0?e.moveTo(d,f):e.lineTo(d,f)}e.closePath(),e.fill(),e.globalCompositeOperation="destination-out";let s=8841;for(let o=0;o<42;o+=1){s=s*16807%2147483647;const l=s%1e3/1e3*Math.PI*2;s=s*16807%2147483647;const c=.56+s%1e3/1e3*.34;s=s*16807%2147483647;const h=2.2+s%100/100*4.5,u=n+Math.cos(l)*128*.42*c,d=r+Math.sin(l)*128*.33*c;e.beginPath(),e.arc(u,d,h,0,Math.PI*2),e.fill()}e.globalCompositeOperation="source-over";const a=new le(t);return a.colorSpace=ie,a}function Mg(i,t){const e=new Dn(i*2.42,t*2.34);return e.rotateX(-Math.PI/2),e}class yg{container;renderer;scene;camera;envTex;hemiLight;sunKey;rimWarm;oilSpecLight;celGradientMap;pixelGradientMap;celOutlineMat;celFoodOutlineMat;panGroup;panFloorGlowMat;burnerGlowMat;oilMesh;oilMats;pbrOilBumpTex;plateGroup;styledBindings=[];celOutlines=[];ownedTextures=[];ownedMaterials=[];ownedGeometries=[];foodGroup;foodVisuals=new Map;currentPresetKey="";particles=[];particleCursor=0;particleEmitAccum=0;bubbleEmitAccum=0;particleTexByStyle;foodShadowTex;gyozaSkirtTex;pixelTarget;pixelBlitScene;pixelBlitCamera;pixelBlitMat;pixelBufW=320;pixelBufH=240;artStyle;plateBlend=0;particleSeed=777;tmpWorldPos=new I;tmpCharColor=new Ct(2300953);constructor(t,e="pbr"){this.container=t,this.artStyle=e,this.renderer=new $0({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Zl,this.renderer.toneMapping=ga,this.renderer.toneMappingExposure=1.08,this.renderer.outputColorSpace=ie,this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.renderer.domElement.style.touchAction="none",this.container.appendChild(this.renderer.domElement),this.scene=new Za,this.scene.background=new Ct("#ECE6DA");const n=new ja(this.renderer);this.envTex=n.fromScene(new J0,.04).texture,this.scene.environment=this.envTex,this.scene.environmentIntensity=.65,n.dispose(),this.camera=new Ze(34,1,.1,30),this.celGradientMap=this.trackTex(zl([84,186,255])),this.pixelGradientMap=this.trackTex(zl([72,138,204,255])),this.celOutlineMat=this.trackMat(new hn({color:1841431,side:Pe})),this.celFoodOutlineMat=this.trackMat(new hn({color:1841431,side:Pe})),this.hemiLight=new cd(16775920,10192752,.92),this.scene.add(this.hemiLight),this.sunKey=new hl(16774110,2.05),this.sunKey.position.set(2.8,5.8,2.4),this.sunKey.castShadow=!0,this.sunKey.shadow.mapSize.set(1024,1024),this.sunKey.shadow.camera.near=1,this.sunKey.shadow.camera.far=14,this.sunKey.shadow.camera.left=-3,this.sunKey.shadow.camera.right=3,this.sunKey.shadow.camera.top=3,this.sunKey.shadow.camera.bottom=-3,this.sunKey.shadow.bias=-8e-4,this.scene.add(this.sunKey),this.rimWarm=new hl(16763798,.72),this.rimWarm.position.set(-2.6,2.6,-2),this.scene.add(this.rimWarm),this.oilSpecLight=new Cc(16774364,1.55,8),this.oilSpecLight.position.set(1.15,2.6,1.05),this.scene.add(this.oilSpecLight);const r=sg();this.trackTex(r.map),this.trackTex(r.bumpMap);const s=this.trackTex(rg()),a=this.trackTex(ag()),o=this.trackGeo(new Dn(20,20)),l={pbr:this.trackMat(new Ve({map:r.map,bumpMap:r.bumpMap,bumpScale:.008,roughness:.9,metalness:0})),cel:this.trackMat(new ge({map:s,gradientMap:this.celGradientMap})),pixel:this.trackMat(new ge({map:a,gradientMap:this.pixelGradientMap}))},c=new kt(o,l[this.artStyle]);c.rotation.x=-Math.PI/2,c.position.y=-.46,c.receiveShadow=!0,this.scene.add(c),this.styledBindings.push({mesh:c,materials:l});const h=new un;h.position.y=-.446;const u={pbr:this.trackMat(new Ve({color:2369324,roughness:.78,metalness:.38})),cel:this.trackMat(new ge({color:3488066,gradientMap:this.celGradientMap})),pixel:this.trackMat(new ge({color:3290688,gradientMap:this.pixelGradientMap}))},d=this.trackGeo(new wn(.86,.022,10,48)),f=new kt(d,u[this.artStyle]);f.rotation.x=Math.PI/2,h.add(f),this.styledBindings.push({mesh:f,materials:u});const g=this.trackGeo(new wn(.46,.018,10,36)),_=new kt(g,u[this.artStyle]);_.rotation.x=Math.PI/2,h.add(_),this.styledBindings.push({mesh:_,materials:u});const m=this.trackGeo(new Fn(.026,.02,.88));for(let Dt=0;Dt<6;Dt+=1){const yt=new kt(m,u[this.artStyle]);yt.rotation.y=Dt/6*Math.PI,h.add(yt),this.styledBindings.push({mesh:yt,materials:u})}const p=this.trackTex(Ii("rgba(232, 83, 42, 0.76)","rgba(232, 118, 42, 0.30)","rgba(232, 83, 42, 0.0)"));this.burnerGlowMat=this.trackMat(new hn({map:p,transparent:!0,depthWrite:!1,blending:ar,opacity:.6}));const S=new kt(this.trackGeo(new Dn(2.15,2.15)),this.burnerGlowMat);S.rotation.x=-Math.PI/2,S.position.y=.005,h.add(S),this.scene.add(h),this.panGroup=new un,this.scene.add(this.panGroup);const M=og();this.trackTex(M.bumpMap),this.trackTex(M.roughnessMap),this.trackTex(M.floorMap),this.trackTex(M.floorRoughnessMap),this.trackTex(M.floorBumpMap);const y=this.trackTex(lg()),L={pbr:this.trackMat(new Ve({color:2106152,roughness:.88,roughnessMap:M.roughnessMap,metalness:.44,bumpMap:M.bumpMap,bumpScale:.022,envMapIntensity:.85})),cel:this.trackMat(new ge({color:3488322,gradientMap:this.celGradientMap})),pixel:this.trackMat(new ge({map:y,color:12765394,gradientMap:this.pixelGradientMap}))},R={pbr:this.trackMat(new Ve({color:3093563,roughness:.68,roughnessMap:M.roughnessMap,metalness:.56,bumpMap:M.bumpMap,bumpScale:.015,envMapIntensity:1.05})),cel:this.trackMat(new ge({color:4936028,gradientMap:this.celGradientMap})),pixel:this.trackMat(new ge({map:y,color:14476012,gradientMap:this.pixelGradientMap}))},C={pbr:this.trackMat(new Ve({map:M.floorMap,roughness:.92,roughnessMap:M.floorRoughnessMap,metalness:.36,bumpMap:M.floorBumpMap,bumpScale:.018,envMapIntensity:1.15})),cel:this.trackMat(new ge({color:2961720,gradientMap:this.celGradientMap})),pixel:this.trackMat(new ge({map:y,color:11449534,gradientMap:this.pixelGradientMap}))},P=[new tt(0,-.055),new tt(.94,-.055),new tt(1.06,.02),new tt(1.13,Cn+.015),new tt(1.095,Cn+.03),new tt(1.045,Cn+.015),new tt(1.005,.06),new tt(.955,0),new tt(0,0)],x=this.trackGeo(new hs(P,72)),v=new kt(x,L[this.artStyle]);v.castShadow=!0,v.receiveShadow=!0,this.panGroup.add(v),this.styledBindings.push({mesh:v,materials:L}),this.addCelOutline(v,x,.022);const w=this.trackGeo(new us(.955,64)),U=new kt(w,C[this.artStyle]);U.rotation.x=-Math.PI/2,U.position.y=.002,U.receiveShadow=!0,this.panGroup.add(U),this.styledBindings.push({mesh:U,materials:C});const D=this.trackGeo(new wn(1.09,.022,12,72)),N=new kt(D,R[this.artStyle]);N.rotation.x=Math.PI/2,N.position.y=Cn+.014,this.panGroup.add(N),this.styledBindings.push({mesh:N,materials:R}),this.addCelOutline(N,D,.016);const G=new un;G.rotation.y=-Math.PI*.27;const B=new Zi;B.moveTo(0,-.075),B.lineTo(.84,-.058),B.quadraticCurveTo(.98,0,.84,.058),B.lineTo(0,.075),B.closePath();const W=new ur;W.absellipse(.76,0,.075,.028,0,Math.PI*2,!1,0),B.holes.push(W);const H=this.trackGeo(new ki(B,{depth:.036,bevelEnabled:!0,bevelThickness:.012,bevelSize:.01,bevelSegments:2}));H.rotateX(-Math.PI/2);const J=new kt(H,R[this.artStyle]);J.position.set(1.05,Cn-.01,0),J.rotation.z=.14,J.castShadow=!0,G.add(J),this.styledBindings.push({mesh:J,materials:R}),this.addCelOutline(J,H,.018);const Q=this.trackGeo(new wn(.11,.024,10,24,Math.PI)),ot=new kt(Q,R[this.artStyle]);ot.rotation.x=Math.PI/2,ot.rotation.z=Math.PI/2,ot.position.set(-1.07,Cn-.01,0),ot.castShadow=!0,G.add(ot),this.styledBindings.push({mesh:ot,materials:R}),this.addCelOutline(ot,Q,.016),this.panGroup.add(G);const ut=this.trackTex(Ii("rgba(232, 83, 42, 0.30)","rgba(210, 96, 36, 0.10)","rgba(232, 83, 42, 0.0)"));this.panFloorGlowMat=this.trackMat(new hn({map:ut,transparent:!0,depthWrite:!1,blending:ar,opacity:.45}));const Lt=new kt(this.trackGeo(new us(Xn*.92,48)),this.panFloorGlowMat);Lt.rotation.x=-Math.PI/2,Lt.position.y=.004,this.panGroup.add(Lt);const Y=cg();this.trackTex(Y.map),this.pbrOilBumpTex=this.trackTex(Y.bumpMap),this.pbrOilBumpTex.wrapS=ye,this.pbrOilBumpTex.wrapT=ye;const at=this.trackTex(hg()),ht=this.trackTex(ug());this.oilMats={pbr:this.trackMat(new ad({map:Y.map,bumpMap:this.pbrOilBumpTex,bumpScale:.022,color:16763992,roughness:.03,metalness:.08,clearcoat:1,clearcoatRoughness:.02,reflectivity:1,envMapIntensity:2.6,transparent:!0,opacity:.92,depthWrite:!1})),cel:this.trackMat(new hn({map:at,transparent:!0,opacity:.94,depthWrite:!1})),pixel:this.trackMat(new hn({map:ht,transparent:!0,opacity:.92,depthWrite:!1}))},this.oilMesh=new kt(this.trackGeo(new us(1,56)),this.oilMats[this.artStyle]),this.oilMesh.rotation.x=-Math.PI/2,this.oilMesh.position.y=.008,this.panGroup.add(this.oilMesh),this.styledBindings.push({mesh:this.oilMesh,materials:this.oilMats}),this.foodGroup=new un,this.panGroup.add(this.foodGroup),this.plateGroup=this.createCeramicPlate(),this.plateGroup.position.set(0,-.445,0),this.plateGroup.visible=!1,this.scene.add(this.plateGroup);const st=this.trackTex(dg());this.particleTexByStyle={pbr:{steam:this.trackTex(Ii("rgba(255, 251, 244, 0.56)","rgba(248, 242, 232, 0.22)","rgba(248, 242, 232, 0.0)")),smoke:this.trackTex(Ii("rgba(34, 28, 25, 0.78)","rgba(48, 40, 36, 0.36)","rgba(34, 28, 25, 0.0)")),spark:this.trackTex(Ii("rgba(255, 232, 148, 0.98)","rgba(244, 184, 72, 0.62)","rgba(242, 184, 75, 0.0)")),bubble:st},cel:{steam:this.trackTex(kl("#FFFDF8","#E9E1D2","#1C1917")),smoke:this.trackTex(kl("#48403D","#292321","#141110")),spark:this.trackTex(fg()),bubble:st},pixel:{steam:this.trackTex($s("#FFFDF6","#DED5C6","puff")),smoke:this.trackTex($s("#3E3634","#1E1A18","puff")),spark:this.trackTex($s("#FFF2A6","#F29F28","square")),bubble:this.trackTex($s("#FFF8CC","#F2B84B","square"))}},this.foodShadowTex=this.trackTex(Ii("rgba(14, 12, 10, 0.62)","rgba(14, 12, 10, 0.28)","rgba(14, 12, 10, 0.0)")),this.gyozaSkirtTex=this.trackTex(vg());for(let Dt=0;Dt<84;Dt+=1){const yt=this.trackMat(new _c({map:this.particleTexByStyle[this.artStyle].steam,transparent:!0,opacity:0,depthWrite:!1})),Gt=new Eu(yt);Gt.visible=!1,this.scene.add(Gt),this.particles.push({active:!1,kind:"steam",x:0,y:0,z:0,vx:0,vy:0,vz:0,age:0,life:1,scale0:.1,scale1:.4,sprite:Gt,mat:yt})}this.pixelTarget=this.createPixelRenderTarget(this.pixelBufW,this.pixelBufH),this.pixelBlitScene=new Za,this.pixelBlitCamera=new _o(-1,1,1,-1,0,1),this.pixelBlitMat=this.trackMat(pg(this.pixelTarget.texture,this.pixelBufW,this.pixelBufH));const dt=new kt(this.trackGeo(new Dn(2,2)),this.pixelBlitMat);this.pixelBlitScene.add(dt),this.applyArtStyle(this.artStyle),this.resize(),window.addEventListener("resize",this.resize)}getDomElement(){return this.renderer.domElement}getArtStyle(){return this.artStyle}setArtStyle(t){this.artStyle!==t&&(this.artStyle=t,this.applyArtStyle(t))}applyArtStyle(t){t==="pbr"?(this.scene.background=new Ct("#ECE6DA"),this.scene.environment=this.envTex,this.scene.environmentIntensity=.65,this.renderer.toneMapping=ga,this.renderer.toneMappingExposure=1.08,this.hemiLight.intensity=.92,this.sunKey.intensity=2.05,this.rimWarm.intensity=.72,this.oilSpecLight.intensity=1.55,this.renderer.domElement.style.imageRendering="auto"):t==="cel"?(this.scene.background=new Ct("#F5EFE0"),this.scene.environment=null,this.scene.environmentIntensity=0,this.renderer.toneMapping=mn,this.renderer.toneMappingExposure=1,this.hemiLight.intensity=.85,this.sunKey.intensity=1.85,this.rimWarm.intensity=.22,this.oilSpecLight.intensity=0,this.renderer.domElement.style.imageRendering="auto"):(this.scene.background=new Ct("#E8DEC8"),this.scene.environment=null,this.scene.environmentIntensity=0,this.renderer.toneMapping=mn,this.renderer.toneMappingExposure=1,this.hemiLight.intensity=.82,this.sunKey.intensity=1.9,this.rimWarm.intensity=.35,this.oilSpecLight.intensity=0,this.renderer.domElement.style.imageRendering="pixelated");for(const s of this.styledBindings)s.mesh.material=s.materials[t];const e=t==="cel";for(const s of this.celOutlines)s.visible=e;const n=t==="pixel";for(const s of this.foodVisuals.values()){const a=s.styles[t];s.mesh.material=[a.matA,a.matB,a.matSide],s.outlineMesh.visible=e;for(const o of s.extraMeshes)o.mesh.material=o.mats[t],o.outline&&(o.outline.visible=e);s.gyozaSkirt&&(s.gyozaSkirt.mesh.material=s.gyozaSkirt.mats[t]),s.texA.minFilter=n?$t:cn,s.texA.magFilter=n?$t:We,s.texA.generateMipmaps=!n,s.texA.needsUpdate=!0,s.texB.minFilter=n?$t:cn,s.texB.magFilter=n?$t:We,s.texB.generateMipmaps=!n,s.texB.needsUpdate=!0,s.lastTextureUpdateTick=-999}const r=this.particleTexByStyle[t];for(const s of this.particles)if(s.active){if(s.kind==="bubble"&&t==="cel"){s.active=!1,s.sprite.visible=!1;continue}s.mat.map=r[s.kind],s.mat.needsUpdate=!0}}resize=()=>{const t=Math.max(1,this.container.clientWidth),e=Math.max(1,this.container.clientHeight);this.renderer.setSize(t,e,!1),this.camera.aspect=t/e;const n=e>t?272:244,r=Math.max(180,Math.min(280,n)),s=Math.max(120,Math.round(r*(t/e)));if(s!==this.pixelBufW||r!==this.pixelBufH){this.pixelBufW=s,this.pixelBufH=r;const o=this.pixelTarget;this.pixelTarget=this.createPixelRenderTarget(s,r),this.pixelBlitMat.uniforms.tDiffuse.value=this.pixelTarget.texture,this.pixelBlitMat.uniforms.uResolution.value.set(s,r),o.dispose()}if(e>t){const o=Me(1/Math.max(.44,t/e),1,2.25);this.camera.fov=36,this.camera.position.set(0,3.55*o*.72+1.28,2.32*o*.65+.72),this.camera.lookAt(0,-.06,.14)}else this.camera.fov=33,this.camera.position.set(.04,4.14,2.46),this.camera.lookAt(.08,-.02,.1);this.camera.updateProjectionMatrix()};syncAndRender(t,e){const n=`${t.presetId}:${t.bodies.map(S=>S.id).join(",")}`;n!==this.currentPresetKey&&(this.rebuildFoodVisuals(t),this.currentPresetKey=n);const r=t.phase==="plated"?1:0;this.plateBlend+=(r-this.plateBlend)*Math.min(1,e*6.5);const s=this.plateBlend>.01;this.plateGroup.visible=s;const a=.14,o=-this.plateBlend*3.1;this.panGroup.position.set(o,a+t.panKickZ*.28,0),this.panGroup.rotation.set(t.tiltY*(1-this.plateBlend),0,-t.tiltX*(1-this.plateBlend)),s&&(this.plateGroup.position.set((1-this.plateBlend)*2.6,-.445,0),this.plateGroup.scale.setScalar(.96+.12*this.plateBlend));const l=.92+Math.sin(t.time*9)*.08,c=Me((t.panHeat-.35)/1.05,0,1);this.burnerGlowMat.opacity=(.22+c*.62)*l*(1-this.plateBlend),this.panFloorGlowMat.opacity=(.14+c*.42)*l*(1-this.plateBlend);const h=Math.hypot(t.oil.vx,t.oil.vy),u=1+Me(h*.12,0,.2),d=t.oil.radius*1.08,f=Math.max(.05,Xn-d*.9),g=Math.hypot(t.oil.x,t.oil.y),_=g>f?t.oil.x/g*f:t.oil.x,m=g>f?t.oil.y/g*f:t.oil.y;this.oilMesh.position.set(_,.008,m),this.oilMesh.scale.set(d*u,d/Math.sqrt(u),1),h>.05&&(this.oilMesh.rotation.z=-Math.atan2(t.oil.vy,t.oil.vx)),this.artStyle==="pbr"?(this.pbrOilBumpTex.offset.set(Math.sin(t.time*1.4)*.03,Math.cos(t.time*1.7)*.03),this.oilMats.pbr.opacity=(.76+c*.16)*(1-this.plateBlend)):this.artStyle==="cel"?this.oilMats.cel.opacity=.94*(1-this.plateBlend):this.oilMats.pixel.opacity=.92*(1-this.plateBlend);const p=this.artStyle;for(const S of t.bodies){const M=this.foodVisuals.get(S.id);if(!M)continue;if(t.tick-M.lastTextureUpdateTick>=3||t.tick<=2||t.phase==="plated"){const B=t.phase==="plated"?.36:.54;let W=0,H=0,J=0,Q=0;for(let ht=0;ht<S.faceA.length;ht+=1){const st=S.faceA[ht],dt=S.faceB[ht];J+=st,Q+=dt,st>W&&(W=st),dt>H&&(H=dt)}os(M.cacheA,S.kind,S.faceA,S.cols,S.rows,B,!1,p,H),os(M.cacheB,S.kind,S.faceB,S.cols,S.rows,B,!1,p,W),M.texA.needsUpdate=!0,M.texB.needsUpdate=!0,p==="pbr"&&(M.bumpTexA.needsUpdate=!0,M.bumpTexB.needsUpdate=!0,M.roughTexA.needsUpdate=!0,M.roughTexB.needsUpdate=!0),M.lastTextureUpdateTick=t.tick;const ot=J/S.faceA.length,ut=Me((J+Q)/(S.faceA.length*2),0,1.3),Lt=M.styles[p].matSide,Y=Js(S.kind,p),at=_g(S.kind,p);Lt.color.copy(Y).lerp(at,Me(ut/.95,0,1)),ut>1.05&&Lt.color.lerp(this.tmpCharColor,Me((ut-1.05)/.35,0,.85));for(const ht of M.extraMeshes){if(!ht.toastable)continue;const st=ht.mats[p],dt=p==="cel"?ht.baseCelColor:p==="pixel"?ht.basePixelColor:ht.basePbrColor;dt&&(st.color.copy(dt).lerp(at,Me((ut-.15)/.85,0,.78)),ut>1.05&&st.color.lerp(this.tmpCharColor,Me((ut-1.05)/.3,0,.85)))}if(M.gyozaSkirt){const ht=M.gyozaSkirt.mats[p],st=new Ct(16182486),dt=new Ct(14454058);ht.color.copy(st).lerp(dt,Me(ot/.78,0,1)),ot>1.04&&ht.color.lerp(this.tmpCharColor,Me((ot-1.04)/.28,0,.9)),ht.opacity=Me(.32+ot*.62,.32,.88)}}const y=S.thickness*.5,L=.562,R=S.kind==="mini-pan"?Math.max(0,Math.cos(S.flipAngle))*.048:0,C=S.escaped?S.x:S.x*(1-this.plateBlend*.22)-o*this.plateBlend,P=S.escaped?S.y:S.y*(1-this.plateBlend*.22),x=S.escaped?S.z+y:S.z+y+.013+R-this.plateBlend*L;M.root.position.set(C,x,P),M.root.rotation.order="YXZ",M.root.rotation.set(0,-S.yaw,S.flipAngle);const v=S.squash,w=1+v*.12,U=Math.max(.76,1-v*.2);M.mesh.scale.set(w,U,w);const D=Math.max(0,S.z);M.shadowMesh.visible=!S.escaped,M.shadowMesh.position.set(C,.011-this.plateBlend*L,P),M.shadowMesh.rotation.z=S.yaw;const N=1+D*.55;M.shadowMesh.scale.set(S.halfW*2.15*N,S.halfH*2.15*N,1);const G=p==="cel"?.52:.48;M.shadowMesh.material.opacity=Me(G-D*.45,.08,G)}this.panGroup.updateMatrixWorld(!0),this.updateParticles(t,e),this.artStyle==="pixel"?(this.renderer.setRenderTarget(this.pixelTarget),this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),this.renderer.render(this.pixelBlitScene,this.pixelBlitCamera)):(this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera))}dispose(){window.removeEventListener("resize",this.resize),this.clearFoodVisuals(),this.pixelTarget.dispose(),this.envTex.dispose();for(const t of this.ownedGeometries)t.dispose();for(const t of this.ownedMaterials)t.dispose();for(const t of this.ownedTextures)t.dispose();this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.removeChild(this.renderer.domElement)}trackTex(t){return this.ownedTextures.push(t),t}trackMat(t){return this.ownedMaterials.push(t),t}trackGeo(t){return this.ownedGeometries.push(t),t}addCelOutline(t,e,n){const r=this.trackGeo(sa(e,n)),s=new kt(r,this.celOutlineMat);s.visible=this.artStyle==="cel",t.add(s),this.celOutlines.push(s)}createPixelRenderTarget(t,e){return new Zn(t,e,{minFilter:$t,magFilter:$t,generateMipmaps:!1,samples:0,type:gn})}createCeramicPlate(){const t=new un,e={pbr:this.trackMat(new Ve({color:16249834,roughness:.24,metalness:.02})),cel:this.trackMat(new ge({color:16644334,gradientMap:this.celGradientMap})),pixel:this.trackMat(new ge({color:16117728,gradientMap:this.pixelGradientMap}))},n={pbr:this.trackMat(new Ve({color:14273461,roughness:.45,metalness:.02})),cel:this.trackMat(new ge({color:13215868,gradientMap:this.celGradientMap})),pixel:this.trackMat(new ge({color:13218962,gradientMap:this.pixelGradientMap}))},r=[new tt(0,0),new tt(.78,0),new tt(.95,.03),new tt(1.16,.115),new tt(1.14,.132),new tt(.92,.055),new tt(.72,.026),new tt(0,.022)],s=this.trackGeo(new hs(r,64)),a=new kt(s,e[this.artStyle]);a.castShadow=!0,a.receiveShadow=!0,t.add(a),this.styledBindings.push({mesh:a,materials:e}),this.addCelOutline(a,s,.02);const o=this.trackGeo(new wn(1.145,.008,8,64)),l=new kt(o,n[this.artStyle]);return l.rotation.x=Math.PI/2,l.position.y=.128,t.add(l),this.styledBindings.push({mesh:l,materials:n}),t}clearFoodVisuals(){for(const t of this.foodVisuals.values()){this.foodGroup.remove(t.root),this.foodGroup.remove(t.shadowMesh),t.mesh.geometry.dispose(),t.outlineMesh.geometry.dispose();for(const e of t.extraMeshes)e.mesh.geometry.dispose(),e.outline&&e.outline.geometry.dispose(),e.mats.pbr.dispose(),e.mats.cel.dispose(),e.mats.pixel.dispose();t.gyozaSkirt&&(t.gyozaSkirt.mesh.geometry.dispose(),t.gyozaSkirt.mats.pbr.dispose(),t.gyozaSkirt.mats.cel.dispose(),t.gyozaSkirt.mats.pixel.dispose());for(const e of["pbr","cel","pixel"])t.styles[e].matA.dispose(),t.styles[e].matB.dispose(),t.styles[e].matSide.dispose();t.texA.dispose(),t.texB.dispose(),t.bumpTexA.dispose(),t.bumpTexB.dispose(),t.roughTexA.dispose(),t.roughTexB.dispose(),t.shadowMesh.geometry.dispose(),t.shadowMesh.material.dispose()}this.foodVisuals.clear()}createStyledExtraPart(t,e,n){const r=n.celHex??n.pbrHex,s=n.pixelHex??r,a=n.doubleSide?fn:Nn,o={pbr:new Ve({color:n.pbrHex,map:n.map,roughness:n.roughness??.45,metalness:n.metalness??.25,transparent:n.transparent??!1,opacity:n.opacity??1,alphaTest:n.alphaTest??0,side:a,envMapIntensity:1}),cel:new ge({color:r,map:n.map,gradientMap:this.celGradientMap,transparent:n.transparent??!1,opacity:n.opacity??1,alphaTest:n.alphaTest??0,side:a}),pixel:new ge({color:s,map:n.map,gradientMap:this.pixelGradientMap,transparent:n.transparent??!1,opacity:n.opacity??1,alphaTest:n.alphaTest??0,side:a})},l=new kt(e,o[this.artStyle]);l.castShadow=!n.transparent,l.receiveShadow=!0,t.add(l);let c;if(n.outlineOffset&&n.outlineOffset>0){const h=sa(e,n.outlineOffset);c=new kt(h,this.celFoodOutlineMat),c.visible=this.artStyle==="cel",l.add(c)}return{mesh:l,mats:o,outline:c,toastable:n.toastable,basePbrColor:new Ct(n.pbrHex),baseCelColor:new Ct(r),basePixelColor:new Ct(s)}}buildBodyAttachments(t,e){const n=[];let r=null;const s=t.thickness*.5;if(t.kind==="gyoza"){const a=Mg(t.halfW,t.halfH);r=this.createStyledExtraPart(e,a,{pbrHex:16049343,celHex:16443838,pixelHex:15916974,map:this.gyozaSkirtTex,roughness:.62,metalness:0,transparent:!0,opacity:.34,alphaTest:.12,doubleSide:!0}),r.mesh.position.set(0,-s+.005,-t.halfH*.08);const o=7;for(let l=0;l<o;l+=1){const c=l/(o-1)*2-1,h=c*t.halfW*.72,u=-t.halfH*(.94-c*c*.68),d=(1-Math.abs(c)*.38)*.024,f=new dr(.024,10,8);f.scale(1.15,d/.024,1.45);const g=this.createStyledExtraPart(e,f,{pbrHex:15984588,celHex:16642774,pixelHex:16115912,roughness:.56,metalness:0,outlineOffset:.0045,toastable:!0});g.mesh.position.set(h,s+.012*(1-Math.abs(c)*.4),u),g.mesh.rotation.y=-c*.55,n.push(g)}}else if(t.kind==="phone"){const a=new Fn(.012,.014,.095),o=this.createStyledExtraPart(e,a,{pbrHex:11976890,celHex:13423822,roughness:.28,metalness:.8,toastable:!0});o.mesh.position.set(-t.halfW-.004,0,-t.halfH*.24),n.push(o);for(const m of[-t.halfH*.36,-t.halfH*.14]){const p=new Fn(.012,.014,.068),S=this.createStyledExtraPart(e,p,{pbrHex:11976890,celHex:13423822,roughness:.28,metalness:.8,toastable:!0});S.mesh.position.set(t.halfW+.004,0,m),n.push(S)}const l=t.halfW*.43,c=t.halfW*.45,h=eo(l,c,.028),u=new ki(h,{depth:.014,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2});u.rotateX(-Math.PI/2);const d=-t.halfW*.38,f=-t.halfH*.58,g=this.createStyledExtraPart(e,u,{pbrHex:8885388,celHex:10070175,roughness:.36,metalness:.45,outlineOffset:.008,toastable:!0});g.mesh.position.set(d,s-.001,f),n.push(g);const _=[[-l*.42,-c*.42],[-l*.42,c*.42],[l*.44,0]];for(const[m,p]of _){const S=new An(.033,.035,.016,20),M=this.createStyledExtraPart(e,S,{pbrHex:6055008,celHex:7305844,roughness:.24,metalness:.85,outlineOffset:.0045});M.mesh.position.set(d+m,s+.016,f+p),n.push(M);const y=new An(.024,.024,.005,18),L=this.createStyledExtraPart(e,y,{pbrHex:1054758,celHex:1911620,roughness:.08,metalness:.4});L.mesh.position.set(d+m,s+.024,f+p),n.push(L)}}else if(t.kind==="tv"){const a=new An(.042,.052,.036,16);a.rotateX(Math.PI/2);const o=this.createStyledExtraPart(e,a,{pbrHex:3881013,celHex:4933443,roughness:.55,metalness:.3,outlineOffset:.008});o.mesh.position.set(0,0,-t.halfH-.014),n.push(o);for(const l of[-1,1]){const h=new An(.007,.009,.22,10);h.translate(0,.22*.5,0),h.rotateX(-Math.PI/2);const u=this.createStyledExtraPart(e,h,{pbrHex:13160406,celHex:14213352,roughness:.22,metalness:.88,outlineOffset:.005});u.mesh.position.set(l*.016,-.01,-t.halfH-.022),u.mesh.rotation.y=l*.56,u.mesh.rotation.x=.16,n.push(u);const d=new dr(.019,12,10),f=this.createStyledExtraPart(u.mesh,d,{pbrHex:14476008,celHex:16054266,roughness:.2,metalness:.9,outlineOffset:.0055});f.mesh.position.set(0,0,-.22),n.push(f)}for(const l of[-.46,-.06]){const c=new An(.032,.036,.024,16),h=this.createStyledExtraPart(e,c,{pbrHex:2894376,celHex:3881013,roughness:.42,metalness:.35,outlineOffset:.006});h.mesh.position.set(-t.halfW*.695,-s-.011,t.halfH*l),n.push(h);const u=new An(.02,.02,.006,14),d=this.createStyledExtraPart(e,u,{pbrHex:13944491,celHex:15458504,roughness:.32,metalness:.5});d.mesh.position.set(-t.halfW*.695,-s-.024,t.halfH*l),n.push(d)}for(const l of[-.62,.62])for(const c of[-.42,.42]){const h=new An(.022,.028,.03,12);h.rotateX(Math.PI/2);const u=this.createStyledExtraPart(e,h,{pbrHex:2893860,celHex:3946032,roughness:.72,metalness:.1,outlineOffset:.005});u.mesh.position.set(t.halfW*l,s*c,t.halfH+.014),n.push(u)}}else if(t.kind==="mini-pan"){const a=t.halfW*1.03,o=t.halfW*.89,l=.058,c=[new tt(o,0),new tt(o*.96,-l),new tt(o*1.02,-l-.008),new tt(a*1.06,-l),new tt(a,0),new tt(o,0)],h=new hs(c,44),u=this.createStyledExtraPart(e,h,{pbrHex:2369583,celHex:3817546,pixelHex:3817546,roughness:.64,metalness:.56,outlineOffset:.0075,toastable:!0});u.mesh.position.set(0,-s+.014,0),n.push(u);const d=new wn(a*1.01,.013,10,44);d.rotateX(Math.PI/2);const f=this.createStyledExtraPart(e,d,{pbrHex:3685960,celHex:5528682,pixelHex:5397096,roughness:.48,metalness:.68,toastable:!0});f.mesh.position.set(0,-s-l+.006,0),n.push(f);const g=new Zi;g.moveTo(0,-.042),g.lineTo(.32,-.032),g.quadraticCurveTo(.38,0,.32,.032),g.lineTo(0,.042),g.closePath();const _=new ur;_.absellipse(.285,0,.034,.014,0,Math.PI*2,!1,0),g.holes.push(_);const m=new ki(g,{depth:.018,bevelEnabled:!0,bevelThickness:.006,bevelSize:.005,bevelSegments:2});m.rotateX(-Math.PI/2),m.rotateY(Math.PI);const p=this.createStyledExtraPart(e,m,{pbrHex:3093821,celHex:5002080,pixelHex:4870494,roughness:.56,metalness:.62,outlineOffset:.01,toastable:!0});p.mesh.position.set(-a*.96,-s-l*.62,0),p.mesh.rotation.z=.14,n.push(p);const S=new wn(.048,.011,8,20,Math.PI);S.rotateX(Math.PI/2),S.rotateZ(-Math.PI/2);const M=this.createStyledExtraPart(e,S,{pbrHex:3093821,celHex:5002080,pixelHex:4870494,roughness:.56,metalness:.62,outlineOffset:.008,toastable:!0});M.mesh.position.set(a*.99,-s-l*.65,0),n.push(M)}return{extraMeshes:n,gyozaSkirt:r}}rebuildFoodVisuals(t){this.clearFoodVisuals();const e=this.artStyle==="pixel";for(const n of t.bodies){const[r,s]=xg(n.kind),a=to(n.kind,n.seed,r,s,"A"),o=to(n.kind,n.seed+77,r,s,"B");os(a,n.kind,n.faceA,n.cols,n.rows,.54,!1,this.artStyle,0),os(o,n.kind,n.faceB,n.cols,n.rows,.54,!1,this.artStyle,0);const l=new le(a.canvas);l.colorSpace=ie,l.anisotropy=4,l.minFilter=e?$t:cn,l.magFilter=e?$t:We,l.generateMipmaps=!e;const c=new le(o.canvas);c.colorSpace=ie,c.anisotropy=4,c.minFilter=e?$t:cn,c.magFilter=e?$t:We,c.generateMipmaps=!e;const h=new le(a.bumpCanvas),u=new le(o.bumpCanvas),d=new le(a.roughCanvas),f=new le(o.roughCanvas),g=n.kind==="phone"?.01:n.kind==="tv"?.012:n.kind==="steak"?.02:.017,_=n.kind==="phone"?.72:n.kind==="mini-pan"?.52:.04,m=n.kind==="phone"?.28:n.kind==="mini-pan"?.62:.46,p={pbr:{matA:new Ve({map:l,bumpMap:h,bumpScale:g,roughness:1,roughnessMap:d,metalness:n.kind==="mini-pan"?.36:n.kind==="phone"?.14:.02,envMapIntensity:n.kind==="phone"?1.25:.9}),matB:new Ve({map:c,bumpMap:u,bumpScale:g,roughness:1,roughnessMap:f,metalness:n.kind==="mini-pan"?.42:n.kind==="phone"?.26:.02,envMapIntensity:n.kind==="phone"?1.1:.9}),matSide:new Ve({color:Js(n.kind,"pbr"),roughness:m,metalness:_,envMapIntensity:n.kind==="phone"?1.3:.75})},cel:{matA:new ge({map:l,gradientMap:this.celGradientMap}),matB:new ge({map:c,gradientMap:this.celGradientMap}),matSide:new ge({color:Js(n.kind,"cel"),gradientMap:this.celGradientMap})},pixel:{matA:new ge({map:l,gradientMap:this.pixelGradientMap}),matB:new ge({map:c,gradientMap:this.pixelGradientMap}),matSide:new ge({color:Js(n.kind,"pixel"),gradientMap:this.pixelGradientMap})}},S=gg(n),M=p[this.artStyle],y=new kt(S,[M.matA,M.matB,M.matSide]);y.castShadow=!0,y.receiveShadow=!0;const L=n.kind==="phone"?.011:n.kind==="gyoza"?.013:.015,R=sa(S,L),C=new kt(R,this.celFoodOutlineMat);C.visible=this.artStyle==="cel",y.add(C);const{extraMeshes:P,gyozaSkirt:x}=this.buildBodyAttachments(n,y),v=new un;v.add(y),this.foodGroup.add(v);const w=new hn({map:this.foodShadowTex,transparent:!0,depthWrite:!1,opacity:.46}),U=new kt(new Dn(1,1),w);U.rotation.x=-Math.PI/2,this.foodGroup.add(U),this.foodVisuals.set(n.id,{id:n.id,kind:n.kind,root:v,mesh:y,outlineMesh:C,extraMeshes:P,gyozaSkirt:x,shadowMesh:U,cacheA:a,cacheB:o,texA:l,texB:c,bumpTexA:h,bumpTexB:u,roughTexA:d,roughTexB:f,styles:p,lastTextureUpdateTick:-10})}}nextRand(){return this.particleSeed=this.particleSeed*16807%2147483647,this.particleSeed/2147483647}spawnPanParticle(t,e,n,r,s,a,o,l,c,h){this.tmpWorldPos.set(e,n,r),this.panGroup.localToWorld(this.tmpWorldPos);const u=this.particles[this.particleCursor];this.particleCursor=(this.particleCursor+1)%this.particles.length,u.active=!0,u.kind=t,u.x=this.tmpWorldPos.x,u.y=this.tmpWorldPos.y,u.z=this.tmpWorldPos.z,u.vx=s,u.vy=a,u.vz=o,u.age=0,u.life=l,u.scale0=c,u.scale1=h,u.mat.map=this.particleTexByStyle[this.artStyle][t],u.sprite.visible=!0,u.sprite.position.set(u.x,u.y,u.z),u.sprite.scale.setScalar(c)}updateParticles(t,e){if(t.phase==="cooking"){if(t.events.landedImpact>.4){for(const n of t.bodies)if(!(n.escaped||n.z>.05))for(let r=0;r<5;r+=1){const s=this.nextRand()*Math.PI*2,a=.35+this.nextRand()*.55,o=r>=3;this.spawnPanParticle(o?"spark":"steam",n.x+Math.cos(s)*n.radius*.72,.08,n.y+Math.sin(s)*n.radius*.72,Math.cos(s)*a,.55+this.nextRand()*.5,Math.sin(s)*a,o?.34:.68,o?this.artStyle==="cel"?.13:.065:.17,o?.025:.52)}}if(this.bubbleEmitAccum+=e,this.artStyle!=="cel"&&t.events.sizzleIntensity>.1&&this.bubbleEmitAccum>=.032){this.bubbleEmitAccum=0;for(const n of t.bodies){if(n.escaped||n.z>.02)continue;const r=n.kind==="steak"?4:2;for(let s=0;s<r;s+=1){if(this.nextRand()>.72)continue;const a=this.nextRand()*Math.PI*2,o=n.x+Math.cos(a)*(n.halfW*1.05+.025),l=n.y+Math.sin(a)*(n.halfH*1.05+.025);Math.hypot(o,l)>Xn*.92||this.spawnPanParticle("bubble",o,.024,l,Math.cos(a)*.08,.045+this.nextRand()*.055,Math.sin(a)*.08,.28+this.nextRand()*.2,this.artStyle==="pixel"?.045:.026,this.artStyle==="pixel"?.072:.062)}}}if(this.particleEmitAccum+=e,this.particleEmitAccum>=.075){this.particleEmitAccum=0;const n=1/Math.sqrt(Math.max(1,t.bodies.length)),r=(this.artStyle==="pbr"?.54:.36)*n;for(const s of t.bodies){if(s.escaped||s.z>.02)continue;const a=Math.cos(s.flipAngle)>=0?s.faceA:s.faceB;let o=0,l=-1;for(let c=0;c<a.length;c+=1)a[c]>o&&(o=a[c],a[c]>aa&&(l=c));if(l>=0&&this.nextRand()<.75*n){const c=l%s.cols,h=Math.floor(l/s.cols),u=s.cols>1?c/(s.cols-1)*2-1:0,d=s.rows>1?h/(s.rows-1)*2-1:0,f=s.x+u*s.halfW*.75,g=s.y+d*s.halfH*.75;this.spawnPanParticle("smoke",f,.09,g,(this.nextRand()-.5)*.14,.68+this.nextRand()*.35,(this.nextRand()-.5)*.14,1.05,this.artStyle==="cel"?.13:.12,this.artStyle==="cel"?.36:.48)}if(t.events.sizzleIntensity>.15&&this.nextRand()<r){const c=(this.nextRand()-.5)*s.halfW*1.45,h=(this.nextRand()-.5)*s.halfH*1.45;this.spawnPanParticle("steam",s.x+c,.09,s.y+h,(this.nextRand()-.5)*.14,.48+this.nextRand()*.32,(this.nextRand()-.5)*.14,this.artStyle==="cel"?.72:.85,this.artStyle==="cel"?.11:this.artStyle==="pixel"?.1:.14,this.artStyle==="cel"?.27:this.artStyle==="pixel"?.24:.42)}if(this.artStyle==="cel"&&t.events.sizzleIntensity>.22&&this.nextRand()<.24*n){const c=this.nextRand()*Math.PI*2;this.spawnPanParticle("spark",s.x+Math.cos(c)*s.halfW*1.05,.07,s.y+Math.sin(c)*s.halfH*1.05,Math.cos(c)*.28,.52+this.nextRand()*.35,Math.sin(c)*.28,.38,.12,.045)}}}}for(let n=0;n<this.particles.length;n+=1){const r=this.particles[n];if(!r.active)continue;if(r.age+=e,r.age>=r.life){r.active=!1,r.sprite.visible=!1;continue}const s=r.age/r.life;r.kind==="spark"&&(r.vy-=2.4*e),r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e;const a=r.scale0+(r.scale1-r.scale0)*s;r.sprite.position.set(r.x,r.y,r.z),r.sprite.scale.setScalar(a);const o=Math.min(1,s*5),l=1-s*s;let c;r.kind==="bubble"?c=.92:r.kind==="smoke"?c=this.artStyle==="cel"?.78:.68:r.kind==="spark"?c=.96:c=this.artStyle==="cel"?.66:this.artStyle==="pixel"?.58:.4,r.mat.opacity=o*l*c}}}const Gl='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',Sg='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',bg=[{id:"low",zh:"小火"},{id:"medium",zh:"中火"},{id:"high",zh:"猛火"}];class Eg{mountEl;root;presetButtons=new Map;artButtons=new Map;flameButtons=new Map;gyroBtn;recalBtn;muteBtn;dockEl;whisperEl;toastEl;scorecardWrap;scorecardBody;activeArtStyle="pbr";toastTimer=null;constructor(t,e){this.mountEl=t,this.root=document.createElement("div"),this.root.className="hud-layer";const n=document.createElement("div");n.className="hud-top";const r=document.createElement("div");r.className="pill-group preset-group",r.setAttribute("role","tablist"),r.setAttribute("aria-label","食材选择");for(const g of rr){const _=document.createElement("button");_.type="button",_.className="pill-btn",_.textContent=g.shortZh,_.title=`${g.labelZh} · ${g.labelEn}`,_.dataset.preset=g.id,_.addEventListener("click",()=>e.onSelectPreset(g.id)),r.appendChild(_),this.presetButtons.set(g.id,_)}const s=document.createElement("div");s.className="pill-group art-group",s.setAttribute("role","tablist"),s.setAttribute("aria-label","画风切换");for(const g of rh){const _=document.createElement("button");_.type="button",_.className="pill-btn art-btn",_.textContent=g.labelZh,_.title=g.title,_.dataset.art=g.id,_.addEventListener("click",()=>e.onSelectArtStyle(g.id)),s.appendChild(_),this.artButtons.set(g.id,_)}const a=document.createElement("div");a.className="pill-group right-group",this.gyroBtn=document.createElement("button"),this.gyroBtn.type="button",this.gyroBtn.className="pill-btn",this.gyroBtn.innerHTML='<span class="gyro-dot"></span><span>体感 GYRO</span>',this.gyroBtn.addEventListener("click",()=>e.onToggleGyro()),this.recalBtn=document.createElement("button"),this.recalBtn.type="button",this.recalBtn.className="pill-btn recal-btn",this.recalBtn.textContent="回正",this.recalBtn.title="校准当前持机角度为水平零点",this.recalBtn.style.display="none",this.recalBtn.addEventListener("click",()=>e.onRecalibrateGyro()),this.muteBtn=document.createElement("button"),this.muteBtn.type="button",this.muteBtn.className="pill-btn icon-btn",this.muteBtn.setAttribute("aria-label","开关音效"),this.muteBtn.innerHTML=Gl,this.muteBtn.addEventListener("click",()=>e.onToggleMute()),a.append(this.gyroBtn,this.recalBtn,this.muteBtn),n.append(r,s,a);const o=document.createElement("div");o.className="hud-bottom",this.whisperEl=document.createElement("div"),this.whisperEl.className="whisper-hint",this.whisperEl.textContent="拖拽倾锅走油 · 上滑或空格颠勺",this.dockEl=document.createElement("div"),this.dockEl.className="dock";const l=document.createElement("div");l.className="flame-seg",l.setAttribute("role","group"),l.setAttribute("aria-label","火力控制");for(const g of bg){const _=document.createElement("button");_.type="button",_.className="pill-btn",_.textContent=g.zh,_.dataset.flame=g.id,_.addEventListener("click",()=>e.onSelectFlame(g.id)),l.appendChild(_),this.flameButtons.set(g.id,_)}const c=document.createElement("div");c.className="dock-divider";const h=document.createElement("div");h.className="dock-actions";const u=document.createElement("button");u.type="button",u.className="action-btn is-flip",u.textContent="颠勺 FLIP",u.dataset.action="flip",u.addEventListener("click",()=>e.onFlip());const d=document.createElement("button");d.type="button",d.className="action-btn is-plate",d.textContent="出盘 PLATE",d.dataset.action="plate",d.addEventListener("click",()=>e.onPlate());const f=document.createElement("button");f.type="button",f.className="action-btn is-reset",f.textContent="换锅",f.title="重新下锅 (R)",f.dataset.action="reset",f.addEventListener("click",()=>e.onReset()),h.append(u,d,f),this.dockEl.append(l,c,h),o.append(this.whisperEl,this.dockEl),this.root.append(n,o),t.appendChild(this.root),this.toastEl=document.createElement("div"),this.toastEl.className="toast-banner",t.appendChild(this.toastEl),this.scorecardWrap=document.createElement("div"),this.scorecardWrap.className="scorecard-wrap",this.scorecardBody=document.createElement("div"),this.scorecardBody.className="scorecard",this.scorecardWrap.appendChild(this.scorecardBody),t.appendChild(this.scorecardWrap)}setActivePreset(t){for(const[e,n]of this.presetButtons)n.classList.toggle("is-active",e===t),n.setAttribute("aria-selected",e===t?"true":"false")}setActiveArtStyle(t){this.activeArtStyle=t,this.mountEl.dataset.artStyle=t;for(const[e,n]of this.artButtons)n.classList.toggle("is-art-active",e===t),n.setAttribute("aria-selected",e===t?"true":"false")}setActiveFlame(t){for(const[e,n]of this.flameButtons)n.classList.toggle("is-flame-active",e===t)}setInputMode(t){const e=t==="GYRO";this.gyroBtn.classList.toggle("is-gyro-active",e),this.recalBtn.style.display=e?"inline-flex":"none",e?this.whisperEl.textContent="倾斜手机走油 · 轻抖手腕颠勺":this.whisperEl.textContent="拖拽倾锅走油 · 上滑或空格颠勺"}setMuted(t){this.muteBtn.innerHTML=t?Sg:Gl,this.muteBtn.setAttribute("aria-pressed",t?"true":"false")}hideWhisper(){this.whisperEl.classList.add("is-hidden")}showToast(t){this.toastEl.textContent=t,this.toastEl.classList.add("is-visible"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.remove("is-visible"),this.toastTimer=null},2400)}showScorecard(t,e,n){this.dockEl.classList.add("is-hidden"),this.whisperEl.classList.add("is-hidden");const r=e.grade==="S+"?"grade-sp":e.grade==="S"?"grade-s":e.grade==="A"?"grade-a":e.grade==="CHARCOAL"?"grade-charcoal":"",s=Xc(t.presetId);this.scorecardBody.innerHTML=`
      <div class="scorecard-head">
        <div class="grade-cluster">
          <div class="grade-badge ${r}">${e.grade}</div>
          <div class="verdict-copy">
            <div class="verdict-zh">${e.chefLineZh}</div>
            <div class="verdict-en">${e.chefLineEn}</div>
          </div>
        </div>
        <div class="score-num">
          <strong>${e.score}</strong>
          <span>/ 100</span>
        </div>
      </div>
      <div class="faces-grid">
        <div class="face-card">
          <div class="face-card-label">
            <span>${s.faceALabelZh}</span>
            <span>金黄 ${e.faceAGoldenPct}%</span>
          </div>
          <div class="face-canvas-strip" data-face-strip="A"></div>
        </div>
        <div class="face-card">
          <div class="face-card-label">
            <span>${s.faceBLabelZh}</span>
            <span>金黄 ${e.faceBGoldenPct}%</span>
          </div>
          <div class="face-canvas-strip" data-face-strip="B"></div>
        </div>
      </div>
      <div class="maillard-bar" aria-label="美拉德熟度分布">
        <div class="bar-golden" style="width:${e.goldenPct}%"></div>
        <div class="bar-raw" style="width:${e.rawPct}%"></div>
        <div class="bar-burnt" style="width:${e.burntPct}%"></div>
      </div>
      <div class="stats-row">
        <span class="stat-item"><i class="stat-swatch" style="background:#c27424"></i>金黄 ${e.goldenPct}%</span>
        <span class="stat-item"><i class="stat-swatch" style="background:#d8968a"></i>夹生 ${e.rawPct}%</span>
        <span class="stat-item"><i class="stat-swatch" style="background:#231d1b"></i>焦糊 ${e.burntPct}%</span>
      </div>
      ${e.escapedCount>0?`<div class="escaped-note">飞出锅外 ${e.escapedCount} / ${e.totalCount} 块</div>`:""}
      <div class="scorecard-actions">
        <button type="button" class="action-btn btn-again" data-action="cook-again">再来一锅 · Cook Again</button>
      </div>
    `;const a=this.scorecardBody.querySelector('[data-face-strip="A"]'),o=this.scorecardBody.querySelector('[data-face-strip="B"]'),l=t.bodies.filter(d=>!d.escaped),c=l.length>0?l.slice(0,6):t.bodies.slice(0,4),h=c.length===1;for(const d of c){const f=h?d.kind==="phone"?104:124:c.length<=4?56:42,g=h?d.kind==="phone"?112:d.kind==="tv"||d.kind==="mini-pan"?90:80:c.length<=4?38:32,_=document.createElement("canvas");_.className="face-preview-canvas",_.width=f,_.height=g,Bl(_,d,"A",this.activeArtStyle),a.appendChild(_);const m=document.createElement("canvas");m.className="face-preview-canvas",m.width=f,m.height=g,Bl(m,d,"B",this.activeArtStyle),o.appendChild(m)}this.scorecardBody.querySelector('[data-action="cook-again"]').addEventListener("click",n),this.scorecardWrap.classList.add("is-open")}hideScorecard(){this.scorecardWrap.classList.remove("is-open"),this.dockEl.classList.remove("is-hidden")}}const Uc=document.getElementById("app"),Fc=document.getElementById("stage");if(!Uc||!Fc)throw new Error("Missing #app or #stage mount element");function Tg(){try{const i=new URLSearchParams(window.location.search).get("preset")?.trim().toLowerCase(),t=rr.find(e=>e.id===i);if(t)return t.id}catch{}return"steak"}let Re=Wl(Tg(),"medium");const Nc=ah(),Be=new sh,vo=new yg(Fc,Nc),fr=(i=Re.presetId,t=ln.getFlame())=>{Re=Wl(i,t),Ae.hideScorecard(),Ae.setActivePreset(i),Ae.setActiveFlame(t)},Oc=()=>{if(Re.phase!=="cooking")return;Be.unlock(),Be.playPlateClink();const i=eh(Re);Ae.showScorecard(Re,i,()=>{Be.unlock(),fr(Re.presetId,ln.getFlame())})},ln=new ih(vo.getDomElement(),{onFirstGesture:()=>{Be.unlock()},onFlameChange:i=>{Ae.setActiveFlame(i)},onModeChange:(i,t)=>{Ae.setInputMode(i),t&&Ae.showToast(t)},onQuickPlate:()=>{Oc()},onQuickReset:()=>{fr(Re.presetId,ln.getFlame())}}),Ae=new Eg(Uc,{onSelectPreset:i=>{Be.unlock(),fr(i,ln.getFlame())},onSelectArtStyle:i=>{Be.unlock(),vo.setArtStyle(i),Ae.setActiveArtStyle(i),oh(i)},onSelectFlame:i=>{Be.unlock(),ln.setFlame(i)},onFlip:()=>{Be.unlock(),ln.triggerFlip(.92),Ae.hideWhisper()},onPlate:()=>{Oc()},onReset:()=>{Be.unlock(),fr(Re.presetId,ln.getFlame())},onToggleGyro:()=>{Be.unlock(),ln.toggleGyro()},onRecalibrateGyro:()=>{ln.recalibrateGyro(),Ae.showToast("已重新校平零点 · Zeroed")},onToggleMute:()=>{Be.unlock();const i=Be.toggleMute();Ae.setMuted(i)}});Ae.setActivePreset(Re.presetId);Ae.setActiveArtStyle(Nc);Ae.setActiveFlame(Re.flame);Ae.setInputMode(ln.getMode());Ae.setMuted(Be.isMuted());let pr=!1;window.setTimeout(()=>{pr||(pr=!0,Ae.hideWhisper())},8500);let Hl=performance.now(),ra=0;function Bc(i){const t=Math.min(.1,Math.max(0,(i-Hl)/1e3));Hl=i,ra+=t;let e=!1;for(;ra>=Ui;){const n=ln.sample(Ui);th(Re,n,Ui),Be.update(Re.events,Ui,Re.presetId),!pr&&Re.flipCount>0&&(pr=!0,Ae.hideWhisper()),ra-=Ui,e=!0}e||Be.update(Re.events,t,Re.presetId),vo.syncAndRender(Re,t),window.requestAnimationFrame(Bc)}window.requestAnimationFrame(Bc);
