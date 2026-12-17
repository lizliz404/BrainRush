(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();const Cs=[{id:"steak",labelZh:"厚切牛排",labelEn:"Ribeye Steak",shortZh:"牛排",hintZh:"走油匀火，两面金黄焦壳",faceALabelZh:"正面 · 底面",faceBLabelZh:"反面 · 翻面"},{id:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",shortZh:"煎饺",hintZh:"四颗齐煎，冰花脆底金黄起酥",faceALabelZh:"正面 · 脆底",faceBLabelZh:"反面 · 褶皱面"},{id:"phone",labelZh:"煎手机",labelEn:"Smartphone",shortZh:"手机",hintZh:"油煎钢化屏，焦香脆壳（保修失效）",faceALabelZh:"正面 · 锁屏玻璃",faceBLabelZh:"反面 · 三摄背壳"},{id:"tv",labelZh:"复古小电视",labelEn:"Retro CRT TV",shortZh:"小电视",hintZh:"彩条变雪花，显像管焦脆出锅",faceALabelZh:"正面 · 显像管屏",faceBLabelZh:"反面 · 散热背壳"},{id:"mini-pan",labelZh:"锅中锅",labelEn:"Pan-in-a-Pan",shortZh:"锅中锅",hintZh:"以锅煎锅，双倍铸铁锅气套娃",faceALabelZh:"正面 · 小锅内胆",faceBLabelZh:"反面 · 小锅锅底"}];function Or(i){return Cs.find(t=>t.id===i)??Cs[0]}function Vn(i){const t=i.cols*i.rows;return{id:i.id,kind:i.kind,labelZh:i.labelZh,labelEn:i.labelEn,x:i.x,y:i.y,z:0,vx:0,vy:0,vz:0,halfW:i.halfW,halfH:i.halfH,thickness:i.thickness,radius:i.radius,yaw:i.yaw,yawVel:0,flipAngle:i.initialFlipAngle??0,flipVel:0,airTime:0,squash:0,heatCapacity:i.heatCapacity,cols:i.cols,rows:i.rows,faceA:new Float32Array(t),faceB:new Float32Array(t),seed:i.seed,rimClimb:0,escaped:!1,escapedTime:0}}function Hh(i){switch(i){case"steak":return[Vn({id:"steak-0",kind:"steak",labelZh:"厚切肉眼",labelEn:"Ribeye Steak",x:.02,y:-.02,halfW:.42,halfH:.27,thickness:.095,radius:.35,yaw:-.14,cols:8,rows:5,heatCapacity:1,seed:101})];case"gyoza":return[Vn({id:"gyoza-0",kind:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",x:-.25,y:-.2,halfW:.215,halfH:.125,thickness:.096,radius:.175,yaw:.38,cols:5,rows:3,heatCapacity:.86,seed:201}),Vn({id:"gyoza-1",kind:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",x:.25,y:-.18,halfW:.215,halfH:.125,thickness:.096,radius:.175,yaw:-.44,cols:5,rows:3,heatCapacity:.86,seed:202}),Vn({id:"gyoza-2",kind:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",x:-.23,y:.21,halfW:.215,halfH:.125,thickness:.096,radius:.175,yaw:-.26,cols:5,rows:3,heatCapacity:.86,seed:203}),Vn({id:"gyoza-3",kind:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",x:.25,y:.2,halfW:.215,halfH:.125,thickness:.096,radius:.175,yaw:.52,cols:5,rows:3,heatCapacity:.86,seed:204})];case"phone":return[Vn({id:"phone-0",kind:"phone",labelZh:"煎手机",labelEn:"Smartphone",x:0,y:.01,halfW:.235,halfH:.435,thickness:.048,radius:.34,yaw:-.16,initialFlipAngle:Math.PI,cols:6,rows:9,heatCapacity:.92,seed:501})];case"tv":return[Vn({id:"tv-0",kind:"tv",labelZh:"复古小电视",labelEn:"Retro CRT TV",x:0,y:.03,halfW:.365,halfH:.315,thickness:.135,radius:.36,yaw:.09,initialFlipAngle:Math.PI,cols:6,rows:6,heatCapacity:1.02,seed:601})];case"mini-pan":return[Vn({id:"mini-pan-0",kind:"mini-pan",labelZh:"锅中锅",labelEn:"Mini Skillet",x:-.05,y:.01,halfW:.315,halfH:.315,thickness:.088,radius:.36,yaw:-.22,initialFlipAngle:Math.PI,cols:6,rows:6,heatCapacity:1.08,seed:701})]}}const ci=1/60,Ve=1,fn=.24,le=.42,hi=.72,Os=1.08,Da=1.18,tl=1.5,Gr=9.4,el=4.9,nl=6.2,il=.01,Vh=.106,Ic={low:.54,medium:1,high:1.32};function Ee(i,t,e){return i<t?t:i>e?e:i}function Wh(i,t){const e=Math.sin(i*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)}function Fc(i="steak",t="medium"){return{presetId:i,tick:0,time:0,phase:"cooking",flame:t,panHeat:Ic[t],tiltX:0,tiltY:0,panKickZ:0,panKickVz:0,oil:{x:.08,y:.06,vx:0,vy:0,radius:.54,volume:.85},bodies:Hh(i),flipCount:0,events:{flipLaunched:0,landedImpact:0,rimImpact:0,escapedNow:0,sizzleIntensity:0,sizzlePanX:0,burnIntensity:0,airborneRatio:0,activeOilCoverage:.75}}}function zc(i,t,e){const n=t-i.x,r=e-i.y,s=Math.hypot(n,r),a=i.radius;if(s<=a*.62)return Ee(i.volume,0,1);if(s>=a*1.18)return .06*i.volume;const o=(s-a*.62)/(a*.56),l=1-o*o*(3-2*o);return Ee((.06+.94*l)*i.volume,0,1)}function Xh(i,t,e){const n=i*i+t*t;return(.28+.72*Math.exp(-n/.34))*e}function Yh(i){return Math.cos(i.flipAngle)>=0?i.faceA:i.faceB}function qh(i,t,e,n){const r=nl*Math.sin(t),s=nl*Math.sin(e);i.vx=(i.vx+r*n)*Math.exp(-2.8*n),i.vy=(i.vy+s*n)*Math.exp(-2.8*n),i.x+=i.vx*n,i.y+=i.vy*n;const a=Math.max(.05,Ve-i.radius*.74),o=Math.hypot(i.x,i.y);if(o>a){const l=i.x/o,c=i.y/o;i.x=l*a,i.y=c*a;const h=i.vx*l+i.vy*c;h>0&&(i.vx-=h*l*1.15,i.vy-=h*c*1.15)}}function $h(i){for(let t=0;t<i.length;t+=1){const e=i[t];if(!e.escaped)for(let n=t+1;n<i.length;n+=1){const r=i[n];if(r.escaped||Math.abs(e.z-r.z)>.14)continue;const s=r.x-e.x,a=r.y-e.y,o=Math.hypot(s,a),l=(e.radius+r.radius)*.92;if(o>0&&o<l){const c=s/o,h=a/o,u=(l-o)*.5;e.x-=c*u,e.y-=h*u,r.x+=c*u,r.y+=h*u;const d=r.vx-e.vx,p=r.vy-e.vy,g=d*c+p*h;if(g<0){const v=-g*.62;e.vx-=c*v,e.vy-=h*v,r.vx+=c*v,r.vy+=h*v}}else o===0&&(e.x-=.01,r.x+=.01)}}}function Zh(i,t,e,n){const r=Yh(i),s=Math.cos(i.yaw),a=Math.sin(i.yaw),o=i.cols,l=i.rows,c=o*l;let h=0,u=0,d=0;const p=Math.hypot(t.vx,t.vy),g=Math.hypot(i.vx,i.vy),v=Ee(g*.75+p*.55,0,1),m=.58*v;for(let y=0;y<l;y+=1){const L=(l>1?y/(l-1)*2-1:0)*i.halfH*.88;for(let T=0;T<o;T+=1){const S=-((o>1?T/(o-1)*2-1:0)*i.halfW*.88),x=i.x+S*s-L*a,R=i.y+S*a+L*s,z=y*o+T,I=r[z],w=zc(t,x,R),N=Xh(x,R,e),U=w*m,W=N*(1-U)+e*.82*U;let k;I<hi?k=.86+.28*w:k=1.44-(.48+.14*v)*w;const K=Vh*W*k,Z=n*K/i.heatCapacity,at=Math.min(tl,I+Z);r[z]=at,h+=W*(.55+.45*w),d+=w,at>Da&&(u+=Math.min(1,(at-Da)/.22))}}const f=c>0?d/c:0,M=n*(.03+f*v*.95);if(M>0&&c>1){const y=r.slice();for(let _=0;_<l;_+=1)for(let L=0;L<o;L+=1){const T=_*o+L;let A=0,D=0;if(L>0&&(A+=y[T-1],D+=1),L+1<o&&(A+=y[T+1],D+=1),_>0&&(A+=y[T-o],D+=1),_+1<l&&(A+=y[T+o],D+=1),D>0){const S=A/D;r[T]=Ee(y[T]+(S-y[T])*Math.min(.28,M),0,tl)}}}return{sizzleSum:c>0?h/c:0,burnSum:c>0?u/c:0,oilSum:f}}function Kh(i,t,e=ci){if(i.phase!=="cooking"){i.events={flipLaunched:0,landedImpact:0,rimImpact:0,escapedNow:0,sizzleIntensity:0,sizzlePanX:0,burnIntensity:0,airborneRatio:0,activeOilCoverage:0};return}i.tick+=1,i.time+=e,i.flame=t.flame;const n=Ic[t.flame];i.panHeat+=(n-i.panHeat)*Math.min(1,e*3.8);const r=Ee(t.tiltX,-le,le),s=Ee(t.tiltY,-le,le),a=Math.min(1,e*16);i.tiltX+=(r-i.tiltX)*a,i.tiltY+=(s-i.tiltY)*a,qh(i.oil,i.tiltX,i.tiltY,e);const o=Ee(t.flipImpulse,0,1);let l=0,c=0,h=0,u=0;if(o>.05&&(i.panKickVz=Math.max(i.panKickVz,1.9+o*1.25)),i.panKickVz+=(-72*i.panKickZ-14*i.panKickVz)*e,i.panKickZ+=i.panKickVz*e,Math.abs(i.panKickZ)<5e-4&&Math.abs(i.panKickVz)<.005&&(i.panKickZ=0,i.panKickVz=0),o>.05){const I=Math.hypot(i.tiltX,i.tiltY);for(let w=0;w<i.bodies.length;w+=1){const N=i.bodies[w];if(N.escaped||N.z>il)continue;const U=Wh(N.seed,i.tick),W=(2.65+o*.72)*(.95+U*.1),k=2*W/Gr;N.vz=W,N.z=.015,N.airTime=0,N.squash=0;const K=Math.PI*(.98+U*.08)/k;N.flipVel=K,N.yawVel+=(U-.5)*1.4;const Z=1.95+(I>.24?(I-.24)*5.8:0);N.vx+=Math.sin(i.tiltX)*Z*(.85+o*.45),N.vy+=Math.sin(i.tiltY)*Z*(.85+o*.45),l+=1}l>0&&(i.flipCount+=1)}const d=el*Math.sin(i.tiltX),p=el*Math.sin(i.tiltY);let g=0,v=0,m=0,f=0,M=0,y=0,_=0;for(let I=0;I<i.bodies.length;I+=1){const w=i.bodies[I];if(w.escaped){w.escapedTime+=e,w.vz-=Gr*e,w.x+=w.vx*e,w.y+=w.vy*e,w.z=Math.max(-2.2,w.z+w.vz*e),w.flipAngle+=w.flipVel*e;continue}if(g+=1,w.squash=Math.max(0,w.squash-e*4.2),w.z>il||w.vz>0){w.rimClimb=Math.max(0,w.rimClimb-e*5),v+=1,w.airTime+=e,w.vz-=Gr*e,w.x+=w.vx*e,w.y+=w.vy*e,w.z+=w.vz*e,w.flipAngle+=w.flipVel*e,w.yaw+=w.yawVel*e,w.yawVel*=Math.exp(-1.5*e);const U=Math.hypot(w.x,w.y);if(w.z>fn*.68&&U>Ve+w.radius*.15){w.escaped=!0,w.escapedTime=0,u+=1;continue}if(w.z<=fn*.72){const W=Math.max(.05,Ve-w.radius);if(U>W){const k=w.x/U,K=w.y/U;w.x=k*W,w.y=K*W;const Z=w.vx*k+w.vy*K;Z>0&&(Z>.14&&(h=Math.max(h,Ee((Z-.14)/1.65,0,1))),w.vx-=Z*k*1.45,w.vy-=Z*K*1.45)}}if(w.z<=0){const W=Math.abs(w.vz);c=Math.max(c,W),w.z=0,w.vz=0,w.airTime=0,w.squash=Ee(W/3.8,.25,.85);const k=Math.round(w.flipAngle/Math.PI)*Math.PI;w.flipAngle=k,w.flipVel=0,w.vx*=.68,w.vy*=.68}}else{const W=2.95-zc(i.oil,w.x,w.y)*1.35;w.vx=(w.vx+d*e)*Math.exp(-W*e),w.vy=(w.vy+p*e)*Math.exp(-W*e),Math.hypot(i.tiltX,i.tiltY)<.015&&Math.hypot(w.vx,w.vy)<.012&&(w.vx=0,w.vy=0),w.x+=w.vx*e,w.y+=w.vy*e,w.yaw+=w.yawVel*e,w.yawVel*=Math.exp(-6.5*e);const k=Math.max(.05,Ve-w.radius),K=Math.hypot(w.x,w.y);if(K>k){const Mt=w.x/K,Y=w.y/K,et=w.vx*Mt+w.vy*Y,ft=Math.sin(i.tiltX)*Mt+Math.sin(i.tiltY)*Y,it=.315;if(ft>it){et>.14&&(h=Math.max(h,Ee((et-.14)/1.5,0,1)));const dt=ft-it,Dt=Math.max(0,et)*.95;if(w.rimClimb=Math.min(1.05,w.rimClimb+e*(dt*18+Dt*1.85)),w.rimClimb>=1){w.escaped=!0,w.escapedTime=0,w.x=Mt*(Ve+w.radius*.22),w.y=Y*(Ve+w.radius*.22),w.z=fn+.04;const Tt=Math.max(1.25,Math.max(0,et)+.95);w.vx=Mt*Tt,w.vy=Y*Tt,w.vz=.95,w.flipVel=(Mt>=0?-1:1)*7.2,u+=1;continue}w.x=Mt*k,w.y=Y*k,et>0&&(w.vx-=et*Mt*.92,w.vy-=et*Y*.92)}else w.rimClimb=Math.max(0,w.rimClimb-e*4),w.x=Mt*k,w.y=Y*k,et>0&&(et>.14&&(h=Math.max(h,Ee((et-.14)/1.5,0,1))),w.vx-=et*Mt*1.32,w.vy-=et*Y*1.32)}else w.rimClimb=Math.max(0,w.rimClimb-e*4);const Z=Zh(w,i.oil,i.panHeat,e),at=w.halfW*w.halfH,ut=Z.sizzleSum*at;m+=ut,f+=w.x*ut,M+=Z.burnSum*at,y+=Z.oilSum*at,_+=at}}$h(i.bodies);for(let I=0;I<i.bodies.length;I+=1){const w=i.bodies[I];if(w.escaped||w.z>fn*.72)continue;const N=Math.max(.05,Ve-w.radius),U=Math.hypot(w.x,w.y);if(U>N){const W=w.x/U,k=w.y/U;w.x=W*N,w.y=k*N}}const L=i.bodies.reduce((I,w)=>w.escaped?I:I+w.halfW*w.halfH,0),T=L>0?_/L:0,A=_>0?m/_:0,D=_>0?M/_:0,S=_>0?y/_:0,x=m>1e-6?Ee(f/m/Ve,-1,1):0,R=Ee(i.oil.x/Ve,-1,1),z=_>0?Ee(x*.78+R*.22,-1,1):Ee(R*.45,-1,1);i.events={flipLaunched:l,landedImpact:c,rimImpact:Ee(h,0,1),escapedNow:u,sizzleIntensity:Ee(A*T*.95,0,1),sizzlePanX:z,burnIntensity:Ee(D*1.6,0,1),airborneRatio:g>0?v/g:0,activeOilCoverage:Ee(S,0,1)}}function Jh(i){return i.phase="plated",jh(i)}function sl(i,t,e){if(e.allEscaped||t==="SPILLED")switch(i){case"phone":return{zh:"手机直接飞出锅外，碎屏警告！",en:"Phone launched out of the pan. Screen repair time!"};case"tv":return{zh:"小电视直接掀翻出锅，没信号了！",en:"CRT TV yeeted onto the floor. No signal!"};case"mini-pan":return{zh:"连锅带锅一起颠飞，厨房灾难！",en:"You tossed a pan out of a pan. Total kitchen chaos!"};case"gyoza":return{zh:"一锅煎饺全军覆没，地板吃饱了！",en:"Every single gyoza fled the pan. The floor eats well tonight!"};default:return{zh:"牛排直接飞去喂地板了！0 分！",en:"Straight onto the kitchen floor! 0 points!"}}if(i==="phone")switch(t){case"CHARCOAL":return{zh:"电池鼓包，彻底变砖。",en:"Bricked & barbecued."};case"S+":return{zh:"外酥里嫩，果香四溢，但保修已失效。",en:"Golden crispy glass. Warranty voided."};case"S":return{zh:"屏香四溢！焦糖镀膜比原厂钢化膜还匀。",en:"Factory-fresh caramel screen. AppleCare denied."};case"A":return{zh:"触控微焦，勉强还能开机点个外卖。",en:"Toasty glass — still boots, barely."};case"B":return e.sideDiff>=35?{zh:"一面烫手一面冰凉，散热全靠颠勺翻面！",en:"Thermal throttling on one side — flip sooner!"}:{zh:"机身微微发烫，再走点油就出果香脆壳。",en:"Running warm — swirl oil for full golden glass."};case"C":return e.rawPct>=75?{zh:"电量还剩 98%，根本没煎透！",en:"Still at 98% battery. Let it sizzle!"}:{zh:"屏幕半生半糊，建议中火双面均匀油煎。",en:"Uneven thermal load — steady medium heat works best."}}if(i==="tv")switch(t){case"CHARCOAL":return{zh:"显像管炸糊，全频道永久黑屏。",en:"CRT melted into permanent off-air charcoal."};case"S+":return{zh:"滋滋雪花屏，复古焦香。",en:"Crispy static, prime-time crust."};case"S":return{zh:"黄金档火候！彩条烤得油亮酥脆。",en:"Prime-time Maillard. Color bars cooked to perfection."};case"A":return{zh:"信号略飘，但复古焦香已经锁定频道。",en:"Slight static, solid golden broadcast."};case"B":return e.sideDiff>=35?{zh:"背面散热孔还没上色，拍两下翻个面！",en:"Give the bunny ears a flip for two-sided reception."}:{zh:"雪花刚起，再多煎几秒就进黄金档。",en:"Tuning in — a few more seconds for crispy static."};case"C":return e.rawPct>=75?{zh:"还在播测试彩条，赶紧开火调台！",en:"Still on test pattern. Crank the heat!"}:{zh:"频道串台，火候生熟混杂。",en:"Patchy signal — keep it sizzling evenly in oil."}}if(i==="mini-pan")switch(t){case"CHARCOAL":return{zh:"两口铸铁锅彻底焊死在一起了。",en:"Fused both cast-iron skillets into pure slag."};case"S+":return{zh:"锅气套娃，双倍铸铁风味。",en:"Pan-seared pan. Peak iron."};case"S":return{zh:"以锅煎锅，开锅养油达到宗师境界！",en:"Double-seasoned cast-iron mastery."};case"A":return{zh:"小锅油润发亮，离铁锅套娃巅峰只差一甩。",en:"Glossy mini-skillet — one more toss for peak iron."};case"B":return e.sideDiff>=35?{zh:"小锅只养了一面油，赶紧翻面双修！",en:"Only seasoned one side of the pan — flip it!"}:{zh:"锅气初成，再晃几下让热油裹满小锅底。",en:"Building wok hei — swirl oil around the mini-skillet."};case"C":return e.rawPct>=75?{zh:"两口冷锅大眼瞪小眼，先听滋啦声！",en:"Two cold pans staring at each other. Heat it up!"}:{zh:"小锅受热不均，稳住中火继续养锅。",en:"Patchy seasoning — steady heat coats the iron evenly."}}if(i==="gyoza")switch(t){case"CHARCOAL":return{zh:"冰花脆底变炭底，只剩锅巴味了！",en:"Charred gyoza bottoms. Too much heat!"};case"S+":return{zh:"冰花脆底金黄起酥，一口爆汁！",en:"Lacy golden skirt, crisp & juicy gyoza perfection."};case"S":return{zh:"底脆皮弹，居酒屋大将都要点头！",en:"Izakaya-grade crispy sear on every crescent."};case"A":return e.escapedCount>0?{zh:"留在锅里的煎饺超香，就是飞出去了一颗。",en:"Crispy sear on the survivors — lost one over the rim!"}:{zh:"焦香酥脆，边角再走点油就出完美冰花。",en:"Crisp crust — swirl oil for full lacy golden crunch."};case"B":return e.sideDiff>=35?{zh:"脆底快好了，记得翻面把褶皱脊也煎香！",en:"Crisp bottoms ready — flip to toast the pleated tops!"}:{zh:"四颗熟度不一，多晃锅让油匀到每颗饺底。",en:"Uneven batch — tilt oil across all four gyoza."};case"C":return e.rawPct>=75?{zh:"面皮还白着呢，听完滋啦声再出锅！",en:"Pale dough! Wait for that crispy golden skirt."}:{zh:"有的焦了有的生，控住中火晃锅最稳。",en:"Mixed batch — medium flame and gentle swirls win."}}switch(t){case"CHARCOAL":return{zh:"黑暗料理：焦炭风味，快开抽油烟机！",en:"Pure charcoal. Turn on the range hood and try again."};case"S+":return{zh:"米其林级焦糖壳，两面无死角金黄！",en:"Michelin-grade Maillard crust on every square inch."};case"S":return{zh:"火候老道！色泽油亮，香气直接拉满。",en:"Locked-in heat control. Rich amber sear all around."};case"A":return e.escapedCount>0?{zh:"锅里这几块火候很棒，就是飞出去了一点。",en:"Great sear on what stayed in the pan!"}:{zh:"外焦里嫩，边角再走一遍油就封神。",en:"Tasty sear — tilt oil into the corners for S+."};case"B":return e.sideDiff>=35?{zh:"两面熟度不均，早一点颠勺翻面！",en:"Uneven sides — flip earlier for balanced crust."}:e.burntPct>e.rawPct?{zh:"火有点猛，局部过焦，多晃锅走油。",en:"A bit too hot — swirl oil to guard hot spots."}:{zh:"差一口火候，再多滋几秒就能出焦香。",en:"Almost there — give it a few more seconds of sizzle."};case"C":return e.rawPct>=75?{zh:"还是生的！回锅听完滋啦声再出盘。",en:"Still raw! Let it sizzle before plating."}:e.escapedCount>0?{zh:"颠得太猛飞出锅了，轻抖手腕就好。",en:"Wild toss! A gentler flick keeps dinner in the skillet."}:{zh:"生熟混杂，控住中火走油最稳。",en:"Patchy heat — tilt gently to coat every edge in oil."}}}function jh(i){const t=i.bodies.length;let e=0,n=0,r=0,s=0,a=0,o=0,l=0,c=0,h=0,u=0,d=0;for(const N of i.bodies){if(N.escaped){e+=1;continue}for(let U=0;U<N.faceA.length;U+=1){const W=N.faceA[U];n+=1,o+=1,W<hi?(s+=1,u+=(hi-W)/hi):W<=Os?(r+=1,l+=1):(a+=1,d+=Math.min(1.5,(W-Os)/.25))}for(let U=0;U<N.faceB.length;U+=1){const W=N.faceB[U];n+=1,c+=1,W<hi?(s+=1,u+=(hi-W)/hi):W<=Os?(r+=1,h+=1):(a+=1,d+=Math.min(1.5,(W-Os)/.25))}}if(n===0||t>0&&e===t){const N=sl(i.presetId,"SPILLED",{escapedCount:e,allEscaped:!0,rawPct:0,burntPct:0,sideDiff:0});return{goldenPct:0,rawPct:0,burntPct:0,escapedCount:e,totalCount:t,score:0,grade:"SPILLED",chefLineZh:N.zh,chefLineEn:N.en,faceAGoldenPct:0,faceBGoldenPct:0}}const p=r/n,g=s/n,v=a/n,m=o>0?l/o:0,f=c>0?h/c:0,M=Math.round(p*100),y=Math.round(g*100),_=Math.round(v*100),L=Math.round(m*100),T=Math.round(f*100),A=g*48+u/n*52,D=v*96+d/n*104,S=Math.abs(m-f)*14,x=t>0?e/t*38:0,R=100-A-D-S-x,z=Math.round(Ee(R,0,100));let I;_>=32||_>=20&&z<25?I="CHARCOAL":z>=93&&_<=2&&e===0?I="S+":z>=84&&_<=7&&e===0?I="S":z>=70&&_<=15?I="A":z>=48?I="B":I="C";const w=sl(i.presetId,I,{escapedCount:e,allEscaped:!1,rawPct:y,burntPct:_,sideDiff:Math.abs(L-T)});return{goldenPct:M,rawPct:y,burntPct:_,escapedCount:e,totalCount:t,score:z,grade:I,chefLineZh:w.zh,chefLineEn:w.en,faceAGoldenPct:L,faceBGoldenPct:T}}const Gs=Math.PI/180,rl=180/Math.PI,Qh=15,tu=1.1,Uc=520;function Ie(i,t,e){return i<t?t:i>e?e:i}function Ia(i){const t=Math.hypot(i.w,i.x,i.y,i.z);if(t<=1e-12)return{w:1,x:0,y:0,z:0};const e=1/t;return{w:i.w*e,x:i.x*e,y:i.y*e,z:i.z*e}}function eu(i){return{w:i.w,x:-i.x,y:-i.y,z:-i.z}}function kc(i,t){return{w:i.w*t.w-i.x*t.x-i.y*t.y-i.z*t.z,x:i.w*t.x+i.x*t.w+i.y*t.z-i.z*t.y,y:i.w*t.y-i.x*t.z+i.y*t.w+i.z*t.x,z:i.w*t.z+i.x*t.y-i.y*t.x+i.z*t.w}}function nu(i,t,e,n=0){const r=i*Gs,s=t*Gs,a=e*Gs,o=Math.cos(r*.5),l=Math.sin(r*.5),c=Math.cos(s*.5),h=Math.sin(s*.5),u=Math.cos(a*.5),d=Math.sin(a*.5),p={w:o*c*u-l*h*d,x:o*h*u-l*c*d,y:o*c*d+l*h*u,z:l*c*u+o*h*d};if(n===0)return Ia(p);const g=-n*Gs*.5,v={w:Math.cos(g),x:0,y:0,z:Math.sin(g)};return Ia(kc(p,v))}function al(i,t,e){const n=Math.abs(i);if(n<=t)return 0;const r=Math.max(.5,e-t),s=Ie((n-t)/r,0,1);return i>=0?s:-s}function iu(i,t,e=Qh,n=tu){const r=Ia(kc(eu(i),t)),s=Ie(2*(r.x*r.z+r.w*r.y),-1,1),a=Ie(2*(r.y*r.z-r.w*r.x),-1,1),o=Math.asin(s)*rl,l=Math.asin(-a)*rl,c=al(o,n,e),h=al(l,n,e);return{normX:c,normY:h,tiltX:c*le,tiltY:h*le,rollDeg:o,pitchDeg:l}}function rs(){return{prevLinear:null,prevTotal:null,lastFlickAtMs:-1/0}}function ol(i){if(!i||i.x===null&&i.y===null&&i.z===null)return null;const t=i.x??0,e=i.y??0,n=i.z??0;return!Number.isFinite(t)||!Number.isFinite(e)||!Number.isFinite(n)?null:{x:t,y:e,z:n}}function su(i,t,e,n=Uc){const r=ol(t.acceleration),s=ol(t.accelerationIncludingGravity);let a=0;r&&(i.prevLinear&&(a=Math.hypot(r.x-i.prevLinear.x,r.y-i.prevLinear.y,r.z-i.prevLinear.z)),i.prevLinear=r);let o=0;s&&(i.prevTotal&&(o=Math.hypot(s.x-i.prevTotal.x,s.y-i.prevTotal.y,s.z-i.prevTotal.z)),i.prevTotal=s);const l=r?a:o,c=r?Math.hypot(r.x,r.y,r.z):0,h=t.rotationRate?.beta,u=typeof h=="number"&&Number.isFinite(h)?h:0,d=Math.max(0,u);if(e-i.lastFlickAtMs<n)return{triggered:!1,strength:0,jerkMag:l,upwardRotBeta:d};const p=l>=6.4,g=d>=185&&(l>=2.2||c>=3.2),v=d>=290;if(!p&&!g&&!v)return{triggered:!1,strength:0,jerkMag:l,upwardRotBeta:d};i.lastFlickAtMs=e;const m=Ie((l-5.2)/9,0,1),f=Ie((d-165)/220,0,1);return{triggered:!0,strength:Ie(.72+Math.max(m,f)*.28,.72,1),jerkMag:l,upwardRotBeta:d}}function ru(i,t,e,n=Uc){const s={x:t.x*9.81,y:t.y*9.81,z:t.z*9.81};let a=0;if(i.prevTotal&&(a=Math.hypot(s.x-i.prevTotal.x,s.y-i.prevTotal.y,s.z-i.prevTotal.z)),i.prevTotal=s,e-i.lastFlickAtMs<n)return{triggered:!1,strength:0,jerkMag:a,upwardRotBeta:0};const o=Math.hypot(t.x,t.y,t.z),l=Math.abs(o-1);return a>=6.4||l>=.75&&a>=3?(i.lastFlickAtMs=e,{triggered:!0,strength:Ie(.72+Math.max((a-5.5)/9,(l-.65)*.6)*.28,.72,1),jerkMag:a,upwardRotBeta:0}):{triggered:!1,strength:0,jerkMag:a,upwardRotBeta:0}}function au(){if(typeof window>"u")return 0;if(typeof window.screen?.orientation?.angle=="number")return window.screen.orientation.angle;const i=window.orientation;return typeof i=="number"?i:0}class ou{targetEl;callbacks;mode="TOUCH";flame="medium";activePointerId=null;dragStartX=0;dragStartY=0;pointerTiltX=0;pointerTiltY=0;lastSamples=[];keysDown=new Set;keyTiltX=0;keyTiltY=0;gyroListening=!1;zeroQuat=null;latestOrientationQuat=null;gyroTiltX=0;gyroTiltY=0;flickState=rs();wxFlickState=rs();pendingFlipImpulse=0;hasTriggeredGesture=!1;wxApi=null;constructor(t,e={}){this.targetEl=t,this.callbacks=e,this.bindEvents()}getMode(){return this.mode}getFlame(){return this.flame}setFlame(t){this.flame=t,this.callbacks.onFlameChange?.(t)}triggerFlip(t=.92){this.notifyGesture(),this.pendingFlipImpulse=Math.max(this.pendingFlipImpulse,Ie(t,.25,1))}recalibrateGyro(){this.zeroQuat=this.latestOrientationQuat,this.gyroTiltX=0,this.gyroTiltY=0}async enableGyro(){if(this.notifyGesture(),typeof window>"u")return{ok:!1,reason:"No browser environment"};const t="DeviceOrientationEvent"in window,e="DeviceMotionEvent"in window;if(!t&&!e&&!this.wxApi)return this.callbacks.onModeChange?.("TOUCH","当前设备不支持陀螺仪，保持触控模式"),{ok:!1,reason:"Device sensors unavailable"};try{const n=window.DeviceOrientationEvent;if(n&&typeof n.requestPermission=="function"&&await n.requestPermission()!=="granted")return this.callbacks.onModeChange?.("TOUCH","未授予陀螺仪权限"),{ok:!1,reason:"Orientation permission denied"};const r=window.DeviceMotionEvent;if(r&&typeof r.requestPermission=="function"&&await r.requestPermission()!=="granted")return this.callbacks.onModeChange?.("TOUCH","未授予体感加速度权限"),{ok:!1,reason:"Motion permission denied"}}catch{return this.callbacks.onModeChange?.("TOUCH","体感权限请求失败（需安全连接）"),{ok:!1,reason:"Sensor permission request failed"}}return this.zeroQuat=null,this.latestOrientationQuat=null,this.flickState=rs(),this.wxFlickState=rs(),this.gyroTiltX=0,this.gyroTiltY=0,this.mode="GYRO",this.attachSensorListeners(),this.callbacks.onModeChange?.("GYRO","体感已开启 · 已自动校平"),{ok:!0}}disableGyro(){this.mode="TOUCH",this.detachSensorListeners(),this.zeroQuat=null,this.latestOrientationQuat=null,this.gyroTiltX=0,this.gyroTiltY=0,this.callbacks.onModeChange?.("TOUCH")}async toggleGyro(){return this.mode==="GYRO"?(this.disableGyro(),!1):(await this.enableGyro()).ok}attachWeChatAccelerometer(t){this.wxApi=t,this.wxFlickState=rs(),t.startAccelerometer({interval:"game"}),t.onAccelerometerChange(e=>{if(this.mode!=="GYRO")return;const n=le/.28,r=Ie(e.x*n,-le,le),s=Ie(-e.y*n,-le,le);this.gyroTiltX+=(r-this.gyroTiltX)*.22,this.gyroTiltY+=(s-this.gyroTiltY)*.22;const a=typeof performance<"u"?performance.now():Date.now(),o=ru(this.wxFlickState,e,a);o.triggered&&this.triggerFlip(o.strength)})}sample(t){const e=this.keysDown.has("ArrowLeft")||this.keysDown.has("KeyA"),n=this.keysDown.has("ArrowRight")||this.keysDown.has("KeyD"),r=this.keysDown.has("ArrowUp")||this.keysDown.has("KeyW"),s=this.keysDown.has("ArrowDown")||this.keysDown.has("KeyS"),a=(n?1:0)-(e?1:0),o=(s?1:0)-(r?1:0),l=Math.min(1,t*12);if(this.keyTiltX+=(a*le-this.keyTiltX)*l,this.keyTiltY+=(o*le-this.keyTiltY)*l,this.activePointerId===null){const d=Math.exp(-8.5*t);this.pointerTiltX*=d,this.pointerTiltY*=d,Math.abs(this.pointerTiltX)<.002&&(this.pointerTiltX=0),Math.abs(this.pointerTiltY)<.002&&(this.pointerTiltY=0)}let c,h;this.mode==="GYRO"?(c=Ie(this.gyroTiltX+this.keyTiltX,-le,le),h=Ie(this.gyroTiltY+this.keyTiltY,-le,le)):(c=Ie(this.pointerTiltX+this.keyTiltX,-le,le),h=Ie(this.pointerTiltY+this.keyTiltY,-le,le));const u=this.pendingFlipImpulse;return this.pendingFlipImpulse=0,{tiltX:c,tiltY:h,flame:this.flame,flipImpulse:u}}dispose(){this.detachSensorListeners(),this.targetEl.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp)}notifyGesture(){this.hasTriggeredGesture||(this.hasTriggeredGesture=!0,this.callbacks.onFirstGesture?.())}bindEvents(){this.targetEl.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp)}attachSensorListeners(){this.gyroListening||(this.gyroListening=!0,window.addEventListener("deviceorientation",this.onDeviceOrientation),window.addEventListener("devicemotion",this.onDeviceMotion))}detachSensorListeners(){this.gyroListening&&(this.gyroListening=!1,window.removeEventListener("deviceorientation",this.onDeviceOrientation),window.removeEventListener("devicemotion",this.onDeviceMotion))}onPointerDown=t=>{if(t.target===this.targetEl){this.notifyGesture(),this.activePointerId=t.pointerId,this.dragStartX=t.clientX,this.dragStartY=t.clientY,this.lastSamples=[{t:performance.now(),x:t.clientX,y:t.clientY}];try{this.targetEl.setPointerCapture(t.pointerId)}catch{}}};onPointerMove=t=>{if(this.activePointerId!==t.pointerId)return;const e=performance.now();for(this.lastSamples.push({t:e,x:t.clientX,y:t.clientY});this.lastSamples.length>8&&e-this.lastSamples[0].t>120;)this.lastSamples.shift();if(this.mode==="TOUCH"){const n=Math.min(window.innerWidth,window.innerHeight)*.24,r=Math.max(95,Math.min(185,n)),s=t.clientX-this.dragStartX,a=t.clientY-this.dragStartY;this.pointerTiltX=Ie(s/r*le,-le,le),this.pointerTiltY=Ie(a/r*le,-le,le)}};onPointerUp=t=>{if(this.activePointerId===t.pointerId){if(this.activePointerId=null,this.lastSamples.length>=2){const e=this.lastSamples[0],n=this.lastSamples[this.lastSamples.length-1],r=Math.max(.016,(n.t-e.t)/1e3),s=n.y-e.y,a=n.x-e.x,o=s/r;if(s<-44&&o<-520&&Math.abs(s)>Math.abs(a)*1.15){const l=Ie(Math.abs(o)/1450,.72,1);this.triggerFlip(l)}}this.lastSamples=[]}};onKeyDown=t=>{if(this.notifyGesture(),this.keysDown.add(t.code),t.code==="Space")t.preventDefault(),t.repeat||this.triggerFlip(.92);else if(t.code==="Digit1")this.setFlame("low");else if(t.code==="Digit2")this.setFlame("medium");else if(t.code==="Digit3")this.setFlame("high");else if(t.code==="KeyF"&&!t.repeat){const e=["low","medium","high"],n=e[(e.indexOf(this.flame)+1)%e.length];this.setFlame(n)}else t.code==="KeyR"&&!t.repeat?this.callbacks.onQuickReset?.():t.code==="Enter"&&!t.repeat&&this.callbacks.onQuickPlate?.()};onKeyUp=t=>{this.keysDown.delete(t.code)};onDeviceOrientation=t=>{if(this.mode!=="GYRO"||t.beta===null||t.gamma===null)return;const e=t.alpha??0,n=au(),r=nu(e,t.beta,t.gamma,n);this.latestOrientationQuat=r,this.zeroQuat||(this.zeroQuat=r);const{tiltX:s,tiltY:a}=iu(this.zeroQuat,r);this.gyroTiltX+=(s-this.gyroTiltX)*.24,this.gyroTiltY+=(a-this.gyroTiltY)*.24};onDeviceMotion=t=>{if(this.mode!=="GYRO")return;const e=typeof performance<"u"?performance.now():Date.now(),n=su(this.flickState,t,e);n.triggered&&this.triggerFlip(n.strength)}}function ll(){try{if(typeof navigator>"u")return;const i=navigator;i.audioSession&&i.audioSession.type!=="playback"&&(i.audioSession.type="playback")}catch{}}function lu(i=800,t=8e3){const e=i*2,n=new ArrayBuffer(44+e),r=new DataView(n),s=(a,o)=>{for(let l=0;l<o.length;l+=1)r.setUint8(a+l,o.charCodeAt(l))};return s(0,"RIFF"),r.setUint32(4,36+e,!0),s(8,"WAVE"),s(12,"fmt "),r.setUint32(16,16,!0),r.setUint16(20,1,!0),r.setUint16(22,1,!0),r.setUint32(24,t,!0),r.setUint32(28,t*2,!0),r.setUint16(32,2,!0),r.setUint16(34,16,!0),s(36,"data"),r.setUint32(40,e,!0),new Uint8Array(n)}let as=null;function cu(){if(as)return as;const i=lu(400,8e3);if(typeof btoa=="function"){let t="";for(let e=0;e<i.length;e+=1)t+=String.fromCharCode(i[e]);as=`data:audio/wav;base64,${btoa(t)}`}else as="";return as}function os(){const i=globalThis.wx;return i&&typeof i=="object"?i:null}function hu(i){if(!i)return!1;try{const t=i.getDeviceInfo?.()??i.getSystemInfoSync?.();if(!t||String(t.platform??"").toLowerCase()!=="ios")return!1;const n=String(t.system??"").match(/(\d+)(?:\.(\d+))?/);if(!n)return!1;const r=Number(n[1]),s=Number(n[2]??"0");return r>17||r===17&&s>=5}catch{return!1}}class uu{ctx=null;silentAudioEl=null;rawBuffers=new Map;callbacks;lifecycleBound=!1;hidden=!1;iosUnmuted=!1;constructor(t={}){this.callbacks=t,ll()}getContext(){return this.ctx}isHidden(){return this.hidden}hasRawBuffer(t){return this.rawBuffers.has(t)}unmuteIOS(){if(ll(),this.iosUnmuted||typeof document>"u")return;const t=cu();if(t)try{const e=document.createElement("audio");e.setAttribute("playsinline",""),e.setAttribute("webkit-playsinline",""),e.preload="auto",e.loop=!1,e.muted=!1,e.src=t,this.silentAudioEl=e;const n=e.play?.();n&&typeof n.catch=="function"&&n.catch(()=>{}),this.iosUnmuted=!0}catch{}}ensureContext(){return this.unmuteIOS(),this.bindLifecycle(),this.ctx||(this.ctx=this.createRawContext()),this.ctx&&this.ctx.state==="suspended"&&!this.hidden&&this.ctx.resume?.().catch(()=>{}),this.ctx}async loadAndDecode(t,e=this.ctx){if(!e||typeof e.decodeAudioData!="function")return null;let n=this.rawBuffers.get(t);if(!n){const r=await this.fetchRawArrayBuffer(t);if(!r||r.byteLength===0)return null;n=r,this.rawBuffers.set(t,n)}try{const r=n.slice(0);return await e.decodeAudioData(r)}catch{return null}}rebuildContext(){if(this.ctx){try{this.ctx.close?.().catch(()=>{})}catch{}this.ctx=null}const t=this.createRawContext();return this.ctx=t,t&&(t.state==="suspended"&&!this.hidden&&t.resume?.().catch(()=>{}),this.callbacks.onContextRebuilt?.(t)),t}dispose(){if(this.unbindLifecycle(),this.silentAudioEl){try{this.silentAudioEl.pause?.(),this.silentAudioEl.src=""}catch{}this.silentAudioEl=null}if(this.ctx){try{this.ctx.close?.().catch(()=>{})}catch{}this.ctx=null}this.rawBuffers.clear()}createRawContext(){const t=os();if(t&&typeof t.createWebAudioContext=="function")try{return t.createWebAudioContext()}catch{}if(typeof window>"u")return null;const e=window.AudioContext||window.webkitAudioContext;return e?new e:null}async fetchRawArrayBuffer(t){const e=os();if(e&&typeof e.getFileSystemManager=="function"){const n=e.getFileSystemManager(),r=t.replace(/^\.\//,""),s=await new Promise(a=>{try{n.readFile({filePath:r,success:o=>{a(o.data instanceof ArrayBuffer?o.data:null)},fail:()=>a(null)})}catch{a(null)}});if(s)return s}if(typeof fetch!="function")return null;try{const n=await fetch(t);return n.ok?await n.arrayBuffer():null}catch{return null}}handleVisibilityChange=()=>{const t=typeof document<"u"?!!document.hidden:!1;this.setHiddenState(t)};handlePageHide=()=>{this.setHiddenState(!0)};handlePageShow=()=>{this.setHiddenState(!1)};handleWeChatHide=()=>{this.setHiddenState(!0)};handleWeChatShow=()=>{this.hidden=!1;const t=os();if(this.ctx&&hu(t)){this.rebuildContext(),this.callbacks.onVisibilityChange?.(!0);return}this.setHiddenState(!1)};setHiddenState(t){if(this.hidden=t,t){this.callbacks.onVisibilityChange?.(!1),this.ctx&&this.ctx.state==="running"&&typeof this.ctx.suspend=="function"&&this.ctx.suspend().catch(()=>{});try{this.silentAudioEl?.pause?.()}catch{}}else this.ctx&&this.ctx.state==="suspended"&&typeof this.ctx.resume=="function"&&this.ctx.resume().catch(()=>{}),this.callbacks.onVisibilityChange?.(!0)}bindLifecycle(){if(this.lifecycleBound)return;this.lifecycleBound=!0,typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.handlePageHide),window.addEventListener("pageshow",this.handlePageShow));const t=os();t&&(t.onHide?.(this.handleWeChatHide),t.onShow?.(this.handleWeChatShow),t.onAudioInterruptionBegin?.(this.handleWeChatHide),t.onAudioInterruptionEnd?.(this.handleWeChatShow))}unbindLifecycle(){if(!this.lifecycleBound)return;this.lifecycleBound=!1,typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.handlePageHide),window.removeEventListener("pageshow",this.handlePageShow));const t=os();t&&(t.offHide?.(this.handleWeChatHide),t.offShow?.(this.handleWeChatShow),t.offAudioInterruptionBegin?.(this.handleWeChatHide),t.offAudioInterruptionEnd?.(this.handleWeChatShow))}}const du=55,fu=1500,pu={"flip-launch":"light","land-light":"light","land-medium":"medium","land-heavy":"heavy","rim-clink":"light","burn-warn":"light","flame-click":"light","plate-clink":"medium","ui-tap":"light"},mu={"flip-launch":12,"land-light":16,"land-medium":24,"land-heavy":32,"rim-clink":[10,26,12],"burn-warn":[10,45,10],"flame-click":10,"plate-clink":[12,32,20],"ui-tap":10};function Nc(){const i=globalThis.wx;return i&&typeof i.vibrateShort=="function"?i:null}function gu(){if(typeof navigator>"u"||typeof document>"u")return!1;const i=navigator.userAgent||"";return/iPad|iPhone|iPod/i.test(i)?!0:navigator.platform==="MacIntel"&&(navigator.maxTouchPoints??0)>1}function vu(){return Nc()?"wechat":typeof navigator<"u"&&typeof navigator.vibrate=="function"?"android-vibrate":gu()?"ios-switch":"noop"}function xu(){return typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now()}function _u(i={}){const t=i.backend??vu(),e=i.nowMs??xu,n=i.isMuted??(()=>!1);let r=-1/0,s=-1/0;const a=(l,c=!1)=>{if(c||n()||t==="ios-switch"||t==="noop")return!1;const h=e();if(h-r<du||l==="burn-warn"&&h-s<fu)return!1;if(t==="wechat"){const u=Nc();if(!u)return!1;const d=pu[l];try{u.vibrateShort({type:d,fail:p=>{const g=String(p?.errMsg??"");if(g.includes("style is not support")||g.includes("not support"))try{u.vibrateShort({})}catch{}}})}catch{try{u.vibrateShort({})}catch{return!1}}return r=h,l==="burn-warn"&&(s=h),!0}if(t==="android-vibrate"){if(typeof navigator>"u"||typeof navigator.vibrate!="function")return!1;try{const u=!!navigator.vibrate(mu[l]);return u&&(r=h,l==="burn-warn"&&(s=h)),u}catch{return!1}}return!1};return{backend:t,trigger:a,attachButton:(l,c="ui-tap")=>{if(t==="ios-switch"&&typeof document<"u"){const h=l.style.position,u=l.style.overflow;l.style.position||(l.style.position="relative"),l.style.overflow="hidden";const d=document.createElement("input");d.type="checkbox",d.setAttribute("switch",""),d.setAttribute("aria-hidden","true"),d.tabIndex=-1,d.dataset.iosHapticSwitch="1",d.style.position="absolute",d.style.inset="0",d.style.width="100%",d.style.height="100%",d.style.margin="0",d.style.padding="0",d.style.opacity="0",d.style.cursor="pointer",d.style.zIndex="2";let p=!1;const g=m=>{m.stopPropagation()},v=()=>{if(!(p||l.disabled)){p=!0;try{l.click()}finally{p=!1}}};return d.addEventListener("click",g),d.addEventListener("change",v),l.appendChild(d),()=>{d.removeEventListener("click",g),d.removeEventListener("change",v),d.parentElement===l&&l.removeChild(d),l.style.position=h,l.style.overflow=u}}if(t==="wechat"||t==="android-vibrate"){const h=()=>{a(c)};return l.addEventListener("click",h),()=>{l.removeEventListener("click",h)}}return()=>{}}}}const yu=.5;function Ze(i,t,e){return i<t?t:i>e?e:i}function Mu(i){return i.seed=i.seed*16807%2147483647,(i.seed-1)/2147483646}function Su(i,t=1337){const e={seed:t};let n=0;for(let r=0;r<i.length;r+=1){const s=Mu(e)*2-1,a=s*.72+n*.28;n=s,i[r]=a*.65}}const Hs={sizzleBed:"./audio/sizzle-bed.mp3",crustCrackle:"./audio/crust-crackle.mp3",searDrop:"./audio/sear-drop.mp3",ironClang:"./audio/iron-clang.mp3"},Hr=.5,bu=4,Tu=2.5,Eu=6,Vr=.85;class wu{adapter;haptics;disableAssetFetch;ctx=null;fallbackNoiseBuffer=null;sizzleBedBuffer=null;crustCrackleBuffer=null;searDropBuffer=null;ironClangBuffer=null;masterGain=null;compressor=null;sizzlePanner=null;bedSource=null;bedFilter=null;bedGain=null;crackleSource=null;crackleFilter=null;crackleGain=null;persistentNodeCount=0;coreLoopNodeCount=0;activeVoices=0;assetsLoading=!1;assetsLoadedForCtx=null;lastRimAudioTime=-1/0;muted=!1;unlocked=!1;disposed=!1;constructor(t={}){this.disableAssetFetch=t.disableAssetFetch??!1,this.haptics=t.haptics??_u({isMuted:()=>this.muted}),this.adapter=new uu({onVisibilityChange:e=>this.handleVisibilityChange(e),onContextRebuilt:e=>this.handleContextRebuilt(e)})}getHaptics(){return this.haptics}getGraphStats(){const t=[this.fallbackNoiseBuffer,this.sizzleBedBuffer,this.crustCrackleBuffer,this.searDropBuffer,this.ironClangBuffer];let e=0;for(const n of t)n&&(e+=n.length*n.numberOfChannels*4);return{persistentNodes:this.persistentNodeCount,coreLoopNodes:this.coreLoopNodeCount,activeVoices:this.activeVoices,decodedPcmBytes:e,usingRealBeds:!!(this.sizzleBedBuffer&&this.crustCrackleBuffer)}}unlock(){if(this.disposed)return;const t=this.adapter.ensureContext();t&&(this.ctx!==t&&(this.ctx=t,this.setupGraph(t)),t.state==="suspended"&&!this.adapter.isHidden()&&t.resume?.().catch(()=>{}),this.unlocked=!0,!this.disableAssetFetch&&!this.assetsLoading&&this.assetsLoadedForCtx!==t&&this.loadRealAssets(t))}isMuted(){return this.muted}setMuted(t){this.muted=t,this.applyMasterGain()}toggleMute(){return this.setMuted(!this.muted),this.muted}update(t,e,n="steak"){if(!this.ctx||!this.unlocked||this.ctx.state!=="running"||this.adapter.isHidden())return;const r=this.ctx.currentTime,s=Ze(t.sizzleIntensity,0,1.5),a=Ze(t.activeOilCoverage,0,1),o=Ze(t.burnIntensity,0,1.5),l=Math.max(0,1-t.airborneRatio*1.15),c=s*l,u=l<.05||c<.02?.018:.045;if(this.bedGain&&this.bedFilter&&this.bedSource){const m=this.sizzleBedBuffer?1:.42,f=c*(.28+a*.24)*m,M=860+c*980+a*320,y=Ze(.9+c*.2+(1-a)*.04,.88,1.16);this.bedGain.gain.setTargetAtTime(f,r,u),this.bedFilter.frequency.setTargetAtTime(M,r,.06),this.bedSource.playbackRate.setTargetAtTime(y,r,.08)}const d=1-a,p=c>.28?Ze((c-.28)*d*1.35,0,1):0,g=o>.1?Ze((o-.08)*1.15,0,1):0,v=Math.max(c*(.46+a*.28),p*.85,g)*l;if(this.crackleGain&&this.crackleFilter&&this.crackleSource){const m=this.crustCrackleBuffer?1:.32,f=v*.44*m,M=g>.15||d>.72?5e3+g*2200+p*900:2600+c*1600+a*500,y=Ze(.92+c*.16+g*.08,.88,1.18);this.crackleGain.gain.setTargetAtTime(f,r,u),this.crackleFilter.frequency.setTargetAtTime(M,r,.05),this.crackleSource.playbackRate.setTargetAtTime(y,r,.08)}if(this.sizzlePanner){const m=Ze(t.sizzlePanX*.65,-.65,.65);this.sizzlePanner.pan.setTargetAtTime(m,r,.06)}if(o>.75&&l>.5&&this.haptics.trigger("burn-warn",this.muted),t.flipLaunched>0&&(this.playFlipSwoosh(),this.haptics.trigger("flip-launch",this.muted)),t.landedImpact>.35){const m=Ze(t.landedImpact/3.2,.2,1);this.playLandingSearBurst(m,a,n);const f=n==="mini-pan"||t.landedImpact>2.2?"land-heavy":n==="gyoza"||t.landedImpact<1.1?"land-light":"land-medium";this.haptics.trigger(f,this.muted)}t.rimImpact>.12&&r-this.lastRimAudioTime>=.11&&(this.lastRimAudioTime=r,this.playRimImpact(Ze(t.rimImpact,.12,1),n),this.haptics.trigger("rim-clink",this.muted)),t.escapedNow>0&&this.playEscapedFlyOut()}playDropIn(t="steak"){!this.ctx||!this.unlocked||this.muted||this.adapter.isHidden()||(this.ctx.state==="suspended"&&this.ctx.resume?.().catch(()=>{}),this.playLandingSearBurst(.45,.72,t))}playFlameClick(t="medium"){if(this.haptics.trigger("flame-click",this.muted),!this.ctx||!this.unlocked||this.muted||this.adapter.isHidden())return;this.ctx.state==="suspended"&&this.ctx.resume?.().catch(()=>{});const e=this.ctx.currentTime,n=this.getOneShotDestination();if(!n)return;const r=this.ctx.createOscillator(),s=this.ctx.createGain();if(this.acquireVoice(r,[r,s])){const a=t==="high"?1950:t==="low"?1320:1620;r.type="triangle",r.frequency.setValueAtTime(a,e),r.frequency.exponentialRampToValueAtTime(a*.45,e+.018),s.gain.setValueAtTime(1e-4,e),s.gain.linearRampToValueAtTime(.16,e+.002),s.gain.exponentialRampToValueAtTime(1e-4,e+.022),r.connect(s),s.connect(n),r.start(e),r.stop(e+.026)}if(this.fallbackNoiseBuffer){const a=this.ctx.createBufferSource();a.buffer=this.fallbackNoiseBuffer;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.Q.value=1.4;const l=t==="high"?680:t==="low"?320:480;o.frequency.setValueAtTime(l,e+.008),o.frequency.exponentialRampToValueAtTime(140,e+.12);const c=this.ctx.createGain(),h=t==="high"?.2:t==="low"?.09:.14;c.gain.setValueAtTime(1e-4,e+.008),c.gain.linearRampToValueAtTime(h,e+.024),c.gain.exponentialRampToValueAtTime(1e-4,e+.13),this.acquireVoice(a,[a,o,c])&&(a.connect(o),o.connect(c),c.connect(n),a.start(e+.008,.04,.14))}}playPlateClink(t){if(this.haptics.trigger("plate-clink",this.muted),!this.ctx||!this.masterGain||this.muted||this.adapter.isHidden())return;this.ctx.state==="suspended"&&this.ctx.resume?.().catch(()=>{});const e=this.ctx.currentTime,n=this.getOneShotDestination();if(!n)return;const r=[{freq:2140,gain:.19,decay:.22},{freq:3420,gain:.12,decay:.16},{freq:5280,gain:.06,decay:.1}];for(const s of r){const a=this.ctx.createOscillator(),o=this.ctx.createGain();if(!this.acquireVoice(a,[a,o]))break;a.type="sine",a.frequency.setValueAtTime(s.freq,e),a.frequency.exponentialRampToValueAtTime(s.freq*.985,e+s.decay),o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(s.gain,e+.004),o.gain.exponentialRampToValueAtTime(1e-4,e+s.decay),a.connect(o),o.connect(n),a.start(e),a.stop(e+s.decay+.02)}if(t==="S+"||t==="S"){const s=this.ctx.createOscillator(),a=this.ctx.createGain();this.acquireVoice(s,[s,a])&&(s.type="sine",s.frequency.setValueAtTime(t==="S+"?880:784,e+.06),s.frequency.exponentialRampToValueAtTime(t==="S+"?1318.5:1046.5,e+.18),a.gain.setValueAtTime(1e-4,e+.06),a.gain.linearRampToValueAtTime(.09,e+.08),a.gain.exponentialRampToValueAtTime(1e-4,e+.36),s.connect(a),a.connect(n),s.start(e+.06),s.stop(e+.38))}else if(t==="CHARCOAL"||t==="SPILLED"){const s=this.ctx.createOscillator(),a=this.ctx.createGain();this.acquireVoice(s,[s,a])&&(s.type="triangle",s.frequency.setValueAtTime(t==="SPILLED"?210:165,e+.07),s.frequency.exponentialRampToValueAtTime(t==="SPILLED"?72:82,e+.3),a.gain.setValueAtTime(1e-4,e+.07),a.gain.linearRampToValueAtTime(.14,e+.09),a.gain.exponentialRampToValueAtTime(1e-4,e+.32),s.connect(a),a.connect(n),s.start(e+.07),s.stop(e+.34))}}dispose(){this.disposed=!0,this.stopBedSources(),this.ctx=null,this.masterGain=null,this.compressor=null,this.sizzlePanner=null,this.bedFilter=null,this.bedGain=null,this.crackleFilter=null,this.crackleGain=null,this.fallbackNoiseBuffer=null,this.sizzleBedBuffer=null,this.crustCrackleBuffer=null,this.searDropBuffer=null,this.ironClangBuffer=null,this.persistentNodeCount=0,this.coreLoopNodeCount=0,this.activeVoices=0,this.adapter.dispose()}handleVisibilityChange(t){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(e);const n=t&&!this.muted?Vr:0;this.masterGain.gain.setTargetAtTime(n,e,.015)}handleContextRebuilt(t){this.disposed||(this.stopBedSources(),this.ctx=t,this.sizzleBedBuffer=null,this.crustCrackleBuffer=null,this.searDropBuffer=null,this.ironClangBuffer=null,this.assetsLoadedForCtx=null,this.setupGraph(t),this.disableAssetFetch||this.loadRealAssets(t))}applyMasterGain(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t);const e=this.muted||this.adapter.isHidden()?0:Vr;this.masterGain.gain.setTargetAtTime(e,t,.02)}getOneShotDestination(){return this.compressor??this.masterGain}acquireVoice(t,e){if(this.activeVoices>=Eu)return!1;this.activeVoices+=1;let n=!1;const r=()=>{if(!n){n=!0,this.activeVoices=Math.max(0,this.activeVoices-1);for(const s of e)try{s.disconnect?.()}catch{}}};return t.onended=r,!0}stopBedSources(){for(const t of[this.bedSource,this.crackleSource])if(t){try{t.stop()}catch{}try{t.disconnect?.()}catch{}}this.bedSource=null,this.crackleSource=null}setupGraph(t){const e=Math.min(t.sampleRate||32e3,32e3),n=Math.max(512,Math.round(e*yu)),r=t.createBuffer(1,n,e);Su(r.getChannelData(0),1337),this.fallbackNoiseBuffer=r;let s=0;const a=t.createGain();a.gain.value=this.muted||this.adapter.isHidden()?0:Vr,a.connect(t.destination),this.masterGain=a,s+=1;let o=a;if(typeof t.createDynamicsCompressor=="function"){const m=t.createDynamicsCompressor();m.threshold.value=-14,m.knee.value=12,m.ratio.value=6,m.attack.value=.003,m.release.value=.12,m.connect(a),this.compressor=m,o=m,s+=1}else this.compressor=null;let l=o;if(typeof t.createStereoPanner=="function"){const m=t.createStereoPanner();m.pan.value=0,m.connect(o),this.sizzlePanner=m,l=m,s+=1}else this.sizzlePanner=null;const c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=1250,c.Q.value=.72;const h=t.createGain();h.gain.value=0,c.connect(h),h.connect(l),this.bedFilter=c,this.bedGain=h;const u=t.createBiquadFilter();u.type="highpass",u.frequency.value=3200,u.Q.value=.7;const d=t.createGain();d.gain.value=0,u.connect(d),d.connect(l),this.crackleFilter=u,this.crackleGain=d;const p=t.currentTime,g=this.createBedSource(t,r,!1,0,p);g.connect(c),this.bedSource=g;const v=this.createBedSource(t,r,!1,0,p);v.connect(u),this.crackleSource=v,this.coreLoopNodeCount=6,this.persistentNodeCount=s+this.coreLoopNodeCount}createBedSource(t,e,n,r,s){const a=t.createBufferSource();if(a.buffer=e,a.loop=!0,n){const o=r+Hr;(typeof e.duration=="number"&&e.duration>0?e.duration:e.length/Math.max(1,t.sampleRate||32e3))>=o-.05?(a.loopStart=Hr,a.loopEnd=o,a.start(s,Hr)):a.start(s,0)}else a.start(s,0);return a}async loadRealAssets(t){this.assetsLoading=!0;try{const[e,n,r,s]=await Promise.all([this.adapter.loadAndDecode(Hs.sizzleBed,t),this.adapter.loadAndDecode(Hs.crustCrackle,t),this.adapter.loadAndDecode(Hs.searDrop,t),this.adapter.loadAndDecode(Hs.ironClang,t)]);if(this.disposed||this.ctx!==t)return;this.assetsLoadedForCtx=t,r&&(this.searDropBuffer=r),s&&(this.ironClangBuffer=s);const a=t.currentTime+.01;if(e&&this.bedFilter){this.sizzleBedBuffer=e;const o=this.bedSource,l=this.createBedSource(t,e,!0,bu,a);l.connect(this.bedFilter),this.bedSource=l;try{o?.stop(a),o?.disconnect?.()}catch{}}if(n&&this.crackleFilter){this.crustCrackleBuffer=n;const o=this.crackleSource,l=this.createBedSource(t,n,!0,Tu,a);l.connect(this.crackleFilter),this.crackleSource=l;try{o?.stop(a),o?.disconnect?.()}catch{}}}finally{this.assetsLoading=!1}}playFlipSwoosh(){if(!this.ctx||!this.fallbackNoiseBuffer||this.muted)return;const t=this.getOneShotDestination();if(!t)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.fallbackNoiseBuffer;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.Q.value=2.4,r.frequency.setValueAtTime(280,e),r.frequency.exponentialRampToValueAtTime(1240,e+.1),r.frequency.exponentialRampToValueAtTime(340,e+.23);const s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.linearRampToValueAtTime(.24,e+.05),s.gain.exponentialRampToValueAtTime(1e-4,e+.24),this.acquireVoice(n,[n,r,s])&&(n.connect(r),r.connect(s),s.connect(t),n.start(e,0,.26))}playLandingSearBurst(t,e,n){if(!this.ctx||this.muted)return;const r=this.getOneShotDestination();if(!r)return;const s=this.ctx.currentTime;if(this.searDropBuffer){const u=this.ctx.createBufferSource();u.buffer=this.searDropBuffer,u.playbackRate.value=Ze(.94+t*.14,.9,1.12);const d=this.ctx.createGain(),p=(.58+t*.42)*(.76+e*.24);d.gain.setValueAtTime(1e-4,s),d.gain.linearRampToValueAtTime(p,s+.008),d.gain.exponentialRampToValueAtTime(1e-4,s+.72),this.acquireVoice(u,[u,d])&&(u.connect(d),d.connect(r),u.start(s,0,.76))}else if(this.fallbackNoiseBuffer){const u=this.ctx.createBufferSource();u.buffer=this.fallbackNoiseBuffer;const d=this.ctx.createBiquadFilter();d.type="bandpass",d.Q.value=.72,d.frequency.setValueAtTime(1450,s),d.frequency.exponentialRampToValueAtTime(4800+e*1200,s+.045),d.frequency.exponentialRampToValueAtTime(2500,s+.34);const p=this.ctx.createGain(),g=(.34+t*.28)*(.7+e*.3);p.gain.setValueAtTime(1e-4,s),p.gain.linearRampToValueAtTime(g,s+.01),p.gain.exponentialRampToValueAtTime(1e-4,s+.36),this.acquireVoice(u,[u,d,p])&&(u.connect(d),d.connect(p),p.connect(r),u.start(s,0,.38))}const a=n==="mini-pan"?1.15:n==="steak"||n==="tv"?1:n==="phone"?.78:.68,o=this.ctx.createOscillator(),l=this.ctx.createGain();this.acquireVoice(o,[o,l])&&(o.type="sine",o.frequency.setValueAtTime(82,s),o.frequency.exponentialRampToValueAtTime(58,s+.065),l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(.32*t*a,s+.005),l.gain.exponentialRampToValueAtTime(1e-4,s+.072),o.connect(l),l.connect(r),o.start(s),o.stop(s+.08));const c=this.ctx.createOscillator(),h=this.ctx.createGain();if(this.acquireVoice(c,[c,h])&&(c.type="triangle",c.frequency.setValueAtTime(190,s),c.frequency.exponentialRampToValueAtTime(95,s+.045),h.gain.setValueAtTime(1e-4,s),h.gain.linearRampToValueAtTime(.24*t*a,s+.004),h.gain.exponentialRampToValueAtTime(1e-4,s+.052),c.connect(h),h.connect(r),c.start(s),c.stop(s+.06)),n==="mini-pan")this.playCastIronClang(t*.78,.96);else if(n==="phone"||n==="tv"){const u=n==="phone"?2480:1220,d=n==="phone"?.048:.062,p=this.ctx.createOscillator(),g=this.ctx.createGain();this.acquireVoice(p,[p,g])&&(p.type="sine",p.frequency.setValueAtTime(u,s),p.frequency.exponentialRampToValueAtTime(u*.92,s+d),g.gain.setValueAtTime(1e-4,s),g.gain.linearRampToValueAtTime(.14*t,s+.002),g.gain.exponentialRampToValueAtTime(1e-4,s+d),p.connect(g),g.connect(r),p.start(s),p.stop(s+d+.015));const v=this.ctx.createOscillator(),m=this.ctx.createGain();this.acquireVoice(v,[v,m])&&(v.type="triangle",v.frequency.setValueAtTime(n==="phone"?310:215,s),v.frequency.exponentialRampToValueAtTime(105,s+.048),m.gain.setValueAtTime(1e-4,s),m.gain.linearRampToValueAtTime(.18*t,s+.003),m.gain.exponentialRampToValueAtTime(1e-4,s+.056),v.connect(m),m.connect(r),v.start(s),v.stop(s+.065))}else if(n==="gyoza"){const u=this.ctx.createOscillator(),d=this.ctx.createGain();this.acquireVoice(u,[u,d])&&(u.type="triangle",u.frequency.setValueAtTime(1480,s),u.frequency.exponentialRampToValueAtTime(620,s+.032),d.gain.setValueAtTime(1e-4,s),d.gain.linearRampToValueAtTime(.09*t,s+.002),d.gain.exponentialRampToValueAtTime(1e-4,s+.038),u.connect(d),d.connect(r),u.start(s),u.stop(s+.045))}}playRimImpact(t,e){const n=e==="mini-pan"?1.05:e==="phone"?1.32:1.18,r=e==="mini-pan"?.56:e==="phone"?.42:.34;this.playCastIronClang(t*r,n)}playCastIronClang(t,e){if(!this.ctx||this.muted)return;const n=this.getOneShotDestination();if(!n)return;const r=this.ctx.currentTime;if(this.ironClangBuffer){const o=this.ctx.createBufferSource();o.buffer=this.ironClangBuffer,o.playbackRate.value=e;const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(Ze(t,.05,.85),r+.004),l.gain.exponentialRampToValueAtTime(1e-4,r+.44),this.acquireVoice(o,[o,l])&&(o.connect(l),l.connect(n),o.start(r,0,.46));return}const s=this.ctx.createOscillator(),a=this.ctx.createGain();this.acquireVoice(s,[s,a])&&(s.type="triangle",s.frequency.setValueAtTime(920*e,r),s.frequency.exponentialRampToValueAtTime(840*e,r+.16),a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(Ze(t*.45,.04,.36),r+.003),a.gain.exponentialRampToValueAtTime(1e-4,r+.18),s.connect(a),a.connect(n),s.start(r),s.stop(r+.2))}playEscapedFlyOut(){if(!this.ctx||this.muted)return;const t=this.getOneShotDestination();if(!t)return;const e=this.ctx.currentTime;if(this.fallbackNoiseBuffer){const s=this.ctx.createBufferSource();s.buffer=this.fallbackNoiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.Q.value=3.2,a.frequency.setValueAtTime(420,e),a.frequency.exponentialRampToValueAtTime(1620,e+.13),a.frequency.exponentialRampToValueAtTime(260,e+.34);const o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.22,e+.07),o.gain.exponentialRampToValueAtTime(1e-4,e+.36),this.acquireVoice(s,[s,a,o])&&(s.connect(a),a.connect(o),o.connect(t),s.start(e,0,.38))}const n=this.ctx.createOscillator(),r=this.ctx.createGain();this.acquireVoice(n,[n,r])&&(n.type="sine",n.frequency.setValueAtTime(132,e+.26),n.frequency.exponentialRampToValueAtTime(52,e+.36),r.gain.setValueAtTime(1e-4,e+.26),r.gain.linearRampToValueAtTime(.18,e+.27),r.gain.exponentialRampToValueAtTime(1e-4,e+.38),n.connect(r),r.connect(t),n.start(e+.26),n.stop(e+.4))}}const cl=[{id:"pbr",labelZh:"写实",labelEn:"PBR",title:"写实 PBR · Tactile Photo"},{id:"cel",labelZh:"赛璐璐",labelEn:"Cel",title:"赛璐璐 · Storybook Toon"},{id:"pixel",labelZh:"3D像素",labelEn:"Pixel",title:"3D 像素 · Crisp Pixel 3D"}],Bc="sizzle:art-style";function hl(i){if(!i)return null;const t=i.trim().toLowerCase();return t==="pbr"||t==="cel"||t==="pixel"?t:null}function Au(){try{const i=new URLSearchParams(window.location.search),t=hl(i.get("art"));if(t)return t}catch{}try{const i=hl(window.localStorage.getItem(Bc));if(i)return i}catch{}return"pbr"}function Cu(i){try{window.localStorage.setItem(Bc,i)}catch{}try{const t=new URL(window.location.href);t.searchParams.set("art",i),window.history.replaceState(null,"",t.toString())}catch{}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Co="174",Ru=0,ul=1,Pu=2,Oc=1,Gc=2,Dn=3,Hn=0,ze=1,yn=2,Qn=0,Wi=1,wr=2,dl=3,fl=4,Lu=5,mi=100,Du=101,Iu=102,Fu=103,zu=104,Uu=200,ku=201,Nu=202,Bu=203,Fa=204,za=205,Ou=206,Gu=207,Hu=208,Vu=209,Wu=210,Xu=211,Yu=212,qu=213,$u=214,Ua=0,ka=1,Na=2,$i=3,Ba=4,Oa=5,Ga=6,Ha=7,Hc=0,Zu=1,Ku=2,Sn=0,Ju=1,ju=2,Qu=3,Va=4,td=5,ed=6,nd=7,Vc=300,Zi=301,Ki=302,Wa=303,Xa=304,zr=306,Fe=1e3,Un=1001,Ya=1002,ee=1003,id=1004,Vs=1005,we=1006,Wr=1007,gn=1008,tn=1009,Wc=1010,Xc=1011,Rs=1012,Ro=1013,xi=1014,kn=1015,zs=1016,Po=1017,Lo=1018,Ji=1020,Yc=35902,qc=1021,$c=1022,We=1023,Zc=1024,Kc=1025,Xi=1026,ji=1027,Jc=1028,Do=1029,jc=1030,Io=1031,Fo=1033,_r=33776,yr=33777,Mr=33778,Sr=33779,qa=35840,$a=35841,Za=35842,Ka=35843,Ja=36196,ja=37492,Qa=37496,to=37808,eo=37809,no=37810,io=37811,so=37812,ro=37813,ao=37814,oo=37815,lo=37816,co=37817,ho=37818,uo=37819,fo=37820,po=37821,br=36492,mo=36494,go=36495,Qc=36283,vo=36284,xo=36285,_o=36286,sd=3200,rd=3201,zo=0,ad=1,an="",he="srgb",Qi="srgb-linear",Ar="linear",oe="srgb",Si=7680,pl=519,od=512,ld=513,cd=514,th=515,hd=516,ud=517,dd=518,fd=519,yo=35044,ml="300 es",Nn=2e3,Cr=2001;class ns{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let gl=1234567;const Ms=Math.PI/180,Ps=180/Math.PI;function bn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function Uo(i,t){return(i%t+t)%t}function pd(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function md(i,t,e){return i!==t?(e-i)/(t-i):0}function Ss(i,t,e){return(1-e)*i+e*t}function gd(i,t,e,n){return Ss(i,t,1-Math.exp(-e*n))}function vd(i,t=1){return t-Math.abs(Uo(i,t*2)-t)}function xd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function _d(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function yd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Md(i,t){return i+Math.random()*(t-i)}function Sd(i){return i*(.5-Math.random())}function bd(i){i!==void 0&&(gl=i);let t=gl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Td(i){return i*Ms}function Ed(i){return i*Ps}function wd(i){return(i&i-1)===0&&i!==0}function Ad(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rd(i,t,e,n,r){const s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),d=a((t-n)/2),p=s((n-t)/2),g=a((n-t)/2);switch(r){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ls={DEG2RAD:Ms,RAD2DEG:Ps,generateUUID:bn,clamp:Yt,euclideanModulo:Uo,mapLinear:pd,inverseLerp:md,lerp:Ss,damp:gd,pingpong:vd,smoothstep:xd,smootherstep:_d,randInt:yd,randFloat:Md,randFloatSpread:Sd,seededRandom:bd,degToRad:Td,radToDeg:Ed,isPowerOfTwo:wd,ceilPowerOfTwo:Ad,floorPowerOfTwo:Cd,setQuaternionFromProperEuler:Rd,normalize:ae,denormalize:mn};class nt{constructor(t=0,e=0){nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vt{constructor(t,e,n,r,s,a,o,l,c){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],v=r[0],m=r[3],f=r[6],M=r[1],y=r[4],_=r[7],L=r[2],T=r[5],A=r[8];return s[0]=a*v+o*M+l*L,s[3]=a*m+o*y+l*T,s[6]=a*f+o*_+l*A,s[1]=c*v+h*M+u*L,s[4]=c*m+h*y+u*T,s[7]=c*f+h*_+u*A,s[2]=d*v+p*M+g*L,s[5]=d*m+p*y+g*T,s[8]=d*f+p*_+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,g=e*u+n*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(r*c-h*n)*v,t[2]=(o*n-r*a)*v,t[3]=d*v,t[4]=(h*e-r*l)*v,t[5]=(r*s-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Xr.makeScale(t,e)),this}rotate(t){return this.premultiply(Xr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Xr=new Vt;function eh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pd(){const i=Rr("canvas");return i.style.display="block",i}const vl={};function ui(i){i in vl||(vl[i]=!0,console.warn(i))}function Ld(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Dd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Id(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const xl=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_l=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fd(){const i={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===oe&&(r.r=On(r.r),r.g=On(r.g),r.b=On(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(r.r=Yi(r.r),r.g=Yi(r.g),r.b=Yi(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===an?Ar:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qi]:{primaries:t,whitePoint:n,transfer:Ar,toXYZ:xl,fromXYZ:_l,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:he},outputColorSpaceConfig:{drawingBufferColorSpace:he}},[he]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:xl,fromXYZ:_l,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:he}}}),i}const jt=Fd();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let bi;class zd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bi===void 0&&(bi=Rr("canvas")),bi.width=t.width,bi.height=t.height;const n=bi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Rr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=On(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ud=0;class ko{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=bn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Yr(r[a].image)):s.push(Yr(r[a]))}else s=Yr(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Yr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let kd=0;class Be extends ns{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,n=Un,r=Un,s=we,a=gn,o=We,l=tn,c=Be.DEFAULT_ANISOTROPY,h=an){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=bn(),this.name="",this.source=new ko(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fe:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case Ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fe:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case Ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Vc;Be.DEFAULT_ANISOTROPY=1;class te{constructor(t=0,e=0,n=0,r=1){te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,_=(p+1)/2,L=(f+1)/2,T=(h+d)/4,A=(u+v)/4,D=(g+m)/4;return y>_&&y>L?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=T/n,s=A/n):_>L?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=T/r,s=D/r):L<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),n=A/s,r=D/s),this.set(n,r,s,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nd extends ns{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e);const r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:we,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Be(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new ko(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends Nd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class nh extends Be{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ee,this.minFilter=ee,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bd extends Be{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ee,this.minFilter=ee,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Us{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3];const d=s[a+0],p=s[a+1],g=s[a+2],v=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==p||h!==g){let m=1-o;const f=l*d+c*p+h*g+u*v,M=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){const L=Math.sqrt(y),T=Math.atan2(L,f*M);m=Math.sin(m*T)/L,o=Math.sin(o*T)/L}const _=o*M;if(l=l*m+d*_,c=c*m+p*_,h=h*m+g*_,u=u*m+v*_,m===1-o){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],d=s[a+1],p=s[a+2],g=s[a+3];return t[e]=o*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-o*p,t[e+2]=c*g+h*p+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),d=l(n/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*r+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,n=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qr.copy(this).projectOnVector(t),this.sub(qr)}reflect(t){return this.sub(qr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qr=new F,yl=new Us;class ks{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hn):hn.fromBufferAttribute(s,a),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ws.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ws.copy(n.boundingBox)),Ws.applyMatrix4(t.matrixWorld),this.union(Ws)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cs),Xs.subVectors(this.max,cs),Ti.subVectors(t.a,cs),Ei.subVectors(t.b,cs),wi.subVectors(t.c,cs),Wn.subVectors(Ei,Ti),Xn.subVectors(wi,Ei),ii.subVectors(Ti,wi);let e=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-ii.z,ii.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,ii.z,0,-ii.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-ii.y,ii.x,0];return!$r(e,Ti,Ei,wi,Xs)||(e=[1,0,0,0,1,0,0,0,1],!$r(e,Ti,Ei,wi,Xs))?!1:(Ys.crossVectors(Wn,Xn),e=[Ys.x,Ys.y,Ys.z],$r(e,Ti,Ei,wi,Xs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(An),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const An=[new F,new F,new F,new F,new F,new F,new F,new F],hn=new F,Ws=new ks,Ti=new F,Ei=new F,wi=new F,Wn=new F,Xn=new F,ii=new F,cs=new F,Xs=new F,Ys=new F,si=new F;function $r(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){si.fromArray(i,s);const o=r.x*Math.abs(si.x)+r.y*Math.abs(si.y)+r.z*Math.abs(si.z),l=t.dot(si),c=e.dot(si),h=n.dot(si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Od=new ks,hs=new F,Zr=new F;class No{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Od.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hs.subVectors(t,this.center);const e=hs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(hs,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hs.copy(t.center).add(Zr)),this.expandByPoint(hs.copy(t.center).sub(Zr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Cn=new F,Kr=new F,qs=new F,Yn=new F,Jr=new F,$s=new F,jr=new F;class Gd{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Kr.copy(t).add(e).multiplyScalar(.5),qs.copy(e).sub(t).normalize(),Yn.copy(this.origin).sub(Kr);const s=t.distanceTo(e)*.5,a=-this.direction.dot(qs),o=Yn.dot(this.direction),l=-Yn.dot(qs),c=Yn.lengthSq(),h=Math.abs(1-a*a);let u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Kr).addScaledVector(qs,d),p}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);const n=Cn.dot(this.direction),r=Cn.dot(Cn)-n*n,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,n,r,s){Jr.subVectors(e,t),$s.subVectors(n,t),jr.crossVectors(Jr,$s);let a=this.direction.dot(jr),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yn.subVectors(this.origin,t);const l=o*this.direction.dot($s.crossVectors(Yn,$s));if(l<0)return null;const c=o*this.direction.dot(Jr.cross(Yn));if(c<0||l+c>a)return null;const h=-o*Yn.dot(jr);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,n,r,s,a,o,l,c,h,u,d,p,g,v,m){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,u,d,p,g,v,m)}set(t,e,n,r,s,a,o,l,c,h,u,d,p,g,v,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/Ai.setFromMatrixColumn(t,0).length(),s=1/Ai.setFromMatrixColumn(t,1).length(),a=1/Ai.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=a*h,p=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,p=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hd,t,Vd)}lookAt(t,e,n){const r=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),qn.crossVectors(n,Ke),qn.lengthSq()===0&&(Math.abs(n.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),qn.crossVectors(n,Ke)),qn.normalize(),Zs.crossVectors(Ke,qn),r[0]=qn.x,r[4]=Zs.x,r[8]=Ke.x,r[1]=qn.y,r[5]=Zs.y,r[9]=Ke.y,r[2]=qn.z,r[6]=Zs.z,r[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],M=n[3],y=n[7],_=n[11],L=n[15],T=r[0],A=r[4],D=r[8],S=r[12],x=r[1],R=r[5],z=r[9],I=r[13],w=r[2],N=r[6],U=r[10],W=r[14],k=r[3],K=r[7],Z=r[11],at=r[15];return s[0]=a*T+o*x+l*w+c*k,s[4]=a*A+o*R+l*N+c*K,s[8]=a*D+o*z+l*U+c*Z,s[12]=a*S+o*I+l*W+c*at,s[1]=h*T+u*x+d*w+p*k,s[5]=h*A+u*R+d*N+p*K,s[9]=h*D+u*z+d*U+p*Z,s[13]=h*S+u*I+d*W+p*at,s[2]=g*T+v*x+m*w+f*k,s[6]=g*A+v*R+m*N+f*K,s[10]=g*D+v*z+m*U+f*Z,s[14]=g*S+v*I+m*W+f*at,s[3]=M*T+y*x+_*w+L*k,s[7]=M*A+y*R+_*N+L*K,s[11]=M*D+y*z+_*U+L*Z,s[15]=M*S+y*I+_*W+L*at,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+s*l*u-r*c*u-s*o*d+n*c*d+r*o*p-n*l*p)+v*(+e*l*p-e*c*d+s*a*d-r*a*p+r*c*h-s*l*h)+m*(+e*c*u-e*o*p-s*a*u+n*a*p+s*o*h-n*c*h)+f*(-r*o*h-e*l*u+e*o*d+r*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],M=u*m*c-v*d*c+v*l*p-o*m*p-u*l*f+o*d*f,y=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,_=h*v*c-g*u*c+g*o*p-a*v*p-h*o*f+a*u*f,L=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,T=e*M+n*y+r*_+s*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=M*A,t[1]=(v*d*s-u*m*s-v*r*p+n*m*p+u*r*f-n*d*f)*A,t[2]=(o*m*s-v*l*s+v*r*c-n*m*c-o*r*f+n*l*f)*A,t[3]=(u*l*s-o*d*s-u*r*c+n*d*c+o*r*p-n*l*p)*A,t[4]=y*A,t[5]=(h*m*s-g*d*s+g*r*p-e*m*p-h*r*f+e*d*f)*A,t[6]=(g*l*s-a*m*s-g*r*c+e*m*c+a*r*f-e*l*f)*A,t[7]=(a*d*s-h*l*s+h*r*c-e*d*c-a*r*p+e*l*p)*A,t[8]=_*A,t[9]=(g*u*s-h*v*s-g*n*p+e*v*p+h*n*f-e*u*f)*A,t[10]=(a*v*s-g*o*s+g*n*c-e*v*c-a*n*f+e*o*f)*A,t[11]=(h*o*s-a*u*s-h*n*c+e*u*c+a*n*p-e*o*p)*A,t[12]=L*A,t[13]=(h*v*r-g*u*r+g*n*d-e*v*d-h*n*m+e*u*m)*A,t[14]=(g*o*r-a*v*r-g*n*l+e*v*l+a*n*m-e*o*m)*A,t[15]=(a*u*r-h*o*r+h*n*l-e*u*l-a*n*d+e*o*d)*A,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,g=s*u,v=a*h,m=a*u,f=o*u,M=l*c,y=l*h,_=l*u,L=n.x,T=n.y,A=n.z;return r[0]=(1-(v+f))*L,r[1]=(p+_)*L,r[2]=(g-y)*L,r[3]=0,r[4]=(p-_)*T,r[5]=(1-(d+f))*T,r[6]=(m+M)*T,r[7]=0,r[8]=(g+y)*A,r[9]=(m-M)*A,r[10]=(1-(d+v))*A,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=Ai.set(r[0],r[1],r[2]).length();const a=Ai.set(r[4],r[5],r[6]).length(),o=Ai.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],un.copy(this);const c=1/s,h=1/a,u=1/o;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=u,un.elements[9]*=u,un.elements[10]*=u,e.setFromRotationMatrix(un),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=Nn){const l=this.elements,c=2*s/(e-t),h=2*s/(n-r),u=(e+t)/(e-t),d=(n+r)/(n-r);let p,g;if(o===Nn)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Cr)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=Nn){const l=this.elements,c=1/(e-t),h=1/(n-r),u=1/(a-s),d=(e+t)*c,p=(n+r)*h;let g,v;if(o===Nn)g=(a+s)*u,v=-2*u;else if(o===Cr)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ai=new F,un=new de,Hd=new F(0,0,0),Vd=new F(1,1,1),qn=new F,Zs=new F,Ke=new F,Ml=new de,Sl=new Us;class Tn{constructor(t=0,e=0,n=0,r=Tn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ml.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ml,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sl.setFromEuler(this),this.setFromQuaternion(Sl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tn.DEFAULT_ORDER="XYZ";class ih{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Wd=0;const bl=new F,Ci=new Us,Rn=new de,Ks=new F,us=new F,Xd=new F,Yd=new Us,Tl=new F(1,0,0),El=new F(0,1,0),wl=new F(0,0,1),Al={type:"added"},qd={type:"removed"},Ri={type:"childadded",child:null},Qr={type:"childremoved",child:null};class Le extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Le.DEFAULT_UP.clone();const t=new F,e=new Tn,n=new Us,r=new F(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new de},normalMatrix:{value:new Vt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ih,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.premultiply(Ci),this}rotateX(t){return this.rotateOnAxis(Tl,t)}rotateY(t){return this.rotateOnAxis(El,t)}rotateZ(t){return this.rotateOnAxis(wl,t)}translateOnAxis(t,e){return bl.copy(t).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tl,t)}translateY(t){return this.translateOnAxis(El,t)}translateZ(t){return this.translateOnAxis(wl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ks.copy(t):Ks.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(us,Ks,this.up):Rn.lookAt(Ks,us,this.up),this.quaternion.setFromRotationMatrix(Rn),r&&(Rn.extractRotation(r.matrixWorld),Ci.setFromRotationMatrix(Rn),this.quaternion.premultiply(Ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Al),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qd),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Al),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,t,Xd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,Yd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Le.DEFAULT_UP=new F(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new F,Pn=new F,ta=new F,Ln=new F,Pi=new F,Li=new F,Cl=new F,ea=new F,na=new F,ia=new F,sa=new te,ra=new te,aa=new te;class on{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),dn.subVectors(t,e),r.cross(dn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){dn.subVectors(r,e),Pn.subVectors(n,e),ta.subVectors(t,e);const a=dn.dot(dn),o=dn.dot(Pn),l=dn.dot(ta),c=Pn.dot(Pn),h=Pn.dot(ta),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-p-g,g,p)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ln.x),l.addScaledVector(a,Ln.y),l.addScaledVector(o,Ln.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return sa.setScalar(0),ra.setScalar(0),aa.setScalar(0),sa.fromBufferAttribute(t,e),ra.fromBufferAttribute(t,n),aa.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(sa,s.x),a.addScaledVector(ra,s.y),a.addScaledVector(aa,s.z),a}static isFrontFacing(t,e,n,r){return dn.subVectors(n,e),Pn.subVectors(t,e),dn.cross(Pn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),dn.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return on.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return on.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return on.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return on.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return on.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let a,o;Pi.subVectors(r,n),Li.subVectors(s,n),ea.subVectors(t,n);const l=Pi.dot(ea),c=Li.dot(ea);if(l<=0&&c<=0)return e.copy(n);na.subVectors(t,r);const h=Pi.dot(na),u=Li.dot(na);if(h>=0&&u<=h)return e.copy(r);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Pi,a);ia.subVectors(t,s);const p=Pi.dot(ia),g=Li.dot(ia);if(g>=0&&p<=g)return e.copy(s);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Li,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Cl.subVectors(s,r),o=(u-h)/(u-h+(p-g)),e.copy(r).addScaledVector(Cl,o);const f=1/(m+v+d);return a=v*f,o=d*f,e.copy(n).addScaledVector(Pi,a).addScaledVector(Li,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},Js={h:0,s:0,l:0};function oa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Pt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=he){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=jt.workingColorSpace){if(t=Uo(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=oa(a,s,t+1/3),this.g=oa(a,s,t),this.b=oa(a,s,t-1/3)}return jt.toWorkingColorSpace(this,r),this}setStyle(t,e=he){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=he){const n=sh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=he){return jt.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Yt(Ne.r*255,0,255))*65536+Math.round(Yt(Ne.g*255,0,255))*256+Math.round(Yt(Ne.b*255,0,255))}getHexString(t=he){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(Ne.copy(this),e);const n=Ne.r,r=Ne.g,s=Ne.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=he){jt.fromWorkingColorSpace(Ne.copy(this),t);const e=Ne.r,n=Ne.g,r=Ne.b;return t!==he?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(Js);const n=Ss($n.h,Js.h,e),r=Ss($n.s,Js.s,e),s=Ss($n.l,Js.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new Pt;Pt.NAMES=sh;let $d=0;class yi extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=bn(),this.name="",this.type="Material",this.blending=Wi,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=za,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fa&&(n.blendSrc=this.blendSrc),this.blendDst!==za&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Jn extends yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new F,js=new nt;let Zd=0;class Xe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yo,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)js.fromBufferAttribute(this,e),js.applyMatrix3(t),this.setXY(e,js.x,js.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),r=ae(r,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yo&&(t.usage=this.usage),t}}class rh extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ah extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class pe extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Kd=0;const sn=new de,la=new Le,Di=new F,Je=new ks,ds=new ks,Re=new F;class Ye extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(eh(t)?ah:rh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Vt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return la.lookAt(t),la.updateMatrix(),this.applyMatrix4(la.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pe(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ks);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];Je.setFromBufferAttribute(s),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new No);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];ds.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(Je.min,ds.min),Je.expandByPoint(Re),Re.addVectors(Je.max,ds.max),Je.expandByPoint(Re)):(Je.expandByPoint(ds.min),Je.expandByPoint(ds.max))}Je.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Re.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Re));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Re.fromBufferAttribute(o,c),l&&(Di.fromBufferAttribute(t,c),Re.add(Di)),r=Math.max(r,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new F,l[D]=new F;const c=new F,h=new F,u=new F,d=new nt,p=new nt,g=new nt,v=new F,m=new F;function f(D,S,x){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,x),d.fromBufferAttribute(s,D),p.fromBufferAttribute(s,S),g.fromBufferAttribute(s,x),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[D].add(v),o[S].add(v),o[x].add(v),l[D].add(m),l[S].add(m),l[x].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,S=M.length;D<S;++D){const x=M[D],R=x.start,z=x.count;for(let I=R,w=R+z;I<w;I+=3)f(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const y=new F,_=new F,L=new F,T=new F;function A(D){L.fromBufferAttribute(r,D),T.copy(L);const S=o[D];y.copy(S),y.sub(L.multiplyScalar(L.dot(S))).normalize(),_.crossVectors(T,S);const R=_.dot(l[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,R)}for(let D=0,S=M.length;D<S;++D){const x=M[D],R=x.start,z=x.count;for(let I=R,w=R+z;I<w;I+=3)A(t.getX(I+0)),A(t.getX(I+1)),A(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new Xe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ye,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const r=t.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rl=new de,ri=new Gd,Qs=new No,Pl=new F,tr=new F,er=new F,nr=new F,ca=new F,ir=new F,Ll=new F,sr=new F;class Ot extends Le{constructor(t=new Ye,e=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){ir.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(ca.fromBufferAttribute(u,t),a?ir.addScaledVector(ca,h):ir.addScaledVector(ca.sub(e),h))}e.add(ir)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere),Qs.applyMatrix4(s),ri.copy(t.ray).recast(t.near),!(Qs.containsPoint(ri.origin)===!1&&(ri.intersectSphere(Qs,Pl)===null||ri.origin.distanceToSquared(Pl)>(t.far-t.near)**2))&&(Rl.copy(s).invert(),ri.copy(t.ray).applyMatrix4(Rl),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ri)))}_computeIntersections(t,e,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,L=y;_<L;_+=3){const T=o.getX(_),A=o.getX(_+1),D=o.getX(_+2);r=rr(this,f,t,n,c,h,u,T,A,D),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const M=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);r=rr(this,a,t,n,c,h,u,M,y,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,L=y;_<L;_+=3){const T=_,A=_+1,D=_+2;r=rr(this,f,t,n,c,h,u,T,A,D),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const M=m,y=m+1,_=m+2;r=rr(this,a,t,n,c,h,u,M,y,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function Jd(i,t,e,n,r,s,a,o){let l;if(t.side===ze?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===Hn,o),l===null)return null;sr.copy(o),sr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(sr);return c<e.near||c>e.far?null:{distance:c,point:sr.clone(),object:i}}function rr(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,tr),i.getVertexPosition(l,er),i.getVertexPosition(c,nr);const h=Jd(i,t,e,n,tr,er,nr,Ll);if(h){const u=new F;on.getBarycoord(Ll,tr,er,nr,u),r&&(h.uv=on.getInterpolatedAttribute(r,o,l,c,u,new nt)),s&&(h.uv1=on.getInterpolatedAttribute(s,o,l,c,u,new nt)),a&&(h.normal=on.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new F,materialIndex:0};on.getNormal(tr,er,nr,d.normal),h.face=d,h.barycoord=u}return h}class Gn extends Ye{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,r,a,2),g("x","z","y",1,-1,t,n,-e,r,a,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(u,2));function g(v,m,f,M,y,_,L,T,A,D,S){const x=_/A,R=L/D,z=_/2,I=L/2,w=T/2,N=A+1,U=D+1;let W=0,k=0;const K=new F;for(let Z=0;Z<U;Z++){const at=Z*R-I;for(let ut=0;ut<N;ut++){const Mt=ut*x-z;K[v]=Mt*M,K[m]=at*y,K[f]=w,c.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[f]=T>0?1:-1,h.push(K.x,K.y,K.z),u.push(ut/A),u.push(1-Z/D),W+=1}}for(let Z=0;Z<D;Z++)for(let at=0;at<A;at++){const ut=d+at+N*Z,Mt=d+at+N*(Z+1),Y=d+(at+1)+N*(Z+1),et=d+(at+1)+N*Z;l.push(ut,Mt,et),l.push(Mt,Y,et),k+=6}o.addGroup(p,k,S),p+=k,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ts(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function He(i){const t={};for(let e=0;e<i.length;e++){const n=ts(i[e]);for(const r in n)t[r]=n[r]}return t}function jd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function oh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const Qd={clone:ts,merge:He};var tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vn extends yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tf,this.fragmentShader=ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=jd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class lh extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Nn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zn=new F,Dl=new nt,Il=new nt;class je extends lh{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ps*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,Dl,Il),e.subVectors(Il,Dl)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ms*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ii=-90,Fi=1;class nf extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new je(Ii,Fi,t,e);r.layers=this.layers,this.add(r);const s=new je(Ii,Fi,t,e);s.layers=this.layers,this.add(s);const a=new je(Ii,Fi,t,e);a.layers=this.layers,this.add(a);const o=new je(Ii,Fi,t,e);o.layers=this.layers,this.add(o);const l=new je(Ii,Fi,t,e);l.layers=this.layers,this.add(l);const c=new je(Ii,Fi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ch extends Be{constructor(t,e,n,r,s,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Zi,super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class sf extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new ch(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:we}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Gn(5,5,5),s=new vn({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:Qn});s.uniforms.tEquirect.value=e;const a=new Ot(r,s),o=e.minFilter;return e.minFilter===gn&&(e.minFilter=we),new nf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,r){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}}class xn extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rf={type:"move"};class ha{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rf)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Mo extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class af{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yo,this.updateRanges=[],this.version=0,this.uuid=bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ge=new F;class Pr{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=mn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=mn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=mn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=mn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),r=ae(r,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Pr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class hh extends yi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let zi;const fs=new F,Ui=new F,ki=new F,Ni=new nt,ps=new nt,uh=new de,ar=new F,ms=new F,or=new F,Fl=new nt,ua=new nt,zl=new nt;class of extends Le{constructor(t=new hh){if(super(),this.isSprite=!0,this.type="Sprite",zi===void 0){zi=new Ye;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new af(e,5);zi.setIndex([0,1,2,0,2,3]),zi.setAttribute("position",new Pr(n,3,0,!1)),zi.setAttribute("uv",new Pr(n,2,3,!1))}this.geometry=zi,this.material=t,this.center=new nt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ui.setFromMatrixScale(this.matrixWorld),uh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ki.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ui.multiplyScalar(-ki.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const a=this.center;lr(ar.set(-.5,-.5,0),ki,a,Ui,r,s),lr(ms.set(.5,-.5,0),ki,a,Ui,r,s),lr(or.set(.5,.5,0),ki,a,Ui,r,s),Fl.set(0,0),ua.set(1,0),zl.set(1,1);let o=t.ray.intersectTriangle(ar,ms,or,!1,fs);if(o===null&&(lr(ms.set(-.5,.5,0),ki,a,Ui,r,s),ua.set(0,1),o=t.ray.intersectTriangle(ar,or,ms,!1,fs),o===null))return;const l=t.ray.origin.distanceTo(fs);l<t.near||l>t.far||e.push({distance:l,point:fs.clone(),uv:on.getInterpolation(fs,ar,ms,or,Fl,ua,zl,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function lr(i,t,e,n,r,s){Ni.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(ps.x=s*Ni.x-r*Ni.y,ps.y=r*Ni.x+s*Ni.y):ps.copy(Ni),i.copy(t),i.x+=ps.x,i.y+=ps.y,i.applyMatrix4(uh)}class Lr extends Be{constructor(t=null,e=1,n=1,r,s,a,o,l,c=ee,h=ee,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const da=new F,lf=new F,cf=new Vt;class di{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=da.subVectors(n,e).cross(lf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(da),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||cf.getNormalMatrix(t),r=this.coplanarPoint(da).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ai=new No,cr=new F;class Bo{constructor(t=new di,e=new di,n=new di,r=new di,s=new di,a=new di){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn){const n=this.planes,r=t.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],g=r[9],v=r[10],m=r[11],f=r[12],M=r[13],y=r[14],_=r[15];if(n[0].setComponents(l-s,d-c,m-p,_-f).normalize(),n[1].setComponents(l+s,d+c,m+p,_+f).normalize(),n[2].setComponents(l+a,d+h,m+g,_+M).normalize(),n[3].setComponents(l-a,d-h,m-g,_-M).normalize(),n[4].setComponents(l-o,d-u,m-v,_-y).normalize(),e===Nn)n[5].setComponents(l+o,d+u,m+v,_+y).normalize();else if(e===Cr)n[5].setComponents(o,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(t){return ai.center.set(0,0,0),ai.radius=.7071067811865476,ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(cr.x=r.normal.x>0?t.max.x:t.min.x,cr.y=r.normal.y>0?t.max.y:t.min.y,cr.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(cr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Pe extends Be{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class dh extends Be{constructor(t,e,n,r,s,a,o,l,c,h=Xi){if(h!==Xi&&h!==ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Xi&&(n=xi),n===void 0&&h===ji&&(n=Ji),super(null,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ee,this.minFilter=l!==void 0?l:ee,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ko(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class En{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);const h=n[r],d=n[r+1]-h,p=(a-h)/d;return(r+p)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new nt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new F,r=[],s=[],a=[],o=new F,l=new de;for(let p=0;p<=t;p++){const g=p/t;r[p]=this.getTangentAt(g,new F)}s[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Yt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(r[p],s[p])}if(e===!0){let p=Math.acos(Yt(s[0].dot(s[t]),-1,1));p/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(p=-p);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Oo extends En{constructor(t=0,e=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new nt){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class hf extends Oo{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Go(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,r(a,o,d,p)},calc:function(s){const a=s*s,o=a*s;return i+t*s+e*a+n*o}}}const hr=new F,fa=new Go,pa=new Go,ma=new Go;class uf extends En{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new F){const n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(hr.subVectors(r[0],r[1]).add(r[0]),c=hr);const u=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(hr.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=hr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),fa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),pa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),ma.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(fa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),pa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ma.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(fa.calc(l),pa.calc(l),ma.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new F().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ul(i,t,e,n,r){const s=(n-t)*.5,a=(r-e)*.5,o=i*i,l=i*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*i+e}function df(i,t){const e=1-i;return e*e*t}function ff(i,t){return 2*(1-i)*i*t}function pf(i,t){return i*i*t}function bs(i,t,e,n){return df(i,t)+ff(i,e)+pf(i,n)}function mf(i,t){const e=1-i;return e*e*e*t}function gf(i,t){const e=1-i;return 3*e*e*i*t}function vf(i,t){return 3*(1-i)*i*i*t}function xf(i,t){return i*i*i*t}function Ts(i,t,e,n,r){return mf(i,t)+gf(i,e)+vf(i,n)+xf(i,r)}class fh extends En{constructor(t=new nt,e=new nt,n=new nt,r=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new nt){const n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ts(t,r.x,s.x,a.x,o.x),Ts(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _f extends En{constructor(t=new F,e=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new F){const n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ts(t,r.x,s.x,a.x,o.x),Ts(t,r.y,s.y,a.y,o.y),Ts(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ph extends En{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yf extends En{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mh extends En{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){const n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(bs(t,r.x,s.x,a.x),bs(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mf extends En{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){const n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(bs(t,r.x,s.x,a.x),bs(t,r.y,s.y,a.y),bs(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gh extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){const n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Ul(o,l.x,c.x,h.x,u.x),Ul(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new nt().fromArray(r))}return this}}var So=Object.freeze({__proto__:null,ArcCurve:hf,CatmullRomCurve3:uf,CubicBezierCurve:fh,CubicBezierCurve3:_f,EllipseCurve:Oo,LineCurve:ph,LineCurve3:yf,QuadraticBezierCurve:mh,QuadraticBezierCurve3:Mf,SplineCurve:gh});class Sf extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new So[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new So[r.type]().fromJSON(r))}return this}}class Dr extends Sf{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ph(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new mh(this.currentPoint.clone(),new nt(t,e),new nt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){const o=new fh(this.currentPoint.clone(),new nt(t,e),new nt(n,r),new nt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new gh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){const c=new Oo(t,e,n,r,s,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Es extends Ye{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Yt(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],h=1/e,u=new F,d=new nt,p=new F,g=new F,v=new F;let m=0,f=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,f=t[M+1].y-t[M].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[M+1].x-t[M].x,f=t[M+1].y-t[M].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let M=0;M<=e;M++){const y=n+M*h*r,_=Math.sin(y),L=Math.cos(y);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*_,u.y=t[T].y,u.z=t[T].x*L,a.push(u.x,u.y,u.z),d.x=M/e,d.y=T/(t.length-1),o.push(d.x,d.y);const A=l[3*T+0]*_,D=l[3*T+1],S=l[3*T+0]*L;c.push(A,D,S)}}for(let M=0;M<e;M++)for(let y=0;y<t.length-1;y++){const _=y+M*t.length,L=_,T=_+t.length,A=_+t.length+1,D=_+1;s.push(L,T,D),s.push(A,D,T)}this.setIndex(s),this.setAttribute("position",new pe(a,3)),this.setAttribute("uv",new pe(o,2)),this.setAttribute("normal",new pe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Es(t.points,t.segments,t.phiStart,t.phiLength)}}class ws extends Ye{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);const s=[],a=[],o=[],l=[],c=new F,h=new nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=n+u/e*r;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(o,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ws(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Fn extends Ye{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],d=[],p=[];let g=0;const v=[],m=n/2;let f=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(d,3)),this.setAttribute("uv",new pe(p,2));function M(){const _=new F,L=new F;let T=0;const A=(e-t)/n;for(let D=0;D<=s;D++){const S=[],x=D/s,R=x*(e-t)+t;for(let z=0;z<=r;z++){const I=z/r,w=I*l+o,N=Math.sin(w),U=Math.cos(w);L.x=R*N,L.y=-x*n+m,L.z=R*U,u.push(L.x,L.y,L.z),_.set(N,A,U).normalize(),d.push(_.x,_.y,_.z),p.push(I,1-x),S.push(g++)}v.push(S)}for(let D=0;D<r;D++)for(let S=0;S<s;S++){const x=v[S][D],R=v[S+1][D],z=v[S+1][D+1],I=v[S][D+1];(t>0||S!==0)&&(h.push(x,R,I),T+=3),(e>0||S!==s-1)&&(h.push(R,z,I),T+=3)}c.addGroup(f,T,0),f+=T}function y(_){const L=g,T=new nt,A=new F;let D=0;const S=_===!0?t:e,x=_===!0?1:-1;for(let z=1;z<=r;z++)u.push(0,m*x,0),d.push(0,x,0),p.push(.5,.5),g++;const R=g;for(let z=0;z<=r;z++){const w=z/r*l+o,N=Math.cos(w),U=Math.sin(w);A.x=S*U,A.y=m*x,A.z=S*N,u.push(A.x,A.y,A.z),d.push(0,x,0),T.x=N*.5+.5,T.y=U*.5*x+.5,p.push(T.x,T.y),g++}for(let z=0;z<r;z++){const I=L+z,w=R+z;_===!0?h.push(w,w+1,I):h.push(w+1,w,I),D+=3}c.addGroup(f,D,_===!0?1:2),f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class es extends Dr{constructor(t){super(t),this.uuid=bn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new Dr().fromJSON(r))}return this}}class bf{static triangulate(t,e,n=2){const r=e&&e.length,s=r?e[0]*n:t.length;let a=vh(t,0,s,n,!0);const o=[];if(!a||a.next===a.prev)return o;let l,c,h,u,d,p,g;if(r&&(a=Cf(t,e,a,n)),t.length>80*n){l=h=t[0],c=u=t[1];for(let v=n;v<s;v+=n)d=t[v],p=t[v+1],d<l&&(l=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return Ls(a,o,n,l,c,g,0),o}}function vh(i,t,e,n,r){let s,a;if(r===Bf(i,t,e,n)>0)for(s=t;s<e;s+=n)a=kl(s,i[s],i[s+1],a);else for(s=e-n;s>=t;s-=n)a=kl(s,i[s],i[s+1],a);return a&&Ur(a,a.next)&&(Is(a),a=a.next),a}function _i(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ur(e,e.next)||me(e.prev,e,e.next)===0)){if(Is(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ls(i,t,e,n,r,s,a){if(!i)return;!a&&s&&If(i,n,r,s);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,s?Ef(i,n,r,s):Tf(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Is(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=wf(_i(i),t,e),Ls(i,t,e,n,r,s,2)):a===2&&Af(i,t,e,n,r,s):Ls(_i(i),t,e,n,r,s,1);break}}}function Tf(i){const t=i.prev,e=i,n=i.next;if(me(t,e,n)>=0)return!1;const r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Hi(r,o,s,l,a,c,g.x,g.y)&&me(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ef(i,t,e,n){const r=i.prev,s=i,a=i.next;if(me(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,f=bo(p,g,t,e,n),M=bo(v,m,t,e,n);let y=i.prevZ,_=i.nextZ;for(;y&&y.z>=f&&_&&_.z<=M;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==r&&y!==a&&Hi(o,h,l,u,c,d,y.x,y.y)&&me(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&Hi(o,h,l,u,c,d,_.x,_.y)&&me(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=f;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==r&&y!==a&&Hi(o,h,l,u,c,d,y.x,y.y)&&me(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=M;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&Hi(o,h,l,u,c,d,_.x,_.y)&&me(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function wf(i,t,e){let n=i;do{const r=n.prev,s=n.next.next;!Ur(r,s)&&xh(r,n,n.next,s)&&Ds(r,s)&&Ds(s,r)&&(t.push(r.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Is(n),Is(n.next),n=i=s),n=n.next}while(n!==i);return _i(n)}function Af(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Uf(a,o)){let l=_h(a,o);a=_i(a,a.next),l=_i(l,l.next),Ls(a,t,e,n,r,s,0),Ls(l,t,e,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Cf(i,t,e,n){const r=[];let s,a,o,l,c;for(s=0,a=t.length;s<a;s++)o=t[s]*n,l=s<a-1?t[s+1]*n:i.length,c=vh(i,o,l,n,!1),c===c.next&&(c.steiner=!0),r.push(zf(c));for(r.sort(Rf),s=0;s<r.length;s++)e=Pf(r[s],e);return e}function Rf(i,t){return i.x-t.x}function Pf(i,t){const e=Lf(i,t);if(!e)return t;const n=_h(e,i);return _i(n,n.next),_i(e,e.next)}function Lf(i,t){let e=t,n=-1/0,r;const s=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>n&&(n=d,r=e.x<e.next.x?e:e.next,d===s))return r}e=e.next}while(e!==t);if(!r)return null;const o=r,l=r.x,c=r.y;let h=1/0,u;e=r;do s>=e.x&&e.x>=l&&s!==e.x&&Hi(a<c?s:n,a,l,c,a<c?n:s,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(s-e.x),Ds(e,i)&&(u<h||u===h&&(e.x>r.x||e.x===r.x&&Df(r,e)))&&(r=e,h=u)),e=e.next;while(e!==o);return r}function Df(i,t){return me(i.prev,i,t.prev)<0&&me(t.next,i,i.next)<0}function If(i,t,e,n){let r=i;do r.z===0&&(r.z=bo(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Ff(r)}function Ff(i){let t,e,n,r,s,a,o,l,c=1;do{for(e=i,i=null,s=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(r=e,e=e.nextZ,o--):(r=n,n=n.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;e=n}s.nextZ=null,c*=2}while(a>1);return i}function bo(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function zf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Hi(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function Uf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!kf(i,t)&&(Ds(i,t)&&Ds(t,i)&&Nf(i,t)&&(me(i.prev,i,t.prev)||me(i,t.prev,t))||Ur(i,t)&&me(i.prev,i,i.next)>0&&me(t.prev,t,t.next)>0)}function me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ur(i,t){return i.x===t.x&&i.y===t.y}function xh(i,t,e,n){const r=dr(me(i,t,e)),s=dr(me(i,t,n)),a=dr(me(e,n,i)),o=dr(me(e,n,t));return!!(r!==s&&a!==o||r===0&&ur(i,e,t)||s===0&&ur(i,n,t)||a===0&&ur(e,i,n)||o===0&&ur(e,t,n))}function ur(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function dr(i){return i>0?1:i<0?-1:0}function kf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&xh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ds(i,t){return me(i.prev,i,i.next)<0?me(i,t,i.next)>=0&&me(i,i.prev,t)>=0:me(i,t,i.prev)<0||me(i,i.next,t)<0}function Nf(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _h(i,t){const e=new To(i.i,i.x,i.y),n=new To(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function kl(i,t,e,n){const r=new To(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Is(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function To(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Bf(i,t,e,n){let r=0;for(let s=t,a=e-n;s<e;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}class As{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return As.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];Nl(t),Bl(n,t);let a=t.length;e.forEach(Nl);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,Bl(n,e[l]);const o=bf.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Nl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Bl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class qi extends Ye{constructor(t=new es([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new pe(r,3)),this.setAttribute("uv",new pe(s,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Of;let y,_=!1,L,T,A,D;f&&(y=f.getSpacedPoints(h),_=!0,d=!1,L=f.computeFrenetFrames(h,!1),T=new F,A=new F,D=new F),d||(m=0,p=0,g=0,v=0);const S=o.extractPoints(c);let x=S.shape;const R=S.holes;if(!As.isClockWise(x)){x=x.reverse();for(let X=0,G=R.length;X<G;X++){const P=R[X];As.isClockWise(P)&&(R[X]=P.reverse())}}const I=As.triangulateShape(x,R),w=x;for(let X=0,G=R.length;X<G;X++){const P=R[X];x=x.concat(P)}function N(X,G,P){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(G,P)}const U=x.length,W=I.length;function k(X,G,P){let bt,tt,ht;const ot=X.x-G.x,It=X.y-G.y,pt=P.x-X.x,C=P.y-X.y,b=ot*ot+It*It,V=ot*C-It*pt;if(Math.abs(V)>Number.EPSILON){const j=Math.sqrt(b),st=Math.sqrt(pt*pt+C*C),Q=G.x-It/j,Lt=G.y+ot/j,gt=P.x-C/st,Et=P.y+pt/st,$t=((gt-Q)*C-(Et-Lt)*pt)/(ot*C-It*pt);bt=Q+ot*$t-X.x,tt=Lt+It*$t-X.y;const ct=bt*bt+tt*tt;if(ct<=2)return new nt(bt,tt);ht=Math.sqrt(ct/2)}else{let j=!1;ot>Number.EPSILON?pt>Number.EPSILON&&(j=!0):ot<-Number.EPSILON?pt<-Number.EPSILON&&(j=!0):Math.sign(It)===Math.sign(C)&&(j=!0),j?(bt=-It,tt=ot,ht=Math.sqrt(b)):(bt=ot,tt=It,ht=Math.sqrt(b/2))}return new nt(bt/ht,tt/ht)}const K=[];for(let X=0,G=w.length,P=G-1,bt=X+1;X<G;X++,P++,bt++)P===G&&(P=0),bt===G&&(bt=0),K[X]=k(w[X],w[P],w[bt]);const Z=[];let at,ut=K.concat();for(let X=0,G=R.length;X<G;X++){const P=R[X];at=[];for(let bt=0,tt=P.length,ht=tt-1,ot=bt+1;bt<tt;bt++,ht++,ot++)ht===tt&&(ht=0),ot===tt&&(ot=0),at[bt]=k(P[bt],P[ht],P[ot]);Z.push(at),ut=ut.concat(at)}for(let X=0;X<m;X++){const G=X/m,P=p*Math.cos(G*Math.PI/2),bt=g*Math.sin(G*Math.PI/2)+v;for(let tt=0,ht=w.length;tt<ht;tt++){const ot=N(w[tt],K[tt],bt);it(ot.x,ot.y,-P)}for(let tt=0,ht=R.length;tt<ht;tt++){const ot=R[tt];at=Z[tt];for(let It=0,pt=ot.length;It<pt;It++){const C=N(ot[It],at[It],bt);it(C.x,C.y,-P)}}}const Mt=g+v;for(let X=0;X<U;X++){const G=d?N(x[X],ut[X],Mt):x[X];_?(A.copy(L.normals[0]).multiplyScalar(G.x),T.copy(L.binormals[0]).multiplyScalar(G.y),D.copy(y[0]).add(A).add(T),it(D.x,D.y,D.z)):it(G.x,G.y,0)}for(let X=1;X<=h;X++)for(let G=0;G<U;G++){const P=d?N(x[G],ut[G],Mt):x[G];_?(A.copy(L.normals[X]).multiplyScalar(P.x),T.copy(L.binormals[X]).multiplyScalar(P.y),D.copy(y[X]).add(A).add(T),it(D.x,D.y,D.z)):it(P.x,P.y,u/h*X)}for(let X=m-1;X>=0;X--){const G=X/m,P=p*Math.cos(G*Math.PI/2),bt=g*Math.sin(G*Math.PI/2)+v;for(let tt=0,ht=w.length;tt<ht;tt++){const ot=N(w[tt],K[tt],bt);it(ot.x,ot.y,u+P)}for(let tt=0,ht=R.length;tt<ht;tt++){const ot=R[tt];at=Z[tt];for(let It=0,pt=ot.length;It<pt;It++){const C=N(ot[It],at[It],bt);_?it(C.x,C.y+y[h-1].y,y[h-1].x+P):it(C.x,C.y,u+P)}}}Y(),et();function Y(){const X=r.length/3;if(d){let G=0,P=U*G;for(let bt=0;bt<W;bt++){const tt=I[bt];dt(tt[2]+P,tt[1]+P,tt[0]+P)}G=h+m*2,P=U*G;for(let bt=0;bt<W;bt++){const tt=I[bt];dt(tt[0]+P,tt[1]+P,tt[2]+P)}}else{for(let G=0;G<W;G++){const P=I[G];dt(P[2],P[1],P[0])}for(let G=0;G<W;G++){const P=I[G];dt(P[0]+U*h,P[1]+U*h,P[2]+U*h)}}n.addGroup(X,r.length/3-X,0)}function et(){const X=r.length/3;let G=0;ft(w,G),G+=w.length;for(let P=0,bt=R.length;P<bt;P++){const tt=R[P];ft(tt,G),G+=tt.length}n.addGroup(X,r.length/3-X,1)}function ft(X,G){let P=X.length;for(;--P>=0;){const bt=P;let tt=P-1;tt<0&&(tt=X.length-1);for(let ht=0,ot=h+m*2;ht<ot;ht++){const It=U*ht,pt=U*(ht+1),C=G+bt+It,b=G+tt+It,V=G+tt+pt,j=G+bt+pt;Dt(C,b,V,j)}}}function it(X,G,P){l.push(X),l.push(G),l.push(P)}function dt(X,G,P){Tt(X),Tt(G),Tt(P);const bt=r.length/3,tt=M.generateTopUV(n,r,bt-3,bt-2,bt-1);Gt(tt[0]),Gt(tt[1]),Gt(tt[2])}function Dt(X,G,P,bt){Tt(X),Tt(G),Tt(bt),Tt(G),Tt(P),Tt(bt);const tt=r.length/3,ht=M.generateSideWallUV(n,r,tt-6,tt-3,tt-2,tt-1);Gt(ht[0]),Gt(ht[1]),Gt(ht[3]),Gt(ht[1]),Gt(ht[2]),Gt(ht[3])}function Tt(X){r.push(l[X*3+0]),r.push(l[X*3+1]),r.push(l[X*3+2])}function Gt(X){s.push(X.x),s.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Gf(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,a=t.shapes.length;s<a;s++){const o=e[t.shapes[s]];n.push(o)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new So[r.type]().fromJSON(r)),new qi(n,t.options)}}const Of={generateTopUV:function(i,t,e,n,r){const s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[r*3],h=t[r*3+1];return[new nt(s,a),new nt(o,l),new nt(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[r*3],p=t[r*3+1],g=t[r*3+2],v=t[s*3],m=t[s*3+1],f=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new nt(a,1-l),new nt(c,1-u),new nt(d,1-g),new nt(v,1-f)]:[new nt(o,1-l),new nt(h,1-u),new nt(p,1-g),new nt(m,1-f)]}};function Gf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Bn extends Ye{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=t/o,d=e/l,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){const M=f*d-a;for(let y=0;y<c;y++){const _=y*u-s;g.push(_,-M,0),v.push(0,0,1),m.push(y/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){const y=M+c*f,_=M+c*(f+1),L=M+1+c*(f+1),T=M+1+c*f;p.push(y,_,T),p.push(_,L,T)}this.setIndex(p),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(v,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ir extends Ye{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new F,d=new F,p=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){const M=[],y=f/n;let _=0;f===0&&a===0?_=.5/e:f===n&&l===Math.PI&&(_=-.5/e);for(let L=0;L<=e;L++){const T=L/e;u.x=-t*Math.cos(r+T*s)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(r+T*s)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(T+_,1-y),M.push(c++)}h.push(M)}for(let f=0;f<n;f++)for(let M=0;M<e;M++){const y=h[f][M+1],_=h[f][M],L=h[f+1][M],T=h[f+1][M+1];(f!==0||a>0)&&p.push(y,_,T),(f!==n-1||l<Math.PI)&&p.push(_,L,T)}this.setIndex(p),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(v,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ir(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class zn extends Ye{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const a=[],o=[],l=[],c=[],h=new F,u=new F,d=new F;for(let p=0;p<=n;p++)for(let g=0;g<=r;g++){const v=g/r*s,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=r;g++){const v=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,f=(r+1)*(p-1)+g,M=(r+1)*p+g;a.push(v,m,M),a.push(m,f,M)}this.setIndex(a),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(l,3)),this.setAttribute("uv",new pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class rn extends yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zo,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yh extends rn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class be extends yi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Pt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zo,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class Hf extends yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Vf extends yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ho extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Wf extends Ho{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ga=new de,Ol=new F,Gl=new F;class Mh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bo,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ol.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ol),Gl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gl),e.updateMatrixWorld(),ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ga),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Hl=new de,gs=new F,va=new F;class Xf extends Mh{constructor(){super(new je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new te(2,1,1,1),new te(0,1,1,1),new te(3,1,1,1),new te(1,1,1,1),new te(3,0,1,1),new te(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),gs.setFromMatrixPosition(t.matrixWorld),n.position.copy(gs),va.copy(n.position),va.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(va),n.updateMatrixWorld(),r.makeTranslation(-gs.x,-gs.y,-gs.z),Hl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hl)}}class Sh extends Ho{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Xf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Vo extends lh{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Yf extends Mh{constructor(){super(new Vo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vl extends Ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new Yf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class qf extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function Wl(i,t,e,n){const r=$f(n);switch(e){case qc:return i*t;case Zc:return i*t;case Kc:return i*t*2;case Jc:return i*t/r.components*r.byteLength;case Do:return i*t/r.components*r.byteLength;case jc:return i*t*2/r.components*r.byteLength;case Io:return i*t*2/r.components*r.byteLength;case $c:return i*t*3/r.components*r.byteLength;case We:return i*t*4/r.components*r.byteLength;case Fo:return i*t*4/r.components*r.byteLength;case _r:case yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mr:case Sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:case Ka:return Math.max(i,16)*Math.max(t,8)/4;case qa:case Za:return Math.max(i,8)*Math.max(t,8)/2;case Ja:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case no:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case io:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case so:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ro:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ao:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case oo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case lo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case co:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ho:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case uo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case po:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case br:case mo:case go:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Qc:case vo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xo:case _o:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $f(i){switch(i){case tn:case Wc:return{byteLength:1,components:1};case Rs:case Xc:case zs:return{byteLength:2,components:1};case Po:case Lo:return{byteLength:2,components:4};case xi:case Ro:case kn:return{byteLength:4,components:1};case Yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Co}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Co);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bh(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Zf(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jf=`#ifdef USE_ALPHAHASH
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
#endif`,jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,np=`#ifdef USE_AOMAP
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
#endif`,ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sp=`#ifdef USE_BATCHING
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
#endif`,rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,op=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cp=`#ifdef USE_IRIDESCENCE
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
#endif`,hp=`#ifdef USE_BUMPMAP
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_p=`#define PI 3.141592653589793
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
} // validated`,yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mp=`vec3 transformedNormal = objectNormal;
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
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kp=`#ifdef USE_GRADIENTMAP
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
}`,Np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gp=`uniform bool receiveShadow;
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
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qp=`PhysicalMaterial material;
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
#endif`,$p=`struct PhysicalMaterial {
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
}`,Zp=`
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
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rm=`#if defined( USE_POINTS_UV )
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
#endif`,am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`#ifdef USE_MORPHTARGETS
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
#endif`,dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xm=`#ifdef USE_NORMALMAP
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
#endif`,_m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fm=`float getShadowMask() {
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
}`,zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Bm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vm=`#ifdef USE_TRANSMISSION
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
#endif`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Km=`uniform sampler2D t2D;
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`#include <common>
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
}`,n0=`#if DEPTH_PACKING == 3200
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
}`,i0=`#define DISTANCE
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
}`,s0=`#define DISTANCE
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`uniform float scale;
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
}`,l0=`uniform vec3 diffuse;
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
}`,c0=`#include <common>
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
}`,h0=`uniform vec3 diffuse;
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
}`,u0=`#define LAMBERT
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
}`,d0=`#define LAMBERT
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
}`,f0=`#define MATCAP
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
}`,p0=`#define MATCAP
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
}`,m0=`#define NORMAL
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
}`,g0=`#define NORMAL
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
}`,v0=`#define PHONG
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
}`,x0=`#define PHONG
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
}`,_0=`#define STANDARD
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
}`,y0=`#define STANDARD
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
}`,M0=`#define TOON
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
}`,S0=`#define TOON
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
}`,b0=`uniform float size;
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
}`,T0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,w0=`uniform vec3 color;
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
}`,A0=`uniform float rotation;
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
}`,C0=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Kf,alphahash_pars_fragment:Jf,alphamap_fragment:jf,alphamap_pars_fragment:Qf,alphatest_fragment:tp,alphatest_pars_fragment:ep,aomap_fragment:np,aomap_pars_fragment:ip,batching_pars_vertex:sp,batching_vertex:rp,begin_vertex:ap,beginnormal_vertex:op,bsdfs:lp,iridescence_fragment:cp,bumpmap_pars_fragment:hp,clipping_planes_fragment:up,clipping_planes_pars_fragment:dp,clipping_planes_pars_vertex:fp,clipping_planes_vertex:pp,color_fragment:mp,color_pars_fragment:gp,color_pars_vertex:vp,color_vertex:xp,common:_p,cube_uv_reflection_fragment:yp,defaultnormal_vertex:Mp,displacementmap_pars_vertex:Sp,displacementmap_vertex:bp,emissivemap_fragment:Tp,emissivemap_pars_fragment:Ep,colorspace_fragment:wp,colorspace_pars_fragment:Ap,envmap_fragment:Cp,envmap_common_pars_fragment:Rp,envmap_pars_fragment:Pp,envmap_pars_vertex:Lp,envmap_physical_pars_fragment:Hp,envmap_vertex:Dp,fog_vertex:Ip,fog_pars_vertex:Fp,fog_fragment:zp,fog_pars_fragment:Up,gradientmap_pars_fragment:kp,lightmap_pars_fragment:Np,lights_lambert_fragment:Bp,lights_lambert_pars_fragment:Op,lights_pars_begin:Gp,lights_toon_fragment:Vp,lights_toon_pars_fragment:Wp,lights_phong_fragment:Xp,lights_phong_pars_fragment:Yp,lights_physical_fragment:qp,lights_physical_pars_fragment:$p,lights_fragment_begin:Zp,lights_fragment_maps:Kp,lights_fragment_end:Jp,logdepthbuf_fragment:jp,logdepthbuf_pars_fragment:Qp,logdepthbuf_pars_vertex:tm,logdepthbuf_vertex:em,map_fragment:nm,map_pars_fragment:im,map_particle_fragment:sm,map_particle_pars_fragment:rm,metalnessmap_fragment:am,metalnessmap_pars_fragment:om,morphinstance_vertex:lm,morphcolor_vertex:cm,morphnormal_vertex:hm,morphtarget_pars_vertex:um,morphtarget_vertex:dm,normal_fragment_begin:fm,normal_fragment_maps:pm,normal_pars_fragment:mm,normal_pars_vertex:gm,normal_vertex:vm,normalmap_pars_fragment:xm,clearcoat_normal_fragment_begin:_m,clearcoat_normal_fragment_maps:ym,clearcoat_pars_fragment:Mm,iridescence_pars_fragment:Sm,opaque_fragment:bm,packing:Tm,premultiplied_alpha_fragment:Em,project_vertex:wm,dithering_fragment:Am,dithering_pars_fragment:Cm,roughnessmap_fragment:Rm,roughnessmap_pars_fragment:Pm,shadowmap_pars_fragment:Lm,shadowmap_pars_vertex:Dm,shadowmap_vertex:Im,shadowmask_pars_fragment:Fm,skinbase_vertex:zm,skinning_pars_vertex:Um,skinning_vertex:km,skinnormal_vertex:Nm,specularmap_fragment:Bm,specularmap_pars_fragment:Om,tonemapping_fragment:Gm,tonemapping_pars_fragment:Hm,transmission_fragment:Vm,transmission_pars_fragment:Wm,uv_pars_fragment:Xm,uv_pars_vertex:Ym,uv_vertex:qm,worldpos_vertex:$m,background_vert:Zm,background_frag:Km,backgroundCube_vert:Jm,backgroundCube_frag:jm,cube_vert:Qm,cube_frag:t0,depth_vert:e0,depth_frag:n0,distanceRGBA_vert:i0,distanceRGBA_frag:s0,equirect_vert:r0,equirect_frag:a0,linedashed_vert:o0,linedashed_frag:l0,meshbasic_vert:c0,meshbasic_frag:h0,meshlambert_vert:u0,meshlambert_frag:d0,meshmatcap_vert:f0,meshmatcap_frag:p0,meshnormal_vert:m0,meshnormal_frag:g0,meshphong_vert:v0,meshphong_frag:x0,meshphysical_vert:_0,meshphysical_frag:y0,meshtoon_vert:M0,meshtoon_frag:S0,points_vert:b0,points_frag:T0,shadow_vert:E0,shadow_frag:w0,sprite_vert:A0,sprite_frag:C0},mt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},_n={basic:{uniforms:He([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:He([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:He([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:He([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:He([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:He([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:He([mt.points,mt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:He([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:He([mt.common,mt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:He([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:He([mt.sprite,mt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:He([mt.common,mt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:He([mt.lights,mt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};_n.physical={uniforms:He([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const fr={r:0,b:0,g:0},oi=new Tn,R0=new de;function P0(i,t,e,n,r,s,a){const o=new Pt(0);let l=s===!0?0:1,c,h,u=null,d=0,p=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1;const L=g(y);L===null?f(o,l):L&&L.isColor&&(f(L,1),_=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){const L=g(_);L&&(L.isCubeTexture||L.mapping===zr)?(h===void 0&&(h=new Ot(new Gn(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:ts(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),oi.copy(_.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(R0.makeRotationFromEuler(oi)),h.material.toneMapped=jt.getTransfer(L.colorSpace)!==oe,(u!==L||d!==L.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=L,d=L.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new Ot(new Bn(2,2),new vn({name:"BackgroundMaterial",uniforms:ts(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=jt.getTransfer(L.colorSpace)!==oe,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||d!==L.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=L,d=L.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,_){y.getRGB(fr,oh(i)),n.buffers.color.setClear(fr.r,fr.g,fr.b,_,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(o,l)},render:v,addToRenderList:m,dispose:M}}function L0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,a=!1;function o(x,R,z,I,w){let N=!1;const U=u(I,z,R);s!==U&&(s=U,c(s.object)),N=p(x,I,z,w),N&&g(x,I,z,w),w!==null&&t.update(w,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,_(x,R,z,I),w!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(w).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,R,z){const I=z.wireframe===!0;let w=n[x.id];w===void 0&&(w={},n[x.id]=w);let N=w[R.id];N===void 0&&(N={},w[R.id]=N);let U=N[I];return U===void 0&&(U=d(l()),N[I]=U),U}function d(x){const R=[],z=[],I=[];for(let w=0;w<e;w++)R[w]=0,z[w]=0,I[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:I,object:x,attributes:{},index:null}}function p(x,R,z,I){const w=s.attributes,N=R.attributes;let U=0;const W=z.getAttributes();for(const k in W)if(W[k].location>=0){const Z=w[k];let at=N[k];if(at===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(at=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(at=x.instanceColor)),Z===void 0||Z.attribute!==at||at&&Z.data!==at.data)return!0;U++}return s.attributesNum!==U||s.index!==I}function g(x,R,z,I){const w={},N=R.attributes;let U=0;const W=z.getAttributes();for(const k in W)if(W[k].location>=0){let Z=N[k];Z===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(Z=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(Z=x.instanceColor));const at={};at.attribute=Z,Z&&Z.data&&(at.data=Z.data),w[k]=at,U++}s.attributes=w,s.attributesNum=U,s.index=I}function v(){const x=s.newAttributes;for(let R=0,z=x.length;R<z;R++)x[R]=0}function m(x){f(x,0)}function f(x,R){const z=s.newAttributes,I=s.enabledAttributes,w=s.attributeDivisors;z[x]=1,I[x]===0&&(i.enableVertexAttribArray(x),I[x]=1),w[x]!==R&&(i.vertexAttribDivisor(x,R),w[x]=R)}function M(){const x=s.newAttributes,R=s.enabledAttributes;for(let z=0,I=R.length;z<I;z++)R[z]!==x[z]&&(i.disableVertexAttribArray(z),R[z]=0)}function y(x,R,z,I,w,N,U){U===!0?i.vertexAttribIPointer(x,R,z,w,N):i.vertexAttribPointer(x,R,z,I,w,N)}function _(x,R,z,I){v();const w=I.attributes,N=z.getAttributes(),U=R.defaultAttributeValues;for(const W in N){const k=N[W];if(k.location>=0){let K=w[W];if(K===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(K=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(K=x.instanceColor)),K!==void 0){const Z=K.normalized,at=K.itemSize,ut=t.get(K);if(ut===void 0)continue;const Mt=ut.buffer,Y=ut.type,et=ut.bytesPerElement,ft=Y===i.INT||Y===i.UNSIGNED_INT||K.gpuType===Ro;if(K.isInterleavedBufferAttribute){const it=K.data,dt=it.stride,Dt=K.offset;if(it.isInstancedInterleavedBuffer){for(let Tt=0;Tt<k.locationSize;Tt++)f(k.location+Tt,it.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Tt=0;Tt<k.locationSize;Tt++)m(k.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let Tt=0;Tt<k.locationSize;Tt++)y(k.location+Tt,at/k.locationSize,Y,Z,dt*et,(Dt+at/k.locationSize*Tt)*et,ft)}else{if(K.isInstancedBufferAttribute){for(let it=0;it<k.locationSize;it++)f(k.location+it,K.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let it=0;it<k.locationSize;it++)m(k.location+it);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let it=0;it<k.locationSize;it++)y(k.location+it,at/k.locationSize,Y,Z,at*et,at/k.locationSize*it*et,ft)}}else if(U!==void 0){const Z=U[W];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(k.location,Z);break;case 3:i.vertexAttrib3fv(k.location,Z);break;case 4:i.vertexAttrib4fv(k.location,Z);break;default:i.vertexAttrib1fv(k.location,Z)}}}}M()}function L(){D();for(const x in n){const R=n[x];for(const z in R){const I=R[z];for(const w in I)h(I[w].object),delete I[w];delete R[z]}delete n[x]}}function T(x){if(n[x.id]===void 0)return;const R=n[x.id];for(const z in R){const I=R[z];for(const w in I)h(I[w].object),delete I[w];delete R[z]}delete n[x.id]}function A(x){for(const R in n){const z=n[R];if(z[x.id]===void 0)continue;const I=z[x.id];for(const w in I)h(I[w].object),delete I[w];delete z[x.id]}}function D(){S(),a=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:S,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function D0(i,t,e){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function I0(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==We&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const D=A===zs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==tn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==kn&&!D)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:L,maxSamples:T}}function F0(i){const t=this;let e=null,n=0,r=!1,s=!1;const a=new di,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||r;return r=d,n=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{const M=s?0:n,y=M*4;let _=f.clippingState||null;l.value=_,_=h(g,d,y,p);for(let L=0;L!==y;++L)_[L]=e[L];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=p+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,_=p;y!==v;++y,_+=4)a.copy(u[y]).applyMatrix4(M,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function z0(i){let t=new WeakMap;function e(a,o){return o===Wa?a.mapping=Zi:o===Xa&&(a.mapping=Ki),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Wa||o===Xa)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new sf(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",r),e(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Vi=4,Xl=[.125,.215,.35,.446,.526,.582],gi=20,xa=new Vo,Yl=new Pt;let _a=null,ya=0,Ma=0,Sa=!1;const fi=(1+Math.sqrt(5))/2,Bi=1/fi,ql=[new F(-fi,Bi,0),new F(fi,Bi,0),new F(-Bi,0,fi),new F(Bi,0,fi),new F(0,fi,-Bi),new F(0,fi,Bi),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],U0=new F;class Eo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:a=256,position:o=U0}=s;_a=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_a,ya,Ma),this._renderer.xr.enabled=Sa,t.scissorTest=!1,pr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zi||t.mapping===Ki?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_a=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:we,minFilter:we,generateMipmaps:!1,type:zs,format:We,colorSpace:Qi,depthBuffer:!1},r=$l(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$l(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=k0(s)),this._blurMaterial=N0(s,t,e)}return r}_compileMaterial(t){const e=new Ot(this._lodPlanes[0],t);this._renderer.compile(e,xa)}_sceneToCubeUV(t,e,n,r,s){const l=new je(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Yl),u.toneMapping=Sn,u.autoClear=!1;const g=new Jn({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),v=new Ot(new Gn,g);let m=!1;const f=t.background;f?f.isColor&&(g.color.copy(f),t.background=null,m=!0):(g.color.copy(Yl),m=!0);for(let M=0;M<6;M++){const y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[M],s.y,s.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[M]));const _=this._cubeSize;pr(r,y*_,M>2?_:0,_,_),u.setRenderTarget(r),m&&u.render(v,l),u.render(t,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===Zi||t.mapping===Ki;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zl());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Ot(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;pr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,xa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ql[(r-s-1)%ql.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ot(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*gi-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):gi;m>gi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gi}`);const f=[];let M=0;for(let A=0;A<gi;++A){const D=A/v,S=Math.exp(-D*D/2);f.push(S),A===0?M+=S:A<m&&(M+=2*S)}for(let A=0;A<f.length;A++)f[A]=f[A]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const _=this._sizeLods[r],L=3*_*(r>y-Vi?r-y+Vi:0),T=4*(this._cubeSize-_);pr(e,L,T,3*_,2*_),l.setRenderTarget(e),l.render(u,xa)}}function k0(i){const t=[],e=[],n=[];let r=i;const s=i-Vi+1+Xl.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let l=1/o;a>i-Vi?l=Xl[a-i+Vi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,f=1,M=new Float32Array(v*g*p),y=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let T=0;T<p;T++){const A=T%3*2/3-1,D=T>2?0:-1,S=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];M.set(S,v*g*T),y.set(d,m*g*T);const x=[T,T,T,T,T,T];_.set(x,f*g*T)}const L=new Ye;L.setAttribute("position",new Xe(M,v)),L.setAttribute("uv",new Xe(y,m)),L.setAttribute("faceIndex",new Xe(_,f)),t.push(L),r>Vi&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $l(i,t,e){const n=new ti(i,t,e);return n.texture.mapping=zr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pr(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function N0(i,t,e){const n=new Float32Array(gi),r=new F(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Wo(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Zl(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wo(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Kl(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Wo(){return`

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
	`}function B0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Wa||l===Xa,h=l===Zi||l===Ki;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Eo(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&r(p)?(e===null&&(e=new Eo(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function O0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&ui("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function G0(i,t,e,n){const r={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];const p=s.get(d);p&&(t.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)t.update(d[p],i.ARRAY_BUFFER)}function c(u){const d=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const M=p.array;v=p.version;for(let y=0,_=M.length;y<_;y+=3){const L=M[y+0],T=M[y+1],A=M[y+2];d.push(L,T,T,A,A,L)}}else if(g!==void 0){const M=g.array;v=g.version;for(let y=0,_=M.length/3-1;y<_;y+=3){const L=y+0,T=y+1,A=y+2;d.push(L,T,T,A,A,L)}}else return;const m=new(eh(d)?ah:rh)(d,1);m.version=v;const f=s.get(u);f&&t.remove(f),s.set(u,m)}function h(u){const d=s.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function H0(i,t,e){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,s,d*a),e.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,d*a,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,d,0,v,0,g);let f=0;for(let M=0;M<g;M++)f+=p[M]*v[M];e.update(f,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function V0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function W0(i,t,e){const n=new WeakMap,r=new te;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let x=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var p=x;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let L=o.attributes.position.count*_,T=1;L>t.maxTextureSize&&(T=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const A=new Float32Array(L*T*4*u),D=new nh(A,L,T,u);D.type=kn,D.needsUpdate=!0;const S=_*4;for(let R=0;R<u;R++){const z=f[R],I=M[R],w=y[R],N=L*T*4*R;for(let U=0;U<z.count;U++){const W=U*S;g===!0&&(r.fromBufferAttribute(z,U),A[N+W+0]=r.x,A[N+W+1]=r.y,A[N+W+2]=r.z,A[N+W+3]=0),v===!0&&(r.fromBufferAttribute(I,U),A[N+W+4]=r.x,A[N+W+5]=r.y,A[N+W+6]=r.z,A[N+W+7]=0),m===!0&&(r.fromBufferAttribute(w,U),A[N+W+8]=r.x,A[N+W+9]=r.y,A[N+W+10]=r.z,A[N+W+11]=w.itemSize===4?r.w:1)}}d={count:u,texture:D,size:new nt(L,T)},n.set(o,d),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function X0(i,t,e,n){let r=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const Th=new Be,Jl=new dh(1,1),Eh=new nh,wh=new Bd,Ah=new ch,jl=[],Ql=[],tc=new Float32Array(16),ec=new Float32Array(9),nc=new Float32Array(4);function is(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=jl[r];if(s===void 0&&(s=new Float32Array(r),jl[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function kr(i,t){let e=Ql[t];e===void 0&&(e=new Int32Array(t),Ql[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Y0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function q0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function $0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function Z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function K0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;nc.set(n),i.uniformMatrix2fv(this.addr,!1,nc),Ce(e,n)}}function J0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;ec.set(n),i.uniformMatrix3fv(this.addr,!1,ec),Ce(e,n)}}function j0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;tc.set(n),i.uniformMatrix4fv(this.addr,!1,tc),Ce(e,n)}}function Q0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function ig(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function og(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Jl.compareFunction=th,s=Jl):s=Th,e.setTexture2D(t||s,r)}function lg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||wh,r)}function cg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Ah,r)}function hg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Eh,r)}function ug(i){switch(i){case 5126:return Y0;case 35664:return q0;case 35665:return $0;case 35666:return Z0;case 35674:return K0;case 35675:return J0;case 35676:return j0;case 5124:case 35670:return Q0;case 35667:case 35671:return tg;case 35668:case 35672:return eg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return rg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return hg}}function dg(i,t){i.uniform1fv(this.addr,t)}function fg(i,t){const e=is(t,this.size,2);i.uniform2fv(this.addr,e)}function pg(i,t){const e=is(t,this.size,3);i.uniform3fv(this.addr,e)}function mg(i,t){const e=is(t,this.size,4);i.uniform4fv(this.addr,e)}function gg(i,t){const e=is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function vg(i,t){const e=is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function xg(i,t){const e=is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _g(i,t){i.uniform1iv(this.addr,t)}function yg(i,t){i.uniform2iv(this.addr,t)}function Mg(i,t){i.uniform3iv(this.addr,t)}function Sg(i,t){i.uniform4iv(this.addr,t)}function bg(i,t){i.uniform1uiv(this.addr,t)}function Tg(i,t){i.uniform2uiv(this.addr,t)}function Eg(i,t){i.uniform3uiv(this.addr,t)}function wg(i,t){i.uniform4uiv(this.addr,t)}function Ag(i,t,e){const n=this.cache,r=t.length,s=kr(e,r);Ae(n,s)||(i.uniform1iv(this.addr,s),Ce(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||Th,s[a])}function Cg(i,t,e){const n=this.cache,r=t.length,s=kr(e,r);Ae(n,s)||(i.uniform1iv(this.addr,s),Ce(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||wh,s[a])}function Rg(i,t,e){const n=this.cache,r=t.length,s=kr(e,r);Ae(n,s)||(i.uniform1iv(this.addr,s),Ce(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Ah,s[a])}function Pg(i,t,e){const n=this.cache,r=t.length,s=kr(e,r);Ae(n,s)||(i.uniform1iv(this.addr,s),Ce(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Eh,s[a])}function Lg(i){switch(i){case 5126:return dg;case 35664:return fg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return vg;case 35676:return xg;case 5124:case 35670:return _g;case 35667:case 35671:return yg;case 35668:case 35672:return Mg;case 35669:case 35673:return Sg;case 5125:return bg;case 36294:return Tg;case 36295:return Eg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Pg}}class Dg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ug(e.type)}}class Ig{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lg(e.type)}}class Fg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],n)}}}const ba=/(\w+)(\])?(\[|\.)?/g;function ic(i,t){i.seq.push(t),i.map[t.id]=t}function zg(i,t,e){const n=i.name,r=n.length;for(ba.lastIndex=0;;){const s=ba.exec(n),a=ba.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){ic(e,c===void 0?new Dg(o,i,t):new Ig(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Fg(o),ic(e,u)),e=u}}}class Tr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);zg(s,a,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&n.push(a)}return n}}function sc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Ug=37297;let kg=0;function Ng(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const rc=new Vt;function Bg(i){jt._getMatrix(rc,jt.workingColorSpace,i);const t=`mat3( ${rc.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case Ar:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ac(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+Ng(i.getShaderSource(t),a)}else return r}function Og(i,t){const e=Bg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Gg(i,t){let e;switch(t){case Ju:e="Linear";break;case ju:e="Reinhard";break;case Qu:e="Cineon";break;case Va:e="ACESFilmic";break;case ed:e="AgX";break;case nd:e="Neutral";break;case td:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const mr=new F;function Hg(){jt.getLuminanceCoefficients(mr);const i=mr.x.toFixed(4),t=mr.y.toFixed(4),e=mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function Wg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ys(i){return i!==""}function oc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function wo(i){return i.replace(Yg,$g)}const qg=new Map;function $g(i,t){let e=Xt[t];if(e===void 0){const n=qg.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return wo(e)}const Zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cc(i){return i.replace(Zg,Kg)}function Kg(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function hc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Jg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Oc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Dn&&(t="SHADOWMAP_TYPE_VSM"),t}function jg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Zi:case Ki:t="ENVMAP_TYPE_CUBE";break;case zr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ki:t="ENVMAP_MODE_REFRACTION";break}return t}function tv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Hc:t="ENVMAP_BLENDING_MULTIPLY";break;case Zu:t="ENVMAP_BLENDING_MIX";break;case Ku:t="ENVMAP_BLENDING_ADD";break}return t}function ev(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function nv(i,t,e,n){const r=i.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Jg(e),c=jg(e),h=Qg(e),u=tv(e),d=ev(e),p=Vg(e),g=Wg(s),v=r.createProgram();let m,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ys).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ys).join(`
`),f.length>0&&(f+=`
`)):(m=[hc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),f=[hc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Sn?"#define TONE_MAPPING":"",e.toneMapping!==Sn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Sn?Gg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Og("linearToOutputTexel",e.outputColorSpace),Hg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ys).join(`
`)),a=wo(a),a=oc(a,e),a=lc(a,e),o=wo(o),o=oc(o,e),o=lc(o,e),a=cc(a),o=cc(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===ml?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const y=M+m+a,_=M+f+o,L=sc(r,r.VERTEX_SHADER,y),T=sc(r,r.FRAGMENT_SHADER,_);r.attachShader(v,L),r.attachShader(v,T),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(R){if(i.debug.checkShaderErrors){const z=r.getProgramInfoLog(v).trim(),I=r.getShaderInfoLog(L).trim(),w=r.getShaderInfoLog(T).trim();let N=!0,U=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,L,T);else{const W=ac(r,L,"vertex"),k=ac(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+W+`
`+k)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(I===""||w==="")&&(U=!1);U&&(R.diagnostics={runnable:N,programLog:z,vertexShader:{log:I,prefix:m},fragmentShader:{log:w,prefix:f}})}r.deleteShader(L),r.deleteShader(T),D=new Tr(r,v),S=Xg(r,v)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(v,Ug)),x},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=T,this}let iv=0;class sv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new rv(t),e.set(t,n)),n}}class rv{constructor(t){this.id=iv++,this.code=t,this.usedTimes=0}}function av(i,t,e,n,r,s,a){const o=new ih,l=new sv,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,x,R,z,I){const w=z.fog,N=I.geometry,U=S.isMeshStandardMaterial?z.environment:null,W=(S.isMeshStandardMaterial?e:t).get(S.envMap||U),k=W&&W.mapping===zr?W.image.height:null,K=g[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const Z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,at=Z!==void 0?Z.length:0;let ut=0;N.morphAttributes.position!==void 0&&(ut=1),N.morphAttributes.normal!==void 0&&(ut=2),N.morphAttributes.color!==void 0&&(ut=3);let Mt,Y,et,ft;if(K){const se=_n[K];Mt=se.vertexShader,Y=se.fragmentShader}else Mt=S.vertexShader,Y=S.fragmentShader,l.update(S),et=l.getVertexShaderID(S),ft=l.getFragmentShaderID(S);const it=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Dt=I.isInstancedMesh===!0,Tt=I.isBatchedMesh===!0,Gt=!!S.map,X=!!S.matcap,G=!!W,P=!!S.aoMap,bt=!!S.lightMap,tt=!!S.bumpMap,ht=!!S.normalMap,ot=!!S.displacementMap,It=!!S.emissiveMap,pt=!!S.metalnessMap,C=!!S.roughnessMap,b=S.anisotropy>0,V=S.clearcoat>0,j=S.dispersion>0,st=S.iridescence>0,Q=S.sheen>0,Lt=S.transmission>0,gt=b&&!!S.anisotropyMap,Et=V&&!!S.clearcoatMap,$t=V&&!!S.clearcoatNormalMap,ct=V&&!!S.clearcoatRoughnessMap,At=st&&!!S.iridescenceMap,Ut=st&&!!S.iridescenceThicknessMap,kt=Q&&!!S.sheenColorMap,Ct=Q&&!!S.sheenRoughnessMap,Zt=!!S.specularMap,Wt=!!S.specularColorMap,ce=!!S.specularIntensityMap,B=Lt&&!!S.transmissionMap,vt=Lt&&!!S.thicknessMap,J=!!S.gradientMap,rt=!!S.alphaMap,St=S.alphaTest>0,_t=!!S.alphaHash,Ht=!!S.extensions;let ve=Sn;S.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ve=i.toneMapping);const Ue={shaderID:K,shaderType:S.type,shaderName:S.name,vertexShader:Mt,fragmentShader:Y,defines:S.defines,customVertexShaderID:et,customFragmentShaderID:ft,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Tt,batchingColor:Tt&&I._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&I.instanceColor!==null,instancingMorph:Dt&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Qi,alphaToCoverage:!!S.alphaToCoverage,map:Gt,matcap:X,envMap:G,envMapMode:G&&W.mapping,envMapCubeUVHeight:k,aoMap:P,lightMap:bt,bumpMap:tt,normalMap:ht,displacementMap:d&&ot,emissiveMap:It,normalMapObjectSpace:ht&&S.normalMapType===ad,normalMapTangentSpace:ht&&S.normalMapType===zo,metalnessMap:pt,roughnessMap:C,anisotropy:b,anisotropyMap:gt,clearcoat:V,clearcoatMap:Et,clearcoatNormalMap:$t,clearcoatRoughnessMap:ct,dispersion:j,iridescence:st,iridescenceMap:At,iridescenceThicknessMap:Ut,sheen:Q,sheenColorMap:kt,sheenRoughnessMap:Ct,specularMap:Zt,specularColorMap:Wt,specularIntensityMap:ce,transmission:Lt,transmissionMap:B,thicknessMap:vt,gradientMap:J,opaque:S.transparent===!1&&S.blending===Wi&&S.alphaToCoverage===!1,alphaMap:rt,alphaTest:St,alphaHash:_t,combine:S.combine,mapUv:Gt&&v(S.map.channel),aoMapUv:P&&v(S.aoMap.channel),lightMapUv:bt&&v(S.lightMap.channel),bumpMapUv:tt&&v(S.bumpMap.channel),normalMapUv:ht&&v(S.normalMap.channel),displacementMapUv:ot&&v(S.displacementMap.channel),emissiveMapUv:It&&v(S.emissiveMap.channel),metalnessMapUv:pt&&v(S.metalnessMap.channel),roughnessMapUv:C&&v(S.roughnessMap.channel),anisotropyMapUv:gt&&v(S.anisotropyMap.channel),clearcoatMapUv:Et&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:$t&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&v(S.sheenRoughnessMap.channel),specularMapUv:Zt&&v(S.specularMap.channel),specularColorMapUv:Wt&&v(S.specularColorMap.channel),specularIntensityMapUv:ce&&v(S.specularIntensityMap.channel),transmissionMapUv:B&&v(S.transmissionMap.channel),thicknessMapUv:vt&&v(S.thicknessMap.channel),alphaMapUv:rt&&v(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ht||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Gt||rt),fog:!!w,useFog:S.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:dt,skinning:I.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:ut,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:Gt&&S.map.isVideoTexture===!0&&jt.getTransfer(S.map.colorSpace)===oe,decodeVideoTextureEmissive:It&&S.emissiveMap.isVideoTexture===!0&&jt.getTransfer(S.emissiveMap.colorSpace)===oe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===yn,flipSided:S.side===ze,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ht&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&S.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function f(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)x.push(R),x.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(M(x,S),y(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function M(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function y(S,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){const x=g[S.type];let R;if(x){const z=_n[x];R=Qd.clone(z.uniforms)}else R=S.uniforms;return R}function L(S,x){let R;for(let z=0,I=h.length;z<I;z++){const w=h[z];if(w.cacheKey===x){R=w,++R.usedTimes;break}}return R===void 0&&(R=new nv(i,x,S,s),h.push(R)),R}function T(S){if(--S.usedTimes===0){const x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:L,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:D}}function ov(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function lv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function uc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dc(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(u,d,p,g,v,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),t++,f}function o(u,d,p,g,v,m){const f=a(u,d,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?r.push(f):e.push(f)}function l(u,d,p,g,v,m){const f=a(u,d,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?r.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||lv),n.length>1&&n.sort(d||uc),r.length>1&&r.sort(d||uc)}function h(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function cv(){let i=new WeakMap;function t(n,r){const s=i.get(n);let a;return s===void 0?(a=new dc,i.set(n,[a])):r>=s.length?(a=new dc,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function hv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Pt};break;case"SpotLight":e={position:new F,direction:new F,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function uv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let dv=0;function fv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function pv(i){const t=new hv,e=uv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const r=new F,s=new de,a=new de;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,M=0,y=0,_=0,L=0,T=0,A=0;c.sort(fv);for(let S=0,x=c.length;S<x;S++){const R=c[S],z=R.color,I=R.intensity,w=R.distance,N=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=z.r*I,u+=z.g*I,d+=z.b*I;else if(R.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(R.sh.coefficients[U],I);A++}else if(R.isDirectionalLight){const U=t.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const W=R.shadow,k=e.get(R);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=R.shadow.matrix,M++}n.directional[p]=U,p++}else if(R.isSpotLight){const U=t.get(R);U.position.setFromMatrixPosition(R.matrixWorld),U.color.copy(z).multiplyScalar(I),U.distance=w,U.coneCos=Math.cos(R.angle),U.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),U.decay=R.decay,n.spot[v]=U;const W=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,W.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[v]=W.matrix,R.castShadow){const k=e.get(R);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=N,_++}v++}else if(R.isRectAreaLight){const U=t.get(R);U.color.copy(z).multiplyScalar(I),U.halfWidth.set(R.width*.5,0,0),U.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=U,m++}else if(R.isPointLight){const U=t.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),U.distance=R.distance,U.decay=R.decay,R.castShadow){const W=R.shadow,k=e.get(R);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,k.shadowCameraNear=W.camera.near,k.shadowCameraFar=W.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=U,g++}else if(R.isHemisphereLight){const U=t.get(R);U.skyColor.copy(R.color).multiplyScalar(I),U.groundColor.copy(R.groundColor).multiplyScalar(I),n.hemi[f]=U,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==f||D.numDirectionalShadows!==M||D.numPointShadows!==y||D.numSpotShadows!==_||D.numSpotMaps!==L||D.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+L-T,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,D.directionalLength=p,D.pointLength=g,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=f,D.numDirectionalShadows=M,D.numPointShadows=y,D.numSpotShadows=_,D.numSpotMaps=L,D.numLightProbes=A,n.version=dv++)}function l(c,h){let u=0,d=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){const y=c[f];if(y.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),u++}else if(y.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(y.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function fc(i){const t=new pv(i),e=[],n=[];function r(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function mv(i){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new fc(i),t.set(r,[o])):s>=a.length?(o=new fc(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vv=`uniform sampler2D shadow_pass;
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
}`;function xv(i,t,e){let n=new Bo;const r=new nt,s=new nt,a=new te,o=new Hf({depthPacking:rd}),l=new Vf,c={},h=e.maxTextureSize,u={[Hn]:ze,[ze]:Hn,[yn]:yn},d=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:gv,fragmentShader:vv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ye;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ot(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oc;let f=this.type;this.render=function(T,A,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const S=i.getRenderTarget(),x=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Qn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const I=f!==Dn&&this.type===Dn,w=f===Dn&&this.type!==Dn;for(let N=0,U=T.length;N<U;N++){const W=T[N],k=W.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const K=k.getFrameExtents();if(r.multiply(K),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/K.x),r.x=s.x*K.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/K.y),r.y=s.y*K.y,k.mapSize.y=s.y)),k.map===null||I===!0||w===!0){const at=this.type!==Dn?{minFilter:ee,magFilter:ee}:{};k.map!==null&&k.map.dispose(),k.map=new ti(r.x,r.y,at),k.map.texture.name=W.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const Z=k.getViewportCount();for(let at=0;at<Z;at++){const ut=k.getViewport(at);a.set(s.x*ut.x,s.y*ut.y,s.x*ut.z,s.y*ut.w),z.viewport(a),k.updateMatrices(W,at),n=k.getFrustum(),_(A,D,k.camera,W,this.type)}k.isPointLightShadow!==!0&&this.type===Dn&&M(k,D),k.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,x,R)};function M(T,A){const D=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ti(r.x,r.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,D,d,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,D,p,v,null)}function y(T,A,D,S){let x=null;const R=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)x=R;else if(x=D.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const z=x.uuid,I=A.uuid;let w=c[z];w===void 0&&(w={},c[z]=w);let N=w[I];N===void 0&&(N=x.clone(),w[I]=N,A.addEventListener("dispose",L)),x=N}if(x.visible=A.visible,x.wireframe=A.wireframe,S===Dn?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:u[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,D.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const z=i.properties.get(x);z.light=D}return x}function _(T,A,D,S,x){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===Dn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);const I=t.update(T),w=T.material;if(Array.isArray(w)){const N=I.groups;for(let U=0,W=N.length;U<W;U++){const k=N[U],K=w[k.materialIndex];if(K&&K.visible){const Z=y(T,K,S,x);T.onBeforeShadow(i,T,A,D,I,Z,k),i.renderBufferDirect(D,null,I,Z,T,k),T.onAfterShadow(i,T,A,D,I,Z,k)}}}else if(w.visible){const N=y(T,w,S,x);T.onBeforeShadow(i,T,A,D,I,N,null),i.renderBufferDirect(D,null,I,N,T,null),T.onAfterShadow(i,T,A,D,I,N,null)}}const z=T.children;for(let I=0,w=z.length;I<w;I++)_(z[I],A,D,S,x)}function L(T){T.target.removeEventListener("dispose",L);for(const D in c){const S=c[D],x=T.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const _v={[Ua]:ka,[Na]:Ga,[Ba]:Ha,[$i]:Oa,[ka]:Ua,[Ga]:Na,[Ha]:Ba,[Oa]:$i};function yv(i,t){function e(){let B=!1;const vt=new te;let J=null;const rt=new te(0,0,0,0);return{setMask:function(St){J!==St&&!B&&(i.colorMask(St,St,St,St),J=St)},setLocked:function(St){B=St},setClear:function(St,_t,Ht,ve,Ue){Ue===!0&&(St*=ve,_t*=ve,Ht*=ve),vt.set(St,_t,Ht,ve),rt.equals(vt)===!1&&(i.clearColor(St,_t,Ht,ve),rt.copy(vt))},reset:function(){B=!1,J=null,rt.set(-1,0,0,0)}}}function n(){let B=!1,vt=!1,J=null,rt=null,St=null;return{setReversed:function(_t){if(vt!==_t){const Ht=t.get("EXT_clip_control");vt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);const ve=St;St=null,this.setClear(ve)}vt=_t},getReversed:function(){return vt},setTest:function(_t){_t?it(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(_t){J!==_t&&!B&&(i.depthMask(_t),J=_t)},setFunc:function(_t){if(vt&&(_t=_v[_t]),rt!==_t){switch(_t){case Ua:i.depthFunc(i.NEVER);break;case ka:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case Ba:i.depthFunc(i.EQUAL);break;case Oa:i.depthFunc(i.GEQUAL);break;case Ga:i.depthFunc(i.GREATER);break;case Ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=_t}},setLocked:function(_t){B=_t},setClear:function(_t){St!==_t&&(vt&&(_t=1-_t),i.clearDepth(_t),St=_t)},reset:function(){B=!1,J=null,rt=null,St=null,vt=!1}}}function r(){let B=!1,vt=null,J=null,rt=null,St=null,_t=null,Ht=null,ve=null,Ue=null;return{setTest:function(se){B||(se?it(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(se){vt!==se&&!B&&(i.stencilMask(se),vt=se)},setFunc:function(se,ln,wn){(J!==se||rt!==ln||St!==wn)&&(i.stencilFunc(se,ln,wn),J=se,rt=ln,St=wn)},setOp:function(se,ln,wn){(_t!==se||Ht!==ln||ve!==wn)&&(i.stencilOp(se,ln,wn),_t=se,Ht=ln,ve=wn)},setLocked:function(se){B=se},setClear:function(se){Ue!==se&&(i.clearStencil(se),Ue=se)},reset:function(){B=!1,vt=null,J=null,rt=null,St=null,_t=null,Ht=null,ve=null,Ue=null}}}const s=new e,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,M=null,y=null,_=null,L=null,T=null,A=new Pt(0,0,0),D=0,S=!1,x=null,R=null,z=null,I=null,w=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,W=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=W>=2);let K=null,Z={};const at=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),Mt=new te().fromArray(at),Y=new te().fromArray(ut);function et(B,vt,J,rt){const St=new Uint8Array(4),_t=i.createTexture();i.bindTexture(B,_t),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<J;Ht++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(vt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return _t}const ft={};ft[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc($i),tt(!1),ht(ul),it(i.CULL_FACE),P(Qn);function it(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function dt(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Dt(B,vt){return u[B]!==vt?(i.bindFramebuffer(B,vt),u[B]=vt,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=vt),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function Tt(B,vt){let J=p,rt=!1;if(B){J=d.get(vt),J===void 0&&(J=[],d.set(vt,J));const St=B.textures;if(J.length!==St.length||J[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Ht=St.length;_t<Ht;_t++)J[_t]=i.COLOR_ATTACHMENT0+_t;J.length=St.length,rt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,rt=!0);rt&&i.drawBuffers(J)}function Gt(B){return g!==B?(i.useProgram(B),g=B,!0):!1}const X={[mi]:i.FUNC_ADD,[Du]:i.FUNC_SUBTRACT,[Iu]:i.FUNC_REVERSE_SUBTRACT};X[Fu]=i.MIN,X[zu]=i.MAX;const G={[Uu]:i.ZERO,[ku]:i.ONE,[Nu]:i.SRC_COLOR,[Fa]:i.SRC_ALPHA,[Wu]:i.SRC_ALPHA_SATURATE,[Hu]:i.DST_COLOR,[Ou]:i.DST_ALPHA,[Bu]:i.ONE_MINUS_SRC_COLOR,[za]:i.ONE_MINUS_SRC_ALPHA,[Vu]:i.ONE_MINUS_DST_COLOR,[Gu]:i.ONE_MINUS_DST_ALPHA,[Xu]:i.CONSTANT_COLOR,[Yu]:i.ONE_MINUS_CONSTANT_COLOR,[qu]:i.CONSTANT_ALPHA,[$u]:i.ONE_MINUS_CONSTANT_ALPHA};function P(B,vt,J,rt,St,_t,Ht,ve,Ue,se){if(B===Qn){v===!0&&(dt(i.BLEND),v=!1);return}if(v===!1&&(it(i.BLEND),v=!0),B!==Lu){if(B!==m||se!==S){if((f!==mi||_!==mi)&&(i.blendEquation(i.FUNC_ADD),f=mi,_=mi),se)switch(B){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wr:i.blendFunc(i.ONE,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,y=null,L=null,T=null,A.set(0,0,0),D=0,m=B,S=se}return}St=St||vt,_t=_t||J,Ht=Ht||rt,(vt!==f||St!==_)&&(i.blendEquationSeparate(X[vt],X[St]),f=vt,_=St),(J!==M||rt!==y||_t!==L||Ht!==T)&&(i.blendFuncSeparate(G[J],G[rt],G[_t],G[Ht]),M=J,y=rt,L=_t,T=Ht),(ve.equals(A)===!1||Ue!==D)&&(i.blendColor(ve.r,ve.g,ve.b,Ue),A.copy(ve),D=Ue),m=B,S=!1}function bt(B,vt){B.side===yn?dt(i.CULL_FACE):it(i.CULL_FACE);let J=B.side===ze;vt&&(J=!J),tt(J),B.blending===Wi&&B.transparent===!1?P(Qn):P(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),s.setMask(B.colorWrite);const rt=B.stencilWrite;o.setTest(rt),rt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),It(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(B){x!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),x=B)}function ht(B){B!==Ru?(it(i.CULL_FACE),B!==R&&(B===ul?i.cullFace(i.BACK):B===Pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),R=B}function ot(B){B!==z&&(U&&i.lineWidth(B),z=B)}function It(B,vt,J){B?(it(i.POLYGON_OFFSET_FILL),(I!==vt||w!==J)&&(i.polygonOffset(vt,J),I=vt,w=J)):dt(i.POLYGON_OFFSET_FILL)}function pt(B){B?it(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function C(B){B===void 0&&(B=i.TEXTURE0+N-1),K!==B&&(i.activeTexture(B),K=B)}function b(B,vt,J){J===void 0&&(K===null?J=i.TEXTURE0+N-1:J=K);let rt=Z[J];rt===void 0&&(rt={type:void 0,texture:void 0},Z[J]=rt),(rt.type!==B||rt.texture!==vt)&&(K!==J&&(i.activeTexture(J),K=J),i.bindTexture(B,vt||ft[B]),rt.type=B,rt.texture=vt)}function V(){const B=Z[K];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function j(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Lt(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function gt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $t(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ct(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function At(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ut(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function kt(B){Mt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Mt.copy(B))}function Ct(B){Y.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Y.copy(B))}function Zt(B,vt){let J=c.get(vt);J===void 0&&(J=new WeakMap,c.set(vt,J));let rt=J.get(B);rt===void 0&&(rt=i.getUniformBlockIndex(vt,B.name),J.set(B,rt))}function Wt(B,vt){const rt=c.get(vt).get(B);l.get(vt)!==rt&&(i.uniformBlockBinding(vt,rt,B.__bindingPointIndex),l.set(vt,rt))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,Z={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,M=null,y=null,_=null,L=null,T=null,A=new Pt(0,0,0),D=0,S=!1,x=null,R=null,z=null,I=null,w=null,Mt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:it,disable:dt,bindFramebuffer:Dt,drawBuffers:Tt,useProgram:Gt,setBlending:P,setMaterial:bt,setFlipSided:tt,setCullFace:ht,setLineWidth:ot,setPolygonOffset:It,setScissorTest:pt,activeTexture:C,bindTexture:b,unbindTexture:V,compressedTexImage2D:j,compressedTexImage3D:st,texImage2D:At,texImage3D:Ut,updateUBOMapping:Zt,uniformBlockBinding:Wt,texStorage2D:$t,texStorage3D:ct,texSubImage2D:Q,texSubImage3D:Lt,compressedTexSubImage2D:gt,compressedTexSubImage3D:Et,scissor:kt,viewport:Ct,reset:ce}}function Mv(i,t,e,n,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return p?new OffscreenCanvas(C,b):Rr("canvas")}function v(C,b,V){let j=1;const st=pt(C);if((st.width>V||st.height>V)&&(j=V/Math.max(st.width,st.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Q=Math.floor(j*st.width),Lt=Math.floor(j*st.height);u===void 0&&(u=g(Q,Lt));const gt=b?g(Q,Lt):u;return gt.width=Q,gt.height=Lt,gt.getContext("2d").drawImage(C,0,0,Q,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+Q+"x"+Lt+")."),gt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function m(C){return C.generateMipmaps}function f(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,b,V,j,st=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Q=b;if(b===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),b===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),b===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),b===i.RGBA){const Lt=st?Ar:jt.getTransfer(j);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=Lt===oe?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(C,b){let V;return C?b===null||b===xi||b===Ji?V=i.DEPTH24_STENCIL8:b===kn?V=i.DEPTH32F_STENCIL8:b===Rs&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===xi||b===Ji?V=i.DEPTH_COMPONENT24:b===kn?V=i.DEPTH_COMPONENT32F:b===Rs&&(V=i.DEPTH_COMPONENT16),V}function L(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==ee&&C.minFilter!==we?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function T(C){const b=C.target;b.removeEventListener("dispose",T),D(b),b.isVideoTexture&&h.delete(b)}function A(C){const b=C.target;b.removeEventListener("dispose",A),x(b)}function D(C){const b=n.get(C);if(b.__webglInit===void 0)return;const V=C.source,j=d.get(V);if(j){const st=j[b.__cacheKey];st.usedTimes--,st.usedTimes===0&&S(C),Object.keys(j).length===0&&d.delete(V)}n.remove(C)}function S(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const V=C.source,j=d.get(V);delete j[b.__cacheKey],a.memory.textures--}function x(C){const b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let st=0;st<b.__webglFramebuffer[j].length;st++)i.deleteFramebuffer(b.__webglFramebuffer[j][st]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=C.textures;for(let j=0,st=V.length;j<st;j++){const Q=n.get(V[j]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(V[j])}n.remove(C)}let R=0;function z(){R=0}function I(){const C=R;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),R+=1,C}function w(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function N(C,b){const V=n.get(C);if(C.isVideoTexture&&ot(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){const j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,C,b);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function U(C,b){const V=n.get(C);if(C.version>0&&V.__version!==C.version){Y(V,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function W(C,b){const V=n.get(C);if(C.version>0&&V.__version!==C.version){Y(V,C,b);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function k(C,b){const V=n.get(C);if(C.version>0&&V.__version!==C.version){et(V,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}const K={[Fe]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[Ya]:i.MIRRORED_REPEAT},Z={[ee]:i.NEAREST,[id]:i.NEAREST_MIPMAP_NEAREST,[Vs]:i.NEAREST_MIPMAP_LINEAR,[we]:i.LINEAR,[Wr]:i.LINEAR_MIPMAP_NEAREST,[gn]:i.LINEAR_MIPMAP_LINEAR},at={[od]:i.NEVER,[fd]:i.ALWAYS,[ld]:i.LESS,[th]:i.LEQUAL,[cd]:i.EQUAL,[dd]:i.GEQUAL,[hd]:i.GREATER,[ud]:i.NOTEQUAL};function ut(C,b){if(b.type===kn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===we||b.magFilter===Wr||b.magFilter===Vs||b.magFilter===gn||b.minFilter===we||b.minFilter===Wr||b.minFilter===Vs||b.minFilter===gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,K[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,K[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,K[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Z[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Z[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,at[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ee||b.minFilter!==Vs&&b.minFilter!==gn||b.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Mt(C,b){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",T));const j=b.source;let st=d.get(j);st===void 0&&(st={},d.set(j,st));const Q=w(b);if(Q!==C.__cacheKey){st[Q]===void 0&&(st[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),st[Q].usedTimes++;const Lt=st[C.__cacheKey];Lt!==void 0&&(st[C.__cacheKey].usedTimes--,Lt.usedTimes===0&&S(b)),C.__cacheKey=Q,C.__webglTexture=st[Q].texture}return V}function Y(C,b,V){let j=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=i.TEXTURE_3D);const st=Mt(C,b),Q=b.source;e.bindTexture(j,C.__webglTexture,i.TEXTURE0+V);const Lt=n.get(Q);if(Q.version!==Lt.__version||st===!0){e.activeTexture(i.TEXTURE0+V);const gt=jt.getPrimaries(jt.workingColorSpace),Et=b.colorSpace===an?null:jt.getPrimaries(b.colorSpace),$t=b.colorSpace===an||gt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let ct=v(b.image,!1,r.maxTextureSize);ct=It(b,ct);const At=s.convert(b.format,b.colorSpace),Ut=s.convert(b.type);let kt=y(b.internalFormat,At,Ut,b.colorSpace,b.isVideoTexture);ut(j,b);let Ct;const Zt=b.mipmaps,Wt=b.isVideoTexture!==!0,ce=Lt.__version===void 0||st===!0,B=Q.dataReady,vt=L(b,ct);if(b.isDepthTexture)kt=_(b.format===ji,b.type),ce&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,kt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,kt,ct.width,ct.height,0,At,Ut,null));else if(b.isDataTexture)if(Zt.length>0){Wt&&ce&&e.texStorage2D(i.TEXTURE_2D,vt,kt,Zt[0].width,Zt[0].height);for(let J=0,rt=Zt.length;J<rt;J++)Ct=Zt[J],Wt?B&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Ct.width,Ct.height,At,Ut,Ct.data):e.texImage2D(i.TEXTURE_2D,J,kt,Ct.width,Ct.height,0,At,Ut,Ct.data);b.generateMipmaps=!1}else Wt?(ce&&e.texStorage2D(i.TEXTURE_2D,vt,kt,ct.width,ct.height),B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,At,Ut,ct.data)):e.texImage2D(i.TEXTURE_2D,0,kt,ct.width,ct.height,0,At,Ut,ct.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Wt&&ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,kt,Zt[0].width,Zt[0].height,ct.depth);for(let J=0,rt=Zt.length;J<rt;J++)if(Ct=Zt[J],b.format!==We)if(At!==null)if(Wt){if(B)if(b.layerUpdates.size>0){const St=Wl(Ct.width,Ct.height,b.format,b.type);for(const _t of b.layerUpdates){const Ht=Ct.data.subarray(_t*St/Ct.data.BYTES_PER_ELEMENT,(_t+1)*St/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,_t,Ct.width,Ct.height,1,At,Ht)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Ct.width,Ct.height,ct.depth,At,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,kt,Ct.width,Ct.height,ct.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?B&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Ct.width,Ct.height,ct.depth,At,Ut,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,kt,Ct.width,Ct.height,ct.depth,0,At,Ut,Ct.data)}else{Wt&&ce&&e.texStorage2D(i.TEXTURE_2D,vt,kt,Zt[0].width,Zt[0].height);for(let J=0,rt=Zt.length;J<rt;J++)Ct=Zt[J],b.format!==We?At!==null?Wt?B&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Ct.width,Ct.height,At,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,J,kt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?B&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Ct.width,Ct.height,At,Ut,Ct.data):e.texImage2D(i.TEXTURE_2D,J,kt,Ct.width,Ct.height,0,At,Ut,Ct.data)}else if(b.isDataArrayTexture)if(Wt){if(ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,kt,ct.width,ct.height,ct.depth),B)if(b.layerUpdates.size>0){const J=Wl(ct.width,ct.height,b.format,b.type);for(const rt of b.layerUpdates){const St=ct.data.subarray(rt*J/ct.data.BYTES_PER_ELEMENT,(rt+1)*J/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,ct.width,ct.height,1,At,Ut,St)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,At,Ut,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,ct.width,ct.height,ct.depth,0,At,Ut,ct.data);else if(b.isData3DTexture)Wt?(ce&&e.texStorage3D(i.TEXTURE_3D,vt,kt,ct.width,ct.height,ct.depth),B&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,At,Ut,ct.data)):e.texImage3D(i.TEXTURE_3D,0,kt,ct.width,ct.height,ct.depth,0,At,Ut,ct.data);else if(b.isFramebufferTexture){if(ce)if(Wt)e.texStorage2D(i.TEXTURE_2D,vt,kt,ct.width,ct.height);else{let J=ct.width,rt=ct.height;for(let St=0;St<vt;St++)e.texImage2D(i.TEXTURE_2D,St,kt,J,rt,0,At,Ut,null),J>>=1,rt>>=1}}else if(Zt.length>0){if(Wt&&ce){const J=pt(Zt[0]);e.texStorage2D(i.TEXTURE_2D,vt,kt,J.width,J.height)}for(let J=0,rt=Zt.length;J<rt;J++)Ct=Zt[J],Wt?B&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,At,Ut,Ct):e.texImage2D(i.TEXTURE_2D,J,kt,At,Ut,Ct);b.generateMipmaps=!1}else if(Wt){if(ce){const J=pt(ct);e.texStorage2D(i.TEXTURE_2D,vt,kt,J.width,J.height)}B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,Ut,ct)}else e.texImage2D(i.TEXTURE_2D,0,kt,At,Ut,ct);m(b)&&f(j),Lt.__version=Q.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function et(C,b,V){if(b.image.length!==6)return;const j=Mt(C,b),st=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);const Q=n.get(st);if(st.version!==Q.__version||j===!0){e.activeTexture(i.TEXTURE0+V);const Lt=jt.getPrimaries(jt.workingColorSpace),gt=b.colorSpace===an?null:jt.getPrimaries(b.colorSpace),Et=b.colorSpace===an||Lt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const $t=b.isCompressedTexture||b.image[0].isCompressedTexture,ct=b.image[0]&&b.image[0].isDataTexture,At=[];for(let rt=0;rt<6;rt++)!$t&&!ct?At[rt]=v(b.image[rt],!0,r.maxCubemapSize):At[rt]=ct?b.image[rt].image:b.image[rt],At[rt]=It(b,At[rt]);const Ut=At[0],kt=s.convert(b.format,b.colorSpace),Ct=s.convert(b.type),Zt=y(b.internalFormat,kt,Ct,b.colorSpace),Wt=b.isVideoTexture!==!0,ce=Q.__version===void 0||j===!0,B=st.dataReady;let vt=L(b,Ut);ut(i.TEXTURE_CUBE_MAP,b);let J;if($t){Wt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Zt,Ut.width,Ut.height);for(let rt=0;rt<6;rt++){J=At[rt].mipmaps;for(let St=0;St<J.length;St++){const _t=J[St];b.format!==We?kt!==null?Wt?B&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,0,0,_t.width,_t.height,kt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,Zt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,0,0,_t.width,_t.height,kt,Ct,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,Zt,_t.width,_t.height,0,kt,Ct,_t.data)}}}else{if(J=b.mipmaps,Wt&&ce){J.length>0&&vt++;const rt=pt(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Zt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(ct){Wt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,At[rt].width,At[rt].height,kt,Ct,At[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Zt,At[rt].width,At[rt].height,0,kt,Ct,At[rt].data);for(let St=0;St<J.length;St++){const Ht=J[St].image[rt].image;Wt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,0,0,Ht.width,Ht.height,kt,Ct,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,Zt,Ht.width,Ht.height,0,kt,Ct,Ht.data)}}else{Wt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,kt,Ct,At[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Zt,kt,Ct,At[rt]);for(let St=0;St<J.length;St++){const _t=J[St];Wt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,0,0,kt,Ct,_t.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,Zt,kt,Ct,_t.image[rt])}}}m(b)&&f(i.TEXTURE_CUBE_MAP),Q.__version=st.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ft(C,b,V,j,st,Q){const Lt=s.convert(V.format,V.colorSpace),gt=s.convert(V.type),Et=y(V.internalFormat,Lt,gt,V.colorSpace),$t=n.get(b),ct=n.get(V);if(ct.__renderTarget=b,!$t.__hasExternalTextures){const At=Math.max(1,b.width>>Q),Ut=Math.max(1,b.height>>Q);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,Q,Et,At,Ut,b.depth,0,Lt,gt,null):e.texImage2D(st,Q,Et,At,Ut,0,Lt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ht(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,st,ct.__webglTexture,0,tt(b)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,st,ct.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(C,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const j=b.depthTexture,st=j&&j.isDepthTexture?j.type:null,Q=_(b.stencilBuffer,st),Lt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=tt(b);ht(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,Q,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,C)}else{const j=b.textures;for(let st=0;st<j.length;st++){const Q=j[st],Lt=s.convert(Q.format,Q.colorSpace),gt=s.convert(Q.type),Et=y(Q.internalFormat,Lt,gt,Q.colorSpace),$t=tt(b);V&&ht(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,Et,b.width,b.height):ht(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,Et,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Et,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),N(b.depthTexture,0);const st=j.__webglTexture,Q=tt(b);if(b.depthTexture.format===Xi)ht(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(b.depthTexture.format===ji)ht(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Dt(C){const b=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const j=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){const st=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",st)};j.addEventListener("dispose",st),b.__depthDisposeCallback=st}b.__boundDepthTexture=j}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");dt(b.__webglFramebuffer,C)}else if(V){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=i.createRenderbuffer(),it(b.__webglDepthbuffer[j],C,!1);else{const st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),it(b.__webglDepthbuffer,C,!1);else{const j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(C,b,V){const j=n.get(C);b!==void 0&&ft(j.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Dt(C)}function Gt(C){const b=C.texture,V=n.get(C),j=n.get(b);C.addEventListener("dispose",A);const st=C.textures,Q=C.isWebGLCubeRenderTarget===!0,Lt=st.length>1;if(Lt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=b.version,a.memory.textures++),Q){V.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[gt]=[];for(let Et=0;Et<b.mipmaps.length;Et++)V.__webglFramebuffer[gt][Et]=i.createFramebuffer()}else V.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let gt=0;gt<b.mipmaps.length;gt++)V.__webglFramebuffer[gt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let gt=0,Et=st.length;gt<Et;gt++){const $t=n.get(st[gt]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ht(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let gt=0;gt<st.length;gt++){const Et=st[gt];V.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[gt]);const $t=s.convert(Et.format,Et.colorSpace),ct=s.convert(Et.type),At=y(Et.internalFormat,$t,ct,Et.colorSpace,C.isXRRenderTarget===!0),Ut=tt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,At,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,V.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),it(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),ut(i.TEXTURE_CUBE_MAP,b);for(let gt=0;gt<6;gt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)ft(V.__webglFramebuffer[gt][Et],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Et);else ft(V.__webglFramebuffer[gt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(b)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let gt=0,Et=st.length;gt<Et;gt++){const $t=st[gt],ct=n.get($t);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),ut(i.TEXTURE_2D,$t),ft(V.__webglFramebuffer,C,$t,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,0),m($t)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(gt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,j.__webglTexture),ut(gt,b),b.mipmaps&&b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)ft(V.__webglFramebuffer[Et],C,b,i.COLOR_ATTACHMENT0,gt,Et);else ft(V.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,gt,0);m(b)&&f(gt),e.unbindTexture()}C.depthBuffer&&Dt(C)}function X(C){const b=C.textures;for(let V=0,j=b.length;V<j;V++){const st=b[V];if(m(st)){const Q=M(C),Lt=n.get(st).__webglTexture;e.bindTexture(Q,Lt),f(Q),e.unbindTexture()}}}const G=[],P=[];function bt(C){if(C.samples>0){if(ht(C)===!1){const b=C.textures,V=C.width,j=C.height;let st=i.COLOR_BUFFER_BIT;const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(C),gt=b.length>1;if(gt)for(let Et=0;Et<b.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Et=0;Et<b.length;Et++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Et]);const $t=n.get(b[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$t,0)}i.blitFramebuffer(0,0,V,j,0,0,V,j,st,i.NEAREST),l===!0&&(G.length=0,P.length=0,G.push(i.COLOR_ATTACHMENT0+Et),C.depthBuffer&&C.resolveDepthBuffer===!1&&(G.push(Q),P.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Et=0;Et<b.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Et]);const $t=n.get(b[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,$t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function tt(C){return Math.min(r.maxSamples,C.samples)}function ht(C){const b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ot(C){const b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function It(C,b){const V=C.colorSpace,j=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Qi&&V!==an&&(jt.getTransfer(V)===oe?(j!==We||st!==tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function pt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=z,this.setTexture2D=N,this.setTexture2DArray=U,this.setTexture3D=W,this.setTextureCube=k,this.rebindTextures=Tt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=ht}function Sv(i,t){function e(n,r=an){let s;const a=jt.getTransfer(r);if(n===tn)return i.UNSIGNED_BYTE;if(n===Po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wc)return i.BYTE;if(n===Xc)return i.SHORT;if(n===Rs)return i.UNSIGNED_SHORT;if(n===Ro)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===zs)return i.HALF_FLOAT;if(n===qc)return i.ALPHA;if(n===$c)return i.RGB;if(n===We)return i.RGBA;if(n===Zc)return i.LUMINANCE;if(n===Kc)return i.LUMINANCE_ALPHA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===Jc)return i.RED;if(n===Do)return i.RED_INTEGER;if(n===jc)return i.RG;if(n===Io)return i.RG_INTEGER;if(n===Fo)return i.RGBA_INTEGER;if(n===_r||n===yr||n===Mr||n===Sr)if(a===oe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===_r)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===_r)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===$a||n===Za||n===Ka)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===qa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$a)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Za)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ka)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ja||n===ja||n===Qa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ja||n===ja)return a===oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Qa)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===to)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eo)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===no)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===io)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===so)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ro)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ao)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oo)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lo)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===co)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ho)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uo)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fo)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===po)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===br||n===mo||n===go)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===br)return a===oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===go)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qc||n===vo||n===xo||n===_o)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===br)return s.COMPRESSED_RED_RGTC1_EXT;if(n===vo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_o)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tv=`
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

}`;class Ev{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const r=new Be,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new vn({vertexShader:bv,fragmentShader:Tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ot(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wv extends ns{constructor(t,e){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const v=new Ev,m=e.getContextAttributes();let f=null,M=null;const y=[],_=[],L=new nt;let T=null;const A=new je;A.viewport=new te;const D=new je;D.viewport=new te;const S=[A,D],x=new qf;let R=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let et=y[Y];return et===void 0&&(et=new ha,y[Y]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Y){let et=y[Y];return et===void 0&&(et=new ha,y[Y]=et),et.getGripSpace()},this.getHand=function(Y){let et=y[Y];return et===void 0&&(et=new ha,y[Y]=et),et.getHandSpace()};function I(Y){const et=_.indexOf(Y.inputSource);if(et===-1)return;const ft=y[et];ft!==void 0&&(ft.update(Y.inputSource,Y.frame,c||a),ft.dispatchEvent({type:Y.type,data:Y.inputSource}))}function w(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",w),r.removeEventListener("inputsourceschange",N);for(let Y=0;Y<y.length;Y++){const et=_[Y];et!==null&&(_[Y]=null,y[Y].disconnect(et))}R=null,z=null,v.reset(),t.setRenderTarget(f),p=null,d=null,u=null,r=null,M=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(f=t.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",w),r.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(L),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,it=null,dt=null;m.depth&&(dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=m.stencil?ji:Xi,it=m.stencil?Ji:xi);const Dt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:s};u=new XRWebGLBinding(r,e),d=u.createProjectionLayer(Dt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new ti(d.textureWidth,d.textureHeight,{format:We,type:tn,depthTexture:new dh(d.textureWidth,d.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ft={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,ft),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new ti(p.framebufferWidth,p.framebufferHeight,{format:We,type:tn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Mt.setContext(r),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function N(Y){for(let et=0;et<Y.removed.length;et++){const ft=Y.removed[et],it=_.indexOf(ft);it>=0&&(_[it]=null,y[it].disconnect(ft))}for(let et=0;et<Y.added.length;et++){const ft=Y.added[et];let it=_.indexOf(ft);if(it===-1){for(let Dt=0;Dt<y.length;Dt++)if(Dt>=_.length){_.push(ft),it=Dt;break}else if(_[Dt]===null){_[Dt]=ft,it=Dt;break}if(it===-1)break}const dt=y[it];dt&&dt.connect(ft)}}const U=new F,W=new F;function k(Y,et,ft){U.setFromMatrixPosition(et.matrixWorld),W.setFromMatrixPosition(ft.matrixWorld);const it=U.distanceTo(W),dt=et.projectionMatrix.elements,Dt=ft.projectionMatrix.elements,Tt=dt[14]/(dt[10]-1),Gt=dt[14]/(dt[10]+1),X=(dt[9]+1)/dt[5],G=(dt[9]-1)/dt[5],P=(dt[8]-1)/dt[0],bt=(Dt[8]+1)/Dt[0],tt=Tt*P,ht=Tt*bt,ot=it/(-P+bt),It=ot*-P;if(et.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(It),Y.translateZ(ot),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),dt[10]===-1)Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const pt=Tt+ot,C=Gt+ot,b=tt-It,V=ht+(it-It),j=X*Gt/C*pt,st=G*Gt/C*pt;Y.projectionMatrix.makePerspective(b,V,j,st,pt,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function K(Y,et){et===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(et.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let et=Y.near,ft=Y.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(ft=v.depthFar)),x.near=D.near=A.near=et,x.far=D.far=A.far=ft,(R!==x.near||z!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,z=x.far),A.layers.mask=Y.layers.mask|2,D.layers.mask=Y.layers.mask|4,x.layers.mask=A.layers.mask|D.layers.mask;const it=Y.parent,dt=x.cameras;K(x,it);for(let Dt=0;Dt<dt.length;Dt++)K(dt[Dt],it);dt.length===2?k(x,A,D):x.projectionMatrix.copy(A.projectionMatrix),Z(Y,x,it)};function Z(Y,et,ft){ft===null?Y.matrix.copy(et.matrixWorld):(Y.matrix.copy(ft.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(et.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ps*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let at=null;function ut(Y,et){if(h=et.getViewerPose(c||a),g=et,h!==null){const ft=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let it=!1;ft.length!==x.cameras.length&&(x.cameras.length=0,it=!0);for(let Tt=0;Tt<ft.length;Tt++){const Gt=ft[Tt];let X=null;if(p!==null)X=p.getViewport(Gt);else{const P=u.getViewSubImage(d,Gt);X=P.viewport,Tt===0&&(t.setRenderTargetTextures(M,P.colorTexture,d.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(M))}let G=S[Tt];G===void 0&&(G=new je,G.layers.enable(Tt),G.viewport=new te,S[Tt]=G),G.matrix.fromArray(Gt.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(Gt.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(X.x,X.y,X.width,X.height),Tt===0&&(x.matrix.copy(G.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),it===!0&&x.cameras.push(G)}const dt=r.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){const Tt=u.getDepthInformation(ft[0]);Tt&&Tt.isValid&&Tt.texture&&v.init(t,Tt,r.renderState)}}for(let ft=0;ft<y.length;ft++){const it=_[ft],dt=y[ft];it!==null&&dt!==void 0&&dt.update(it,et,c||a)}at&&at(Y,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const Mt=new bh;Mt.setAnimationLoop(ut),this.setAnimationLoop=function(Y){at=Y},this.dispose=function(){}}}const li=new Tn,Av=new de;function Cv(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,oh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,M,y,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),u(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),v(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,M,y):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ze&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ze&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=t.get(f),y=M.envMap,_=M.envMapRotation;y&&(m.envMap.value=y,li.copy(_),li.x*=-1,li.y*=-1,li.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),m.envMapRotation.value.setFromMatrix4(Av.makeRotationFromEuler(li)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=y*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ze&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Rv(i,t,e,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const _=y.program;n.uniformBlockBinding(M,_)}function c(M,y){let _=r[M.id];_===void 0&&(g(M),_=h(M),r[M.id]=_,M.addEventListener("dispose",m));const L=y.program;n.updateUBOMapping(M,L);const T=t.render.frame;s[M.id]!==T&&(d(M),s[M.id]=T)}function h(M){const y=u();M.__bindingPointIndex=y;const _=i.createBuffer(),L=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,L,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const y=r[M.id],_=M.uniforms,L=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,A=_.length;T<A;T++){const D=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,x=D.length;S<x;S++){const R=D[S];if(p(R,T,S,L)===!0){const z=R.__offset,I=Array.isArray(R.value)?R.value:[R.value];let w=0;for(let N=0;N<I.length;N++){const U=I[N],W=v(U);typeof U=="number"||typeof U=="boolean"?(R.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,z+w,R.__data)):U.isMatrix3?(R.__data[0]=U.elements[0],R.__data[1]=U.elements[1],R.__data[2]=U.elements[2],R.__data[3]=0,R.__data[4]=U.elements[3],R.__data[5]=U.elements[4],R.__data[6]=U.elements[5],R.__data[7]=0,R.__data[8]=U.elements[6],R.__data[9]=U.elements[7],R.__data[10]=U.elements[8],R.__data[11]=0):(U.toArray(R.__data,w),w+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,y,_,L){const T=M.value,A=y+"_"+_;if(L[A]===void 0)return typeof T=="number"||typeof T=="boolean"?L[A]=T:L[A]=T.clone(),!0;{const D=L[A];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return L[A]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function g(M){const y=M.uniforms;let _=0;const L=16;for(let A=0,D=y.length;A<D;A++){const S=Array.isArray(y[A])?y[A]:[y[A]];for(let x=0,R=S.length;x<R;x++){const z=S[x],I=Array.isArray(z.value)?z.value:[z.value];for(let w=0,N=I.length;w<N;w++){const U=I[w],W=v(U),k=_%L,K=k%W.boundary,Z=k+K;_+=K,Z!==0&&L-Z<W.storage&&(_+=L-Z),z.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=W.storage}}}const T=_%L;return T>0&&(_+=L-T),M.__size=_,M.__cache={},this}function v(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){const y=M.target;y.removeEventListener("dispose",m);const _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function f(){for(const M in r)i.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:l,update:c,dispose:f}}class Pv{constructor(t={}){const{canvas:e=Pd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=he,this.toneMapping=Sn,this.toneMappingExposure=1;const _=this;let L=!1,T=0,A=0,D=null,S=-1,x=null;const R=new te,z=new te;let I=null;const w=new Pt(0);let N=0,U=e.width,W=e.height,k=1,K=null,Z=null;const at=new te(0,0,U,W),ut=new te(0,0,U,W);let Mt=!1;const Y=new Bo;let et=!1,ft=!1;this.transmissionResolutionScale=1;const it=new de,dt=new de,Dt=new F,Tt=new te,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let X=!1;function G(){return D===null?k:1}let P=n;function bt(E,O){return e.getContext(E,O)}try{const E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Co}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",_t,!1),P===null){const O="webgl2";if(P=bt(O,E),P===null)throw bt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let tt,ht,ot,It,pt,C,b,V,j,st,Q,Lt,gt,Et,$t,ct,At,Ut,kt,Ct,Zt,Wt,ce,B;function vt(){tt=new O0(P),tt.init(),Wt=new Sv(P,tt),ht=new I0(P,tt,t,Wt),ot=new yv(P,tt),ht.reverseDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),It=new V0(P),pt=new ov,C=new Mv(P,tt,ot,pt,ht,Wt,It),b=new z0(_),V=new B0(_),j=new Zf(P),ce=new L0(P,j),st=new G0(P,j,It,ce),Q=new X0(P,st,j,It),kt=new W0(P,ht,C),ct=new F0(pt),Lt=new av(_,b,V,tt,ht,ce,ct),gt=new Cv(_,pt),Et=new cv,$t=new mv(tt),Ut=new P0(_,b,V,ot,Q,p,l),At=new xv(_,Q,ht),B=new Rv(P,It,ht,ot),Ct=new D0(P,tt,It),Zt=new H0(P,tt,It),It.programs=Lt.programs,_.capabilities=ht,_.extensions=tt,_.properties=pt,_.renderLists=Et,_.shadowMap=At,_.state=ot,_.info=It}vt();const J=new wv(_,P);this.xr=J,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=tt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=tt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(E){E!==void 0&&(k=E,this.setSize(U,W,!1))},this.getSize=function(E){return E.set(U,W)},this.setSize=function(E,O,q=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=E,W=O,e.width=Math.floor(E*k),e.height=Math.floor(O*k),q===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(U*k,W*k).floor()},this.setDrawingBufferSize=function(E,O,q){U=E,W=O,k=q,e.width=Math.floor(E*q),e.height=Math.floor(O*q),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(at)},this.setViewport=function(E,O,q,$){E.isVector4?at.set(E.x,E.y,E.z,E.w):at.set(E,O,q,$),ot.viewport(R.copy(at).multiplyScalar(k).round())},this.getScissor=function(E){return E.copy(ut)},this.setScissor=function(E,O,q,$){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,O,q,$),ot.scissor(z.copy(ut).multiplyScalar(k).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(E){ot.setScissorTest(Mt=E)},this.setOpaqueSort=function(E){K=E},this.setTransparentSort=function(E){Z=E},this.getClearColor=function(E){return E.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,q=!0){let $=0;if(E){let H=!1;if(D!==null){const lt=D.texture.format;H=lt===Fo||lt===Io||lt===Do}if(H){const lt=D.texture.type,xt=lt===tn||lt===xi||lt===Rs||lt===Ji||lt===Po||lt===Lo,wt=Ut.getClearColor(),Rt=Ut.getClearAlpha(),Nt=wt.r,Bt=wt.g,Ft=wt.b;xt?(g[0]=Nt,g[1]=Bt,g[2]=Ft,g[3]=Rt,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=Nt,v[1]=Bt,v[2]=Ft,v[3]=Rt,P.clearBufferiv(P.COLOR,0,v))}else $|=P.COLOR_BUFFER_BIT}O&&($|=P.DEPTH_BUFFER_BIT),q&&($|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Ut.dispose(),Et.dispose(),$t.dispose(),pt.dispose(),b.dispose(),V.dispose(),Q.dispose(),ce.dispose(),B.dispose(),Lt.dispose(),J.dispose(),J.removeEventListener("sessionstart",qo),J.removeEventListener("sessionend",$o),ei.stop()};function rt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const E=It.autoReset,O=At.enabled,q=At.autoUpdate,$=At.needsUpdate,H=At.type;vt(),It.autoReset=E,At.enabled=O,At.autoUpdate=q,At.needsUpdate=$,At.type=H}function _t(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ht(E){const O=E.target;O.removeEventListener("dispose",Ht),ve(O)}function ve(E){Ue(E),pt.remove(E)}function Ue(E){const O=pt.get(E).programs;O!==void 0&&(O.forEach(function(q){Lt.releaseProgram(q)}),E.isShaderMaterial&&Lt.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,q,$,H,lt){O===null&&(O=Gt);const xt=H.isMesh&&H.matrixWorld.determinant()<0,wt=Uh(E,O,q,$,H);ot.setMaterial($,xt);let Rt=q.index,Nt=1;if($.wireframe===!0){if(Rt=st.getWireframeAttribute(q),Rt===void 0)return;Nt=2}const Bt=q.drawRange,Ft=q.attributes.position;let Kt=Bt.start*Nt,ne=(Bt.start+Bt.count)*Nt;lt!==null&&(Kt=Math.max(Kt,lt.start*Nt),ne=Math.min(ne,(lt.start+lt.count)*Nt)),Rt!==null?(Kt=Math.max(Kt,0),ne=Math.min(ne,Rt.count)):Ft!=null&&(Kt=Math.max(Kt,0),ne=Math.min(ne,Ft.count));const Me=ne-Kt;if(Me<0||Me===1/0)return;ce.setup(H,$,wt,q,Rt);let xe,Jt=Ct;if(Rt!==null&&(xe=j.get(Rt),Jt=Zt,Jt.setIndex(xe)),H.isMesh)$.wireframe===!0?(ot.setLineWidth($.wireframeLinewidth*G()),Jt.setMode(P.LINES)):Jt.setMode(P.TRIANGLES);else if(H.isLine){let zt=$.linewidth;zt===void 0&&(zt=1),ot.setLineWidth(zt*G()),H.isLineSegments?Jt.setMode(P.LINES):H.isLineLoop?Jt.setMode(P.LINE_LOOP):Jt.setMode(P.LINE_STRIP)}else H.isPoints?Jt.setMode(P.POINTS):H.isSprite&&Jt.setMode(P.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ui("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Jt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))Jt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const zt=H._multiDrawStarts,De=H._multiDrawCounts,ie=H._multiDrawCount,cn=Rt?j.get(Rt).bytesPerElement:1,Mi=pt.get($).currentProgram.getUniforms();for(let $e=0;$e<ie;$e++)Mi.setValue(P,"_gl_DrawID",$e),Jt.render(zt[$e]/cn,De[$e])}else if(H.isInstancedMesh)Jt.renderInstances(Kt,Me,H.count);else if(q.isInstancedBufferGeometry){const zt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,De=Math.min(q.instanceCount,zt);Jt.renderInstances(Kt,Me,De)}else Jt.render(Kt,Me)};function se(E,O,q){E.transparent===!0&&E.side===yn&&E.forceSinglePass===!1?(E.side=ze,E.needsUpdate=!0,Bs(E,O,q),E.side=Hn,E.needsUpdate=!0,Bs(E,O,q),E.side=yn):Bs(E,O,q)}this.compile=function(E,O,q=null){q===null&&(q=E),f=$t.get(q),f.init(O),y.push(f),q.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),E!==q&&E.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),f.setupLights();const $=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const lt=H.material;if(lt)if(Array.isArray(lt))for(let xt=0;xt<lt.length;xt++){const wt=lt[xt];se(wt,q,H),$.add(wt)}else se(lt,q,H),$.add(lt)}),f=y.pop(),$},this.compileAsync=function(E,O,q=null){const $=this.compile(E,O,q);return new Promise(H=>{function lt(){if($.forEach(function(xt){pt.get(xt).currentProgram.isReady()&&$.delete(xt)}),$.size===0){H(E);return}setTimeout(lt,10)}tt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let ln=null;function wn(E){ln&&ln(E)}function qo(){ei.stop()}function $o(){ei.start()}const ei=new bh;ei.setAnimationLoop(wn),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(E){ln=E,J.setAnimationLoop(E),E===null?ei.stop():ei.start()},J.addEventListener("sessionstart",qo),J.addEventListener("sessionend",$o),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(O),O=J.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,O,D),f=$t.get(E,y.length),f.init(O),y.push(f),dt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Y.setFromProjectionMatrix(dt),ft=this.localClippingEnabled,et=ct.init(this.clippingPlanes,ft),m=Et.get(E,M.length),m.init(),M.push(m),J.enabled===!0&&J.isPresenting===!0){const lt=_.xr.getDepthSensingMesh();lt!==null&&Nr(lt,O,-1/0,_.sortObjects)}Nr(E,O,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(K,Z),X=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,X&&Ut.addToRenderList(m,E),this.info.render.frame++,et===!0&&ct.beginShadows();const q=f.state.shadowsArray;At.render(q,E,O),et===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,H=m.transmissive;if(f.setupLights(),O.isArrayCamera){const lt=O.cameras;if(H.length>0)for(let xt=0,wt=lt.length;xt<wt;xt++){const Rt=lt[xt];Ko($,H,E,Rt)}X&&Ut.render(E);for(let xt=0,wt=lt.length;xt<wt;xt++){const Rt=lt[xt];Zo(m,E,Rt,Rt.viewport)}}else H.length>0&&Ko($,H,E,O),X&&Ut.render(E),Zo(m,E,O);D!==null&&A===0&&(C.updateMultisampleRenderTarget(D),C.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(_,E,O),ce.resetDefaultState(),S=-1,x=null,y.pop(),y.length>0?(f=y[y.length-1],et===!0&&ct.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Nr(E,O,q,$){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){$&&Tt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(dt);const xt=Q.update(E),wt=E.material;wt.visible&&m.push(E,xt,wt,q,Tt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Y.intersectsObject(E))){const xt=Q.update(E),wt=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Tt.copy(E.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Tt.copy(xt.boundingSphere.center)),Tt.applyMatrix4(E.matrixWorld).applyMatrix4(dt)),Array.isArray(wt)){const Rt=xt.groups;for(let Nt=0,Bt=Rt.length;Nt<Bt;Nt++){const Ft=Rt[Nt],Kt=wt[Ft.materialIndex];Kt&&Kt.visible&&m.push(E,xt,Kt,q,Tt.z,Ft)}}else wt.visible&&m.push(E,xt,wt,q,Tt.z,null)}}const lt=E.children;for(let xt=0,wt=lt.length;xt<wt;xt++)Nr(lt[xt],O,q,$)}function Zo(E,O,q,$){const H=E.opaque,lt=E.transmissive,xt=E.transparent;f.setupLightsView(q),et===!0&&ct.setGlobalState(_.clippingPlanes,q),$&&ot.viewport(R.copy($)),H.length>0&&Ns(H,O,q),lt.length>0&&Ns(lt,O,q),xt.length>0&&Ns(xt,O,q),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Ko(E,O,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[$.id]===void 0&&(f.state.transmissionRenderTarget[$.id]=new ti(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?zs:tn,minFilter:gn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const lt=f.state.transmissionRenderTarget[$.id],xt=$.viewport||R;lt.setSize(xt.z*_.transmissionResolutionScale,xt.w*_.transmissionResolutionScale);const wt=_.getRenderTarget();_.setRenderTarget(lt),_.getClearColor(w),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),X&&Ut.render(q);const Rt=_.toneMapping;_.toneMapping=Sn;const Nt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),f.setupLightsView($),et===!0&&ct.setGlobalState(_.clippingPlanes,$),Ns(E,q,$),C.updateMultisampleRenderTarget(lt),C.updateRenderTargetMipmap(lt),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Ft=0,Kt=O.length;Ft<Kt;Ft++){const ne=O[Ft],Me=ne.object,xe=ne.geometry,Jt=ne.material,zt=ne.group;if(Jt.side===yn&&Me.layers.test($.layers)){const De=Jt.side;Jt.side=ze,Jt.needsUpdate=!0,Jo(Me,q,$,xe,Jt,zt),Jt.side=De,Jt.needsUpdate=!0,Bt=!0}}Bt===!0&&(C.updateMultisampleRenderTarget(lt),C.updateRenderTargetMipmap(lt))}_.setRenderTarget(wt),_.setClearColor(w,N),Nt!==void 0&&($.viewport=Nt),_.toneMapping=Rt}function Ns(E,O,q){const $=O.isScene===!0?O.overrideMaterial:null;for(let H=0,lt=E.length;H<lt;H++){const xt=E[H],wt=xt.object,Rt=xt.geometry,Nt=$===null?xt.material:$,Bt=xt.group;wt.layers.test(q.layers)&&Jo(wt,O,q,Rt,Nt,Bt)}}function Jo(E,O,q,$,H,lt){E.onBeforeRender(_,O,q,$,H,lt),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(_,O,q,$,E,lt),H.transparent===!0&&H.side===yn&&H.forceSinglePass===!1?(H.side=ze,H.needsUpdate=!0,_.renderBufferDirect(q,O,$,H,E,lt),H.side=Hn,H.needsUpdate=!0,_.renderBufferDirect(q,O,$,H,E,lt),H.side=yn):_.renderBufferDirect(q,O,$,H,E,lt),E.onAfterRender(_,O,q,$,H,lt)}function Bs(E,O,q){O.isScene!==!0&&(O=Gt);const $=pt.get(E),H=f.state.lights,lt=f.state.shadowsArray,xt=H.state.version,wt=Lt.getParameters(E,H.state,lt,O,q),Rt=Lt.getProgramCacheKey(wt);let Nt=$.programs;$.environment=E.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(E.isMeshStandardMaterial?V:b).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Nt===void 0&&(E.addEventListener("dispose",Ht),Nt=new Map,$.programs=Nt);let Bt=Nt.get(Rt);if(Bt!==void 0){if($.currentProgram===Bt&&$.lightsStateVersion===xt)return Qo(E,wt),Bt}else wt.uniforms=Lt.getUniforms(E),E.onBeforeCompile(wt,_),Bt=Lt.acquireProgram(wt,Rt),Nt.set(Rt,Bt),$.uniforms=wt.uniforms;const Ft=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ft.clippingPlanes=ct.uniform),Qo(E,wt),$.needsLights=Nh(E),$.lightsStateVersion=xt,$.needsLights&&(Ft.ambientLightColor.value=H.state.ambient,Ft.lightProbe.value=H.state.probe,Ft.directionalLights.value=H.state.directional,Ft.directionalLightShadows.value=H.state.directionalShadow,Ft.spotLights.value=H.state.spot,Ft.spotLightShadows.value=H.state.spotShadow,Ft.rectAreaLights.value=H.state.rectArea,Ft.ltc_1.value=H.state.rectAreaLTC1,Ft.ltc_2.value=H.state.rectAreaLTC2,Ft.pointLights.value=H.state.point,Ft.pointLightShadows.value=H.state.pointShadow,Ft.hemisphereLights.value=H.state.hemi,Ft.directionalShadowMap.value=H.state.directionalShadowMap,Ft.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ft.spotShadowMap.value=H.state.spotShadowMap,Ft.spotLightMatrix.value=H.state.spotLightMatrix,Ft.spotLightMap.value=H.state.spotLightMap,Ft.pointShadowMap.value=H.state.pointShadowMap,Ft.pointShadowMatrix.value=H.state.pointShadowMatrix),$.currentProgram=Bt,$.uniformsList=null,Bt}function jo(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=Tr.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Qo(E,O){const q=pt.get(E);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Uh(E,O,q,$,H){O.isScene!==!0&&(O=Gt),C.resetTextureUnits();const lt=O.fog,xt=$.isMeshStandardMaterial?O.environment:null,wt=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Qi,Rt=($.isMeshStandardMaterial?V:b).get($.envMap||xt),Nt=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Bt=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ft=!!q.morphAttributes.position,Kt=!!q.morphAttributes.normal,ne=!!q.morphAttributes.color;let Me=Sn;$.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Me=_.toneMapping);const xe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Jt=xe!==void 0?xe.length:0,zt=pt.get($),De=f.state.lights;if(et===!0&&(ft===!0||E!==x)){const Oe=E===x&&$.id===S;ct.setState($,E,Oe)}let ie=!1;$.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==De.state.version||zt.outputColorSpace!==wt||H.isBatchedMesh&&zt.batching===!1||!H.isBatchedMesh&&zt.batching===!0||H.isBatchedMesh&&zt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&zt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&zt.instancing===!1||!H.isInstancedMesh&&zt.instancing===!0||H.isSkinnedMesh&&zt.skinning===!1||!H.isSkinnedMesh&&zt.skinning===!0||H.isInstancedMesh&&zt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&zt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&zt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&zt.instancingMorph===!1&&H.morphTexture!==null||zt.envMap!==Rt||$.fog===!0&&zt.fog!==lt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ct.numPlanes||zt.numIntersection!==ct.numIntersection)||zt.vertexAlphas!==Nt||zt.vertexTangents!==Bt||zt.morphTargets!==Ft||zt.morphNormals!==Kt||zt.morphColors!==ne||zt.toneMapping!==Me||zt.morphTargetsCount!==Jt)&&(ie=!0):(ie=!0,zt.__version=$.version);let cn=zt.currentProgram;ie===!0&&(cn=Bs($,O,H));let Mi=!1,$e=!1,ss=!1;const fe=cn.getUniforms(),en=zt.uniforms;if(ot.useProgram(cn.program)&&(Mi=!0,$e=!0,ss=!0),$.id!==S&&(S=$.id,$e=!0),Mi||x!==E){ot.buffers.depth.getReversed()?(it.copy(E.projectionMatrix),Dd(it),Id(it),fe.setValue(P,"projectionMatrix",it)):fe.setValue(P,"projectionMatrix",E.projectionMatrix),fe.setValue(P,"viewMatrix",E.matrixWorldInverse);const qe=fe.map.cameraPosition;qe!==void 0&&qe.setValue(P,Dt.setFromMatrixPosition(E.matrixWorld)),ht.logarithmicDepthBuffer&&fe.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&fe.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,$e=!0,ss=!0)}if(H.isSkinnedMesh){fe.setOptional(P,H,"bindMatrix"),fe.setOptional(P,H,"bindMatrixInverse");const Oe=H.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),fe.setValue(P,"boneTexture",Oe.boneTexture,C))}H.isBatchedMesh&&(fe.setOptional(P,H,"batchingTexture"),fe.setValue(P,"batchingTexture",H._matricesTexture,C),fe.setOptional(P,H,"batchingIdTexture"),fe.setValue(P,"batchingIdTexture",H._indirectTexture,C),fe.setOptional(P,H,"batchingColorTexture"),H._colorsTexture!==null&&fe.setValue(P,"batchingColorTexture",H._colorsTexture,C));const nn=q.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&kt.update(H,q,cn),($e||zt.receiveShadow!==H.receiveShadow)&&(zt.receiveShadow=H.receiveShadow,fe.setValue(P,"receiveShadow",H.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(en.envMap.value=Rt,en.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(en.envMapIntensity.value=O.environmentIntensity),$e&&(fe.setValue(P,"toneMappingExposure",_.toneMappingExposure),zt.needsLights&&kh(en,ss),lt&&$.fog===!0&&gt.refreshFogUniforms(en,lt),gt.refreshMaterialUniforms(en,$,k,W,f.state.transmissionRenderTarget[E.id]),Tr.upload(P,jo(zt),en,C)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Tr.upload(P,jo(zt),en,C),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&fe.setValue(P,"center",H.center),fe.setValue(P,"modelViewMatrix",H.modelViewMatrix),fe.setValue(P,"normalMatrix",H.normalMatrix),fe.setValue(P,"modelMatrix",H.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Oe=$.uniformsGroups;for(let qe=0,Br=Oe.length;qe<Br;qe++){const ni=Oe[qe];B.update(ni,cn),B.bind(ni,cn)}}return cn}function kh(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Nh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,O,q){pt.get(E.texture).__webglTexture=O,pt.get(E.depthTexture).__webglTexture=q;const $=pt.get(E);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=q===void 0,$.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,O){const q=pt.get(E);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0};const Bh=P.createFramebuffer();this.setRenderTarget=function(E,O=0,q=0){D=E,T=O,A=q;let $=!0,H=null,lt=!1,xt=!1;if(E){const Rt=pt.get(E);if(Rt.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(P.FRAMEBUFFER,null),$=!1;else if(Rt.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Rt.__hasExternalTextures)C.rebindTextures(E,pt.get(E.texture).__webglTexture,pt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ft=E.depthTexture;if(Rt.__boundDepthTexture!==Ft){if(Ft!==null&&pt.has(Ft)&&(E.width!==Ft.image.width||E.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const Nt=E.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(xt=!0);const Bt=pt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Bt[O])?H=Bt[O][q]:H=Bt[O],lt=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?H=pt.get(E).__webglMultisampledFramebuffer:Array.isArray(Bt)?H=Bt[q]:H=Bt,R.copy(E.viewport),z.copy(E.scissor),I=E.scissorTest}else R.copy(at).multiplyScalar(k).floor(),z.copy(ut).multiplyScalar(k).floor(),I=Mt;if(q!==0&&(H=Bh),ot.bindFramebuffer(P.FRAMEBUFFER,H)&&$&&ot.drawBuffers(E,H),ot.viewport(R),ot.scissor(z),ot.setScissorTest(I),lt){const Rt=pt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,Rt.__webglTexture,q)}else if(xt){const Rt=pt.get(E.texture),Nt=O;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.__webglTexture,q,Nt)}else if(E!==null&&q!==0){const Rt=pt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Rt.__webglTexture,q)}S=-1},this.readRenderTargetPixels=function(E,O,q,$,H,lt,xt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xt!==void 0&&(wt=wt[xt]),wt){ot.bindFramebuffer(P.FRAMEBUFFER,wt);try{const Rt=E.texture,Nt=Rt.format,Bt=Rt.type;if(!ht.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-$&&q>=0&&q<=E.height-H&&P.readPixels(O,q,$,H,Wt.convert(Nt),Wt.convert(Bt),lt)}finally{const Rt=D!==null?pt.get(D).__webglFramebuffer:null;ot.bindFramebuffer(P.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(E,O,q,$,H,lt,xt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xt!==void 0&&(wt=wt[xt]),wt){const Rt=E.texture,Nt=Rt.format,Bt=Rt.type;if(!ht.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=E.width-$&&q>=0&&q<=E.height-H){ot.bindFramebuffer(P.FRAMEBUFFER,wt);const Ft=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ft),P.bufferData(P.PIXEL_PACK_BUFFER,lt.byteLength,P.STREAM_READ),P.readPixels(O,q,$,H,Wt.convert(Nt),Wt.convert(Bt),0);const Kt=D!==null?pt.get(D).__webglFramebuffer:null;ot.bindFramebuffer(P.FRAMEBUFFER,Kt);const ne=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ld(P,ne,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ft),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,lt),P.deleteBuffer(Ft),P.deleteSync(ne),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,O=null,q=0){E.isTexture!==!0&&(ui("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,E=arguments[1]);const $=Math.pow(2,-q),H=Math.floor(E.image.width*$),lt=Math.floor(E.image.height*$),xt=O!==null?O.x:0,wt=O!==null?O.y:0;C.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,xt,wt,H,lt),ot.unbindTexture()};const Oh=P.createFramebuffer(),Gh=P.createFramebuffer();this.copyTextureToTexture=function(E,O,q=null,$=null,H=0,lt=null){E.isTexture!==!0&&(ui("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,E=arguments[1],O=arguments[2],lt=arguments[3]||0,q=null),lt===null&&(H!==0?(ui("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=H,H=0):lt=0);let xt,wt,Rt,Nt,Bt,Ft,Kt,ne,Me;const xe=E.isCompressedTexture?E.mipmaps[lt]:E.image;if(q!==null)xt=q.max.x-q.min.x,wt=q.max.y-q.min.y,Rt=q.isBox3?q.max.z-q.min.z:1,Nt=q.min.x,Bt=q.min.y,Ft=q.isBox3?q.min.z:0;else{const nn=Math.pow(2,-H);xt=Math.floor(xe.width*nn),wt=Math.floor(xe.height*nn),E.isDataArrayTexture?Rt=xe.depth:E.isData3DTexture?Rt=Math.floor(xe.depth*nn):Rt=1,Nt=0,Bt=0,Ft=0}$!==null?(Kt=$.x,ne=$.y,Me=$.z):(Kt=0,ne=0,Me=0);const Jt=Wt.convert(O.format),zt=Wt.convert(O.type);let De;O.isData3DTexture?(C.setTexture3D(O,0),De=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(C.setTexture2DArray(O,0),De=P.TEXTURE_2D_ARRAY):(C.setTexture2D(O,0),De=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);const ie=P.getParameter(P.UNPACK_ROW_LENGTH),cn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Mi=P.getParameter(P.UNPACK_SKIP_PIXELS),$e=P.getParameter(P.UNPACK_SKIP_ROWS),ss=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,xe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Nt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Bt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ft);const fe=E.isDataArrayTexture||E.isData3DTexture,en=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const nn=pt.get(E),Oe=pt.get(O),qe=pt.get(nn.__renderTarget),Br=pt.get(Oe.__renderTarget);ot.bindFramebuffer(P.READ_FRAMEBUFFER,qe.__webglFramebuffer),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,Br.__webglFramebuffer);for(let ni=0;ni<Rt;ni++)fe&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pt.get(E).__webglTexture,H,Ft+ni),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pt.get(O).__webglTexture,lt,Me+ni)),P.blitFramebuffer(Nt,Bt,xt,wt,Kt,ne,xt,wt,P.DEPTH_BUFFER_BIT,P.NEAREST);ot.bindFramebuffer(P.READ_FRAMEBUFFER,null),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||pt.has(E)){const nn=pt.get(E),Oe=pt.get(O);ot.bindFramebuffer(P.READ_FRAMEBUFFER,Oh),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,Gh);for(let qe=0;qe<Rt;qe++)fe?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,nn.__webglTexture,H,Ft+qe):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,nn.__webglTexture,H),en?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Oe.__webglTexture,lt,Me+qe):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Oe.__webglTexture,lt),H!==0?P.blitFramebuffer(Nt,Bt,xt,wt,Kt,ne,xt,wt,P.COLOR_BUFFER_BIT,P.NEAREST):en?P.copyTexSubImage3D(De,lt,Kt,ne,Me+qe,Nt,Bt,xt,wt):P.copyTexSubImage2D(De,lt,Kt,ne,Nt,Bt,xt,wt);ot.bindFramebuffer(P.READ_FRAMEBUFFER,null),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else en?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(De,lt,Kt,ne,Me,xt,wt,Rt,Jt,zt,xe.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(De,lt,Kt,ne,Me,xt,wt,Rt,Jt,xe.data):P.texSubImage3D(De,lt,Kt,ne,Me,xt,wt,Rt,Jt,zt,xe):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,lt,Kt,ne,xt,wt,Jt,zt,xe.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,lt,Kt,ne,xe.width,xe.height,Jt,xe.data):P.texSubImage2D(P.TEXTURE_2D,lt,Kt,ne,xt,wt,Jt,zt,xe);P.pixelStorei(P.UNPACK_ROW_LENGTH,ie),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,cn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Mi),P.pixelStorei(P.UNPACK_SKIP_ROWS,$e),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ss),lt===0&&O.generateMipmaps&&P.generateMipmap(De),ot.unbindTexture()},this.copyTextureToTexture3D=function(E,O,q=null,$=null,H=0){return E.isTexture!==!0&&(ui("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,$=arguments[1]||null,E=arguments[2],O=arguments[3],H=arguments[4]||0),ui('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,O,q,$,H)},this.initRenderTarget=function(E){pt.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),ot.unbindTexture()},this.resetState=function(){T=0,A=0,D=null,ot.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}class Lv extends Mo{constructor(){super();const t=new Gn;t.deleteAttribute("uv");const e=new rn({side:ze}),n=new rn,r=new Sh(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new Ot(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new Ot(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new Ot(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new Ot(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new Ot(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new Ot(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new Ot(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new Ot(t,Oi(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const p=new Ot(t,Oi(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const g=new Ot(t,Oi(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new Ot(t,Oi(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new Ot(t,Oi(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const f=new Ot(t,Oi(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Oi(i){const t=new Jn;return t.color.setScalar(i),t}const Dv=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];function Qe(i,t,e){return i+(t-i)*e}function yt(i,t,e){return i<t?t:i>e?e:i}function ue(i,t,e){const n=yt(e,0,1);return{r:Qe(i.r,t.r,n),g:Qe(i.g,t.g,n),b:Qe(i.b,t.b,n)}}function jn(i,t,e){const n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453123;return n-Math.floor(n)}function vi(i,t,e){const n=Math.floor(i),r=Math.floor(t),s=i-n,a=t-r,o=s*s*(3-2*s),l=a*a*(3-2*a),c=jn(n,r,e),h=jn(n+1,r,e),u=jn(n,r+1,e),d=jn(n+1,r+1,e);return Qe(Qe(c,h,o),Qe(u,d,o),l)}function Er(i,t,e){let n=0,r=.54,s=1;for(let a=0;a<3;a+=1)n+=r*vi(i*s,t*s,e+a*19.3),s*=2.08,r*=.48;return n}function Te(i,t,e,n,r,s){const a=Math.min(s,n*.5,r*.5);i.beginPath(),i.moveTo(t+a,e),i.lineTo(t+n-a,e),i.quadraticCurveTo(t+n,e,t+n,e+a),i.lineTo(t+n,e+r-a),i.quadraticCurveTo(t+n,e+r,t+n-a,e+r),i.lineTo(t+a,e+r),i.quadraticCurveTo(t,e+r,t,e+r-a),i.lineTo(t,e+a),i.quadraticCurveTo(t,e,t+a,e),i.closePath()}const Iv={steak:[{stop:0,color:{r:190,g:64,b:58}},{stop:.4,color:{r:162,g:82,b:62}},{stop:.72,color:{r:158,g:88,b:32}},{stop:.96,color:{r:114,g:54,b:18}},{stop:1.15,color:{r:62,g:29,b:14}},{stop:1.32,color:{r:24,g:20,b:18}}],gyoza:[{stop:0,color:{r:246,g:237,b:217}},{stop:.42,color:{r:238,g:212,b:152}},{stop:.74,color:{r:212,g:138,b:42}},{stop:.98,color:{r:158,g:82,b:20}},{stop:1.16,color:{r:82,g:38,b:14}},{stop:1.34,color:{r:24,g:19,b:17}}],phone:[{stop:0,color:{r:162,g:172,b:166}},{stop:.42,color:{r:196,g:168,b:120}},{stop:.76,color:{r:204,g:132,b:44}},{stop:1,color:{r:146,g:76,b:22}},{stop:1.16,color:{r:66,g:32,b:16}},{stop:1.34,color:{r:22,g:18,b:18}}],tv:[{stop:0,color:{r:214,g:198,b:168}},{stop:.42,color:{r:224,g:186,b:116}},{stop:.76,color:{r:206,g:132,b:42}},{stop:1,color:{r:146,g:74,b:22}},{stop:1.16,color:{r:72,g:34,b:15}},{stop:1.34,color:{r:24,g:19,b:17}}],"mini-pan":[{stop:0,color:{r:52,g:57,b:64}},{stop:.45,color:{r:112,g:82,b:48}},{stop:.78,color:{r:194,g:120,b:38}},{stop:1.02,color:{r:156,g:76,b:22}},{stop:1.18,color:{r:68,g:32,b:16}},{stop:1.34,color:{r:22,g:18,b:17}}]},Fv={steak:[{maxCook:.35,color:{r:228,g:92,b:86}},{maxCook:.66,color:{r:204,g:116,b:68}},{maxCook:.95,color:{r:176,g:94,b:32}},{maxCook:1.14,color:{r:116,g:56,b:22}},{maxCook:9.9,color:{r:42,g:32,b:30}}],gyoza:[{maxCook:.36,color:{r:254,g:244,b:220}},{maxCook:.66,color:{r:248,g:214,b:132}},{maxCook:.98,color:{r:224,g:142,b:38}},{maxCook:1.16,color:{r:146,g:74,b:22}},{maxCook:9.9,color:{r:40,g:31,b:28}}],phone:[{maxCook:.36,color:{r:174,g:188,b:180}},{maxCook:.68,color:{r:234,g:188,b:108}},{maxCook:1,color:{r:218,g:136,b:42}},{maxCook:1.16,color:{r:126,g:64,b:24}},{maxCook:9.9,color:{r:36,g:28,b:28}}],tv:[{maxCook:.36,color:{r:232,g:216,b:184}},{maxCook:.68,color:{r:242,g:194,b:104}},{maxCook:1,color:{r:218,g:138,b:40}},{maxCook:1.16,color:{r:132,g:66,b:24}},{maxCook:9.9,color:{r:38,g:30,b:28}}],"mini-pan":[{maxCook:.38,color:{r:66,g:72,b:82}},{maxCook:.7,color:{r:158,g:112,b:56}},{maxCook:1.02,color:{r:216,g:134,b:42}},{maxCook:1.18,color:{r:118,g:58,b:24}},{maxCook:9.9,color:{r:34,g:28,b:26}}]},zv={steak:[{r:212,g:76,b:72},{r:184,g:100,b:64},{r:168,g:92,b:32},{r:112,g:52,b:20},{r:58,g:28,b:16},{r:28,g:22,b:22}],gyoza:[{r:250,g:240,b:214},{r:242,g:208,b:136},{r:218,g:140,b:40},{r:154,g:80,b:22},{r:82,g:40,b:16},{r:28,g:22,b:20}],phone:[{r:168,g:180,b:174},{r:220,g:178,b:104},{r:208,g:132,b:42},{r:142,g:72,b:22},{r:68,g:32,b:18},{r:24,g:20,b:20}],tv:[{r:222,g:206,b:174},{r:234,g:188,b:106},{r:212,g:134,b:40},{r:144,g:72,b:22},{r:72,g:34,b:16},{r:26,g:20,b:18}],"mini-pan":[{r:60,g:66,b:76},{r:140,g:98,b:50},{r:204,g:126,b:40},{r:144,g:70,b:22},{r:68,g:32,b:16},{r:24,g:20,b:18}]};function pc(i,t){const e=Iv[i];if(t<=e[0].stop){const r=e[0].color;return{r:r.r,g:r.g,b:r.b}}for(let r=1;r<e.length;r+=1)if(t<=e[r].stop){const s=e[r-1],a=e[r],o=(t-s.stop)/Math.max(1e-4,a.stop-s.stop);return ue(s.color,a.color,o)}const n=e[e.length-1].color;return{r:n.r,g:n.g,b:n.b}}function mc(i,t){const e=Fv[i];for(let r=0;r<e.length;r+=1)if(t<=e[r].maxCook){const s=e[r].color;return{r:s.r,g:s.g,b:s.b}}const n=e[e.length-1].color;return{r:n.r,g:n.g,b:n.b}}function gc(i,t,e,n){const r=zv[i],s=yt(t/1.34,0,1)*(r.length-1),a=Math.floor(s),o=Math.min(r.length-1,a+1),l=s-a,c=(Dv[(n&3)*4+(e&3)]+.5)/16,h=l>c?r[o]:r[a];return{r:h.r,g:h.g,b:h.b}}function Uv(i,t,e,n,r){const s=yt(n,0,1)*(t-1),a=yt(r,0,1)*(e-1),o=Math.floor(s),l=Math.floor(a),c=Math.min(t-1,o+1),h=Math.min(e-1,l+1),u=s-o,d=a-l,p=i[l*t+o],g=i[l*t+c],v=i[h*t+o],m=i[h*t+c];return Qe(Qe(p,g,u),Qe(v,m,u),d)}function Ch(i,t,e,n){if(i!=="phone"&&i!=="tv"&&i!=="mini-pan"&&i!=="gyoza")return null;const r=document.createElement("canvas");r.width=e,r.height=n;const s=r.getContext("2d"),a=new Uint8Array(e*n);if(i==="gyoza"&&t==="B"){s.fillStyle="#F5EAD2",s.fillRect(0,0,e,n);const o=s.createRadialGradient(e*.5,n*.62,e*.04,e*.5,n*.62,e*.44);o.addColorStop(0,"rgba(232, 198, 152, 0.42)"),o.addColorStop(.55,"rgba(240, 218, 178, 0.22)"),o.addColorStop(1,"rgba(245, 234, 210, 0)"),s.fillStyle=o,s.fillRect(0,0,e,n),s.strokeStyle="#C9AE82",s.lineWidth=Math.max(3,n*.055),s.beginPath(),s.moveTo(e*.04,n*.66),s.quadraticCurveTo(e*.5,n*.04,e*.96,n*.66),s.stroke();const l=7;for(let h=0;h<l;h+=1){const d=.12+(h+.5)/l*.76,p=.14+Math.pow((d-.5)*2,2)*.36,g=e*d,v=n*p,m=(d-.5)*.14,f=e*(d-m),M=n*(p+.36);s.strokeStyle="rgba(154, 118, 72, 0.76)",s.lineWidth=Math.max(2.6,e*.025),s.lineCap="round",s.beginPath(),s.moveTo(g,v),s.quadraticCurveTo(g+e*.025,(v+M)*.52,f,M),s.stroke(),s.strokeStyle="rgba(255, 251, 240, 0.9)",s.lineWidth=Math.max(2,e*.018),s.beginPath(),s.moveTo(g+e*.024,v+1),s.quadraticCurveTo(g+e*.046,(v+M)*.52,f+e*.018,M-2),s.stroke()}return{baseCool:new Uint8ClampedArray(s.getImageData(0,0,e,n).data)}}if(i==="gyoza"&&t==="A"){s.fillStyle="#F3E7CC",s.fillRect(0,0,e,n);const o=s.createRadialGradient(e*.5,n*.52,e*.08,e*.5,n*.52,e*.44);o.addColorStop(0,"rgba(235, 214, 174, 0.55)"),o.addColorStop(.7,"rgba(240, 224, 188, 0.2)"),o.addColorStop(1,"rgba(210, 184, 138, 0.45)"),s.fillStyle=o,s.fillRect(0,0,e,n),s.strokeStyle="rgba(182, 146, 92, 0.42)",s.lineWidth=1.4;for(let c=0;c<14;c+=1){const h=c/14*Math.PI*2,u=e*(.5+Math.cos(h)*.36),d=n*(.54+Math.sin(h)*.28);s.beginPath(),s.arc(u,d,Math.max(2.5,e*.028),0,Math.PI*2),s.stroke()}return{baseCool:new Uint8ClampedArray(s.getImageData(0,0,e,n).data)}}if(i==="phone"&&t==="A"){const o=v=>{s.fillStyle="#181C22",s.fillRect(0,0,e,n);const m=Math.max(4,Math.round(e*.055)),f=Math.max(5,Math.round(n*.036)),M=e-m*2,y=n-f*2;Te(s,m,f,M,y,Math.round(e*.12));const _=s.createLinearGradient(0,f,M,f+y);v?(_.addColorStop(0,"#2B1726"),_.addColorStop(.45,"#592338"),_.addColorStop(.8,"#9A3D2C"),_.addColorStop(1,"#261420")):(_.addColorStop(0,"#162447"),_.addColorStop(.45,"#26437A"),_.addColorStop(.78,"#C86D4A"),_.addColorStop(1,"#1E2544")),s.fillStyle=_,s.fill(),s.save(),Te(s,m,f,M,y,Math.round(e*.12)),s.clip();const L=s.createRadialGradient(e*.28,n*.42,2,e*.28,n*.42,e*.42);L.addColorStop(0,v?"rgba(255, 118, 66, 0.55)":"rgba(110, 198, 255, 0.44)"),L.addColorStop(1,"rgba(0, 0, 0, 0)"),s.fillStyle=L,s.fillRect(m,f,M,y);const T=s.createRadialGradient(e*.78,n*.68,2,e*.78,n*.68,e*.44);T.addColorStop(0,"rgba(255, 186, 102, 0.42)"),T.addColorStop(1,"rgba(0, 0, 0, 0)"),s.fillStyle=T,s.fillRect(m,f,M,y);const A=M*.31,D=Math.max(6,y*.036);Te(s,(e-A)*.5,f+y*.022,A,D,D*.5),s.fillStyle="#090B0E",s.fill();const S=f+y*.048,x=m+M*.075;s.fillStyle="#F5F8FF";for(let ut=0;ut<4;ut+=1){const Mt=Math.max(2,Math.round((ut+1)*y*.0065)),Y=Math.max(2,Math.round(M*.02));s.fillRect(x+ut*(Y+1.5),S-Mt,Y,Mt)}const R=M*.145,z=Math.max(5,y*.028),I=m+M-R-M*.08,w=S-z+1;s.strokeStyle=v?"#FF5247":"#F2F6FF",s.lineWidth=Math.max(1.2,e*.01),Te(s,I,w,R,z,2.5),s.stroke(),s.fillStyle=v?"#FF4136":"#57E37A";const N=v?.28:.82;if(s.fillRect(I+2,w+2,Math.max(2,(R-4)*N),Math.max(2,z-4)),s.fillStyle=v?"#FF5247":"#F2F6FF",s.fillRect(I+R+1,w+z*.26,2,z*.48),s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(240, 245, 255, 0.88)",s.font=`600 ${Math.max(8,Math.round(e*.072))}px Inter, -apple-system, sans-serif`,s.fillText("FRI  DEC 18",e*.5,f+y*.145),s.fillStyle="#FFFFFF",s.font=`800 ${Math.max(18,Math.round(e*.255))}px Inter, -apple-system, sans-serif`,s.fillText("02:52",e*.5,f+y*.255),v){const ut=m+M*.08,Mt=f+y*.355,Y=M*.84,et=y*.12;Te(s,ut,Mt,Y,et,10),s.fillStyle="rgba(224, 46, 36, 0.92)",s.fill(),s.strokeStyle="rgba(255, 214, 130, 0.9)",s.lineWidth=1.5,s.stroke(),s.fillStyle="#FFF9E8",s.font=`800 ${Math.max(8,Math.round(e*.075))}px Inter, sans-serif`,s.fillText("⚠ TEMP HIGH",e*.5,Mt+et*.42),s.fillStyle="#FFE4A8",s.font=`600 ${Math.max(6,Math.round(e*.056))}px Inter, sans-serif`,s.fillText("机身过热 · 195°C",e*.5,Mt+et*.76)}const U=v?.515:.465;[{accent:"#F29F38",title:"Sizzle",sub:"油温已就绪 · 翻面提醒"},{accent:"#48C774",title:"Battery",sub:v?"温度过高暂停充电":"98% · 正在待机"}].forEach((ut,Mt)=>{const Y=f+y*(U+Mt*.155),et=m+M*.07,ft=M*.86,it=y*.13;Te(s,et,Y,ft,it,10),s.fillStyle="rgba(255, 255, 255, 0.22)",s.fill(),s.strokeStyle="rgba(255, 255, 255, 0.28)",s.lineWidth=1,s.stroke();const dt=it*.56;Te(s,et+8,Y+(it-dt)*.5,dt,dt,4),s.fillStyle=ut.accent,s.fill(),s.textAlign="left",s.fillStyle="#FFFFFF",s.font=`700 ${Math.max(7,Math.round(e*.064))}px Inter, sans-serif`,s.fillText(ut.title,et+dt+14,Y+it*.36),s.fillStyle="rgba(245, 248, 255, 0.84)",s.font=`500 ${Math.max(6,Math.round(e*.05))}px Inter, sans-serif`,s.fillText(ut.sub,et+dt+14,Y+it*.72)});const k=Math.max(5,M*.072),K=f+y*.885;for(const ut of[m+M*.18,m+M*.82])s.beginPath(),s.arc(ut,K,k,0,Math.PI*2),s.fillStyle="rgba(15, 20, 32, 0.52)",s.fill(),s.strokeStyle="rgba(255, 255, 255, 0.28)",s.lineWidth=1,s.stroke(),s.beginPath(),s.arc(ut,K,k*.34,0,Math.PI*2),s.fillStyle="rgba(255, 255, 255, 0.82)",s.fill();const Z=M*.36,at=Math.max(2.5,y*.014);Te(s,(e-Z)*.5,f+y*.955,Z,at,at*.5),s.fillStyle="rgba(255, 255, 255, 0.9)",s.fill(),s.restore()};o(!1);const l=new Uint8ClampedArray(s.getImageData(0,0,e,n).data);o(!0);const c=new Uint8ClampedArray(s.getImageData(0,0,e,n).data),h=document.createElement("canvas");h.width=e,h.height=n;const u=h.getContext("2d");u.fillStyle="#000000",u.fillRect(0,0,e,n);const d=[{cx:e*.42,cy:n*.38,rays:11,maxR:e*.65},{cx:e*.66,cy:n*.68,rays:9,maxR:e*.52}];u.strokeStyle="#FFFFFF";for(const v of d){for(let m=0;m<v.rays;m+=1){const f=m/v.rays*Math.PI*2+.21;u.lineWidth=m%3===0?1.8:1.1,u.beginPath(),u.moveTo(v.cx,v.cy);let M=v.cx,y=v.cy;for(let _=1;_<=6;_+=1){const L=(jn(m*13+_,v.rays,91)-.5)*.36,T=v.maxR/6*(.75+jn(_,m,44)*.5);M+=Math.cos(f+L)*T,y+=Math.sin(f+L)*T,u.lineTo(M,y)}u.stroke()}u.lineWidth=.95;for(const m of[v.maxR*.18,v.maxR*.36,v.maxR*.56]){u.beginPath();for(let f=0;f<=v.rays;f+=1){const M=f/v.rays*Math.PI*2+.21,y=.86+jn(f,Math.round(m),77)*.28,_=v.cx+Math.cos(M)*m*y,L=v.cy+Math.sin(M)*m*y;f===0?u.moveTo(_,L):u.lineTo(_,L)}u.stroke()}}const p=u.getImageData(0,0,e,n).data,g=new Float32Array(e*n);for(let v=0;v<e*n;v+=1){g[v]=p[v*4]/255;const m=v%e,f=Math.floor(v/e);m>e*.05&&m<e*.95&&f>n*.035&&f<n*.965&&(a[v]=1)}return{baseCool:l,baseHot:c,crackMap:g,screenRegion:a}}if(i==="phone"&&t==="B"){const o=s.createLinearGradient(0,0,e,n);o.addColorStop(0,"#A9B5AE"),o.addColorStop(.5,"#9BA8A0"),o.addColorStop(1,"#8A9890"),s.fillStyle=o,s.fillRect(0,0,e,n),s.strokeStyle="rgba(54, 62, 58, 0.45)",s.lineWidth=Math.max(3,e*.025),Te(s,4,4,e-8,n-8,e*.14),s.stroke();const l=e*.095,c=n*.055,h=e*.44,u=e*.46;Te(s,l,c,h,u,e*.08),s.fillStyle="#87948C",s.fill(),s.strokeStyle="#55605A",s.lineWidth=2,s.stroke();const d=[[l+h*.29,c+u*.28],[l+h*.29,c+u*.72],[l+h*.72,c+u*.5]],p=h*.21;for(const[v,m]of d)s.beginPath(),s.arc(v,m,p+2.5,0,Math.PI*2),s.fillStyle="#626C66",s.fill(),s.beginPath(),s.arc(v,m,p,0,Math.PI*2),s.fillStyle="#141922",s.fill(),s.beginPath(),s.arc(v,m,p*.52,0,Math.PI*2),s.fillStyle="#203252",s.fill(),s.beginPath(),s.arc(v-p*.28,m-p*.28,p*.22,0,Math.PI*2),s.fillStyle="rgba(210, 232, 255, 0.78)",s.fill();return s.beginPath(),s.arc(l+h*.72,c+u*.22,p*.36,0,Math.PI*2),s.fillStyle="#F7E9C8",s.fill(),s.beginPath(),s.arc(l+h*.72,c+u*.78,p*.32,0,Math.PI*2),s.fillStyle="#20242A",s.fill(),s.strokeStyle="rgba(244, 248, 244, 0.36)",s.lineWidth=Math.max(3,e*.025),s.beginPath(),s.arc(e*.5,n*.52,e*.23,0,Math.PI*2),s.stroke(),s.beginPath(),s.moveTo(e*.5,n*.52+e*.29),s.lineTo(e*.5,n*.52+e*.42),s.stroke(),s.beginPath(),s.arc(e*.5,n*.52,e*.085,0,Math.PI*2),s.fillStyle="rgba(72, 82, 78, 0.45)",s.fill(),{baseCool:new Uint8ClampedArray(s.getImageData(0,0,e,n).data)}}if(i==="tv"&&t==="A"){s.fillStyle="#D4C3A3",s.fillRect(0,0,e,n),s.strokeStyle="#6B5C49",s.lineWidth=Math.max(3,e*.024),Te(s,5,5,e-10,n-10,14),s.stroke();const o=Math.round(e*.085),l=Math.round(n*.11),c=Math.round(e*.635),h=Math.round(n*.78);Te(s,o-5,l-5,c+10,h+10,16),s.fillStyle="#25262B",s.fill(),s.save(),Te(s,o,l,c,h,13),s.clip();const u=["#EBEBEB","#F2DC38","#36DCE4","#40D450","#DE44D4","#E03B34","#2C52E2"],d=c/u.length,p=h*.72;u.forEach((x,R)=>{s.fillStyle=x,s.fillRect(o+R*d,l,Math.ceil(d)+1,p)});const g=["#2C52E2","#1D1E22","#DE44D4","#1D1E22","#36DCE4","#1D1E22","#EBEBEB"],v=h*.1;g.forEach((x,R)=>{s.fillStyle=x,s.fillRect(o+R*d,l+p,Math.ceil(d)+1,v)});const m=l+p+v,f=h-p-v,M=["#1A3868","#FFFFFF","#46267C","#1D1E22","#2E3036","#16171A"],y=c/M.length;M.forEach((x,R)=>{s.fillStyle=x,s.fillRect(o+R*y,m,Math.ceil(y)+1,f+1)}),s.fillStyle="rgba(0, 0, 0, 0.16)";for(let x=l;x<l+h;x+=3)s.fillRect(o,x,c,1);const _=s.createRadialGradient(o+c*.45,l+h*.45,c*.18,o+c*.5,l+h*.5,c*.68);_.addColorStop(0,"rgba(255, 255, 255, 0.10)"),_.addColorStop(.7,"rgba(0, 0, 0, 0.06)"),_.addColorStop(1,"rgba(10, 12, 16, 0.52)"),s.fillStyle=_,s.fillRect(o,l,c,h),s.fillStyle="rgba(255, 255, 255, 0.24)",s.beginPath(),s.ellipse(o+c*.25,l+h*.22,c*.18,h*.08,-.35,0,Math.PI*2),s.fill(),s.restore();const L=Math.round(e*.765),T=l-2,A=Math.round(e*.165),D=h+4;Te(s,L,T,A,D,7),s.fillStyle="#3B3936",s.fill(),s.strokeStyle="#1E1D1B",s.lineWidth=1.5,s.stroke();for(const x of[T+D*.2,T+D*.44]){const R=L+A*.5,z=A*.34;s.beginPath(),s.arc(R,x,z+2.5,0,Math.PI*2),s.fillStyle="#C9BFA8",s.fill(),s.beginPath(),s.arc(R,x,z,0,Math.PI*2),s.fillStyle="#262523",s.fill(),s.strokeStyle="#F2EAD8",s.lineWidth=2,s.beginPath(),s.moveTo(R,x),s.lineTo(R+z*.68,x-z*.5),s.stroke()}s.beginPath(),s.arc(L+A*.5,T+D*.6,Math.max(2.5,A*.12),0,Math.PI*2),s.fillStyle="#FF4B3A",s.fill(),s.fillStyle="#181716";for(let x=0;x<6;x+=1){const R=T+D*.68+x*(D*.045);s.fillRect(L+A*.16,R,A*.68,Math.max(2,D*.022))}for(let x=l;x<l+h;x+=1)for(let R=o;R<o+c;R+=1)a[x*e+R]=1;return{baseCool:new Uint8ClampedArray(s.getImageData(0,0,e,n).data),screenRegion:a}}if(i==="tv"&&t==="B"){s.fillStyle="#B8AA92",s.fillRect(0,0,e,n),s.strokeStyle="#6D6150",s.lineWidth=Math.max(3,e*.022),Te(s,6,6,e-12,n-12,12),s.stroke();const o=(c,h)=>{for(let u=0;u<h;u+=1){const d=c+u*Math.round(n*.055);for(const p of[.12,.53])Te(s,e*p,d,e*.35,Math.max(3,n*.026),2),s.fillStyle="#36312C",s.fill()}};return o(n*.13,4),o(n*.68,4),Te(s,e*.24,n*.39,e*.52,n*.23,8),s.fillStyle="#423E39",s.fill(),s.strokeStyle="#E8D9BA",s.lineWidth=1.5,s.stroke(),s.beginPath(),s.moveTo(e*.34,n*.44),s.lineTo(e*.39,n*.56),s.lineTo(e*.29,n*.56),s.closePath(),s.fillStyle="#F2C13A",s.fill(),s.fillStyle="#F2EAD8",s.font=`700 ${Math.max(8,Math.round(e*.058))}px Inter, monospace`,s.textAlign="left",s.textBaseline="middle",s.fillText("CRT-TV",e*.43,n*.48),s.font=`600 ${Math.max(7,Math.round(e*.044))}px Inter, monospace`,s.fillStyle="#D6C6A8",s.fillText("220V · SIZZLE",e*.43,n*.56),{baseCool:new Uint8ClampedArray(s.getImageData(0,0,e,n).data)}}if(i==="mini-pan"&&t==="A"){const o=e*.5,l=n*.5,c=Math.min(e,n)*.48;s.fillStyle="#23272D",s.fillRect(0,0,e,n);const h=s.createRadialGradient(o,l,c*.08,o,l,c);h.addColorStop(0,"#323740"),h.addColorStop(.68,"#23272E"),h.addColorStop(.88,"#171A1F"),h.addColorStop(1,"#3D434D"),s.fillStyle=h,s.beginPath(),s.arc(o,l,c,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(255, 255, 255, 0.05)",s.lineWidth=1;for(let p=c*.16;p<c*.84;p+=c*.11)s.beginPath(),s.arc(o,l,p,0,Math.PI*2),s.stroke();s.strokeStyle="rgba(242, 184, 75, 0.72)",s.lineWidth=Math.max(3,c*.08),s.beginPath(),s.arc(o-c*.04,l+c*.03,c*.44,0,Math.PI*2),s.stroke();const u=s.createRadialGradient(o-c*.05,l,2,o,l,c*.48);return u.addColorStop(0,"rgba(242, 184, 75, 0.42)"),u.addColorStop(.75,"rgba(224, 148, 42, 0.24)"),u.addColorStop(1,"rgba(242, 184, 75, 0)"),s.fillStyle=u,s.beginPath(),s.arc(o,l,c*.5,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(130, 140, 154, 0.55)",s.lineWidth=Math.max(2,c*.06),s.beginPath(),s.arc(o,l,c*.9,0,Math.PI*2),s.stroke(),{baseCool:new Uint8ClampedArray(s.getImageData(0,0,e,n).data)}}if(i==="mini-pan"&&t==="B"){const o=e*.5,l=n*.5,c=Math.min(e,n)*.48;s.fillStyle="#262A30",s.fillRect(0,0,e,n);const h=s.createRadialGradient(o,l,c*.1,o,l,c);h.addColorStop(0,"#363C45"),h.addColorStop(.72,"#282C33"),h.addColorStop(1,"#1D2026"),s.fillStyle=h,s.beginPath(),s.arc(o,l,c,0,Math.PI*2),s.fill();for(const d of[.84,.64,.42])s.strokeStyle="#15181C",s.lineWidth=Math.max(3,c*.06),s.beginPath(),s.arc(o,l,c*d,0,Math.PI*2),s.stroke(),s.strokeStyle="#525A66",s.lineWidth=Math.max(1.5,c*.028),s.beginPath(),s.arc(o,l,c*d-1.5,0,Math.PI*2),s.stroke();return s.textAlign="center",s.textBaseline="middle",s.fillStyle="#737D8B",s.font=`800 ${Math.max(12,Math.round(e*.15))}px Georgia, serif`,s.fillText("NO.3",o,l-c*.06),s.font=`700 ${Math.max(7,Math.round(e*.068))}px Inter, sans-serif`,s.fillStyle="#606976",s.fillText("CAST IRON",o,l+c*.18),{baseCool:new Uint8ClampedArray(s.getImageData(0,0,e,n).data)}}return null}function kv(i,t,e=128,n=84,r="A"){const s=document.createElement("canvas");s.width=e,s.height=n;const a=s.getContext("2d"),o=a.createImageData(e,n),l=document.createElement("canvas");l.width=e,l.height=n;const c=l.getContext("2d"),h=c.createImageData(e,n),u=document.createElement("canvas");u.width=e,u.height=n;const d=u.getContext("2d"),p=d.createImageData(e,n),g=Ch(i,r,e,n),v=e*n,m=new Float32Array(v),f=new Float32Array(v),M=new Float32Array(v),y=new Float32Array(v),_=new Float32Array(v),L=new Float32Array(v);for(let T=0;T<n;T+=1){const A=T/Math.max(1,n-1);for(let D=0;D<e;D+=1){const S=D/Math.max(1,e-1),x=T*e+D,R=Er(S*5,A*5,t),z=Er(S*13.5,A*13.5,t+51.2),I=vi(S*30,A*30,t+113.7);if(m[x]=R*.62+z*.38-.5,f[x]=I-.5,i==="steak"){const W=Er(S*4.4,A*4.4,t+12)*1.45,k=Math.abs(Math.sin((S*8.4+A*4.8+W*3.1)*Math.PI)),K=Math.abs(Math.sin((S*4.5-A*6.8+W*2.2)*Math.PI)),Z=(k<.13?(.13-k)/.13:0)*.8+(K<.08?(.08-K)/.08:0)*.5,at=A<.16?yt((.16-A)/.16,0,1)*.9:0,ut=Math.sin((S*26+A*9+W*4)*Math.PI)*.5+.5;M[x]=yt(Z*.78+at,0,1),y[x]=k<.045?(.045-k)/.045:0,_[x]=yt(.45+ut*.25+M[x]*.15+f[x]*.25,0,1)}else if(i==="gyoza")if(r==="A"){const W=vi(S*22,A*18,t+29),k=Math.hypot((S-.5)*1.85,(A-.52)*1.95),K=yt((k-.55)*2.4,0,1)*(W>.44?1:.35),Z=vi(S*14,A*12,t+88);M[x]=yt(K*.72+Z*.28,0,1),y[x]=yt(K*(W<.42?.55:0),0,1),_[x]=yt(.48+Z*.3+K*.18+f[x]*.2,0,1)}else{const W=.2+Math.pow((S-.5)*2,2)*.34,k=A-W,K=yt(1-Math.abs(k-.08)/.36,0,1)*(S>.1&&S<.9?1:.35),Z=(S-.5)*7.2*Math.PI+k*3.2,at=Math.sin(Z)*.5+.5,ut=Math.pow(Math.max(0,-Math.sin(Z)),4.5)*K,Mt=yt(1-Math.hypot((S-.5)*1.9,(A-.64)*2.3),0,1);M[x]=yt(at*K*.65+Mt*.24,0,1),y[x]=yt(ut*.96,0,1),_[x]=yt(.42+at*K*.42-ut*.32+Mt*.18,0,1)}else if(i==="phone")M[x]=0,y[x]=g?.crackMap?g.crackMap[x]:0,_[x]=r==="A"?.52+f[x]*.04:.5+f[x]*.1;else if(i==="tv"){const W=g?.screenRegion?g.screenRegion[x]===1:!1;M[x]=W?1:0,y[x]=0,_[x]=W?.38:.58+f[x]*.12}else{const W=Math.hypot((S-.5)*2,(A-.5)*2),k=Math.sin(W*28)*.5+.5;M[x]=yt(k*.4,0,1),y[x]=0,_[x]=yt(.48+f[x]*.32+k*.18,0,1)}const w=(S-.5)*2,N=(A-.5)*2,U=Math.hypot(w,N);L[x]=yt(1-(U-.86)/.16,0,1)}}return{width:e,height:n,face:r,mottle:m,fineGrain:f,detail:M,crease:y,relief:_,mask:L,baseCool:g?.baseCool??null,baseHot:g?.baseHot??null,crackMap:g?.crackMap??null,screenRegion:g?.screenRegion??null,canvas:s,ctx:a,imageData:o,bumpCanvas:l,bumpCtx:c,bumpImageData:h,roughCanvas:u,roughCtx:d,roughImageData:p}}function vc(i,t,e=128,n=84,r="A"){const s=document.createElement("canvas");s.width=e,s.height=n;const a=s.getContext("2d"),o=a.createImageData(e,n),l=o.data,c=Ch(i,r,e,n),h=new Uint8Array(e*n*4),u={r:190,g:64,b:58},d={r:246,g:232,b:216};for(let p=0;p<n;p+=1){const g=p/Math.max(1,n-1),v=n-1-p;for(let m=0;m<e;m+=1){const f=m/Math.max(1,e-1),M=p*e+m,y=(v*e+m)*4,_=vi(f*30,g*30,t+113.7)-.5;let L=0,T=0,A=.5;if(i==="steak"){const S=Er(f*4.4,g*4.4,t+12)*1.45,x=Math.abs(Math.sin((f*8.4+g*4.8+S*3.1)*Math.PI)),R=Math.abs(Math.sin((f*4.5-g*6.8+S*2.2)*Math.PI)),z=(x<.13?(.13-x)/.13:0)*.8+(R<.08?(.08-R)/.08:0)*.5,I=g<.16?yt((.16-g)/.16,0,1)*.9:0,w=Math.sin((f*26+g*9+S*4)*Math.PI)*.5+.5;L=yt(z*.78+I,0,1),T=x<.045?(.045-x)/.045:0,A=yt(.45+w*.25+L*.15+_*.25,0,1);const N=ue(u,d,L*.84),U=M*4;l[U]=yt(Math.round(N.r+(w-.5)*12),0,255),l[U+1]=yt(Math.round(N.g+(w-.5)*8),0,255),l[U+2]=yt(Math.round(N.b+(w-.5)*8),0,255),l[U+3]=255}else if(i==="gyoza")if(r==="A"){const S=vi(f*22,g*18,t+29),x=Math.hypot((f-.5)*1.85,(g-.52)*1.95),R=yt((x-.55)*2.4,0,1)*(S>.44?1:.35),z=vi(f*14,g*12,t+88);L=yt(R*.72+z*.28,0,1),T=yt(R*(S<.42?.55:0),0,1),A=yt(.48+z*.3+R*.18+_*.2,0,1)}else{const S=.2+Math.pow((f-.5)*2,2)*.34,x=g-S,R=yt(1-Math.abs(x-.08)/.36,0,1)*(f>.1&&f<.9?1:.35),z=(f-.5)*7.2*Math.PI+x*3.2,I=Math.sin(z)*.5+.5,w=Math.pow(Math.max(0,-Math.sin(z)),4.5)*R,N=yt(1-Math.hypot((f-.5)*1.9,(g-.64)*2.3),0,1);L=yt(I*R*.65+N*.24,0,1),T=yt(w*.96,0,1),A=yt(.42+I*R*.42-w*.32+N*.18,0,1)}else if(i==="phone")L=0,T=0,A=r==="A"?.52+_*.04:.5+_*.1;else if(i==="tv"){const S=c?.screenRegion?c.screenRegion[M]===1:!1;L=S?1:0,T=0,A=S?.38:.58+_*.12}else{const S=Math.hypot((f-.5)*2,(g-.5)*2),x=Math.sin(S*28)*.5+.5;L=yt(x*.4,0,1),T=0,A=yt(.48+_*.32+x*.18,0,1)}if(c?.baseCool){const S=M*4;l[S]=c.baseCool[S],l[S+1]=c.baseCool[S+1],l[S+2]=c.baseCool[S+2],l[S+3]=255}const D=c?.screenRegion&&c.screenRegion[M]===1?255:0;h[y]=Math.round(yt(L,0,1)*255),h[y+1]=Math.round(yt(T,0,1)*255),h[y+2]=D,h[y+3]=Math.round(yt(A,0,1)*255)}}return a.putImageData(o,0,0),{width:e,height:n,baseCanvas:s,auxData:h}}function Nv(i,t,e,n,r,s=.5,a=!1,o="pbr",l=0){const{width:c,height:h,face:u,mottle:d,fineGrain:p,detail:g,crease:v,relief:m,mask:f,baseCool:M,baseHot:y,crackMap:_,screenRegion:L,imageData:T,ctx:A,bumpImageData:D,bumpCtx:S,roughImageData:x,roughCtx:R}=i,z=T.data,I=D.data,w=x.data,N=o==="pbr"&&!a,U=o==="pixel"?3:1;let W=0;for(let Z=0;Z<e.length;Z+=1)e[Z]>W&&(W=e[Z]);const K=t==="phone"&&u==="A"&&Math.max(W,l)>.24&&y?y:M;for(let Z=0;Z<h;Z+=1){const at=U>1?Math.floor(Z/U)*U:Z,ut=at/Math.max(1,h-1),Mt=U>1?Math.floor(Z/U):Z;for(let Y=0;Y<c;Y+=1){const et=U>1?Math.floor(Y/U)*U:Y,ft=et/Math.max(1,c-1),it=U>1?Math.floor(Y/U):Y,dt=Z*c+Y,Dt=at*c+et,Tt=Uv(e,n,r,ft,ut),Gt=yt((Tt-.18)/.54,0,1),X=yt(Tt+d[Dt]*(.11+Gt*.26)+p[Dt]*Gt*.08,0,1.5);let G;const P=g[Dt],bt=v[Dt];if(K){const ht=Dt*4,ot={r:K[ht],g:K[ht+1],b:K[ht+2]},It=o==="cel"?mc(t,X):o==="pixel"?gc(t,X,it,Mt):pc(t,X),pt=L!==null&&L[Dt]===1;if(t==="phone"&&u==="A"){const C=yt((X-.22)/.78,0,.76),b=o==="cel"?X<.72?{r:238,g:184,b:84}:X<1.08?{r:214,g:132,b:36}:{r:34,g:24,b:22}:ue({r:224,g:158,b:56},{r:148,g:76,b:20},yt((X-.45)/.62,0,1));if(G=ue(ot,b,C),X>1.02){const V=yt((X-1.02)/.24,0,1),j=yt(V*1.18+d[Dt]*.5,0,1);j>.28&&(G=ue(G,{r:16,g:14,b:16},yt((j-.28)*1.45,0,.96))),pt&&j>.22&&j<.44&&Math.abs(p[Dt])>.32&&(G=p[Dt]>0?{r:64,g:255,b:142}:{r:255,g:64,b:168});const st=_?_[Dt]:0;st>.16&&V>.08&&(G=ue(G,{r:242,g:246,b:255},yt(st*(.65+V*.55),0,.94)))}}else if(t==="tv"&&u==="A")if(pt){const C=jn(it+Math.round(Tt*7),Mt,303),b=yt((X-.24)/.52,0,.72),V=C>.5?235:46,j=ue(ot,{r:V,g:V*.96,b:V*.88},b*.55),st=yt((X-.34)/.68,0,.78);if(G=ue(j,It,st),X>1.06){const Q=yt((X-1.06)/.24,0,1);G=ue(G,{r:20,g:18,b:18},Q*.92)}}else{const C=yt((X-.16)/.74,0,.88);G=ue(ot,It,C)}else if(t==="mini-pan"){const C=yt((X-.18)/.66,0,.82);G=ue(ot,It,C),X>.65&&X<1.12&&(G=ue(G,{r:224,g:146,b:44},P*.28))}else if(t==="gyoza"){const C=yt((X-.14)/.72,0,.88);if(G=ue(ot,It,C),bt>.22){const b=X>.72?{r:102,g:48,b:14}:{r:162,g:128,b:82};G=ue(G,b,yt((bt-.22)*.65,0,.5))}}else{const C=yt((X-.16)/.72,0,.84);G=ue(ot,It,C)}if(o==="cel"&&s>.1&&X<1.08)Math.exp(-Math.pow((ft-.28)*9.5,2)-Math.pow((ut-.24)*11.5,2))+Math.exp(-Math.pow((ft-.42)*15,2)-Math.pow((ut-.18)*15,2))*.65>.48&&(G=ue(G,{r:255,g:252,b:240},.52));else if(o==="pixel")G={r:Math.round(G.r/24)*24,g:Math.round(G.g/24)*24,b:Math.round(G.b/24)*24};else if(o==="pbr"){const C=p[Dt]*Gt*18;if(G.r=yt(G.r+C,0,255),G.g=yt(G.g+C*.84,0,255),G.b=yt(G.b+C*.62,0,255),s>.05&&X<1.14){const b=Math.max(0,d[Dt]+.14)*s*(1-yt((X-.9)/.28,0,1));G.r=Math.min(255,G.r+b*36),G.g=Math.min(255,G.g+b*26),G.b=Math.min(255,G.b+b*12)}}}else if(o==="cel"){if(G=mc(t,X),t==="steak"&&P>.25){const ht=X<.7?{r:252,g:236,b:214}:X<1.15?{r:236,g:176,b:86}:{r:108,g:58,b:28};G=ue(G,ht,P>.48?.85:.45)}else if(t==="gyoza"&&P>.2){const ht=u==="A"?X>.56?{r:216,g:126,b:32}:{r:255,g:244,b:212}:X>.68?{r:204,g:112,b:28}:{r:255,g:250,b:236};G=ue(G,ht,.42)}bt>.3&&(G=ue(G,t==="gyoza"?{r:96,g:64,b:38}:{r:58,g:38,b:26},yt((bt-.3)*1.45,0,.76))),s>.1&&X<1.08&&Math.exp(-Math.pow((ft-.32)*8.5,2)-Math.pow((ut-.32)*11,2))+Math.exp(-Math.pow((ft-.46)*15,2)-Math.pow((ut-.26)*15,2))*.7>.42&&(G=ue(G,{r:255,g:252,b:238},.75))}else if(o==="pixel")G=gc(t,X,it,Mt),t==="steak"&&P>.38?G=X<.72?{r:244,g:226,b:204}:{r:218,g:158,b:74}:t==="gyoza"&&bt>.42&&(G=X>.7?{r:126,g:64,b:20}:{r:194,g:176,b:142}),s>.15&&X<1.12&&d[Dt]>.25&&(it+Mt&3)===0&&(G={r:Math.min(255,G.r+42),g:Math.min(255,G.g+34),b:Math.min(255,G.b+16)});else{if(G=pc(t,X),t==="steak"&&P>.01){const ot=X<.72?ue({r:246,g:232,b:216},{r:222,g:164,b:84},X/.72):ue({r:222,g:164,b:84},{r:86,g:42,b:16},(X-.72)/.6);G=ue(G,ot,P*(X>1.2?.32:.82))}else if(t==="gyoza"&&P>.01){const ot=u==="A"?X>.5?{r:194,g:108,b:26}:{r:252,g:242,b:216}:X>.65?{r:184,g:98,b:24}:{r:255,g:249,b:236};if(G=ue(G,ot,P*.48),bt>.05){const It=X>.75?{r:106,g:50,b:16}:{r:178,g:158,b:126};G=ue(G,It,bt*.64)}}const ht=p[Dt]*Gt*26;if(G.r=yt(G.r+ht,0,255),G.g=yt(G.g+ht*.82,0,255),G.b=yt(G.b+ht*.58,0,255),s>.05&&X<1.16){const ot=Math.max(0,d[Dt]+.16)*s*(1-yt((X-.92)/.28,0,1));G.r=Math.min(255,G.r+ot*44),G.g=Math.min(255,G.g+ot*32),G.b=Math.min(255,G.b+ot*14)}}const tt=dt*4;if(z[tt]=G.r,z[tt+1]=G.g,z[tt+2]=G.b,z[tt+3]=a?Math.round(f[dt]*255):255,N){const ht=Gt*(.35+p[dt]*.55+Math.abs(d[dt])*.45),ot=X>1.12?yt((X-1.12)/.25,0,1)*(.28-p[dt]*.4):0,It=_&&X>1.04?_[dt]*.4:0,pt=yt(m[dt]*.62+ht*.46-ot*.35-It,0,1),C=Math.round(pt*255);I[tt]=C,I[tt+1]=C,I[tt+2]=C,I[tt+3]=255;let b;t==="phone"&&u==="A"&&X<.4?b=Qe(.1,.26,X/.4):X<.45?b=Qe(.24,.34,X/.45):X<1.05?b=Qe(.34,.52,(X-.45)/.6):b=Qe(.52,.94,yt((X-1.05)/.26,0,1)),t==="steak"?b=yt(b-P*.12+p[dt]*.08,.16,.96):t==="mini-pan"?b=yt(b+.16+p[dt]*.1-s*.08,.28,.96):b=yt(b+p[dt]*.08-s*.06,.08,.96);const V=Math.round(b*255);w[tt]=V,w[tt+1]=V,w[tt+2]=V,w[tt+3]=255}}}A.putImageData(T,0,0),N&&(S.putImageData(D,0,0),R.putImageData(x,0,0))}function xc(i,t,e,n="pbr"){const r=i.width,s=i.height,a=t.kind==="phone"?Math.max(r,120):Math.max(r,128),o=t.kind==="phone"?Math.max(s,210):Math.max(s,96),l=kv(t.kind,t.seed+(e==="B"?77:0),a,o,e),c=e==="A"?t.faceA:t.faceB,h=e==="A"?t.faceB:t.faceA;let u=0;for(let v=0;v<h.length;v+=1)h[v]>u&&(u=h[v]);Nv(l,t.kind,c,t.cols,t.rows,.38,!1,n,u);const d=i.getContext("2d");if(!d)return;d.clearRect(0,0,r,s),d.imageSmoothingEnabled=n!=="pixel",d.save();const p=n==="cel"?"#1C1917":"rgba(28, 23, 21, 0.34)",g=n==="cel"?2.4:1.8;if(t.kind==="steak")d.beginPath(),d.moveTo(r*.12,s*.42),d.bezierCurveTo(r*.08,s*.14,r*.36,s*.05,r*.62,s*.12),d.bezierCurveTo(r*.88,s*.18,r*.96,s*.46,r*.88,s*.68),d.bezierCurveTo(r*.78,s*.92,r*.5,s*.88,r*.36,s*.82),d.bezierCurveTo(r*.18,s*.88,r*.06,s*.68,r*.12,s*.42),d.closePath(),d.clip(),d.drawImage(l.canvas,0,0,r,s),d.strokeStyle=p,d.lineWidth=g,d.stroke();else if(t.kind==="gyoza")d.beginPath(),d.moveTo(r*.04,s*.74),d.bezierCurveTo(r*.12,s*.18,r*.36,s*.06,r*.5,s*.08),d.bezierCurveTo(r*.64,s*.06,r*.88,s*.18,r*.96,s*.74),d.bezierCurveTo(r*.82,s*.88,r*.66,s*.64,r*.5,s*.64),d.bezierCurveTo(r*.34,s*.64,r*.18,s*.88,r*.04,s*.74),d.closePath(),d.clip(),d.drawImage(l.canvas,0,0,r,s),d.strokeStyle=p,d.lineWidth=g,d.stroke();else if(t.kind==="phone"){const v=Math.min(r*.58,s*.56),m=s*.92,f=(r-v)*.5,M=(s-m)*.5;Te(d,f,M,v,m,v*.18),d.clip(),d.drawImage(l.canvas,f,M,v,m),d.strokeStyle=p,d.lineWidth=g,d.stroke()}else if(t.kind==="tv"){d.strokeStyle="#383532",d.lineWidth=2,d.beginPath(),d.moveTo(r*.5,s*.22),d.lineTo(r*.34,s*.05),d.moveTo(r*.5,s*.22),d.lineTo(r*.66,s*.05),d.stroke(),d.fillStyle="#383532",d.beginPath(),d.arc(r*.34,s*.05,2.2,0,Math.PI*2),d.arc(r*.66,s*.05,2.2,0,Math.PI*2),d.fill();const v=r*.14,m=s*.2,f=r*.72,M=s*.72;Te(d,v,m,f,M,10),d.clip(),d.drawImage(l.canvas,v,m,f,M),d.strokeStyle=p,d.lineWidth=g,d.stroke()}else{const v=Math.min(r*.34,s*.42),m=r*.4,f=s*.5;Te(d,m+v*.76,f-v*.18,v*.92,v*.36,v*.16),d.fillStyle="#2B3037",d.fill(),d.strokeStyle=p,d.lineWidth=1.4,d.stroke(),d.beginPath(),d.ellipse(m+v*1.46,f,v*.11,v*.06,0,0,Math.PI*2),d.fillStyle="#ECE6DA",d.fill(),d.beginPath(),d.arc(m,f,v,0,Math.PI*2),d.clip(),d.drawImage(l.canvas,m-v,f-v,v*2,v*2),d.strokeStyle=p,d.lineWidth=g,d.stroke()}d.restore()}function Bv(i){switch(i){case"steak":return 0;case"gyoza":return 1;case"phone":return 2;case"tv":return 3;case"mini-pan":return 4}}function _c(i,t){const e=new Uint8Array(i*t*4);for(let r=0;r<i*t;r+=1)e[r*4+3]=255;const n=new Lr(e,i,t,We,tn);return n.minFilter=we,n.magFilter=we,n.wrapS=Un,n.wrapT=Un,n.generateMipmaps=!1,n.flipY=!1,n.colorSpace=an,n.needsUpdate=!0,{texture:n,data:e}}function gr(i,t){const{data:e,texture:n}=i,r=t.length;let s=0,a=0,o=!1;for(let l=0;l<r;l+=1){const c=t[l];a+=c,c>s&&(s=c);const h=c<=0?0:c>=1.5?1:c/1.5,u=Math.round(h*255),d=l*4;e[d]!==u&&(e[d]=u,e[d+1]=u,e[d+2]=u,o=!0)}return o&&(n.needsUpdate=!0),{maxCook:s,avgCook:r>0?a/r:0,changed:o}}const Ov=`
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
  } else {
    // mini-pan
    c0 = vec3(52.0, 57.0, 64.0) / 255.0;
    c1 = vec3(112.0, 82.0, 48.0) / 255.0;
    c2 = vec3(194.0, 120.0, 38.0) / 255.0;
    c3 = vec3(156.0, 76.0, 22.0) / 255.0;
    c4 = vec3(68.0, 32.0, 16.0) / 255.0;
    c5 = vec3(22.0, 18.0, 17.0) / 255.0;
    s1 = 0.45; s2 = 0.78; s3 = 1.02; s4 = 1.18; s5 = 1.34;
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
  } else {
    c0 = vec3(66.0, 72.0, 82.0) / 255.0;
    c1 = vec3(158.0, 112.0, 56.0) / 255.0;
    c2 = vec3(216.0, 134.0, 42.0) / 255.0;
    c3 = vec3(118.0, 58.0, 24.0) / 255.0;
    c4 = vec3(34.0, 28.0, 26.0) / 255.0;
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
`;function Gv(i){const t=i==="pbr"?0:i==="cel"?1:2;return`
vec2 szUv = clamp(vMaillardUv, 0.0, 1.0);
vec2 szSampleUv = szUv;
#if ${t} == 2
  vec2 szPixGrid = (uFoodKind > 1.5 && uFoodKind < 3.5) ? vec2(54.0, 88.0) : vec2(44.0, 34.0);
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
#if ${t} == 0
  szMaillardCol = szSamplePbrRamp(uFoodKind, szMottledCook);
#elif ${t} == 1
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
} else if (uFoodKind > 3.5) {
  // MINI-PAN: seasoned iron -> copper-gold caramel glaze -> char while keeping embossed rings clear
  float searMix = clamp((szMottledCook - 0.18) / 0.66, 0.0, 0.82);
  szFinalRgb = mix(szBaseCol, szMaillardCol, searMix);
  if (szMottledCook > 0.65 && szMottledCook < 1.12) {
    szFinalRgb = mix(szFinalRgb, szSrgbToLinear(vec3(224.0, 146.0, 44.0) / 255.0), szDet * 0.30);
  }
} else {
  // PHONE FACE B / TV FACE B
  float searMix = clamp((szMottledCook - 0.16) / 0.72, 0.0, 0.85);
  szFinalRgb = mix(szBaseCol, szMaillardCol, searMix);
}

// Style-specific micro-blister, cel comic highlights & pixel quantization
#if ${t} == 0
  float szBlisterDelta = szBlister * szSearAct * 0.065;
  szFinalRgb = clamp(szFinalRgb + vec3(szBlisterDelta, szBlisterDelta * 0.82, szBlisterDelta * 0.56), 0.0, 1.0);
  if (uOilSheen > 0.05 && szMottledCook < 1.16) {
    float oilGlint = max(0.0, szMottle + 0.16) * uOilSheen * (1.0 - smoothstep(0.92, 1.20, szMottledCook));
    szFinalRgb = min(vec3(1.0), szFinalRgb + vec3(0.14, 0.09, 0.03) * oilGlint);
  }
#elif ${t} == 1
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
} else if (uFoodKind > 3.5) {
  szRoughness = clamp(szRoughness + 0.14 + szBlister * 0.08 - uOilSheen * 0.08, 0.28, 0.96);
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
`}function Ta(i,t,e){const n=`sizzle-maillard-${t}-v1`;i.customProgramCacheKey=()=>n,i.onBeforeCompile=r=>{r.uniforms.uThermalMap=e.uThermalMap,r.uniforms.uAuxMap=e.uAuxMap,r.uniforms.uGridSize=e.uGridSize,r.uniforms.uFoodKind=e.uFoodKind,r.uniforms.uFaceIndex=e.uFaceIndex,r.uniforms.uSeed=e.uSeed,r.uniforms.uTime=e.uTime,r.uniforms.uOilSheen=e.uOilSheen,r.uniforms.uAmbientHeat=e.uAmbientHeat,r.uniforms.uMaxCook=e.uMaxCook,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vMaillardUv;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMaillardUv = uv;`);let s=r.fragmentShader.replace("#include <common>",`#include <common>
${Ov}`).replace("#include <map_fragment>",Gv(t)).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += szEmissive;`);t==="pbr"&&(s=s.replace("#include <roughnessmap_fragment>","float roughnessFactor = szRoughness;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = szPerturbNormal(-vViewPosition, normal, szBumpHeight, faceDirection);`)),r.fragmentShader=s}}function yc(i){const t={uThermalMap:{value:i.thermalTex},uAuxMap:{value:i.auxTex},uGridSize:{value:new nt(i.cols,i.rows)},uFoodKind:{value:Bv(i.kind)},uFaceIndex:{value:i.face==="A"?0:1},uSeed:{value:i.seed},uTime:{value:0},uOilSheen:{value:.54},uAmbientHeat:{value:0},uMaxCook:{value:0}},e=new yh({map:i.baseTex,roughness:.42,metalness:i.kind==="mini-pan"?i.face==="A"?.36:.42:i.kind==="phone"?i.face==="A"?.14:.26:.02,clearcoat:i.kind==="phone"&&i.face==="A"?.65:.18,clearcoatRoughness:.24,envMapIntensity:i.kind==="phone"?1.2:.9});Ta(e,"pbr",t);const n=new be({map:i.baseTex,gradientMap:i.celGradientMap});Ta(n,"cel",t);const r=new be({map:i.baseTex,gradientMap:i.pixelGradientMap});return Ta(r,"pixel",t),{pbr:e,cel:n,pixel:r,uniforms:t}}const Ea=`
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
  wallMask = 1.0 - smoothstep(${(Ve*.89).toFixed(3)}, ${(Ve*.945).toFixed(3)}, panR);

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
`;function Hv(){const i={uTime:{value:0},uOilCenter:{value:new nt(0,0)},uOilRadius:{value:.48},uOilFlow:{value:new nt(0,0)},uSizzleHeat:{value:.5},uOpacity:{value:1},uFoodContacts:{value:[new te,new te,new te,new te]},uContactCount:{value:0}},t=new yh({color:16763992,roughness:.04,metalness:.06,clearcoat:1,clearcoatRoughness:.02,ior:1.47,reflectivity:1,envMapIntensity:2.5,transparent:!0,opacity:.92,depthWrite:!1});t.customProgramCacheKey=()=>"sizzle-oil-pbr-v1",t.onBeforeCompile=r=>{r.uniforms.uTime=i.uTime,r.uniforms.uOilCenter=i.uOilCenter,r.uniforms.uOilRadius=i.uOilRadius,r.uniforms.uOilFlow=i.uOilFlow,r.uniforms.uSizzleHeat=i.uSizzleHeat,r.uniforms.uOpacity=i.uOpacity,r.uniforms.uFoodContacts=i.uFoodContacts,r.uniforms.uContactCount=i.uContactCount,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPanXZ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPanXZ = vec2(position.x, -position.y);`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
${Ea}`).replace("#include <map_fragment>",`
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
totalEmissiveRadiance += szOilEmissive;`)};const e=new vn({uniforms:{uTime:i.uTime,uOilCenter:i.uOilCenter,uOilRadius:i.uOilRadius,uOilFlow:i.uOilFlow,uSizzleHeat:i.uSizzleHeat,uOpacity:i.uOpacity,uFoodContacts:i.uFoodContacts,uContactCount:i.uContactCount},vertexShader:`
      varying vec2 vPanXZ;
      void main() {
        vPanXZ = vec2(position.x, -position.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Ea}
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
    `,transparent:!0,depthWrite:!1,toneMapped:!1}),n=new vn({uniforms:{uTime:i.uTime,uOilCenter:i.uOilCenter,uOilRadius:i.uOilRadius,uOilFlow:i.uOilFlow,uSizzleHeat:i.uSizzleHeat,uOpacity:i.uOpacity,uFoodContacts:i.uFoodContacts,uContactCount:i.uContactCount},vertexShader:`
      varying vec2 vPanXZ;
      void main() {
        vPanXZ = vec2(position.x, -position.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Ea}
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
    `,transparent:!0,depthWrite:!1,toneMapped:!1});return{pbr:t,cel:e,pixel:n,uniforms:i}}function In(i,t,e){return i<t?t:i>e?e:i}function Mc(i){const t=i.length,e=new Uint8Array(t*4);for(let r=0;r<t;r+=1){const s=In(Math.round(i[r]),0,255);e[r*4]=s,e[r*4+1]=s,e[r*4+2]=s,e[r*4+3]=255}const n=new Lr(e,t,1,We);return n.minFilter=ee,n.magFilter=ee,n.generateMipmaps=!1,n.colorSpace=an,n.needsUpdate=!0,n}function wa(i,t){const e=i.getAttribute("position"),n=i.getAttribute("normal");let r=null,s=n;s||(r=i.clone(),r.computeVertexNormals(),s=r.getAttribute("normal"));const a=new Map,o=e.count,l=new Array(o);for(let u=0;u<o;u+=1){const d=e.getX(u),p=e.getY(u),g=e.getZ(u),v=`${Math.round(d*2e3)},${Math.round(p*2e3)},${Math.round(g*2e3)}`;l[u]=v;const m=s.getX(u),f=s.getY(u),M=s.getZ(u),y=a.get(v);y?(y[0]+=m,y[1]+=f,y[2]+=M):a.set(v,[m,f,M])}const c=new Float32Array(o*3);for(let u=0;u<o;u+=1){const d=a.get(l[u]),p=Math.hypot(d[0],d[1],d[2])||1;c[u*3]=e.getX(u)+d[0]/p*t,c[u*3+1]=e.getY(u)+d[1]/p*t,c[u*3+2]=e.getZ(u)+d[2]/p*t}const h=new Ye;return h.setAttribute("position",new Xe(c,3)),i.index&&h.setIndex(i.index.clone()),r&&r.dispose(),h}function Vv(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=256,n.height=256;const r=n.getContext("2d");e.fillStyle="#ECE6DA",e.fillRect(0,0,256,256),r.fillStyle="#808080",r.fillRect(0,0,256,256);for(let l=0;l<256;l+=3){const c=l%6===0;e.fillStyle=c?"rgba(126, 110, 90, 0.07)":"rgba(255, 252, 245, 0.2)",e.fillRect(0,l,256,1),r.fillStyle=c?"#6e6e6e":"#969696",r.fillRect(0,l,256,1)}for(let l=0;l<256;l+=3){const c=l%6===0;e.fillStyle=c?"rgba(122, 106, 86, 0.06)":"rgba(255, 250, 240, 0.16)",e.fillRect(l,0,1,256),r.fillStyle=c?"#707070":"#909090",r.fillRect(l,0,1,256)}let s=4219;for(let l=0;l<820;l+=1){s=s*16807%2147483647;const c=s%256;s=s*16807%2147483647;const h=s%256;e.fillStyle=l%2===0?"rgba(105, 90, 72, 0.08)":"rgba(255, 255, 255, 0.12)",e.fillRect(c,h,2,1)}const a=new Pe(t);a.wrapS=Fe,a.wrapT=Fe,a.repeat.set(9,9),a.colorSpace=he;const o=new Pe(n);return o.wrapS=Fe,o.wrapT=Fe,o.repeat.set(9,9),{map:a,bumpMap:o}}function Wv(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#F6F0E1",e.fillRect(0,0,256,256),e.fillStyle="rgba(218, 194, 158, 0.34)",e.fillRect(0,0,256,64),e.fillRect(0,128,256,64),e.fillRect(0,0,64,256),e.fillRect(128,0,64,256),e.strokeStyle="rgba(92, 74, 58, 0.24)",e.lineWidth=1.6;for(const s of[0,64,128,192]){e.beginPath();for(let a=0;a<=256;a+=16){const o=Math.sin(a*.08+s)*1.1;a===0?e.moveTo(a,s+o):e.lineTo(a,s+o)}e.stroke(),e.beginPath();for(let a=0;a<=256;a+=16){const o=Math.cos(a*.08+s)*1.1;a===0?e.moveTo(s+o,a):e.lineTo(s+o,a)}e.stroke()}let n=31337;e.fillStyle="rgba(84, 68, 52, 0.08)";for(let s=0;s<420;s+=1){n=n*16807%2147483647;const a=n%256;n=n*16807%2147483647;const o=n%256;e.fillRect(a,o,2,2)}const r=new Pe(t);return r.wrapS=Fe,r.wrapT=Fe,r.repeat.set(8,8),r.colorSpace=he,r}function Xv(){const t=document.createElement("canvas");t.width=32,t.height=32;const e=t.getContext("2d"),n=16;for(let s=0;s<2;s+=1)for(let a=0;a<2;a+=1){const o=(a+s)%2===0;e.fillStyle=o?"#EFE4CF":"#DFCFAF",e.fillRect(a*n,s*n,n,n),e.fillStyle=o?"#F8F0DF":"#E9DCBE",e.fillRect(a*n,s*n,n,1),e.fillRect(a*n,s*n,1,n),e.fillStyle=o?"#D6C6A6":"#C8B592",e.fillRect(a*n,s*n+n-1,n,1),e.fillRect(a*n+n-1,s*n,1,n)}const r=new Pe(t);return r.wrapS=Fe,r.wrapT=Fe,r.repeat.set(14,14),r.minFilter=ee,r.magFilter=ee,r.generateMipmaps=!1,r.colorSpace=he,r}function Yv(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=e.createImageData(256,256),r=document.createElement("canvas");r.width=256,r.height=256;const s=r.getContext("2d"),a=s.createImageData(256,256);let o=9001;for(let D=0;D<256;D+=1)for(let S=0;S<256;S+=1){o=o*16807%2147483647;const x=o%255/255,R=Math.sin(S*.22+Math.cos(D*.17)*2.1)*.5+Math.cos(D*.24-Math.sin(S*.19)*1.9)*.5,z=x<.08?-.35:0,I=In(Math.round((.52+(x-.5)*.62+R*.14+z)*255),10,250),w=In(Math.round((.54+(1-x)*.24-R*.06)*255),85,225),N=(D*256+S)*4;n.data[N]=I,n.data[N+1]=I,n.data[N+2]=I,n.data[N+3]=255,a.data[N]=w,a.data[N+1]=w,a.data[N+2]=w,a.data[N+3]=255}e.putImageData(n,0,0),s.putImageData(a,0,0);const l=new Pe(t);l.wrapS=Fe,l.wrapT=Fe,l.repeat.set(7,7);const c=new Pe(r);c.wrapS=Fe,c.wrapT=Fe,c.repeat.set(7,7);const h=256,u=document.createElement("canvas");u.width=h,u.height=h;const d=u.getContext("2d"),p=d.createImageData(h,h),g=document.createElement("canvas");g.width=h,g.height=h;const v=g.getContext("2d"),m=v.createImageData(h,h),f=document.createElement("canvas");f.width=h,f.height=h;const M=f.getContext("2d"),y=M.createImageData(h,h);let _=17731;for(let D=0;D<h;D+=1){const S=D/(h-1)*2-1;for(let x=0;x<h;x+=1){const R=x/(h-1)*2-1,z=Math.hypot(R,S),I=Math.atan2(S,R);_=_*16807%2147483647;const w=_%255/255,N=Math.sin(z*110)*.5+.5,U=Math.sin(R*5.2+Math.cos(S*4.4))*.5+.5,W=In(1-z*.88,0,1),k=18+w*9+N*3+(1-W)*8,K=3,Z=(D*h+x)*4;p.data[Z]=In(Math.round(k+W*2),14,46),p.data[Z+1]=In(Math.round(k+1),15,48),p.data[Z+2]=In(Math.round(k+K),18,54),p.data[Z+3]=255;const at=In(.26+(1-W)*.3+(w-.5)*.16-U*.06,.18,.8),ut=Math.round(at*255);m.data[Z]=ut,m.data[Z+1]=ut,m.data[Z+2]=ut,m.data[Z+3]=255;const Mt=In(.5+(w-.5)*.44+(N-.5)*.14+Math.sin(I*14+z*18)*.04,.08,.92),Y=Math.round(Mt*255);y.data[Z]=Y,y.data[Z+1]=Y,y.data[Z+2]=Y,y.data[Z+3]=255}}d.putImageData(p,0,0),v.putImageData(m,0,0),M.putImageData(y,0,0);const L=new Pe(u);L.colorSpace=he;const T=new Pe(g),A=new Pe(f);return{bumpMap:l,roughnessMap:c,floorMap:L,floorRoughnessMap:T,floorBumpMap:A}}function qv(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=e.createImageData(64,64);let r=6021;for(let a=0;a<4096;a+=1){r=r*16807%2147483647;const o=r%100,l=o<18?30:o>84?58:42,c=a*4;n.data[c]=l,n.data[c+1]=l+2,n.data[c+2]=l+7,n.data[c+3]=255}e.putImageData(n,0,0);const s=new Pe(t);return s.wrapS=Fe,s.wrapT=Fe,s.repeat.set(3,3),s.minFilter=ee,s.magFilter=ee,s.generateMipmaps=!1,s.colorSpace=he,s}function Gi(i,t,e){const r=document.createElement("canvas");r.width=128,r.height=128;const s=r.getContext("2d"),a=s.createRadialGradient(128/2,128/2,2,128/2,128/2,128/2);a.addColorStop(0,i),a.addColorStop(.5,t),a.addColorStop(1,e),s.fillStyle=a,s.fillRect(0,0,128,128);const o=new Pe(r);return o.colorSpace=he,o}function $v(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=64/2,r=e.createRadialGradient(n-4,n-4,2,n,n,n-4);r.addColorStop(0,"rgba(255, 252, 232, 0.92)"),r.addColorStop(.45,"rgba(255, 224, 134, 0.52)"),r.addColorStop(.82,"rgba(242, 184, 75, 0.85)"),r.addColorStop(1,"rgba(242, 184, 75, 0.0)"),e.fillStyle=r,e.beginPath(),e.arc(n,n,n-3,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255, 255, 255, 0.96)",e.beginPath(),e.arc(n-7,n-7,5,0,Math.PI*2),e.fill();const s=new Pe(t);return s.colorSpace=he,s}function Sc(i,t,e){const r=document.createElement("canvas");r.width=128,r.height=128;const s=r.getContext("2d"),a=[[64,58,30],[42,68,22],[86,68,22],[54,78,22],[76,78,20]];s.fillStyle=e;for(const[l,c,h]of a)s.beginPath(),s.arc(l,c,h+5,0,Math.PI*2),s.fill();s.fillStyle=i;for(const[l,c,h]of a)s.beginPath(),s.arc(l,c,h,0,Math.PI*2),s.fill();s.fillStyle=t,s.beginPath(),s.arc(64,80,26,.1*Math.PI,.9*Math.PI),s.fill();const o=new Pe(r);return o.colorSpace=he,o}function Zv(){const t=document.createElement("canvas");t.width=96,t.height=96;const e=t.getContext("2d"),n=96/2,r=(a,o)=>{e.beginPath();for(let l=0;l<8;l+=1){const c=l/8*Math.PI*2-Math.PI/2,h=l%2===0?a:o,u=n+Math.cos(c)*h,d=n+Math.sin(c)*h;l===0?e.moveTo(u,d):e.lineTo(u,d)}e.closePath()};r(42,16),e.fillStyle="#1C1917",e.fill(),r(34,12),e.fillStyle="#FFCE47",e.fill(),r(19,7),e.fillStyle="#FFFDF2",e.fill();const s=new Pe(t);return s.colorSpace=he,s}function vr(i,t,e){const r=document.createElement("canvas");r.width=8,r.height=8;const s=r.getContext("2d");e==="square"?(s.fillStyle=t,s.fillRect(1,1,6,6),s.fillStyle=i,s.fillRect(2,2,4,4)):(s.fillStyle=t,s.fillRect(2,1,4,6),s.fillRect(1,2,6,4),s.fillStyle=i,s.fillRect(2,2,4,4));const a=new Pe(r);return a.minFilter=ee,a.magFilter=ee,a.generateMipmaps=!1,a.colorSpace=he,a}function Kv(i,t,e){return new vn({uniforms:{tDiffuse:{value:i},uResolution:{value:new nt(t,e)},uColorSteps:{value:22},uDitherStrength:{value:.62}},vertexShader:`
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
    `,depthTest:!1,depthWrite:!1,toneMapped:!1})}function re(i,t,e){return i<t?t:i>e?e:i}function bc(i,t){if(!i)return t;const e=Number.parseFloat(i.trim());return Number.isFinite(e)&&e>=0?e:t}function Ao(i,t,e){const n=Math.min(e,i*.9,t*.9),r=new es;return r.moveTo(-i+n,-t),r.lineTo(i-n,-t),r.quadraticCurveTo(i,-t,i,-t+n),r.lineTo(i,t-n),r.quadraticCurveTo(i,t,i-n,t),r.lineTo(-i+n,t),r.quadraticCurveTo(-i,t,-i,t-n),r.lineTo(-i,-t+n),r.quadraticCurveTo(-i,-t,-i+n,-t),r}function Jv(i,t,e){if(i==="phone")return Ao(t,e,t*.28);if(i==="tv")return Ao(t,e,Math.min(t,e)*.22);if(i==="mini-pan"){const r=new es;return r.absarc(0,0,t,0,Math.PI*2,!1),r}const n=new es;return i==="steak"?(n.moveTo(-t*.84,-e*.14),n.bezierCurveTo(-t*.96,e*.56,-t*.42,e*.98,t*.16,e*.86),n.bezierCurveTo(t*.78,e*.74,t*1.02,e*.22,t*.84,-e*.34),n.bezierCurveTo(t*.66,-e*.86,t*.08,-e*.78,-t*.22,-e*.68),n.bezierCurveTo(-t*.58,-e*.82,-t*.92,-e*.54,-t*.84,-e*.14)):(n.moveTo(-t*1.04,-e*.42),n.bezierCurveTo(-t*.9,e*.68,-t*.36,e*1.16,0,e*1.12),n.bezierCurveTo(t*.36,e*1.16,t*.9,e*.68,t*1.04,-e*.42),n.bezierCurveTo(t*.78,-e*.88,t*.38,-e*.48,0,-e*.44),n.bezierCurveTo(-t*.38,-e*.48,-t*.78,-e*.88,-t*1.04,-e*.42)),n}function jv(i){const t=Jv(i.kind,i.halfW,i.halfH),e=i.kind==="phone"?.0085:i.kind==="tv"?.02:i.kind==="mini-pan"?.012:Math.min(i.thickness*.3,.024),n=Math.max(.008,i.thickness-e*2),r=new qi(t,{depth:n,bevelEnabled:!0,bevelThickness:e,bevelSize:e*(i.kind==="phone"?.65:.95),bevelSegments:i.kind==="phone"?2:3,curveSegments:i.kind==="gyoza"?32:i.kind==="mini-pan"?40:24});r.translate(0,0,-n*.5),r.rotateX(-Math.PI/2);const s=r.index!==null,a=s?r.toNonIndexed():r;if(s&&r.dispose(),i.kind==="gyoza"){const M=a.getAttribute("position");a.computeBoundingBox();const y=a.boundingBox,_=Math.max(.001,y.max.x-y.min.x),L=Math.max(.001,y.max.z-y.min.z),T=y.min.y,A=y.max.y,D=Math.max(.001,A-T);for(let S=0;S<M.count;S+=1){const x=M.getX(S),R=M.getY(S),z=M.getZ(S),I=re((R-T)/D,0,1);if(I>.28){const w=re((x-y.min.x)/_,0,1),N=re((z-y.min.z)/L,0,1),U=Math.sin(w*Math.PI),W=Math.sin(re(N,0,1)*Math.PI)*U,k=re(1-Math.abs(N-.24)/.28,0,1)*U,K=Math.sin((w-.5)*7*Math.PI),Z=(.018+K*.0085)*k,at=re((I-.28)/.72,0,1),ut=R+(W*.038+Z)*at;M.setY(S,ut),k>.1&&M.setZ(S,z+K*.0045*k*at)}}M.needsUpdate=!0}a.computeVertexNormals();const o=a.getAttribute("position"),l=a.getAttribute("normal"),c=o.count/3;a.computeBoundingBox();const h=a.boundingBox,u=Math.max(.001,h.max.x-h.min.x),d=Math.max(.001,h.max.z-h.min.z),p=[[],[],[]];for(let M=0;M<c;M+=1){const y=M*3,_=(l.getY(y)+l.getY(y+1)+l.getY(y+2))/3;_<-.52?p[0].push(M):_>.42?p[1].push(M):p[2].push(M)}const g=new Float32Array(o.count*3),v=new Float32Array(o.count*3),m=new Float32Array(o.count*2);let f=0;a.clearGroups();for(let M=0;M<3;M+=1){const y=p[M],_=f;for(let L=0;L<y.length;L+=1){const T=y[L];for(let A=0;A<3;A+=1){const D=T*3+A,S=o.getX(D),x=o.getY(D),R=o.getZ(D);g[f*3]=S,g[f*3+1]=x,g[f*3+2]=R,v[f*3]=l.getX(D),v[f*3+1]=l.getY(D),v[f*3+2]=l.getZ(D);const z=(S-h.min.x)/u,I=(R-h.min.z)/d,w=M===0?1-z:z,N=1-I;m[f*2]=re(w,0,1),m[f*2+1]=re(N,0,1),f+=1}}y.length>0&&a.addGroup(_,y.length*3,M)}return a.setAttribute("position",new Xe(g,3)),a.setAttribute("normal",new Xe(v,3)),a.setAttribute("uv",new Xe(m,2)),a}function xr(i,t){const e=t==="cel"?1.1:1,n=i==="steak"?new Pt(12078148):i==="gyoza"?new Pt(15919314):i==="phone"?new Pt(10266272):i==="tv"?new Pt(12956562):new Pt(2632755);return e!==1&&n.multiplyScalar(e),n}function Qv(i,t){if(t==="cel")switch(i){case"steak":return new Pt(10112286);case"gyoza":return new Pt(14192180);case"phone":return new Pt(12877872);case"tv":return new Pt(13139500);case"mini-pan":return new Pt(12086820)}switch(i){case"steak":return new Pt(7223834);case"gyoza":return new Pt(12944696);case"phone":return new Pt(10906152);case"tv":return new Pt(10905636);case"mini-pan":return new Pt(10246687)}}function tx(i){switch(i){case"phone":return[160,288];case"tv":return[192,160];case"mini-pan":return[160,160];case"gyoza":return[160,108];default:return[128,84]}}function ex(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=128*.5,r=128*.52;e.fillStyle="#FFFFFF",e.beginPath();for(let o=0;o<=48;o+=1){const l=o/48*Math.PI*2,c=.92+.08*Math.sin(l*7)+.05*Math.cos(l*11),h=128*.45*c,u=128*.36*c,d=n+Math.cos(l)*h,p=r+Math.sin(l)*u;o===0?e.moveTo(d,p):e.lineTo(d,p)}e.closePath(),e.fill(),e.globalCompositeOperation="destination-out";let s=8841;for(let o=0;o<42;o+=1){s=s*16807%2147483647;const l=s%1e3/1e3*Math.PI*2;s=s*16807%2147483647;const c=.56+s%1e3/1e3*.34;s=s*16807%2147483647;const h=2.2+s%100/100*4.5,u=n+Math.cos(l)*128*.42*c,d=r+Math.sin(l)*128*.33*c;e.beginPath(),e.arc(u,d,h,0,Math.PI*2),e.fill()}e.globalCompositeOperation="source-over";const a=new Pe(t);return a.colorSpace=he,a}function nx(i,t){const e=new Bn(i*2.42,t*2.34);return e.rotateX(-Math.PI/2),e}class ix{container;renderer;scene;camera;envTex;hemiLight;sunKey;rimWarm;oilSpecLight;celGradientMap;pixelGradientMap;celOutlineMat;celFoodOutlineMat;panGroup;handleGroup;panFloorGlowMat;burnerGlowMat;oilMesh;oilStyleMats;plateGroup;resizeObserver=null;styledBindings=[];celOutlines=[];ownedTextures=[];ownedMaterials=[];ownedGeometries=[];foodGroup;foodVisuals=new Map;currentPresetKey="";particles=[];particleCursor=0;particleEmitAccum=0;bubbleEmitAccum=0;particleTexByStyle;foodShadowTex;gyozaSkirtTex;pixelTarget;pixelBlitScene;pixelBlitCamera;pixelBlitMat;pixelBufW=320;pixelBufH=240;artStyle;plateBlend=0;particleSeed=777;baseCamPos=new F;baseCamLookAt=new F;lastImpulseTick=-1;hitstopRemain=0;hitstopSquashBoost=0;camRecoilY=0;camRecoilVy=0;camRecoilX=0;camRecoilVx=0;panLaunchBoost=0;tmpWorldPos=new F;tmpCharColor=new Pt(2300953);tmpVecA=new F;tmpVecB=new F;tmpVecC=new F;tmpPanCenter=new F;constructor(t,e="pbr"){this.container=t,this.artStyle=e,this.renderer=new Pv({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Gc,this.renderer.toneMapping=Va,this.renderer.toneMappingExposure=1.08,this.renderer.outputColorSpace=he,this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.renderer.domElement.style.touchAction="none",this.container.appendChild(this.renderer.domElement),this.scene=new Mo,this.scene.background=new Pt("#ECE6DA");const n=new Eo(this.renderer);this.envTex=n.fromScene(new Lv,.04).texture,this.scene.environment=this.envTex,this.scene.environmentIntensity=.65,n.dispose(),this.camera=new je(34,1,.1,30),this.celGradientMap=this.trackTex(Mc([84,186,255])),this.pixelGradientMap=this.trackTex(Mc([72,138,204,255])),this.celOutlineMat=this.trackMat(new Jn({color:1841431,side:ze})),this.celFoodOutlineMat=this.trackMat(new Jn({color:1841431,side:ze})),this.hemiLight=new Wf(16775920,10192752,.92),this.scene.add(this.hemiLight),this.sunKey=new Vl(16774110,2.05),this.sunKey.position.set(2.8,5.8,2.4),this.sunKey.castShadow=!0,this.sunKey.shadow.mapSize.set(1024,1024),this.sunKey.shadow.camera.near=1,this.sunKey.shadow.camera.far=14,this.sunKey.shadow.camera.left=-3,this.sunKey.shadow.camera.right=3,this.sunKey.shadow.camera.top=3,this.sunKey.shadow.camera.bottom=-3,this.sunKey.shadow.bias=-8e-4,this.scene.add(this.sunKey),this.rimWarm=new Vl(16763798,.72),this.rimWarm.position.set(-2.6,2.6,-2),this.scene.add(this.rimWarm),this.oilSpecLight=new Sh(16774364,1.55,8),this.oilSpecLight.position.set(1.15,2.6,1.05),this.scene.add(this.oilSpecLight);const r=Vv();this.trackTex(r.map),this.trackTex(r.bumpMap);const s=this.trackTex(Wv()),a=this.trackTex(Xv()),o=this.trackGeo(new Bn(20,20)),l={pbr:this.trackMat(new rn({map:r.map,bumpMap:r.bumpMap,bumpScale:.008,roughness:.9,metalness:0})),cel:this.trackMat(new be({map:s,gradientMap:this.celGradientMap})),pixel:this.trackMat(new be({map:a,gradientMap:this.pixelGradientMap}))},c=new Ot(o,l[this.artStyle]);c.rotation.x=-Math.PI/2,c.position.y=-.46,c.receiveShadow=!0,this.scene.add(c),this.styledBindings.push({mesh:c,materials:l});const h=new xn;h.position.y=-.446;const u={pbr:this.trackMat(new rn({color:2369324,roughness:.78,metalness:.38})),cel:this.trackMat(new be({color:3488066,gradientMap:this.celGradientMap})),pixel:this.trackMat(new be({color:3290688,gradientMap:this.pixelGradientMap}))},d=this.trackGeo(new zn(.86,.022,10,48)),p=new Ot(d,u[this.artStyle]);p.rotation.x=Math.PI/2,h.add(p),this.styledBindings.push({mesh:p,materials:u});const g=this.trackGeo(new zn(.46,.018,10,36)),v=new Ot(g,u[this.artStyle]);v.rotation.x=Math.PI/2,h.add(v),this.styledBindings.push({mesh:v,materials:u});const m=this.trackGeo(new Gn(.026,.02,.88));for(let it=0;it<6;it+=1){const dt=new Ot(m,u[this.artStyle]);dt.rotation.y=it/6*Math.PI,h.add(dt),this.styledBindings.push({mesh:dt,materials:u})}const f=this.trackTex(Gi("rgba(232, 83, 42, 0.76)","rgba(232, 118, 42, 0.30)","rgba(232, 83, 42, 0.0)"));this.burnerGlowMat=this.trackMat(new Jn({map:f,transparent:!0,depthWrite:!1,blending:wr,opacity:.6}));const M=new Ot(this.trackGeo(new Bn(2.15,2.15)),this.burnerGlowMat);M.rotation.x=-Math.PI/2,M.position.y=.005,h.add(M),this.scene.add(h),this.panGroup=new xn,this.scene.add(this.panGroup);const y=Yv();this.trackTex(y.bumpMap),this.trackTex(y.roughnessMap),this.trackTex(y.floorMap),this.trackTex(y.floorRoughnessMap),this.trackTex(y.floorBumpMap);const _=this.trackTex(qv()),L={pbr:this.trackMat(new rn({color:2106152,roughness:.88,roughnessMap:y.roughnessMap,metalness:.44,bumpMap:y.bumpMap,bumpScale:.022,envMapIntensity:.85})),cel:this.trackMat(new be({color:3488322,gradientMap:this.celGradientMap})),pixel:this.trackMat(new be({map:_,color:12765394,gradientMap:this.pixelGradientMap}))},T={pbr:this.trackMat(new rn({color:3093563,roughness:.68,roughnessMap:y.roughnessMap,metalness:.56,bumpMap:y.bumpMap,bumpScale:.015,envMapIntensity:1.05})),cel:this.trackMat(new be({color:4936028,gradientMap:this.celGradientMap})),pixel:this.trackMat(new be({map:_,color:14476012,gradientMap:this.pixelGradientMap}))},A={pbr:this.trackMat(new rn({map:y.floorMap,roughness:.92,roughnessMap:y.floorRoughnessMap,metalness:.36,bumpMap:y.floorBumpMap,bumpScale:.018,envMapIntensity:1.15})),cel:this.trackMat(new be({color:2961720,gradientMap:this.celGradientMap})),pixel:this.trackMat(new be({map:_,color:11449534,gradientMap:this.pixelGradientMap}))},D=[new nt(0,-.055),new nt(.94,-.055),new nt(1.06,.02),new nt(1.13,fn+.015),new nt(1.095,fn+.03),new nt(1.045,fn+.015),new nt(1.005,.06),new nt(.955,0),new nt(0,0)],S=this.trackGeo(new Es(D,72)),x=new Ot(S,L[this.artStyle]);x.castShadow=!0,x.receiveShadow=!0,this.panGroup.add(x),this.styledBindings.push({mesh:x,materials:L}),this.addCelOutline(x,S,.022);const R=this.trackGeo(new ws(.955,64)),z=new Ot(R,A[this.artStyle]);z.rotation.x=-Math.PI/2,z.position.y=.002,z.receiveShadow=!0,this.panGroup.add(z),this.styledBindings.push({mesh:z,materials:A});const I=this.trackGeo(new zn(1.09,.022,12,72)),w=new Ot(I,T[this.artStyle]);w.rotation.x=Math.PI/2,w.position.y=fn+.014,this.panGroup.add(w),this.styledBindings.push({mesh:w,materials:T}),this.addCelOutline(w,I,.016),this.handleGroup=new xn;const N=this.handleGroup;N.rotation.y=-Math.PI*.27;const U=new es;U.moveTo(0,-.075),U.lineTo(.84,-.058),U.quadraticCurveTo(.98,0,.84,.058),U.lineTo(0,.075),U.closePath();const W=new Dr;W.absellipse(.76,0,.075,.028,0,Math.PI*2,!1,0),U.holes.push(W);const k=this.trackGeo(new qi(U,{depth:.036,bevelEnabled:!0,bevelThickness:.012,bevelSize:.01,bevelSegments:2}));k.rotateX(-Math.PI/2);const K=new Ot(k,T[this.artStyle]);K.position.set(1.05,fn-.01,0),K.rotation.z=.14,K.castShadow=!0,N.add(K),this.styledBindings.push({mesh:K,materials:T}),this.addCelOutline(K,k,.018);const Z=this.trackGeo(new zn(.11,.024,10,24,Math.PI)),at=new Ot(Z,T[this.artStyle]);at.rotation.x=Math.PI/2,at.rotation.z=Math.PI/2,at.position.set(-1.07,fn-.01,0),at.castShadow=!0,N.add(at),this.styledBindings.push({mesh:at,materials:T}),this.addCelOutline(at,Z,.016),this.panGroup.add(N);const ut=this.trackTex(Gi("rgba(232, 83, 42, 0.30)","rgba(210, 96, 36, 0.10)","rgba(232, 83, 42, 0.0)"));this.panFloorGlowMat=this.trackMat(new Jn({map:ut,transparent:!0,depthWrite:!1,blending:wr,opacity:.45}));const Mt=new Ot(this.trackGeo(new ws(Ve*.92,48)),this.panFloorGlowMat);Mt.rotation.x=-Math.PI/2,Mt.position.y=.004,this.panGroup.add(Mt),this.oilStyleMats=Hv(),this.trackMat(this.oilStyleMats.pbr),this.trackMat(this.oilStyleMats.cel),this.trackMat(this.oilStyleMats.pixel);const Y={pbr:this.oilStyleMats.pbr,cel:this.oilStyleMats.cel,pixel:this.oilStyleMats.pixel};this.oilMesh=new Ot(this.trackGeo(new ws(Ve*.945,72)),Y[this.artStyle]),this.oilMesh.rotation.x=-Math.PI/2,this.oilMesh.position.y=.008,this.panGroup.add(this.oilMesh),this.styledBindings.push({mesh:this.oilMesh,materials:Y}),this.foodGroup=new xn,this.panGroup.add(this.foodGroup),this.plateGroup=this.createCeramicPlate(),this.plateGroup.position.set(0,-.445,0),this.plateGroup.visible=!1,this.scene.add(this.plateGroup);const et=this.trackTex($v());this.particleTexByStyle={pbr:{steam:this.trackTex(Gi("rgba(255, 251, 244, 0.56)","rgba(248, 242, 232, 0.22)","rgba(248, 242, 232, 0.0)")),smoke:this.trackTex(Gi("rgba(34, 28, 25, 0.78)","rgba(48, 40, 36, 0.36)","rgba(34, 28, 25, 0.0)")),spark:this.trackTex(Gi("rgba(255, 232, 148, 0.98)","rgba(244, 184, 72, 0.62)","rgba(242, 184, 75, 0.0)")),bubble:et},cel:{steam:this.trackTex(Sc("#FFFDF8","#E9E1D2","#1C1917")),smoke:this.trackTex(Sc("#48403D","#292321","#141110")),spark:this.trackTex(Zv()),bubble:et},pixel:{steam:this.trackTex(vr("#FFFDF6","#DED5C6","puff")),smoke:this.trackTex(vr("#3E3634","#1E1A18","puff")),spark:this.trackTex(vr("#FFF2A6","#F29F28","square")),bubble:this.trackTex(vr("#FFF8CC","#F2B84B","square"))}},this.foodShadowTex=this.trackTex(Gi("rgba(14, 12, 10, 0.62)","rgba(14, 12, 10, 0.28)","rgba(14, 12, 10, 0.0)")),this.gyozaSkirtTex=this.trackTex(ex());for(let it=0;it<84;it+=1){const dt=this.trackMat(new hh({map:this.particleTexByStyle[this.artStyle].steam,transparent:!0,opacity:0,depthWrite:!1})),Dt=new of(dt);Dt.visible=!1,this.scene.add(Dt),this.particles.push({active:!1,kind:"steam",x:0,y:0,z:0,vx:0,vy:0,vz:0,age:0,life:1,scale0:.1,scale1:.4,sprite:Dt,mat:dt})}this.pixelTarget=this.createPixelRenderTarget(this.pixelBufW,this.pixelBufH),this.pixelBlitScene=new Mo,this.pixelBlitCamera=new Vo(-1,1,1,-1,0,1),this.pixelBlitMat=this.trackMat(Kv(this.pixelTarget.texture,this.pixelBufW,this.pixelBufH));const ft=new Ot(this.trackGeo(new Bn(2,2)),this.pixelBlitMat);this.pixelBlitScene.add(ft),this.applyArtStyle(this.artStyle),this.resize(),window.addEventListener("resize",this.resize),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>{this.resize()}),this.resizeObserver.observe(this.container))}getDomElement(){return this.renderer.domElement}getArtStyle(){return this.artStyle}setArtStyle(t){this.artStyle!==t&&(this.artStyle=t,this.applyArtStyle(t))}applyArtStyle(t){t==="pbr"?(this.scene.background=new Pt("#ECE6DA"),this.scene.environment=this.envTex,this.scene.environmentIntensity=.65,this.renderer.toneMapping=Va,this.renderer.toneMappingExposure=1.08,this.hemiLight.intensity=.92,this.sunKey.intensity=2.05,this.rimWarm.intensity=.72,this.oilSpecLight.intensity=1.55,this.renderer.domElement.style.imageRendering="auto"):t==="cel"?(this.scene.background=new Pt("#F5EFE0"),this.scene.environment=null,this.scene.environmentIntensity=0,this.renderer.toneMapping=Sn,this.renderer.toneMappingExposure=1,this.hemiLight.intensity=.85,this.sunKey.intensity=1.85,this.rimWarm.intensity=.22,this.oilSpecLight.intensity=0,this.renderer.domElement.style.imageRendering="auto"):(this.scene.background=new Pt("#E8DEC8"),this.scene.environment=null,this.scene.environmentIntensity=0,this.renderer.toneMapping=Sn,this.renderer.toneMappingExposure=1,this.hemiLight.intensity=.82,this.sunKey.intensity=1.9,this.rimWarm.intensity=.35,this.oilSpecLight.intensity=0,this.renderer.domElement.style.imageRendering="pixelated");for(const s of this.styledBindings)s.mesh.material=s.materials[t];const e=t==="cel";for(const s of this.celOutlines)s.visible=e;const n=t==="pixel";for(const s of this.foodVisuals.values()){const a=s.styles[t];s.mesh.material=[a.matA,a.matB,a.matSide],s.outlineMesh.visible=e;for(const o of s.extraMeshes)o.mesh.material=o.mats[t],o.outline&&(o.outline.visible=e);s.gyozaSkirt&&(s.gyozaSkirt.mesh.material=s.gyozaSkirt.mats[t]),s.baseTexA.minFilter=n?ee:gn,s.baseTexA.magFilter=n?ee:we,s.baseTexA.generateMipmaps=!n,s.baseTexA.needsUpdate=!0,s.baseTexB.minFilter=n?ee:gn,s.baseTexB.magFilter=n?ee:we,s.baseTexB.generateMipmaps=!n,s.baseTexB.needsUpdate=!0}const r=this.particleTexByStyle[t];for(const s of this.particles)if(s.active){if(s.kind==="bubble"&&t==="cel"){s.active=!1,s.sprite.visible=!1;continue}s.mat.map=r[s.kind],s.mat.needsUpdate=!0}}resize=()=>{const t=Math.max(1,this.container.clientWidth),e=Math.max(1,this.container.clientHeight),n=t/e;this.renderer.setSize(t,e,!1),this.camera.aspect=n;const r=e>t?272:244,s=Math.max(180,Math.min(280,r)),a=Math.max(120,Math.round(s*n));if(a!==this.pixelBufW||s!==this.pixelBufH){this.pixelBufW=a,this.pixelBufH=s;const k=this.pixelTarget;this.pixelTarget=this.createPixelRenderTarget(a,s),this.pixelBlitMat.uniforms.tDiffuse.value=this.pixelTarget.texture,this.pixelBlitMat.uniforms.uResolution.value.set(a,s),k.dispose()}const o=typeof window<"u"?window.getComputedStyle(this.container):null,l=bc(o?.getPropertyValue("--hud-top-h"),t<=780?96:68),c=bc(o?.getPropertyValue("--hud-bottom-h"),t<=560?116:92),h=Math.max(e*.42,e-l-c),u=re(h/e,.42,.96),d=re((c-l)/e,-.35,.35),p=re((1.45-n)/(1.45-.58),0,1),g=p*p*(3-2*p),v=ls.lerp(-Math.PI*.18,-Math.PI*.35,g);this.handleGroup.rotation.y=v;const m=ls.lerp(33,35.5,g),f=ls.degToRad(ls.lerp(58.5,62.5,g)),M=this.tmpVecA.set(0,Math.sin(f),Math.cos(f)).normalize(),y=this.tmpVecB.set(1,0,0),_=this.tmpVecC.crossVectors(M,y).normalize(),L=Math.tan(ls.degToRad(m)*.5),T=L*u*.94,A=L*n*.94,D=this.tmpPanCenter.set(.06*(1-g),.1,.08),S=Math.cos(v),x=-Math.sin(v);let R=3.8;const z=(k,K,Z)=>{const at=k-D.x,ut=K-D.y,Mt=Z-D.z,Y=at*y.x+ut*y.y+Mt*y.z,et=at*_.x+ut*_.y+Mt*_.z,ft=at*M.x+ut*M.y+Mt*M.z,it=ft+Math.abs(Y)/Math.max(.05,A),dt=ft+Math.abs(et)/Math.max(.05,T);it>R&&(R=it),dt>R&&(R=dt)},I=1.2;for(let k=0;k<16;k+=1){const K=k/16*Math.PI*2,Z=Math.cos(K)*I,at=Math.sin(K)*I;z(Z,.06,at),z(Z,.44,at)}for(const k of[1.45,2.04]){const K=S*k,Z=x*k;z(K-x*.08,.48,Z+S*.08),z(K+x*.08,.48,Z-S*.08)}z(-S*1.24,.42,-x*1.24),z(0,.92,0);const w=d*R*L,N=D.x-_.x*w,U=D.y-_.y*w,W=D.z-_.z*w;this.camera.fov=m,this.baseCamPos.set(N+M.x*R,U+M.y*R,W+M.z*R),this.baseCamLookAt.set(N,U,W),this.camera.position.copy(this.baseCamPos),this.camera.lookAt(this.baseCamLookAt),this.camera.updateProjectionMatrix()};syncAndRender(t,e){const n=`${t.presetId}:${t.bodies.map(T=>T.id).join(",")}`;n!==this.currentPresetKey&&(this.rebuildFoodVisuals(t),this.currentPresetKey=n);const r=t.phase==="plated"?1:0;this.plateBlend+=(r-this.plateBlend)*Math.min(1,e*6.5);const s=this.plateBlend>.01;if(this.plateGroup.visible=s,t.tick!==this.lastImpulseTick&&(this.lastImpulseTick=t.tick,t.phase==="cooking")){if(t.events.flipLaunched>0&&(this.panLaunchBoost=Math.max(this.panLaunchBoost,.035),this.camRecoilVy+=.14),t.events.landedImpact>.6){const T=re((t.events.landedImpact-.5)/2.6,.25,1);this.hitstopRemain=Math.max(this.hitstopRemain,.033),this.hitstopSquashBoost=Math.max(this.hitstopSquashBoost,.22*T),this.camRecoilVy-=.42*T}if(t.events.rimImpact>.25){const T=re(t.events.rimImpact,.25,1),A=Math.abs(t.events.sizzlePanX)>.08?Math.sign(t.events.sizzlePanX):Math.abs(t.tiltX)>.02?Math.sign(t.tiltX):1;this.camRecoilVx+=A*.26*T,this.camRecoilVy-=.1*T}}const a=Math.min(e,.05);this.hitstopRemain>0?this.hitstopRemain=Math.max(0,this.hitstopRemain-a):(this.hitstopSquashBoost*=Math.exp(-18*a),this.hitstopSquashBoost<.002&&(this.hitstopSquashBoost=0)),this.panLaunchBoost*=Math.exp(-16*a),this.panLaunchBoost<4e-4&&(this.panLaunchBoost=0);const o=28;this.camRecoilVy+=(-420*this.camRecoilY-o*this.camRecoilVy)*a,this.camRecoilY=re(this.camRecoilY+this.camRecoilVy*a,-.022,.016),this.camRecoilVx+=(-420*this.camRecoilX-o*this.camRecoilVx)*a,this.camRecoilX=re(this.camRecoilX+this.camRecoilVx*a,-.016,.016),Math.abs(this.camRecoilY)<1e-4&&Math.abs(this.camRecoilVy)<.001&&(this.camRecoilY=0,this.camRecoilVy=0),Math.abs(this.camRecoilX)<1e-4&&Math.abs(this.camRecoilVx)<.001&&(this.camRecoilX=0,this.camRecoilVx=0),this.camera.position.set(this.baseCamPos.x+this.camRecoilX,this.baseCamPos.y+this.camRecoilY,this.baseCamPos.z),this.camera.lookAt(this.baseCamLookAt.x+this.camRecoilX*.45,this.baseCamLookAt.y+this.camRecoilY*.45,this.baseCamLookAt.z);const l=.14,c=-this.plateBlend*3.1;this.panGroup.position.set(c+this.camRecoilX*.4,l+t.panKickZ*.28+this.panLaunchBoost,0),this.panGroup.rotation.set(t.tiltY*(1-this.plateBlend),0,-t.tiltX*(1-this.plateBlend)),s&&(this.plateGroup.position.set((1-this.plateBlend)*2.6,-.445,0),this.plateGroup.scale.setScalar(.96+.12*this.plateBlend));const h=.92+Math.sin(t.time*9)*.08,u=re((t.panHeat-.35)/1.05,0,1);this.burnerGlowMat.opacity=(.22+u*.62)*h*(1-this.plateBlend),this.panFloorGlowMat.opacity=(.14+u*.42)*h*(1-this.plateBlend);const d=t.oil.radius*1.08,p=Math.max(.05,Ve-d*.9),g=Math.hypot(t.oil.x,t.oil.y),v=g>p?t.oil.x/g*p:t.oil.x,m=g>p?t.oil.y/g*p:t.oil.y,f=this.oilStyleMats.uniforms;f.uTime.value=t.time,f.uOilCenter.value.set(v,m),f.uOilRadius.value=d,f.uOilFlow.value.set(t.oil.vx,t.oil.vy),f.uSizzleHeat.value=re(t.events.sizzleIntensity+u*.38,0,1.5),f.uOpacity.value=1-this.plateBlend;const M=f.uFoodContacts.value;let y=0;for(let T=0;T<t.bodies.length&&y<4;T+=1){const A=t.bodies[T];if(A.escaped)continue;const D=re(1-A.z/.06,0,1);D<=.01||(M[y].set(A.x,A.y,A.radius,D),y+=1)}f.uContactCount.value=y;const _=this.artStyle,L=t.phase==="plated"?.36:.54;for(const T of t.bodies){const A=this.foodVisuals.get(T.id);if(!A)continue;const D=gr(A.thermalA,T.faceA),S=gr(A.thermalB,T.faceB),x=A.faceMatsA.uniforms;x.uTime.value=t.time,x.uOilSheen.value=L,x.uAmbientHeat.value=S.maxCook,x.uMaxCook.value=D.maxCook;const R=A.faceMatsB.uniforms;if(R.uTime.value=t.time,R.uOilSheen.value=L,R.uAmbientHeat.value=D.maxCook,R.uMaxCook.value=S.maxCook,D.changed||S.changed||t.tick<=2||t.phase==="plated"){const Gt=D.avgCook,X=re((D.avgCook+S.avgCook)*.5,0,1.3),G=A.styles[_].matSide,P=xr(T.kind,_),bt=Qv(T.kind,_);G.color.copy(P).lerp(bt,re(X/.95,0,1)),X>1.05&&G.color.lerp(this.tmpCharColor,re((X-1.05)/.35,0,.85));for(const tt of A.extraMeshes){if(!tt.toastable)continue;const ht=tt.mats[_],ot=_==="cel"?tt.baseCelColor:_==="pixel"?tt.basePixelColor:tt.basePbrColor;ot&&(ht.color.copy(ot).lerp(bt,re((X-.15)/.85,0,.78)),X>1.05&&ht.color.lerp(this.tmpCharColor,re((X-1.05)/.3,0,.85)))}if(A.gyozaSkirt){const tt=A.gyozaSkirt.mats[_],ht=new Pt(16182486),ot=new Pt(14454058);tt.color.copy(ht).lerp(ot,re(Gt/.78,0,1)),Gt>1.04&&tt.color.lerp(this.tmpCharColor,re((Gt-1.04)/.28,0,.9)),tt.opacity=re(.32+Gt*.62,.32,.88)}}const z=T.thickness*.5,I=.562,w=T.kind==="mini-pan"?Math.max(0,Math.cos(T.flipAngle))*.048:0,N=T.escaped?0:re(T.rimClimb,0,1),U=Math.hypot(T.x,T.y),W=U>1e-4?T.x/U:0,k=U>1e-4?T.y/U:0,K=N*.14,Z=N*fn*.68,at=T.escaped?T.x:(T.x+W*K)*(1-this.plateBlend*.22)-c*this.plateBlend,ut=T.escaped?T.y:(T.y+k*K)*(1-this.plateBlend*.22),Mt=T.escaped?T.z+z:T.z+z+.013+w+Z-this.plateBlend*I;A.root.visible=!(T.escaped&&T.z<=-1.9),A.root.position.set(at,Mt,ut),A.root.rotation.order="YXZ",A.root.rotation.set(k*N*.48,-T.yaw,T.flipAngle-W*N*.48);const Y=!T.escaped&&T.z<=.02&&this.hitstopSquashBoost>.002,et=re(T.squash+(Y?this.hitstopSquashBoost:0),0,1.05),ft=1+et*.135,it=Math.max(.72,1-et*.22);A.mesh.scale.set(ft,it,ft);const dt=Math.max(0,T.z);A.shadowMesh.visible=!T.escaped,A.shadowMesh.position.set(at,.011-this.plateBlend*I,ut),A.shadowMesh.rotation.z=T.yaw;const Dt=1+dt*.55;A.shadowMesh.scale.set(T.halfW*2.15*Dt,T.halfH*2.15*Dt,1);const Tt=_==="cel"?.52:.48;A.shadowMesh.material.opacity=re(Tt-dt*.45,.08,Tt)}this.panGroup.updateMatrixWorld(!0),this.updateParticles(t,e),this.artStyle==="pixel"?(this.renderer.setRenderTarget(this.pixelTarget),this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),this.renderer.render(this.pixelBlitScene,this.pixelBlitCamera)):(this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera))}dispose(){window.removeEventListener("resize",this.resize),this.resizeObserver?.disconnect(),this.clearFoodVisuals(),this.pixelTarget.dispose(),this.envTex.dispose();for(const t of this.ownedGeometries)t.dispose();for(const t of this.ownedMaterials)t.dispose();for(const t of this.ownedTextures)t.dispose();this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.removeChild(this.renderer.domElement)}trackTex(t){return this.ownedTextures.push(t),t}trackMat(t){return this.ownedMaterials.push(t),t}trackGeo(t){return this.ownedGeometries.push(t),t}addCelOutline(t,e,n){const r=this.trackGeo(wa(e,n)),s=new Ot(r,this.celOutlineMat);s.visible=this.artStyle==="cel",t.add(s),this.celOutlines.push(s)}createPixelRenderTarget(t,e){return new ti(t,e,{minFilter:ee,magFilter:ee,generateMipmaps:!1,samples:0,type:tn})}createCeramicPlate(){const t=new xn,e={pbr:this.trackMat(new rn({color:16249834,roughness:.24,metalness:.02})),cel:this.trackMat(new be({color:16644334,gradientMap:this.celGradientMap})),pixel:this.trackMat(new be({color:16117728,gradientMap:this.pixelGradientMap}))},n={pbr:this.trackMat(new rn({color:14273461,roughness:.45,metalness:.02})),cel:this.trackMat(new be({color:13215868,gradientMap:this.celGradientMap})),pixel:this.trackMat(new be({color:13218962,gradientMap:this.pixelGradientMap}))},r=[new nt(0,0),new nt(.78,0),new nt(.95,.03),new nt(1.16,.115),new nt(1.14,.132),new nt(.92,.055),new nt(.72,.026),new nt(0,.022)],s=this.trackGeo(new Es(r,64)),a=new Ot(s,e[this.artStyle]);a.castShadow=!0,a.receiveShadow=!0,t.add(a),this.styledBindings.push({mesh:a,materials:e}),this.addCelOutline(a,s,.02);const o=this.trackGeo(new zn(1.145,.008,8,64)),l=new Ot(o,n[this.artStyle]);return l.rotation.x=Math.PI/2,l.position.y=.128,t.add(l),this.styledBindings.push({mesh:l,materials:n}),t}clearFoodVisuals(){for(const t of this.foodVisuals.values()){this.foodGroup.remove(t.root),this.foodGroup.remove(t.shadowMesh),t.mesh.geometry.dispose(),t.outlineMesh.geometry.dispose();for(const e of t.extraMeshes)e.mesh.geometry.dispose(),e.outline&&e.outline.geometry.dispose(),e.mats.pbr.dispose(),e.mats.cel.dispose(),e.mats.pixel.dispose();t.gyozaSkirt&&(t.gyozaSkirt.mesh.geometry.dispose(),t.gyozaSkirt.mats.pbr.dispose(),t.gyozaSkirt.mats.cel.dispose(),t.gyozaSkirt.mats.pixel.dispose());for(const e of["pbr","cel","pixel"])t.styles[e].matA.dispose(),t.styles[e].matB.dispose(),t.styles[e].matSide.dispose();t.baseTexA.dispose(),t.baseTexB.dispose(),t.auxTexA.dispose(),t.auxTexB.dispose(),t.thermalA.texture.dispose(),t.thermalB.texture.dispose(),t.shadowMesh.geometry.dispose(),t.shadowMesh.material.dispose()}this.foodVisuals.clear()}createStyledExtraPart(t,e,n){const r=n.celHex??n.pbrHex,s=n.pixelHex??r,a=n.doubleSide?yn:Hn,o={color:n.pbrHex,roughness:n.roughness??.45,metalness:n.metalness??.25,transparent:n.transparent??!1,opacity:n.opacity??1,alphaTest:n.alphaTest??0,side:a,envMapIntensity:1},l={color:r,gradientMap:this.celGradientMap,transparent:n.transparent??!1,opacity:n.opacity??1,alphaTest:n.alphaTest??0,side:a},c={color:s,gradientMap:this.pixelGradientMap,transparent:n.transparent??!1,opacity:n.opacity??1,alphaTest:n.alphaTest??0,side:a};n.map&&(o.map=n.map,l.map=n.map,c.map=n.map);const h={pbr:new rn(o),cel:new be(l),pixel:new be(c)},u=new Ot(e,h[this.artStyle]);u.castShadow=!n.transparent,u.receiveShadow=!0,t.add(u);let d;if(n.outlineOffset&&n.outlineOffset>0){const p=wa(e,n.outlineOffset);d=new Ot(p,this.celFoodOutlineMat),d.visible=this.artStyle==="cel",u.add(d)}return{mesh:u,mats:h,outline:d,toastable:n.toastable,basePbrColor:new Pt(n.pbrHex),baseCelColor:new Pt(r),basePixelColor:new Pt(s)}}buildBodyAttachments(t,e){const n=[];let r=null;const s=t.thickness*.5;if(t.kind==="gyoza"){const a=nx(t.halfW,t.halfH);r=this.createStyledExtraPart(e,a,{pbrHex:16049343,celHex:16443838,pixelHex:15916974,map:this.gyozaSkirtTex,roughness:.62,metalness:0,transparent:!0,opacity:.34,alphaTest:.12,doubleSide:!0}),r.mesh.position.set(0,-s+.005,-t.halfH*.08);const o=7;for(let l=0;l<o;l+=1){const c=l/(o-1)*2-1,h=c*t.halfW*.72,u=-t.halfH*(.94-c*c*.68),d=(1-Math.abs(c)*.38)*.024,p=new Ir(.024,10,8);p.scale(1.15,d/.024,1.45);const g=this.createStyledExtraPart(e,p,{pbrHex:15984588,celHex:16642774,pixelHex:16115912,roughness:.56,metalness:0,outlineOffset:.0045,toastable:!0});g.mesh.position.set(h,s+.012*(1-Math.abs(c)*.4),u),g.mesh.rotation.y=-c*.55,n.push(g)}}else if(t.kind==="phone"){const a=new Gn(.012,.014,.095),o=this.createStyledExtraPart(e,a,{pbrHex:11976890,celHex:13423822,roughness:.28,metalness:.8,toastable:!0});o.mesh.position.set(-t.halfW-.004,0,-t.halfH*.24),n.push(o);for(const m of[-t.halfH*.36,-t.halfH*.14]){const f=new Gn(.012,.014,.068),M=this.createStyledExtraPart(e,f,{pbrHex:11976890,celHex:13423822,roughness:.28,metalness:.8,toastable:!0});M.mesh.position.set(t.halfW+.004,0,m),n.push(M)}const l=t.halfW*.43,c=t.halfW*.45,h=Ao(l,c,.028),u=new qi(h,{depth:.014,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2});u.rotateX(-Math.PI/2);const d=-t.halfW*.38,p=-t.halfH*.58,g=this.createStyledExtraPart(e,u,{pbrHex:8885388,celHex:10070175,roughness:.36,metalness:.45,outlineOffset:.008,toastable:!0});g.mesh.position.set(d,s-.001,p),n.push(g);const v=[[-l*.42,-c*.42],[-l*.42,c*.42],[l*.44,0]];for(const[m,f]of v){const M=new Fn(.033,.035,.016,20),y=this.createStyledExtraPart(e,M,{pbrHex:6055008,celHex:7305844,roughness:.24,metalness:.85,outlineOffset:.0045});y.mesh.position.set(d+m,s+.016,p+f),n.push(y);const _=new Fn(.024,.024,.005,18),L=this.createStyledExtraPart(e,_,{pbrHex:1054758,celHex:1911620,roughness:.08,metalness:.4});L.mesh.position.set(d+m,s+.024,p+f),n.push(L)}}else if(t.kind==="tv"){const a=new Fn(.042,.052,.036,16);a.rotateX(Math.PI/2);const o=this.createStyledExtraPart(e,a,{pbrHex:3881013,celHex:4933443,roughness:.55,metalness:.3,outlineOffset:.008});o.mesh.position.set(0,0,-t.halfH-.014),n.push(o);for(const l of[-1,1]){const h=new Fn(.007,.009,.22,10);h.translate(0,.22*.5,0),h.rotateX(-Math.PI/2);const u=this.createStyledExtraPart(e,h,{pbrHex:13160406,celHex:14213352,roughness:.22,metalness:.88,outlineOffset:.005});u.mesh.position.set(l*.016,-.01,-t.halfH-.022),u.mesh.rotation.y=l*.56,u.mesh.rotation.x=.16,n.push(u);const d=new Ir(.019,12,10),p=this.createStyledExtraPart(u.mesh,d,{pbrHex:14476008,celHex:16054266,roughness:.2,metalness:.9,outlineOffset:.0055});p.mesh.position.set(0,0,-.22),n.push(p)}for(const l of[-.46,-.06]){const c=new Fn(.032,.036,.024,16),h=this.createStyledExtraPart(e,c,{pbrHex:2894376,celHex:3881013,roughness:.42,metalness:.35,outlineOffset:.006});h.mesh.position.set(-t.halfW*.695,-s-.011,t.halfH*l),n.push(h);const u=new Fn(.02,.02,.006,14),d=this.createStyledExtraPart(e,u,{pbrHex:13944491,celHex:15458504,roughness:.32,metalness:.5});d.mesh.position.set(-t.halfW*.695,-s-.024,t.halfH*l),n.push(d)}for(const l of[-.62,.62])for(const c of[-.42,.42]){const h=new Fn(.022,.028,.03,12);h.rotateX(Math.PI/2);const u=this.createStyledExtraPart(e,h,{pbrHex:2893860,celHex:3946032,roughness:.72,metalness:.1,outlineOffset:.005});u.mesh.position.set(t.halfW*l,s*c,t.halfH+.014),n.push(u)}}else if(t.kind==="mini-pan"){const a=t.halfW*1.03,o=t.halfW*.89,l=.058,c=[new nt(o,0),new nt(o*.96,-l),new nt(o*1.02,-l-.008),new nt(a*1.06,-l),new nt(a,0),new nt(o,0)],h=new Es(c,44),u=this.createStyledExtraPart(e,h,{pbrHex:2369583,celHex:3817546,pixelHex:3817546,roughness:.64,metalness:.56,outlineOffset:.0075,toastable:!0});u.mesh.position.set(0,-s+.014,0),n.push(u);const d=new zn(a*1.01,.013,10,44);d.rotateX(Math.PI/2);const p=this.createStyledExtraPart(e,d,{pbrHex:3685960,celHex:5528682,pixelHex:5397096,roughness:.48,metalness:.68,toastable:!0});p.mesh.position.set(0,-s-l+.006,0),n.push(p);const g=new es;g.moveTo(0,-.042),g.lineTo(.32,-.032),g.quadraticCurveTo(.38,0,.32,.032),g.lineTo(0,.042),g.closePath();const v=new Dr;v.absellipse(.285,0,.034,.014,0,Math.PI*2,!1,0),g.holes.push(v);const m=new qi(g,{depth:.018,bevelEnabled:!0,bevelThickness:.006,bevelSize:.005,bevelSegments:2});m.rotateX(-Math.PI/2),m.rotateY(Math.PI);const f=this.createStyledExtraPart(e,m,{pbrHex:3093821,celHex:5002080,pixelHex:4870494,roughness:.56,metalness:.62,outlineOffset:.01,toastable:!0});f.mesh.position.set(-a*.96,-s-l*.62,0),f.mesh.rotation.z=.14,n.push(f);const M=new zn(.048,.011,8,20,Math.PI);M.rotateX(Math.PI/2),M.rotateZ(-Math.PI/2);const y=this.createStyledExtraPart(e,M,{pbrHex:3093821,celHex:5002080,pixelHex:4870494,roughness:.56,metalness:.62,outlineOffset:.008,toastable:!0});y.mesh.position.set(a*.99,-s-l*.65,0),n.push(y)}return{extraMeshes:n,gyozaSkirt:r}}rebuildFoodVisuals(t){this.clearFoodVisuals();const e=this.artStyle==="pixel";for(const n of t.bodies){const[r,s]=tx(n.kind),a=vc(n.kind,n.seed,r,s,"A"),o=vc(n.kind,n.seed+77,r,s,"B"),l=new Pe(a.baseCanvas);l.colorSpace=he,l.anisotropy=4,l.minFilter=e?ee:gn,l.magFilter=e?ee:we,l.generateMipmaps=!e;const c=new Pe(o.baseCanvas);c.colorSpace=he,c.anisotropy=4,c.minFilter=e?ee:gn,c.magFilter=e?ee:we,c.generateMipmaps=!e;const h=new Lr(a.auxData,a.width,a.height,We,tn);h.minFilter=we,h.magFilter=we,h.generateMipmaps=!1,h.flipY=!1,h.colorSpace=an,h.needsUpdate=!0;const u=new Lr(o.auxData,o.width,o.height,We,tn);u.minFilter=we,u.magFilter=we,u.generateMipmaps=!1,u.flipY=!1,u.colorSpace=an,u.needsUpdate=!0;const d=_c(n.cols,n.rows),p=_c(n.cols,n.rows);gr(d,n.faceA),gr(p,n.faceB);const g=yc({kind:n.kind,face:"A",seed:n.seed,cols:n.cols,rows:n.rows,baseTex:l,auxTex:h,thermalTex:d.texture,celGradientMap:this.celGradientMap,pixelGradientMap:this.pixelGradientMap}),v=yc({kind:n.kind,face:"B",seed:n.seed+77,cols:n.cols,rows:n.rows,baseTex:c,auxTex:u,thermalTex:p.texture,celGradientMap:this.celGradientMap,pixelGradientMap:this.pixelGradientMap}),m=n.kind==="phone"?.72:n.kind==="mini-pan"?.52:.04,f=n.kind==="phone"?.28:n.kind==="mini-pan"?.62:.46,M={pbr:{matA:g.pbr,matB:v.pbr,matSide:new rn({color:xr(n.kind,"pbr"),roughness:f,metalness:m,envMapIntensity:n.kind==="phone"?1.3:.75})},cel:{matA:g.cel,matB:v.cel,matSide:new be({color:xr(n.kind,"cel"),gradientMap:this.celGradientMap})},pixel:{matA:g.pixel,matB:v.pixel,matSide:new be({color:xr(n.kind,"pixel"),gradientMap:this.pixelGradientMap})}},y=jv(n),_=M[this.artStyle],L=new Ot(y,[_.matA,_.matB,_.matSide]);L.castShadow=!0,L.receiveShadow=!0;const T=n.kind==="phone"?.011:n.kind==="gyoza"?.013:.015,A=wa(y,T),D=new Ot(A,this.celFoodOutlineMat);D.visible=this.artStyle==="cel",L.add(D);const{extraMeshes:S,gyozaSkirt:x}=this.buildBodyAttachments(n,L),R=new xn;R.add(L),this.foodGroup.add(R);const z=new Jn({map:this.foodShadowTex,transparent:!0,depthWrite:!1,opacity:.46}),I=new Ot(new Bn(1,1),z);I.rotation.x=-Math.PI/2,this.foodGroup.add(I),this.foodVisuals.set(n.id,{id:n.id,kind:n.kind,root:R,mesh:L,outlineMesh:D,extraMeshes:S,gyozaSkirt:x,shadowMesh:I,baseTexA:l,baseTexB:c,auxTexA:h,auxTexB:u,thermalA:d,thermalB:p,faceMatsA:g,faceMatsB:v,styles:M})}}nextRand(){return this.particleSeed=this.particleSeed*16807%2147483647,this.particleSeed/2147483647}spawnPanParticle(t,e,n,r,s,a,o,l,c,h){this.tmpWorldPos.set(e,n,r),this.panGroup.localToWorld(this.tmpWorldPos);const u=this.particles[this.particleCursor];this.particleCursor=(this.particleCursor+1)%this.particles.length,u.active=!0,u.kind=t,u.x=this.tmpWorldPos.x,u.y=this.tmpWorldPos.y,u.z=this.tmpWorldPos.z,u.vx=s,u.vy=a,u.vz=o,u.age=0,u.life=l,u.scale0=c,u.scale1=h,u.mat.map=this.particleTexByStyle[this.artStyle][t],u.sprite.visible=!0,u.sprite.position.set(u.x,u.y,u.z),u.sprite.scale.setScalar(c)}updateParticles(t,e){if(t.phase==="cooking"){if(t.events.landedImpact>.4){for(const n of t.bodies)if(!(n.escaped||n.z>.05))for(let r=0;r<5;r+=1){const s=this.nextRand()*Math.PI*2,a=.35+this.nextRand()*.55,o=r>=3;this.spawnPanParticle(o?"spark":"steam",n.x+Math.cos(s)*n.radius*.72,.08,n.y+Math.sin(s)*n.radius*.72,Math.cos(s)*a,.55+this.nextRand()*.5,Math.sin(s)*a,o?.34:.68,o?this.artStyle==="cel"?.13:.065:.17,o?.025:.52)}}if(this.bubbleEmitAccum+=e,this.artStyle!=="cel"&&t.events.sizzleIntensity>.1&&this.bubbleEmitAccum>=.032){this.bubbleEmitAccum=0;for(const n of t.bodies){if(n.escaped||n.z>.02)continue;const r=n.kind==="steak"?4:2;for(let s=0;s<r;s+=1){if(this.nextRand()>.72)continue;const a=this.nextRand()*Math.PI*2,o=n.x+Math.cos(a)*(n.halfW*1.05+.025),l=n.y+Math.sin(a)*(n.halfH*1.05+.025);Math.hypot(o,l)>Ve*.92||this.spawnPanParticle("bubble",o,.024,l,Math.cos(a)*.08,.045+this.nextRand()*.055,Math.sin(a)*.08,.28+this.nextRand()*.2,this.artStyle==="pixel"?.045:.026,this.artStyle==="pixel"?.072:.062)}}}if(this.particleEmitAccum+=e,this.particleEmitAccum>=.075){this.particleEmitAccum=0;const n=1/Math.sqrt(Math.max(1,t.bodies.length)),r=(this.artStyle==="pbr"?.54:.36)*n;for(const s of t.bodies){if(s.escaped||s.z>.02)continue;const a=Math.cos(s.flipAngle)>=0?s.faceA:s.faceB;let o=0,l=-1;for(let c=0;c<a.length;c+=1)a[c]>o&&(o=a[c],a[c]>Da&&(l=c));if(l>=0&&this.nextRand()<.75*n){const c=l%s.cols,h=Math.floor(l/s.cols),u=s.cols>1?c/(s.cols-1)*2-1:0,d=s.rows>1?h/(s.rows-1)*2-1:0,p=s.x+u*s.halfW*.75,g=s.y+d*s.halfH*.75;this.spawnPanParticle("smoke",p,.09,g,(this.nextRand()-.5)*.14,.68+this.nextRand()*.35,(this.nextRand()-.5)*.14,1.05,this.artStyle==="cel"?.13:.12,this.artStyle==="cel"?.36:.48)}if(t.events.sizzleIntensity>.15&&this.nextRand()<r){const c=(this.nextRand()-.5)*s.halfW*1.45,h=(this.nextRand()-.5)*s.halfH*1.45;this.spawnPanParticle("steam",s.x+c,.09,s.y+h,(this.nextRand()-.5)*.14,.48+this.nextRand()*.32,(this.nextRand()-.5)*.14,this.artStyle==="cel"?.72:.85,this.artStyle==="cel"?.11:this.artStyle==="pixel"?.1:.14,this.artStyle==="cel"?.27:this.artStyle==="pixel"?.24:.42)}if(this.artStyle==="cel"&&t.events.sizzleIntensity>.22&&this.nextRand()<.24*n){const c=this.nextRand()*Math.PI*2;this.spawnPanParticle("spark",s.x+Math.cos(c)*s.halfW*1.05,.07,s.y+Math.sin(c)*s.halfH*1.05,Math.cos(c)*.28,.52+this.nextRand()*.35,Math.sin(c)*.28,.38,.12,.045)}}}}for(let n=0;n<this.particles.length;n+=1){const r=this.particles[n];if(!r.active)continue;if(r.age+=e,r.age>=r.life){r.active=!1,r.sprite.visible=!1;continue}const s=r.age/r.life;r.kind==="spark"&&(r.vy-=2.4*e),r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e;const a=r.scale0+(r.scale1-r.scale0)*s;r.sprite.position.set(r.x,r.y,r.z),r.sprite.scale.setScalar(a);const o=Math.min(1,s*5),l=1-s*s;let c;r.kind==="bubble"?c=.92:r.kind==="smoke"?c=this.artStyle==="cel"?.78:.68:r.kind==="spark"?c=.96:c=this.artStyle==="cel"?.66:this.artStyle==="pixel"?.58:.4,r.mat.opacity=o*l*c}}}const Tc=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M11 5.4L6.4 9H3.5A1.5 1.5 0 0 0 2 10.5v3A1.5 1.5 0 0 0 3.5 15h2.9l4.6 3.6a.8.8 0 0 0 1.3-.6V6a.8.8 0 0 0-1.3-.6Z" fill="currentColor" fill-opacity="0.18"/>
  <path d="M16 9a4.3 4.3 0 0 1 0 6"/>
  <path d="M18.9 6.3a8.2 8.2 0 0 1 0 11.4"/>
</svg>`,sx=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M11 5.4L6.4 9H3.5A1.5 1.5 0 0 0 2 10.5v3A1.5 1.5 0 0 0 3.5 15h2.9l4.6 3.6a.8.8 0 0 0 1.3-.6V6a.8.8 0 0 0-1.3-.6Z" fill="currentColor" fill-opacity="0.14"/>
  <path d="M16.5 9.5l5 5"/>
  <path d="M21.5 9.5l-5 5"/>
</svg>`,rx=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="7.5" y="4.2" width="9" height="15.6" rx="2.4" transform="rotate(-14 12 12)" fill="currentColor" fill-opacity="0.15"/>
  <line x1="11.2" y1="16.4" x2="13.4" y2="15.9" stroke-width="2.2"/>
  <path d="M3.4 9.5a8.5 8.5 0 0 1 2.2-4.2"/>
  <path d="M20.6 14.5a8.5 8.5 0 0 1-2.2 4.2"/>
</svg>`,ax=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="12" cy="12" r="6.2" fill="currentColor" fill-opacity="0.12"/>
  <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/>
  <line x1="12" y1="2.5" x2="12" y2="5.6"/>
  <line x1="12" y1="18.4" x2="12" y2="21.5"/>
  <line x1="2.5" y1="12" x2="5.6" y2="12"/>
  <line x1="18.4" y1="12" x2="21.5" y2="12"/>
</svg>`,ox=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="12" cy="12" r="8.4" fill="currentColor" fill-opacity="0.16"/>
  <path d="M16.8 6.8a7.8 7.8 0 0 1-9.6 10.6 8.3 8.3 0 0 0 9.6-10.6Z" fill="currentColor" fill-opacity="0.28" stroke="none"/>
  <path d="M8.2 9.4a4.4 4.4 0 0 1 3.6-2.9" stroke-width="2.3"/>
  <circle cx="7.4" cy="12.2" r="0.9" fill="currentColor" stroke="none"/>
</svg>`,lx=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M12.2 3.2l2.1 5.6 5.6 2.1-5.6 2.1-2.1 5.6-2.1-5.6-5.6-2.1 5.6-2.1 2.1-5.6Z" fill="currentColor" fill-opacity="0.2"/>
  <path d="M18.8 16.2l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" fill="currentColor" stroke="none"/>
</svg>`,cx=`<svg class="ui-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <rect x="3.5" y="3.5" width="4.6" height="4.6" rx="0.9"/>
  <rect x="9.7" y="3.5" width="4.6" height="4.6" rx="0.9" opacity="0.55"/>
  <rect x="15.9" y="3.5" width="4.6" height="4.6" rx="0.9"/>
  <rect x="3.5" y="9.7" width="4.6" height="4.6" rx="0.9" opacity="0.55"/>
  <rect x="9.7" y="9.7" width="4.6" height="4.6" rx="0.9"/>
  <rect x="15.9" y="9.7" width="4.6" height="4.6" rx="0.9" opacity="0.55"/>
  <rect x="3.5" y="15.9" width="4.6" height="4.6" rx="0.9"/>
  <rect x="9.7" y="15.9" width="4.6" height="4.6" rx="0.9" opacity="0.55"/>
  <rect x="15.9" y="15.9" width="4.6" height="4.6" rx="0.9"/>
</svg>`;function hx(i){switch(i){case"pbr":return ox;case"cel":return lx;case"pixel":return cx}}const ux=`<svg class="ui-ico-sm" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M5.5 7.75L10 12.25l4.5-4.5"/>
</svg>`,dx=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <line x1="6.5" y1="6.5" x2="17.5" y2="17.5"/>
  <line x1="17.5" y1="6.5" x2="6.5" y2="17.5"/>
</svg>`,fx=`<svg class="spilled-ico" viewBox="0 0 64 42" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <g transform="rotate(24 24 27)">
    <path d="M8 25h24l2.4 4.2a2 2 0 0 1-1.7 3H12.2a4.2 4.2 0 0 1-3.6-2.1L8 25Z" fill="currentColor" fill-opacity="0.16"/>
    <line x1="33" y1="26.5" x2="46" y2="23.5" stroke-width="3"/>
  </g>
  <path d="M35 16c6-6 14-4 18 4" stroke-dasharray="3.5 3.5" stroke-width="2.1"/>
  <path d="M50 18l3.5 2.6.9-4.2" stroke-width="2.1"/>
  <ellipse cx="53.5" cy="30" rx="5.2" ry="2.8" transform="rotate(28 53.5 30)" fill="#E8532A" fill-opacity="0.28" stroke="#E8532A"/>
</svg>`,px=`<svg class="ui-ico-lg" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M7.2 12.2c0-4.4 3.4-7.6 7.8-7.6 2.8 0 5.2 1.4 6.5 3.6"/>
  <path d="M18.6 7.4l3.2 1.4.7-3.4"/>
  <path d="M3.5 16.2h12.2l1.6 2.6a1.4 1.4 0 0 1-1.2 2.1H6.6a2.8 2.8 0 0 1-2.5-1.5L3.5 16.2Z" fill="currentColor" fill-opacity="0.28"/>
  <line x1="16.2" y1="16.8" x2="24.2" y2="14.2" stroke-width="2.6"/>
  <ellipse cx="10.4" cy="10.8" rx="3.4" ry="1.6" transform="rotate(-18 10.4 10.8)" fill="currentColor" fill-opacity="0.35"/>
</svg>`,mx=`<svg class="ui-ico-lg" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="14" cy="5.6" r="1.7" fill="currentColor"/>
  <path d="M5.2 16.6a8.8 8.8 0 0 1 17.6 0Z" fill="currentColor" fill-opacity="0.24"/>
  <line x1="2.8" y1="16.8" x2="25.2" y2="16.8" stroke-width="2.4"/>
  <path d="M6.4 19.8h15.2" stroke-width="2"/>
  <path d="M9.6 11.4a5.2 5.2 0 0 1 3.4-2.2" stroke-width="1.9"/>
</svg>`,Ec=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M4.6 10.4A7.8 7.8 0 1 1 6.4 17"/>
  <path d="M4.4 5.5v5.1h5.1"/>
</svg>`,wc={steak:`<svg class="item-art" viewBox="0 0 48 48" fill="none" aria-hidden="true">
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
  </svg>`};function Aa(i){return wc[i]??wc["mini-pan"]}const Rh="sizzle:lang";function Ca(i){if(!i)return null;const t=i.trim().toLowerCase();return t==="zh"||t.startsWith("zh-")?"zh":t==="en"||t.startsWith("en-")?"en":null}function gx(){try{const i=new URLSearchParams(window.location.search),t=Ca(i.get("lang"));if(t)return t}catch{}try{const i=Ca(window.localStorage.getItem(Rh));if(i)return i}catch{}try{const i=Ca(navigator.language);if(i)return i}catch{}return"zh"}function Ac(i){try{window.localStorage.setItem(Rh,i)}catch{}try{document.documentElement.lang=i==="zh"?"zh-CN":"en",document.title=Xo[i].pageTitle}catch{}}const Ph={steak:{shortEn:"Steak",faceAEn:"Side A · Base",faceBEn:"Side B · Flip"},gyoza:{shortEn:"Gyoza",faceAEn:"Side A · Crust",faceBEn:"Side B · Pleats"},phone:{shortEn:"Phone",faceAEn:"Side A · Screen",faceBEn:"Side B · Cameras"},tv:{shortEn:"CRT TV",faceAEn:"Side A · Tube",faceBEn:"Side B · Back"},"mini-pan":{shortEn:"Mini Pan",faceAEn:"Side A · Inside",faceBEn:"Side B · Base"}};function vx(i,t){return t==="zh"?i.shortZh:Ph[i.id]?.shortEn??i.labelEn}function Ra(i,t){return t==="zh"?i.labelZh:i.labelEn}function Cc(i,t,e){if(e==="zh")return t==="A"?i.faceALabelZh:i.faceBLabelZh;const n=Ph[i.id];return n?t==="A"?n.faceAEn:n.faceBEn:t==="A"?"Side A":"Side B"}const Xo={zh:{pageTitle:"滋滋锅",stageAria:"铸铁煎锅互动区",menuTriggerTitle:"换锅里煎什么",menuDrawerTitle:"下锅菜单",menuCloseAria:"关闭菜单",artStyleGroupAria:"画风切换",artLabels:{pbr:"写实质感",cel:"手绘漫画",pixel:"立体像素"},gyroEnable:"开启手机体感颠锅",gyroDisable:"关闭体感，切回触控拖拽",recenterGyro:"回正零点（校准当前持机角）",soundMute:"静音",soundUnmute:"开启滋滋音效",langToggleTitle:"切换为英文",langBadge:"中",flameGroupAria:"燃气灶火力旋钮",flameKnobHint:"拖动旋转或点按调火",flameLabels:{low:"小火",medium:"中火",high:"猛火"},flipTitle:"颠勺翻面",plateTitle:"出盘评分",resetTitle:"重新下锅",recalibratedToast:"已重新校平零点",golden:"金黄",raw:"夹生",burnt:"焦糊",maillardDistributionAria:"美拉德熟度分布",cookAgain:"再来一锅",escapedNote:(i,t)=>`飞出锅外 ${i} / ${t} 块`,spilledSummary:"全部飞出锅外！",faceGolden:i=>`金黄 ${i}%`,gradeLabels:{"S+":"S+",S:"S",A:"A",B:"B",C:"C",CHARCOAL:"焦炭",SPILLED:"颠飞"}},en:{pageTitle:"Sizzle",stageAria:"Sizzle 3D cast-iron skillet interactive canvas",menuTriggerTitle:"Choose what to fry",menuDrawerTitle:"Fry Menu",menuCloseAria:"Close menu",artStyleGroupAria:"Art style",artLabels:{pbr:"Realistic PBR",cel:"Storybook Cel",pixel:"3D Pixel"},gyroEnable:"Enable phone tilt & gyro flip",gyroDisable:"Disable gyro (back to drag)",recenterGyro:"Recenter tilt zero-point",soundMute:"Mute sound",soundUnmute:"Unmute sizzle sound",langToggleTitle:"Switch to Chinese",langBadge:"EN",flameGroupAria:"Gas stove heat knob",flameKnobHint:"Twist or tap to adjust heat",flameLabels:{low:"Low heat",medium:"Medium heat",high:"High heat"},flipTitle:"Flip / Toss (Space)",plateTitle:"Plate & Score (Enter)",resetTitle:"Reset Pan (R)",recalibratedToast:"Tilt zero-point recentered",golden:"Golden",raw:"Raw",burnt:"Burnt",maillardDistributionAria:"Maillard doneness distribution",cookAgain:"Cook Again",escapedNote:(i,t)=>`${i} of ${t} flipped out of the pan`,spilledSummary:"Everything flew out of the pan!",faceGolden:i=>`Golden ${i}%`,gradeLabels:{"S+":"S+",S:"S",A:"A",B:"B",C:"C",CHARCOAL:"CHARCOAL",SPILLED:"SPILLED"}}};function vs(i){return Xo[i]}const xx=[["当前设备不支持陀螺仪","Gyro unavailable — staying in drag mode"],["未授予陀螺仪权限","Motion orientation permission denied"],["未授予体感加速度权限","Motion sensor permission denied"],["体感权限请求失败","Sensor permission requires HTTPS"],["体感已开启","Gyro active · level zeroed"]];function Rc(i,t){if(i==="__recalibrated__")return Xo[t].recalibratedToast;if(t==="zh")return i;for(const[e,n]of xx)if(i.includes(e))return n;return i}const Qt="#2E231D",qt="#FFFDF8",Mn="#EF6B51",Lh="#F5C453",_x=1400,yx=4500,Mx=12e3,Sx=24e3,bx=5600;function Tx(){try{if(window.matchMedia?.("(pointer: coarse)").matches||"ontouchstart"in window&&navigator.maxTouchPoints>0)return!0}catch{}return!1}function Ex(){return`<svg class="gesture-svg gesture-drag-desktop" viewBox="0 0 220 120" fill="none" aria-hidden="true">
    <!-- Curved double-headed dashed track with crisp white sticker halo -->
    <g class="gesture-track">
      <path d="M 34 38 Q 110 80 186 38" stroke="${qt}" stroke-width="12" stroke-linecap="round"/>
      <path d="M 48 24 L 31 37 L 45 53" stroke="${qt}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 172 24 L 189 37 L 175 53" stroke="${qt}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>

      <path d="M 38 40 Q 110 80 182 40" stroke="${Qt}" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="2 10.5"/>
      <path d="M 48 24 L 31 37 L 45 53" stroke="${Qt}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 172 24 L 189 37 L 175 53" stroke="${Qt}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Gliding hand-drawn mouse (left button tinted coral #EF6B51) -->
    <g class="gesture-actor-drag">
      <g transform="translate(88 22)">
        <rect x="0" y="0" width="44" height="64" rx="22" fill="${qt}" stroke="${qt}" stroke-width="7"/>
        <path d="M 22 1.5 C 10.5 1.5 1.5 10.5 1.5 22 L 1.5 27 L 22 27 Z" fill="${Mn}"/>
        <path d="M 22 1.5 C 33.5 1.5 42.5 10.5 42.5 22 L 42.5 27 L 22 27 Z" fill="${qt}"/>
        <rect x="1.5" y="1.5" width="41" height="61" rx="20.5" stroke="${Qt}" stroke-width="3.4"/>
        <line x1="1.5" y1="27" x2="42.5" y2="27" stroke="${Qt}" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="22" y1="1.5" x2="22" y2="27" stroke="${Qt}" stroke-width="3.2" stroke-linecap="round"/>
      </g>
    </g>
  </svg>`}function wx(){return`<svg class="gesture-svg gesture-drag-touch" viewBox="0 0 220 124" fill="none" aria-hidden="true">
    <g class="gesture-track">
      <path d="M 34 38 Q 110 80 186 38" stroke="${qt}" stroke-width="12" stroke-linecap="round"/>
      <path d="M 48 24 L 31 37 L 45 53" stroke="${qt}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 172 24 L 189 37 L 175 53" stroke="${qt}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>

      <path d="M 38 40 Q 110 80 182 40" stroke="${Qt}" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="2 10.5"/>
      <path d="M 48 24 L 31 37 L 45 53" stroke="${Qt}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 172 24 L 189 37 L 175 53" stroke="${Qt}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Stylized pointing hand gliding left-right -->
    <g class="gesture-actor-drag">
      <g transform="translate(86 24)">
        <circle cx="19" cy="10" r="11" fill="${Mn}" fill-opacity="0.32" class="gesture-touch-pulse"/>
        <path d="M 13.5 34 L 13.5 11.5 C 13.5 7.4 16.5 4.8 19.5 4.8 C 22.5 4.8 25.2 7.4 25.2 11.5 L 25.2 26.5 C 27.6 25.5 31.2 26.6 32.3 29.5 C 34.8 28.8 38.2 30.2 39 33.4 C 41.3 33.4 43.8 35.6 43.8 39.2 L 43.8 49.5 C 43.8 59.8 36.2 66.5 26 66.5 C 16.6 66.5 11 60.8 7.5 52.8 L 3.4 43.4 C 1.9 40 3.4 36.3 6.5 35.2 C 9.3 34.2 11.8 35.7 13.5 38.4 Z" fill="${qt}" stroke="${qt}" stroke-width="7" stroke-linejoin="round"/>
        <path d="M 13.5 34 L 13.5 11.5 C 13.5 7.4 16.5 4.8 19.5 4.8 C 22.5 4.8 25.2 7.4 25.2 11.5 L 25.2 26.5 C 27.6 25.5 31.2 26.6 32.3 29.5 C 34.8 28.8 38.2 30.2 39 33.4 C 41.3 33.4 43.8 35.6 43.8 39.2 L 43.8 49.5 C 43.8 59.8 36.2 66.5 26 66.5 C 16.6 66.5 11 60.8 7.5 52.8 L 3.4 43.4 C 1.9 40 3.4 36.3 6.5 35.2 C 9.3 34.2 11.8 35.7 13.5 38.4 Z" fill="${qt}" stroke="${Qt}" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 16.2 12 C 16.2 9.4 17.6 7.8 19.4 7.8 C 21.2 7.8 22.5 9.4 22.5 12 L 22.5 15.6 L 16.2 15.6 Z" fill="${Mn}"/>
        <line x1="25.2" y1="26.5" x2="25.2" y2="36.5" stroke="${Qt}" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="32.3" y1="29.5" x2="32.3" y2="38.5" stroke="${Qt}" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="39" y1="33.4" x2="39" y2="41.2" stroke="${Qt}" stroke-width="2.6" stroke-linecap="round"/>
      </g>
    </g>
  </svg>`}function Ax(){return`<svg class="gesture-svg gesture-drag-gyro" viewBox="0 0 220 124" fill="none" aria-hidden="true">
    <g class="gesture-track">
      <path d="M 38 78 Q 110 106 182 78" stroke="${qt}" stroke-width="11.5" stroke-linecap="round"/>
      <path d="M 52 67 L 34 78 L 49 91" stroke="${qt}" stroke-width="10.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 168 67 L 186 78 L 171 91" stroke="${qt}" stroke-width="10.5" stroke-linecap="round" stroke-linejoin="round"/>

      <path d="M 41 79 Q 110 106 179 79" stroke="${Qt}" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="2 10"/>
      <path d="M 52 67 L 34 78 L 49 91" stroke="${Qt}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 168 67 L 186 78 L 171 91" stroke="${Qt}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Tilting hand-drawn phone -->
    <g class="gesture-actor-tilt">
      <g transform="translate(86 16)">
        <rect x="0" y="0" width="48" height="72" rx="11" fill="${qt}" stroke="${qt}" stroke-width="7"/>
        <rect x="1.5" y="1.5" width="45" height="69" rx="9.5" fill="${qt}" stroke="${Qt}" stroke-width="3.4"/>
        <rect x="6.5" y="10" width="35" height="47" rx="4.5" fill="${Mn}" stroke="${Qt}" stroke-width="2.6"/>
        <path d="M 11.5 23 L 22 14.5" stroke="${qt}" stroke-width="2.8" stroke-linecap="round" opacity="0.9"/>
        <line x1="18.5" y1="63" x2="29.5" y2="63" stroke="${Qt}" stroke-width="3.2" stroke-linecap="round"/>
      </g>
    </g>
  </svg>`}function Cx(i){const t=i?`<g transform="translate(82 48)">
        <path d="M 13.5 34 L 13.5 11.5 C 13.5 7.4 16.5 4.8 19.5 4.8 C 22.5 4.8 25.2 7.4 25.2 11.5 L 25.2 26.5 C 27.6 25.5 31.2 26.6 32.3 29.5 C 34.8 28.8 38.2 30.2 39 33.4 C 41.3 33.4 43.8 35.6 43.8 39.2 L 43.8 49.5 C 43.8 59.8 36.2 66.5 26 66.5 C 16.6 66.5 11 60.8 7.5 52.8 L 3.4 43.4 C 1.9 40 3.4 36.3 6.5 35.2 C 9.3 34.2 11.8 35.7 13.5 38.4 Z" fill="${qt}" stroke="${qt}" stroke-width="7" stroke-linejoin="round"/>
        <path d="M 13.5 34 L 13.5 11.5 C 13.5 7.4 16.5 4.8 19.5 4.8 C 22.5 4.8 25.2 7.4 25.2 11.5 L 25.2 26.5 C 27.6 25.5 31.2 26.6 32.3 29.5 C 34.8 28.8 38.2 30.2 39 33.4 C 41.3 33.4 43.8 35.6 43.8 39.2 L 43.8 49.5 C 43.8 59.8 36.2 66.5 26 66.5 C 16.6 66.5 11 60.8 7.5 52.8 L 3.4 43.4 C 1.9 40 3.4 36.3 6.5 35.2 C 9.3 34.2 11.8 35.7 13.5 38.4 Z" fill="${qt}" stroke="${Qt}" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 16.2 12 C 16.2 9.4 17.6 7.8 19.4 7.8 C 21.2 7.8 22.5 9.4 22.5 12 L 22.5 15.6 L 16.2 15.6 Z" fill="${Mn}"/>
        <line x1="25.2" y1="26.5" x2="25.2" y2="36.5" stroke="${Qt}" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="32.3" y1="29.5" x2="32.3" y2="38.5" stroke="${Qt}" stroke-width="2.6" stroke-linecap="round"/>
      </g>`:`<g transform="translate(86 52)">
        <rect x="0" y="0" width="42" height="60" rx="21" fill="${qt}" stroke="${qt}" stroke-width="7"/>
        <path d="M 21 1.5 C 10.2 1.5 1.5 10.2 1.5 21 L 1.5 25.5 L 21 25.5 Z" fill="${Mn}"/>
        <path d="M 21 1.5 C 31.8 1.5 40.5 10.2 40.5 21 L 40.5 25.5 L 21 25.5 Z" fill="${qt}"/>
        <rect x="1.5" y="1.5" width="39" height="57" rx="19.5" stroke="${Qt}" stroke-width="3.4"/>
        <line x1="1.5" y1="25.5" x2="40.5" y2="25.5" stroke="${Qt}" stroke-width="3.1" stroke-linecap="round"/>
        <line x1="21" y1="1.5" x2="21" y2="25.5" stroke="${Qt}" stroke-width="3.1" stroke-linecap="round"/>
      </g>`;return`<svg class="gesture-svg gesture-flip-pointer" viewBox="0 0 200 152" fill="none" aria-hidden="true">
    <!-- Upward curved dashed toss arrow with white sticker halo -->
    <g class="gesture-track">
      <path d="M 96 120 Q 74 74 106 28" stroke="${qt}" stroke-width="12" stroke-linecap="round"/>
      <path d="M 88 35 L 107 24 L 116 44" stroke="${qt}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>

      <path d="M 95 117 Q 74 74 105 30" stroke="${Qt}" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="2 10"/>
      <path d="M 88 35 L 107 24 L 116 44" stroke="${Qt}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Playful coral & gold motion spark burst at the arrow tip -->
    <g class="gesture-spark">
      <path d="M 118 14 L 122 6" stroke="${qt}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 129 22 L 138 17" stroke="${qt}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 130 34 L 139 35" stroke="${qt}" stroke-width="7" stroke-linecap="round"/>

      <path d="M 118 14 L 122 6" stroke="${Mn}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M 129 22 L 138 17" stroke="${Lh}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M 130 34 L 139 35" stroke="${Mn}" stroke-width="3.4" stroke-linecap="round"/>
    </g>

    <!-- Upward flick actor -->
    <g class="gesture-actor-flick">
      ${t}
    </g>
  </svg>`}function Rx(){return`<svg class="gesture-svg gesture-flip-gyro" viewBox="0 0 210 152" fill="none" aria-hidden="true">
    <g class="gesture-track">
      <path d="M 118 118 Q 144 74 114 28" stroke="${qt}" stroke-width="12" stroke-linecap="round"/>
      <path d="M 101 44 L 112 24 L 131 35" stroke="${qt}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>

      <path d="M 118 116 Q 144 74 115 30" stroke="${Qt}" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="2 10"/>
      <path d="M 101 44 L 112 24 L 131 35" stroke="${Qt}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <g class="gesture-spark">
      <path d="M 96 15 L 91 7" stroke="${qt}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 85 24 L 76 19" stroke="${qt}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 96 15 L 91 7" stroke="${Mn}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M 85 24 L 76 19" stroke="${Lh}" stroke-width="3.4" stroke-linecap="round"/>
    </g>

    <!-- Upward wrist-flick phone -->
    <g class="gesture-actor-phone-flick">
      <g transform="translate(66 56)">
        <rect x="0" y="0" width="66" height="44" rx="10" fill="${qt}" stroke="${qt}" stroke-width="7"/>
        <rect x="1.5" y="1.5" width="63" height="41" rx="8.5" fill="${qt}" stroke="${Qt}" stroke-width="3.4"/>
        <rect x="9" y="6.5" width="44" height="31" rx="4" fill="${Mn}" stroke="${Qt}" stroke-width="2.5"/>
        <path d="M 15 16 L 24 11" stroke="${qt}" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="58" y1="16.5" x2="58" y2="27.5" stroke="${Qt}" stroke-width="3" stroke-linecap="round"/>
      </g>
    </g>
  </svg>`}function Px(i,t){return i==="drag"?t==="gyro"?Ax():t==="touch"?wx():Ex():t==="gyro"?Rx():Cx(t==="touch")}function Lx(){try{const i=new URLSearchParams(window.location.search).get("hint")?.trim().toLowerCase();if(i==="drag"||i==="flip")return i}catch{}return null}class Dx{el;inputMode="TOUCH";isCoarse;suppressed=!1;visible=!1;currentStage=null;renderedKey="";hasTilted=!1;hasFlipped=!1;lastActivityMs=performance.now();lastShownMs=0;bootTimer=null;flipFollowupTimer=null;hideTimer=null;idleInterval=null;forcedStage;constructor(t){if(this.isCoarse=Tx(),this.forcedStage=Lx(),this.el=document.createElement("div"),this.el.className="gesture-hint",this.el.setAttribute("aria-hidden","true"),t.appendChild(this.el),this.forcedStage){this.show(this.forcedStage,!1);return}this.bootTimer=window.setTimeout(()=>{this.bootTimer=null,!this.hasTilted&&!this.suppressed&&this.show("drag",!1)},_x),this.idleInterval=window.setInterval(()=>{if(this.suppressed||this.visible)return;const e=performance.now(),n=e-this.lastActivityMs,r=e-this.lastShownMs;if(n>=Mx&&r>=Sx){const s=this.hasTilted?"flip":"drag";this.show(s,!0)}},2e3)}setInputMode(t){this.inputMode=t,this.visible&&this.currentStage&&this.renderSvg(this.currentStage)}setSuppressed(t){this.suppressed=t,t?this.hide():this.lastActivityMs=performance.now()}notifyTiltOrDrag(){this.forcedStage||(this.lastActivityMs=performance.now(),this.visible&&this.hide(),this.hasTilted||(this.hasTilted=!0,this.clearBootTimer(),!this.hasFlipped&&this.flipFollowupTimer===null&&(this.flipFollowupTimer=window.setTimeout(()=>{this.flipFollowupTimer=null,!this.hasFlipped&&!this.suppressed&&this.show("flip",!0)},yx))))}notifyFlip(){this.forcedStage||(this.lastActivityMs=performance.now(),this.hasTilted=!0,this.hasFlipped=!0,this.clearBootTimer(),this.clearFlipFollowupTimer(),this.visible&&this.hide())}notifyInteraction(){this.forcedStage||(this.lastActivityMs=performance.now(),this.visible&&this.hide())}show(t,e=!0){this.suppressed&&!this.forcedStage||(this.currentStage=t,this.renderSvg(t),this.visible=!0,this.lastShownMs=performance.now(),this.el.dataset.stage=t,this.el.classList.add("is-visible"),this.clearHideTimer(),e&&(this.hideTimer=window.setTimeout(()=>{this.hideTimer=null,this.hide()},bx)))}hide(){this.clearHideTimer(),this.visible=!1,this.el.classList.remove("is-visible")}dispose(){this.clearBootTimer(),this.clearFlipFollowupTimer(),this.clearHideTimer(),this.idleInterval!==null&&(window.clearInterval(this.idleInterval),this.idleInterval=null),this.el.remove()}getModality(){return this.inputMode==="GYRO"?"gyro":this.isCoarse||window.innerWidth<=780?"touch":"desktop"}renderSvg(t){const e=this.getModality(),n=`${t}:${e}`;this.renderedKey!==n&&(this.renderedKey=n,this.el.dataset.modality=e,this.el.innerHTML=Px(t,e))}clearBootTimer(){this.bootTimer!==null&&(window.clearTimeout(this.bootTimer),this.bootTimer=null)}clearFlipFollowupTimer(){this.flipFollowupTimer!==null&&(window.clearTimeout(this.flipFollowupTimer),this.flipFollowupTimer=null)}clearHideTimer(){this.hideTimer!==null&&(window.clearTimeout(this.hideTimer),this.hideTimer=null)}}const pi=["low","medium","high"],xs={low:-60,medium:0,high:60},Ix=24,Pc=120/360*2*Math.PI*Ix;function Pa(i,t,e){return i<t?t:i>e?e:i}function _s(i){return pi.indexOf(i)}function Lc(i){return i<-30?"low":i>30?"high":"medium"}class Fx{element;arcFillPath;rotorEl;detentButtons=new Map;onSelectFlame;onInteract;flame;labels={groupAria:"Gas stove heat knob",hint:"Twist or tap to adjust heat",flameLabels:{low:"Low",medium:"Medium",high:"High"}};activePointerId=null;dragStartX=0;dragStartY=0;dragStartAngle=0;currentAngle=0;isDragging=!1;suppressNextClick=!1;constructor(t){this.flame=t.initialFlame??"medium",this.currentAngle=xs[this.flame],this.onSelectFlame=t.onSelectFlame,this.onInteract=t.onInteract;const e=document.createElement("div");e.className="stove-knob",e.dataset.stoveKnob="",e.dataset.flameLevel=this.flame,e.tabIndex=0,e.setAttribute("role","slider"),e.setAttribute("aria-valuemin","0"),e.setAttribute("aria-valuemax","2"),e.innerHTML=`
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
    `,this.element=e,this.arcFillPath=e.querySelector(".stove-arc-fill"),this.rotorEl=e.querySelector(".stove-knob-rotor");for(const n of pi){const r=e.querySelector(`[data-flame="${n}"]`);r.addEventListener("click",s=>{if(s.stopPropagation(),this.suppressNextClick){this.suppressNextClick=!1;return}this.onInteract?.(),this.selectFlame(n)}),this.detentButtons.set(n,r)}e.addEventListener("pointerdown",this.handlePointerDown),window.addEventListener("pointermove",this.handlePointerMove),window.addEventListener("pointerup",this.handlePointerUp),window.addEventListener("pointercancel",this.handlePointerUp),e.addEventListener("click",this.handleRootClick),e.addEventListener("keydown",this.handleKeyDown),this.syncVisuals(this.currentAngle)}setFlame(t){this.flame=t,this.isDragging||(this.currentAngle=xs[t]),this.syncVisuals(this.isDragging?this.currentAngle:xs[t])}setLabels(t){this.labels=t,this.syncAria()}dispose(){this.element.removeEventListener("pointerdown",this.handlePointerDown),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),window.removeEventListener("pointercancel",this.handlePointerUp),this.element.removeEventListener("click",this.handleRootClick),this.element.removeEventListener("keydown",this.handleKeyDown)}selectFlame(t){const e=t!==this.flame;this.flame=t,this.currentAngle=xs[t],this.syncVisuals(this.currentAngle),e&&this.onSelectFlame(t)}cycleFlame(){const t=_s(this.flame),e=pi[(t+1)%pi.length];this.selectFlame(e)}syncVisuals(t){this.element.dataset.flameLevel=this.flame,this.rotorEl.style.transform=`rotate(${t.toFixed(1)}deg)`;const e=Pa((t+60)/120,0,1),n=Math.max(4,e*Pc);this.arcFillPath.style.strokeDasharray=`${n.toFixed(2)} ${(Pc+8).toFixed(2)}`;for(const[r,s]of this.detentButtons){const a=r===this.flame,o=_s(r)<=_s(this.flame);s.classList.toggle("is-active",a),s.classList.toggle("is-lit",o),s.setAttribute("aria-pressed",a?"true":"false")}this.syncAria()}syncAria(){const t=_s(this.flame),e=this.labels.flameLabels[this.flame];this.element.setAttribute("aria-valuenow",String(t)),this.element.setAttribute("aria-valuetext",e),this.element.setAttribute("aria-label",`${this.labels.groupAria}: ${e}`),this.element.title=`${this.labels.groupAria} · ${e} (${this.labels.hint})`;for(const[n,r]of this.detentButtons){const s=this.labels.flameLabels[n];r.title=s,r.setAttribute("aria-label",s)}}handlePointerDown=t=>{t.button!==0&&t.pointerType==="mouse"||(t.stopPropagation(),this.activePointerId=t.pointerId,this.dragStartX=t.clientX,this.dragStartY=t.clientY,this.dragStartAngle=xs[this.flame],this.currentAngle=this.dragStartAngle,this.isDragging=!1)};handlePointerMove=t=>{if(this.activePointerId!==t.pointerId)return;const e=t.clientX-this.dragStartX,n=t.clientY-this.dragStartY,r=Math.hypot(e,n);if(!this.isDragging&&r>=7){this.isDragging=!0,this.element.classList.add("is-dragging"),this.onInteract?.();try{this.element.setPointerCapture(t.pointerId)}catch{}}if(!this.isDragging)return;const s=this.element.getBoundingClientRect(),a=s.left+s.width*.5,o=s.top+s.height*.5,l=Math.hypot(t.clientX-a,t.clientY-o);let c;if(l>s.width*.55){const u=Math.atan2(t.clientX-a,-(t.clientY-o));c=Pa(u*180/Math.PI,-66,66)}else c=Pa(this.dragStartAngle+e*2.25,-66,66);this.currentAngle=c;const h=Lc(c);h!==this.flame&&(this.flame=h,this.onSelectFlame(h)),this.syncVisuals(c)};handlePointerUp=t=>{if(this.activePointerId!==t.pointerId)return;try{this.element.hasPointerCapture?.(t.pointerId)&&this.element.releasePointerCapture(t.pointerId)}catch{}const e=this.isDragging;if(this.activePointerId=null,this.isDragging=!1,this.element.classList.remove("is-dragging"),e){this.suppressNextClick=!0;const n=Lc(this.currentAngle);this.selectFlame(n),window.setTimeout(()=>{this.suppressNextClick=!1},60)}};handleRootClick=t=>{if(this.suppressNextClick){this.suppressNextClick=!1;return}t.target?.closest?.("[data-flame]")||(this.onInteract?.(),this.cycleFlame())};handleKeyDown=t=>{const e=_s(this.flame);t.code==="ArrowRight"||t.code==="ArrowUp"?(t.preventDefault(),t.stopPropagation(),this.onInteract?.(),this.selectFlame(pi[Math.min(pi.length-1,e+1)])):t.code==="ArrowLeft"||t.code==="ArrowDown"?(t.preventDefault(),t.stopPropagation(),this.onInteract?.(),this.selectFlame(pi[Math.max(0,e-1)])):t.code==="Home"?(t.preventDefault(),t.stopPropagation(),this.onInteract?.(),this.selectFlame("low")):t.code==="End"?(t.preventDefault(),t.stopPropagation(),this.onInteract?.(),this.selectFlame("high")):(t.code==="Enter"||t.code==="Space")&&(t.preventDefault(),t.stopPropagation(),this.onInteract?.(),this.cycleFlame())}}class zx{mountEl;stageEl;root;topBar;bottomBar;dockEl;menuTriggerBtn;menuTriggerIcon;menuBackdrop;menuDrawer;menuTitleEl;menuCloseBtn;presetButtons=new Map;presetLabels=new Map;artGroup;artButtons=new Map;gyroBtn;recalBtn;muteBtn;langBtn;stoveKnob;flipBtn;plateBtn;resetBtn;toastEl;scorecardWrap;scorecardBody;gestureHint;resizeObserver;onHudMetricsChange;haptics;hapticCleanups=[];scorecardHapticCleanup=null;lastTopPx=-1;lastBottomPx=-1;lang;activePreset="steak";activeArtStyle="pbr";inputMode="TOUCH";muted=!1;menuOpen=!1;scorecardOpen=!1;activeScorecard=null;toastTimer=null;lastToastRaw=null;constructor(t,e){this.mountEl=t,this.stageEl=document.getElementById("stage"),this.onHudMetricsChange=e.onHudMetricsChange,this.haptics=e.haptics,this.lang=gx(),Ac(this.lang),this.root=document.createElement("div"),this.root.className="hud-layer",this.topBar=document.createElement("div"),this.topBar.className="hud-top";const n=document.createElement("div");n.className="pill-group menu-group",this.menuTriggerBtn=document.createElement("button"),this.menuTriggerBtn.type="button",this.menuTriggerBtn.className="pill-btn menu-trigger-btn",this.menuTriggerBtn.dataset.action="menu-toggle",this.menuTriggerBtn.setAttribute("aria-haspopup","dialog"),this.menuTriggerBtn.setAttribute("aria-expanded","false"),this.menuTriggerIcon=document.createElement("span"),this.menuTriggerIcon.className="menu-trigger-art",this.menuTriggerIcon.innerHTML=Aa(this.activePreset);const r=document.createElement("span");r.className="menu-trigger-chevron",r.innerHTML=ux,this.menuTriggerBtn.append(this.menuTriggerIcon,r),this.menuTriggerBtn.addEventListener("click",()=>{this.toggleMenu()}),n.appendChild(this.menuTriggerBtn);const s=document.createElement("div");s.className="hud-top-right",this.artGroup=document.createElement("div"),this.artGroup.className="pill-group art-group",this.artGroup.setAttribute("role","tablist");for(const u of cl){const d=document.createElement("button");d.type="button",d.className="pill-btn icon-btn art-btn",d.dataset.art=u.id,d.innerHTML=hx(u.id),d.addEventListener("click",()=>{this.gestureHint.notifyInteraction(),e.onSelectArtStyle(u.id)}),this.artGroup.appendChild(d),this.artButtons.set(u.id,d)}const a=document.createElement("div");a.className="pill-group right-group",this.gyroBtn=document.createElement("button"),this.gyroBtn.type="button",this.gyroBtn.className="pill-btn icon-btn gyro-btn",this.gyroBtn.dataset.action="gyro",this.gyroBtn.innerHTML=`${rx}<span class="gyro-dot" aria-hidden="true"></span>`,this.gyroBtn.addEventListener("click",()=>{this.gestureHint.notifyInteraction(),e.onToggleGyro()}),this.recalBtn=document.createElement("button"),this.recalBtn.type="button",this.recalBtn.className="pill-btn icon-btn recal-btn",this.recalBtn.dataset.action="recenter",this.recalBtn.innerHTML=ax,this.recalBtn.style.display="none",this.recalBtn.addEventListener("click",()=>{this.gestureHint.notifyInteraction(),e.onRecalibrateGyro()}),this.muteBtn=document.createElement("button"),this.muteBtn.type="button",this.muteBtn.className="pill-btn icon-btn",this.muteBtn.dataset.action="mute",this.muteBtn.innerHTML=Tc,this.muteBtn.addEventListener("click",()=>{this.gestureHint.notifyInteraction(),e.onToggleMute()}),this.langBtn=document.createElement("button"),this.langBtn.type="button",this.langBtn.className="pill-btn lang-btn",this.langBtn.dataset.action="lang",this.langBtn.addEventListener("click",()=>{this.gestureHint.notifyInteraction(),this.toggleLang()}),a.append(this.gyroBtn,this.recalBtn,this.muteBtn,this.langBtn),s.append(this.artGroup,a),this.topBar.append(n,s),this.menuBackdrop=document.createElement("div"),this.menuBackdrop.className="menu-drawer-backdrop",this.menuBackdrop.addEventListener("click",u=>{u.target===this.menuBackdrop&&this.closeMenu()}),this.menuDrawer=document.createElement("div"),this.menuDrawer.className="menu-drawer",this.menuDrawer.setAttribute("role","dialog"),this.menuDrawer.setAttribute("aria-modal","false");const o=document.createElement("div");o.className="menu-drawer-head",this.menuTitleEl=document.createElement("div"),this.menuTitleEl.className="menu-drawer-title",this.menuCloseBtn=document.createElement("button"),this.menuCloseBtn.type="button",this.menuCloseBtn.className="pill-btn icon-btn menu-close-btn",this.menuCloseBtn.innerHTML=dx,this.menuCloseBtn.addEventListener("click",()=>this.closeMenu()),o.append(this.menuTitleEl,this.menuCloseBtn);const l=document.createElement("div");l.className="menu-grid",l.setAttribute("role","listbox");for(const u of Cs){const d=document.createElement("button");d.type="button",d.className="menu-card",d.dataset.preset=u.id,d.setAttribute("role","option");const p=document.createElement("span");p.className="menu-card-art",p.innerHTML=Aa(u.id);const g=document.createElement("span");g.className="menu-card-caption",d.append(p,g),d.addEventListener("click",()=>{this.closeMenu(),this.gestureHint.notifyInteraction(),e.onSelectPreset(u.id)}),l.appendChild(d),this.presetButtons.set(u.id,d),this.presetLabels.set(u.id,g)}this.menuDrawer.append(o,l),this.menuBackdrop.appendChild(this.menuDrawer),this.bottomBar=document.createElement("div"),this.bottomBar.className="hud-bottom",this.dockEl=document.createElement("div"),this.dockEl.className="dock",this.stoveKnob=new Fx({initialFlame:"medium",onInteract:()=>{this.gestureHint.notifyInteraction()},onSelectFlame:u=>{this.gestureHint.notifyInteraction(),e.onSelectFlame(u)}});const c=document.createElement("div");c.className="dock-divider";const h=document.createElement("div");h.className="dock-actions",this.flipBtn=document.createElement("button"),this.flipBtn.type="button",this.flipBtn.className="action-btn is-flip",this.flipBtn.dataset.action="flip",this.flipBtn.innerHTML=px,this.flipBtn.addEventListener("click",()=>{this.gestureHint.notifyFlip(),e.onFlip()}),this.plateBtn=document.createElement("button"),this.plateBtn.type="button",this.plateBtn.className="action-btn is-plate",this.plateBtn.dataset.action="plate",this.plateBtn.innerHTML=mx,this.plateBtn.addEventListener("click",()=>{this.closeMenu(),this.gestureHint.notifyInteraction(),e.onPlate()}),this.resetBtn=document.createElement("button"),this.resetBtn.type="button",this.resetBtn.className="action-btn is-reset",this.resetBtn.dataset.action="reset",this.resetBtn.innerHTML=Ec,this.resetBtn.addEventListener("click",()=>{this.closeMenu(),this.gestureHint.notifyInteraction(),e.onReset()}),h.append(this.flipBtn,this.plateBtn,this.resetBtn),this.dockEl.append(this.stoveKnob.element,c,h),this.bottomBar.appendChild(this.dockEl),this.root.append(this.topBar,this.bottomBar),t.appendChild(this.root),this.gestureHint=new Dx(t),t.appendChild(this.menuBackdrop),this.toastEl=document.createElement("div"),this.toastEl.className="toast-banner",t.appendChild(this.toastEl),this.scorecardWrap=document.createElement("div"),this.scorecardWrap.className="scorecard-wrap",this.scorecardBody=document.createElement("div"),this.scorecardBody.className="scorecard",this.scorecardWrap.appendChild(this.scorecardBody),t.appendChild(this.scorecardWrap),window.addEventListener("keydown",this.handleWindowKeyDown),this.resizeObserver=typeof ResizeObserver<"u"?new ResizeObserver(()=>this.syncHudMetrics()):null,this.resizeObserver?.observe(this.topBar),this.resizeObserver?.observe(this.bottomBar),window.addEventListener("resize",this.syncHudMetrics),window.visualViewport?.addEventListener("resize",this.syncHudMetrics),this.applyLanguage(),this.attachHudHaptics(),window.requestAnimationFrame(()=>this.syncHudMetrics())}getLang(){return this.lang}setLang(t){this.lang!==t&&(this.lang=t,Ac(t),this.applyLanguage(),this.scorecardOpen&&this.activeScorecard&&this.renderScorecardContents(this.activeScorecard),this.syncHudMetrics())}toggleLang(){this.setLang(this.lang==="zh"?"en":"zh")}isMenuOpen(){return this.menuOpen}openMenu(){this.menuOpen||(this.menuOpen=!0,this.menuBackdrop.classList.add("is-open"),this.menuTriggerBtn.classList.add("is-menu-open"),this.menuTriggerBtn.setAttribute("aria-expanded","true"),this.updateHintSuppression())}closeMenu(){this.menuOpen&&(this.menuOpen=!1,this.menuBackdrop.classList.remove("is-open"),this.menuTriggerBtn.classList.remove("is-menu-open"),this.menuTriggerBtn.setAttribute("aria-expanded","false"),this.updateHintSuppression())}toggleMenu(){this.menuOpen?this.closeMenu():this.openMenu()}setActivePreset(t){this.activePreset=t,this.menuTriggerIcon.innerHTML=Aa(t);const e=Or(t),n=vs(this.lang),r=Ra(e,this.lang),s=`${n.menuTriggerTitle} · ${r}`;this.menuTriggerBtn.title=s,this.menuTriggerBtn.setAttribute("aria-label",s);for(const[a,o]of this.presetButtons){const l=a===t;o.classList.toggle("is-active",l),o.setAttribute("aria-selected",l?"true":"false")}}setActiveArtStyle(t){this.activeArtStyle=t,this.mountEl.dataset.artStyle=t;for(const[e,n]of this.artButtons){const r=e===t;n.classList.toggle("is-art-active",r),n.setAttribute("aria-selected",r?"true":"false")}this.syncHudMetrics()}setActiveFlame(t){this.stoveKnob.setFlame(t)}setInputMode(t){this.inputMode=t;const e=t==="GYRO";this.gyroBtn.classList.toggle("is-gyro-active",e),this.gyroBtn.setAttribute("aria-pressed",e?"true":"false"),this.recalBtn.style.display=e?"inline-flex":"none",this.gestureHint.setInputMode(t),this.updateGyroLabels(),this.syncHudMetrics()}setMuted(t){this.muted=t,this.muteBtn.innerHTML=t?sx:Tc,this.muteBtn.setAttribute("aria-pressed",t?"true":"false"),this.updateMuteLabels()}showToast(t){this.lastToastRaw=t,this.toastEl.textContent=Rc(t,this.lang),this.toastEl.classList.add("is-visible"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.remove("is-visible"),this.toastTimer=null,this.lastToastRaw=null},2400)}showRecalibratedToast(){this.showToast("__recalibrated__")}showScorecard(t,e,n){this.closeMenu(),this.scorecardOpen=!0,this.activeScorecard={state:t,verdict:e,onCookAgain:n},this.dockEl.classList.add("is-hidden"),this.updateHintSuppression(),this.renderScorecardContents(this.activeScorecard),this.scorecardWrap.classList.add("is-open"),this.syncHudMetrics()}hideScorecard(){this.scorecardOpen=!1,this.activeScorecard=null,this.scorecardWrap.classList.remove("is-open"),this.dockEl.classList.remove("is-hidden"),this.updateHintSuppression(),this.syncHudMetrics()}dispose(){window.removeEventListener("keydown",this.handleWindowKeyDown),window.removeEventListener("resize",this.syncHudMetrics),window.visualViewport?.removeEventListener("resize",this.syncHudMetrics),this.resizeObserver?.disconnect(),this.scorecardHapticCleanup?.(),this.scorecardHapticCleanup=null;for(const t of this.hapticCleanups)t();this.hapticCleanups.length=0,this.stoveKnob.dispose(),this.gestureHint.dispose()}attachHapticButton(t,e){this.haptics&&this.hapticCleanups.push(this.haptics.attachButton(t,e))}attachHudHaptics(){if(this.haptics){this.attachHapticButton(this.menuTriggerBtn,"ui-tap"),this.attachHapticButton(this.menuCloseBtn,"ui-tap"),this.attachHapticButton(this.gyroBtn,"ui-tap"),this.attachHapticButton(this.recalBtn,"ui-tap"),this.attachHapticButton(this.flipBtn,"flip-launch"),this.attachHapticButton(this.plateBtn,"plate-clink"),this.attachHapticButton(this.resetBtn,"ui-tap");for(const t of this.presetButtons.values())this.attachHapticButton(t,"ui-tap");for(const t of this.artButtons.values())this.attachHapticButton(t,"ui-tap")}}handleWindowKeyDown=t=>{t.key==="Escape"&&this.menuOpen&&(t.preventDefault(),this.closeMenu())};updateHintSuppression(){this.gestureHint.setSuppressed(this.menuOpen||this.scorecardOpen)}applyLanguage(){const t=vs(this.lang);this.mountEl.dataset.lang=this.lang,this.stageEl&&this.stageEl.setAttribute("aria-label",t.stageAria);const e=Or(this.activePreset),n=`${t.menuTriggerTitle} · ${Ra(e,this.lang)}`;this.menuTriggerBtn.title=n,this.menuTriggerBtn.setAttribute("aria-label",n),this.menuTitleEl.textContent=t.menuDrawerTitle,this.menuCloseBtn.title=t.menuCloseAria,this.menuCloseBtn.setAttribute("aria-label",t.menuCloseAria);for(const r of Cs){const s=this.presetButtons.get(r.id),a=this.presetLabels.get(r.id),o=Ra(r,this.lang),l=vx(r,this.lang);s&&(s.title=o,s.setAttribute("aria-label",o)),a&&(a.textContent=l)}this.artGroup.setAttribute("aria-label",t.artStyleGroupAria);for(const r of cl){const s=this.artButtons.get(r.id);if(s){const a=t.artLabels[r.id];s.title=a,s.setAttribute("aria-label",a)}}this.updateGyroLabels(),this.recalBtn.title=t.recenterGyro,this.recalBtn.setAttribute("aria-label",t.recenterGyro),this.updateMuteLabels(),this.langBtn.textContent=t.langBadge,this.langBtn.title=t.langToggleTitle,this.langBtn.setAttribute("aria-label",t.langToggleTitle),this.stoveKnob.setLabels({groupAria:t.flameGroupAria,hint:t.flameKnobHint,flameLabels:t.flameLabels}),this.flipBtn.title=t.flipTitle,this.flipBtn.setAttribute("aria-label",t.flipTitle),this.plateBtn.title=t.plateTitle,this.plateBtn.setAttribute("aria-label",t.plateTitle),this.resetBtn.title=t.resetTitle,this.resetBtn.setAttribute("aria-label",t.resetTitle),this.lastToastRaw!==null&&this.toastTimer!==null&&(this.toastEl.textContent=Rc(this.lastToastRaw,this.lang))}updateGyroLabels(){const t=vs(this.lang),e=this.inputMode==="GYRO"?t.gyroDisable:t.gyroEnable;this.gyroBtn.title=e,this.gyroBtn.setAttribute("aria-label",e)}updateMuteLabels(){const t=vs(this.lang),e=this.muted?t.soundUnmute:t.soundMute;this.muteBtn.title=e,this.muteBtn.setAttribute("aria-label",e)}renderScorecardContents(t){const{state:e,verdict:n,onCookAgain:r}=t,s=vs(this.lang),a=Or(e.presetId),o=n.grade==="SPILLED",l=n.grade==="S+"?"grade-sp":n.grade==="S"?"grade-s":n.grade==="A"?"grade-a":n.grade==="CHARCOAL"?"grade-charcoal":o?"grade-spilled":"",c=s.gradeLabels[n.grade],h=this.lang==="zh"?n.chefLineZh:n.chefLineEn,u=o?`
        <div class="spilled-banner" role="status">
          ${fx}
          <span class="spilled-summary">${s.spilledSummary}</span>
        </div>
      `:`
        <div class="faces-grid">
          <div class="face-card">
            <div class="face-card-label">
              <span>${Cc(a,"A",this.lang)}</span>
              <span>${s.faceGolden(n.faceAGoldenPct)}</span>
            </div>
            <div class="face-canvas-strip" data-face-strip="A"></div>
          </div>
          <div class="face-card">
            <div class="face-card-label">
              <span>${Cc(a,"B",this.lang)}</span>
              <span>${s.faceGolden(n.faceBGoldenPct)}</span>
            </div>
            <div class="face-canvas-strip" data-face-strip="B"></div>
          </div>
        </div>
        <div class="maillard-bar" aria-label="${s.maillardDistributionAria}">
          <div class="bar-golden" style="width:${n.goldenPct}%"></div>
          <div class="bar-raw" style="width:${n.rawPct}%"></div>
          <div class="bar-burnt" style="width:${n.burntPct}%"></div>
        </div>
        <div class="stats-row">
          <span class="stat-item"><i class="stat-swatch" style="background:#c27424"></i>${s.golden} ${n.goldenPct}%</span>
          <span class="stat-item"><i class="stat-swatch" style="background:#d8968a"></i>${s.raw} ${n.rawPct}%</span>
          <span class="stat-item"><i class="stat-swatch" style="background:#231d1b"></i>${s.burnt} ${n.burntPct}%</span>
        </div>
        ${n.escapedCount>0?`<div class="escaped-note">${s.escapedNote(n.escapedCount,n.totalCount)}</div>`:""}
      `;if(this.scorecardBody.classList.toggle("is-spilled",o),this.scorecardBody.innerHTML=`
      <div class="scorecard-head">
        <div class="grade-cluster">
          <div class="grade-badge ${l}">${c}</div>
          <div class="verdict-copy">
            <div class="verdict-primary">${h}</div>
          </div>
        </div>
        <div class="score-num">
          <strong>${n.score}</strong>
          <span>/ 100</span>
        </div>
      </div>
      ${u}
      <div class="scorecard-actions">
        <button type="button" class="action-btn btn-again" data-action="cook-again">${Ec}<span>${s.cookAgain}</span></button>
      </div>
    `,!o){const p=this.scorecardBody.querySelector('[data-face-strip="A"]'),g=this.scorecardBody.querySelector('[data-face-strip="B"]');if(p&&g){const v=e.bodies.filter(M=>!M.escaped),m=v.length>0?v.slice(0,6):e.bodies.slice(0,4),f=m.length===1;for(const M of m){const y=f?M.kind==="phone"?100:120:m.length<=4?54:40,_=f?M.kind==="phone"?106:M.kind==="tv"||M.kind==="mini-pan"?86:76:m.length<=4?36:30,L=document.createElement("canvas");L.className="face-preview-canvas",L.width=y,L.height=_,xc(L,M,"A",this.activeArtStyle),p.appendChild(L);const T=document.createElement("canvas");T.className="face-preview-canvas",T.width=y,T.height=_,xc(T,M,"B",this.activeArtStyle),g.appendChild(T)}}}const d=this.scorecardBody.querySelector('[data-action="cook-again"]');d.addEventListener("click",r),this.scorecardHapticCleanup?.(),this.scorecardHapticCleanup=this.haptics?this.haptics.attachButton(d,"ui-tap"):null}syncHudMetrics=()=>{const t=window.visualViewport?.height??window.innerHeight,e=this.topBar.getBoundingClientRect(),n=this.bottomBar.getBoundingClientRect(),r=Math.max(0,Math.round(e.bottom)),s=n.height>0?Math.max(0,Math.round(t-n.top)):0;if(r===this.lastTopPx&&s===this.lastBottomPx)return;this.lastTopPx=r,this.lastBottomPx=s;const a=`${r}px`,o=`${s}px`;this.mountEl.style.setProperty("--hud-top-h",a),this.mountEl.style.setProperty("--hud-bottom-h",o),this.stageEl&&(this.stageEl.style.setProperty("--hud-top-h",a),this.stageEl.style.setProperty("--hud-bottom-h",o)),this.onHudMetricsChange?.({topPx:r,bottomPx:s})}}const Dh=document.getElementById("app"),Ih=document.getElementById("stage");if(!Dh||!Ih)throw new Error("Missing #app or #stage mount element");function Ux(){try{const i=new URLSearchParams(window.location.search).get("preset")?.trim().toLowerCase(),t=Cs.find(e=>e.id===i);if(t)return t.id}catch{}return"steak"}let ye=Fc(Ux(),"medium");const Fh=Au(),_e=new wu,Fs=new ix(Ih,Fh),kx=.7;let Kn=null;const Fr=(i=ye.presetId,t=pn.getFlame())=>{Kn=null,ye=Fc(i,t),ge.hideScorecard(),ge.setActivePreset(i),ge.setActiveFlame(t)},Yo=()=>{if(ye.phase!=="cooking")return;Kn=null,_e.unlock();const i=Jh(ye);_e.playPlateClink(i.grade),ge.showScorecard(ye,i,()=>{_e.unlock(),Fr(ye.presetId,pn.getFlame()),_e.playDropIn(ye.presetId)})},pn=new ou(Fs.getDomElement(),{onFirstGesture:()=>{_e.unlock()},onFlameChange:i=>{_e.unlock(),_e.playFlameClick(i),ge.setActiveFlame(i),ge.gestureHint.notifyInteraction()},onModeChange:(i,t)=>{ge.setInputMode(i),t&&ge.showToast(t)},onQuickPlate:()=>{Yo()},onQuickReset:()=>{_e.unlock(),Fr(ye.presetId,pn.getFlame()),_e.playDropIn(ye.presetId)}}),ge=new zx(Dh,{haptics:_e.getHaptics(),onSelectPreset:i=>{_e.unlock(),Fr(i,pn.getFlame()),_e.playDropIn(i)},onSelectArtStyle:i=>{_e.unlock(),Fs.setArtStyle(i),ge.setActiveArtStyle(i),Cu(i)},onSelectFlame:i=>{_e.unlock(),pn.setFlame(i)},onFlip:()=>{_e.unlock(),pn.triggerFlip(.92),ge.gestureHint.notifyFlip()},onPlate:()=>{Yo()},onReset:()=>{_e.unlock(),Fr(ye.presetId,pn.getFlame()),_e.playDropIn(ye.presetId)},onToggleGyro:()=>{_e.unlock(),pn.toggleGyro()},onRecalibrateGyro:()=>{pn.recalibrateGyro(),ge.showRecalibratedToast()},onToggleMute:()=>{_e.unlock();const i=_e.toggleMute();ge.setMuted(i)},onHudMetricsChange:()=>{Fs.resize()}});ge.setActivePreset(ye.presetId);ge.setActiveArtStyle(Fh);ge.setActiveFlame(ye.flame);ge.setInputMode(pn.getMode());ge.setMuted(_e.isMuted());const Nx=Fs.getDomElement();Nx.addEventListener("pointerdown",()=>{ge.gestureHint.notifyTiltOrDrag()});window.addEventListener("keydown",i=>{i.code==="Space"?ge.gestureHint.notifyFlip():i.code==="ArrowLeft"||i.code==="ArrowRight"||i.code==="ArrowUp"||i.code==="ArrowDown"||i.code==="KeyW"||i.code==="KeyA"||i.code==="KeyS"||i.code==="KeyD"?ge.gestureHint.notifyTiltOrDrag():i.key!=="Escape"&&ge.gestureHint.notifyInteraction()});let Dc=performance.now(),La=0;function zh(i){const t=Math.min(.1,Math.max(0,(i-Dc)/1e3));for(Dc=i,La+=t;La>=ci;){const e=pn.sample(ci),n=ye.flipCount;Kh(ye,e,ci),_e.update(ye.events,ci,ye.presetId),ye.flipCount>n?ge.gestureHint.notifyFlip():Math.hypot(e.tiltX,e.tiltY)>.045&&ge.gestureHint.notifyTiltOrDrag(),ye.phase==="cooking"&&ye.bodies.length>0&&ye.bodies.every(r=>r.escaped)?Kn===null?Kn=kx:(Kn-=ci,Kn<=0&&(Kn=null,Yo())):Kn=null,La-=ci}Fs.syncAndRender(ye,t),window.requestAnimationFrame(zh)}window.requestAnimationFrame(zh);
