(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();const Ds=[{id:"steak",labelZh:"厚切牛排",labelEn:"Ribeye Steak",shortZh:"牛排",hintZh:"走油匀火，两面金黄焦壳",faceALabelZh:"正面 · 底面",faceBLabelZh:"反面 · 翻面"},{id:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",shortZh:"煎饺",hintZh:"四颗齐煎，冰花脆底金黄起酥",faceALabelZh:"正面 · 脆底",faceBLabelZh:"反面 · 褶皱面"},{id:"phone",labelZh:"煎手机",labelEn:"Smartphone",shortZh:"手机",hintZh:"油煎钢化屏，焦香脆壳（保修失效）",faceALabelZh:"正面 · 锁屏玻璃",faceBLabelZh:"反面 · 三摄背壳"},{id:"tv",labelZh:"复古小电视",labelEn:"Retro CRT TV",shortZh:"小电视",hintZh:"彩条变雪花，显像管焦脆出锅",faceALabelZh:"正面 · 显像管屏",faceBLabelZh:"反面 · 散热背壳"},{id:"mini-pan",labelZh:"锅中锅",labelEn:"Pan-in-a-Pan",shortZh:"锅中锅",hintZh:"以锅煎锅，双倍铸铁锅气套娃",faceALabelZh:"正面 · 小锅内胆",faceBLabelZh:"反面 · 小锅锅底"}];function Jr(i){return Ds.find(t=>t.id===i)??Ds[0]}function Xn(i){const t=i.cols*i.rows;return{id:i.id,kind:i.kind,labelZh:i.labelZh,labelEn:i.labelEn,x:i.x,y:i.y,z:0,vx:0,vy:0,vz:0,halfW:i.halfW,halfH:i.halfH,thickness:i.thickness,radius:i.radius,yaw:i.yaw,yawVel:0,flipAngle:i.initialFlipAngle??0,flipVel:0,airTime:0,squash:0,heatCapacity:i.heatCapacity,cols:i.cols,rows:i.rows,faceA:new Float32Array(t),faceB:new Float32Array(t),seed:i.seed,rimClimb:0,escaped:!1,escapedTime:0}}function mu(i){switch(i){case"steak":return[Xn({id:"steak-0",kind:"steak",labelZh:"厚切肉眼",labelEn:"Ribeye Steak",x:.02,y:-.02,halfW:.42,halfH:.27,thickness:.095,radius:.35,yaw:-.14,cols:8,rows:5,heatCapacity:1,seed:101})];case"gyoza":return[Xn({id:"gyoza-0",kind:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",x:-.25,y:-.2,halfW:.215,halfH:.125,thickness:.096,radius:.175,yaw:.38,cols:5,rows:3,heatCapacity:.86,seed:201}),Xn({id:"gyoza-1",kind:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",x:.25,y:-.18,halfW:.215,halfH:.125,thickness:.096,radius:.175,yaw:-.44,cols:5,rows:3,heatCapacity:.86,seed:202}),Xn({id:"gyoza-2",kind:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",x:-.23,y:.21,halfW:.215,halfH:.125,thickness:.096,radius:.175,yaw:-.26,cols:5,rows:3,heatCapacity:.86,seed:203}),Xn({id:"gyoza-3",kind:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",x:.25,y:.2,halfW:.215,halfH:.125,thickness:.096,radius:.175,yaw:.52,cols:5,rows:3,heatCapacity:.86,seed:204})];case"phone":return[Xn({id:"phone-0",kind:"phone",labelZh:"煎手机",labelEn:"Smartphone",x:0,y:.01,halfW:.235,halfH:.435,thickness:.048,radius:.34,yaw:-.16,initialFlipAngle:Math.PI,cols:6,rows:9,heatCapacity:.92,seed:501})];case"tv":return[Xn({id:"tv-0",kind:"tv",labelZh:"复古小电视",labelEn:"Retro CRT TV",x:0,y:.03,halfW:.365,halfH:.315,thickness:.135,radius:.36,yaw:.09,initialFlipAngle:Math.PI,cols:6,rows:6,heatCapacity:1.02,seed:601})];case"mini-pan":return[Xn({id:"mini-pan-0",kind:"mini-pan",labelZh:"锅中锅",labelEn:"Mini Skillet",x:-.05,y:.01,halfW:.315,halfH:.315,thickness:.088,radius:.36,yaw:-.22,initialFlipAngle:Math.PI,cols:6,rows:6,heatCapacity:1.08,seed:701})]}}const ui=1/60,We=1,gn=.24,le=.42,di=.72,Vs=1.08,Ya=1.18,yl=1.5,jr=9.4,Ml=4.9,Sl=6.2,bl=.01,gu=.106,lh={low:.54,medium:1,high:1.32};function we(i,t,e){return i<t?t:i>e?e:i}function vu(i,t){const e=Math.sin(i*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)}function Xo(i="steak",t="medium"){return{presetId:i,tick:0,time:0,phase:"cooking",flame:t,panHeat:lh[t],tiltX:0,tiltY:0,panKickZ:0,panKickVz:0,oil:{x:.08,y:.06,vx:0,vy:0,radius:.54,volume:.85},bodies:mu(i),flipCount:0,events:{flipLaunched:0,landedImpact:0,rimImpact:0,escapedNow:0,sizzleIntensity:0,sizzlePanX:0,burnIntensity:0,airborneRatio:0,activeOilCoverage:.75}}}function ch(i,t,e){const n=t-i.x,r=e-i.y,s=Math.hypot(n,r),a=i.radius;if(s<=a*.62)return we(i.volume,0,1);if(s>=a*1.18)return .06*i.volume;const o=(s-a*.62)/(a*.56),l=1-o*o*(3-2*o);return we((.06+.94*l)*i.volume,0,1)}function xu(i,t,e){const n=i*i+t*t;return(.28+.72*Math.exp(-n/.34))*e}function _u(i){return Math.cos(i.flipAngle)>=0?i.faceA:i.faceB}function yu(i,t,e,n){const r=Sl*Math.sin(t),s=Sl*Math.sin(e);i.vx=(i.vx+r*n)*Math.exp(-2.8*n),i.vy=(i.vy+s*n)*Math.exp(-2.8*n),i.x+=i.vx*n,i.y+=i.vy*n;const a=Math.max(.05,We-i.radius*.74),o=Math.hypot(i.x,i.y);if(o>a){const l=i.x/o,c=i.y/o;i.x=l*a,i.y=c*a;const h=i.vx*l+i.vy*c;h>0&&(i.vx-=h*l*1.15,i.vy-=h*c*1.15)}}function Mu(i){for(let t=0;t<i.length;t+=1){const e=i[t];if(!e.escaped)for(let n=t+1;n<i.length;n+=1){const r=i[n];if(r.escaped||Math.abs(e.z-r.z)>.14)continue;const s=r.x-e.x,a=r.y-e.y,o=Math.hypot(s,a),l=(e.radius+r.radius)*.92;if(o>0&&o<l){const c=s/o,h=a/o,u=(l-o)*.5;e.x-=c*u,e.y-=h*u,r.x+=c*u,r.y+=h*u;const d=r.vx-e.vx,f=r.vy-e.vy,g=d*c+f*h;if(g<0){const v=-g*.62;e.vx-=c*v,e.vy-=h*v,r.vx+=c*v,r.vy+=h*v}}else o===0&&(e.x-=.01,r.x+=.01)}}}function Su(i,t,e,n){const r=_u(i),s=Math.cos(i.yaw),a=Math.sin(i.yaw),o=i.cols,l=i.rows,c=o*l;let h=0,u=0,d=0;const f=Math.hypot(t.vx,t.vy),g=Math.hypot(i.vx,i.vy),v=we(g*.75+f*.55,0,1),m=.58*v;for(let y=0;y<l;y+=1){const L=(l>1?y/(l-1)*2-1:0)*i.halfH*.88;for(let T=0;T<o;T+=1){const S=-((o>1?T/(o-1)*2-1:0)*i.halfW*.88),_=i.x+S*s-L*a,R=i.y+S*a+L*s,F=y*o+T,I=r[F],A=ch(t,_,R),N=xu(_,R,e),z=A*m,W=N*(1-z)+e*.82*z;let U;I<di?U=.86+.28*A:U=1.44-(.48+.14*v)*A;const K=gu*W*U,Z=n*K/i.heatCapacity,at=Math.min(yl,I+Z);r[F]=at,h+=W*(.55+.45*A),d+=A,at>Ya&&(u+=Math.min(1,(at-Ya)/.22))}}const p=c>0?d/c:0,M=n*(.03+p*v*.95);if(M>0&&c>1){const y=r.slice();for(let x=0;x<l;x+=1)for(let L=0;L<o;L+=1){const T=x*o+L;let w=0,D=0;if(L>0&&(w+=y[T-1],D+=1),L+1<o&&(w+=y[T+1],D+=1),x>0&&(w+=y[T-o],D+=1),x+1<l&&(w+=y[T+o],D+=1),D>0){const S=w/D;r[T]=we(y[T]+(S-y[T])*Math.min(.28,M),0,yl)}}}return{sizzleSum:c>0?h/c:0,burnSum:c>0?u/c:0,oilSum:p}}function bu(i,t,e=ui){if(i.phase!=="cooking"){i.events={flipLaunched:0,landedImpact:0,rimImpact:0,escapedNow:0,sizzleIntensity:0,sizzlePanX:0,burnIntensity:0,airborneRatio:0,activeOilCoverage:0};return}i.tick+=1,i.time+=e,i.flame=t.flame;const n=lh[t.flame];i.panHeat+=(n-i.panHeat)*Math.min(1,e*3.8);const r=we(t.tiltX,-le,le),s=we(t.tiltY,-le,le),a=Math.min(1,e*16);i.tiltX+=(r-i.tiltX)*a,i.tiltY+=(s-i.tiltY)*a,yu(i.oil,i.tiltX,i.tiltY,e);const o=we(t.flipImpulse,0,1);let l=0,c=0,h=0,u=0;if(o>.05&&(i.panKickVz=Math.max(i.panKickVz,1.9+o*1.25)),i.panKickVz+=(-72*i.panKickZ-14*i.panKickVz)*e,i.panKickZ+=i.panKickVz*e,Math.abs(i.panKickZ)<5e-4&&Math.abs(i.panKickVz)<.005&&(i.panKickZ=0,i.panKickVz=0),o>.05){const I=Math.hypot(i.tiltX,i.tiltY);for(let A=0;A<i.bodies.length;A+=1){const N=i.bodies[A];if(N.escaped||N.z>bl)continue;const z=vu(N.seed,i.tick),W=(2.65+o*.72)*(.95+z*.1),U=2*W/jr;N.vz=W,N.z=.015,N.airTime=0,N.squash=0;const K=Math.PI*(.98+z*.08)/U;N.flipVel=K,N.yawVel+=(z-.5)*1.4;const Z=1.95+(I>.24?(I-.24)*5.8:0);N.vx+=Math.sin(i.tiltX)*Z*(.85+o*.45),N.vy+=Math.sin(i.tiltY)*Z*(.85+o*.45),l+=1}l>0&&(i.flipCount+=1)}const d=Ml*Math.sin(i.tiltX),f=Ml*Math.sin(i.tiltY);let g=0,v=0,m=0,p=0,M=0,y=0,x=0;for(let I=0;I<i.bodies.length;I+=1){const A=i.bodies[I];if(A.escaped){A.escapedTime+=e,A.vz-=jr*e,A.x+=A.vx*e,A.y+=A.vy*e,A.z=Math.max(-2.2,A.z+A.vz*e),A.flipAngle+=A.flipVel*e;continue}if(g+=1,A.squash=Math.max(0,A.squash-e*4.2),A.z>bl||A.vz>0){A.rimClimb=Math.max(0,A.rimClimb-e*5),v+=1,A.airTime+=e,A.vz-=jr*e,A.x+=A.vx*e,A.y+=A.vy*e,A.z+=A.vz*e,A.flipAngle+=A.flipVel*e,A.yaw+=A.yawVel*e,A.yawVel*=Math.exp(-1.5*e);const z=Math.hypot(A.x,A.y);if(A.z>gn*.68&&z>We+A.radius*.15){A.escaped=!0,A.escapedTime=0,u+=1;continue}if(A.z<=gn*.72){const W=Math.max(.05,We-A.radius);if(z>W){const U=A.x/z,K=A.y/z;A.x=U*W,A.y=K*W;const Z=A.vx*U+A.vy*K;Z>0&&(Z>.14&&(h=Math.max(h,we((Z-.14)/1.65,0,1))),A.vx-=Z*U*1.45,A.vy-=Z*K*1.45)}}if(A.z<=0){const W=Math.abs(A.vz);c=Math.max(c,W),A.z=0,A.vz=0,A.airTime=0,A.squash=we(W/3.8,.25,.85);const U=Math.round(A.flipAngle/Math.PI)*Math.PI;A.flipAngle=U,A.flipVel=0,A.vx*=.68,A.vy*=.68}}else{const W=2.95-ch(i.oil,A.x,A.y)*1.35;A.vx=(A.vx+d*e)*Math.exp(-W*e),A.vy=(A.vy+f*e)*Math.exp(-W*e),Math.hypot(i.tiltX,i.tiltY)<.015&&Math.hypot(A.vx,A.vy)<.012&&(A.vx=0,A.vy=0),A.x+=A.vx*e,A.y+=A.vy*e,A.yaw+=A.yawVel*e,A.yawVel*=Math.exp(-6.5*e);const U=Math.max(.05,We-A.radius),K=Math.hypot(A.x,A.y);if(K>U){const Mt=A.x/K,q=A.y/K,et=A.vx*Mt+A.vy*q,ft=Math.sin(i.tiltX)*Mt+Math.sin(i.tiltY)*q,it=.315;if(ft>it){et>.14&&(h=Math.max(h,we((et-.14)/1.5,0,1)));const dt=ft-it,Dt=Math.max(0,et)*.95;if(A.rimClimb=Math.min(1.05,A.rimClimb+e*(dt*18+Dt*1.85)),A.rimClimb>=1){A.escaped=!0,A.escapedTime=0,A.x=Mt*(We+A.radius*.22),A.y=q*(We+A.radius*.22),A.z=gn+.04;const Tt=Math.max(1.25,Math.max(0,et)+.95);A.vx=Mt*Tt,A.vy=q*Tt,A.vz=.95,A.flipVel=(Mt>=0?-1:1)*7.2,u+=1;continue}A.x=Mt*U,A.y=q*U,et>0&&(A.vx-=et*Mt*.92,A.vy-=et*q*.92)}else A.rimClimb=Math.max(0,A.rimClimb-e*4),A.x=Mt*U,A.y=q*U,et>0&&(et>.14&&(h=Math.max(h,we((et-.14)/1.5,0,1))),A.vx-=et*Mt*1.32,A.vy-=et*q*1.32)}else A.rimClimb=Math.max(0,A.rimClimb-e*4);const Z=Su(A,i.oil,i.panHeat,e),at=A.halfW*A.halfH,ut=Z.sizzleSum*at;m+=ut,p+=A.x*ut,M+=Z.burnSum*at,y+=Z.oilSum*at,x+=at}}Mu(i.bodies);for(let I=0;I<i.bodies.length;I+=1){const A=i.bodies[I];if(A.escaped||A.z>gn*.72)continue;const N=Math.max(.05,We-A.radius),z=Math.hypot(A.x,A.y);if(z>N){const W=A.x/z,U=A.y/z;A.x=W*N,A.y=U*N}}const L=i.bodies.reduce((I,A)=>A.escaped?I:I+A.halfW*A.halfH,0),T=L>0?x/L:0,w=x>0?m/x:0,D=x>0?M/x:0,S=x>0?y/x:0,_=m>1e-6?we(p/m/We,-1,1):0,R=we(i.oil.x/We,-1,1),F=x>0?we(_*.78+R*.22,-1,1):we(R*.45,-1,1);i.events={flipLaunched:l,landedImpact:c,rimImpact:we(h,0,1),escapedNow:u,sizzleIntensity:we(w*T*.95,0,1),sizzlePanX:F,burnIntensity:we(D*1.6,0,1),airborneRatio:g>0?v/g:0,activeOilCoverage:we(S,0,1)}}function Tu(i){return i.phase="plated",Eu(i)}function Tl(i,t,e){if(e.allEscaped||t==="SPILLED")switch(i){case"phone":return{zh:"手机直接飞出锅外，碎屏警告！",en:"Phone launched out of the pan. Screen repair time!"};case"tv":return{zh:"小电视直接掀翻出锅，没信号了！",en:"CRT TV yeeted onto the floor. No signal!"};case"mini-pan":return{zh:"连锅带锅一起颠飞，厨房灾难！",en:"You tossed a pan out of a pan. Total kitchen chaos!"};case"gyoza":return{zh:"一锅煎饺全军覆没，地板吃饱了！",en:"Every single gyoza fled the pan. The floor eats well tonight!"};default:return{zh:"牛排直接飞去喂地板了！0 分！",en:"Straight onto the kitchen floor! 0 points!"}}if(i==="phone")switch(t){case"CHARCOAL":return{zh:"电池鼓包，彻底变砖。",en:"Bricked & barbecued."};case"S+":return{zh:"外酥里嫩，果香四溢，但保修已失效。",en:"Golden crispy glass. Warranty voided."};case"S":return{zh:"屏香四溢！焦糖镀膜比原厂钢化膜还匀。",en:"Factory-fresh caramel screen. AppleCare denied."};case"A":return{zh:"触控微焦，勉强还能开机点个外卖。",en:"Toasty glass — still boots, barely."};case"B":return e.sideDiff>=35?{zh:"一面烫手一面冰凉，散热全靠颠勺翻面！",en:"Thermal throttling on one side — flip sooner!"}:{zh:"机身微微发烫，再走点油就出果香脆壳。",en:"Running warm — swirl oil for full golden glass."};case"C":return e.rawPct>=75?{zh:"电量还剩 98%，根本没煎透！",en:"Still at 98% battery. Let it sizzle!"}:{zh:"屏幕半生半糊，建议中火双面均匀油煎。",en:"Uneven thermal load — steady medium heat works best."}}if(i==="tv")switch(t){case"CHARCOAL":return{zh:"显像管炸糊，全频道永久黑屏。",en:"CRT melted into permanent off-air charcoal."};case"S+":return{zh:"滋滋雪花屏，复古焦香。",en:"Crispy static, prime-time crust."};case"S":return{zh:"黄金档火候！彩条烤得油亮酥脆。",en:"Prime-time Maillard. Color bars cooked to perfection."};case"A":return{zh:"信号略飘，但复古焦香已经锁定频道。",en:"Slight static, solid golden broadcast."};case"B":return e.sideDiff>=35?{zh:"背面散热孔还没上色，拍两下翻个面！",en:"Give the bunny ears a flip for two-sided reception."}:{zh:"雪花刚起，再多煎几秒就进黄金档。",en:"Tuning in — a few more seconds for crispy static."};case"C":return e.rawPct>=75?{zh:"还在播测试彩条，赶紧开火调台！",en:"Still on test pattern. Crank the heat!"}:{zh:"频道串台，火候生熟混杂。",en:"Patchy signal — keep it sizzling evenly in oil."}}if(i==="mini-pan")switch(t){case"CHARCOAL":return{zh:"两口铸铁锅彻底焊死在一起了。",en:"Fused both cast-iron skillets into pure slag."};case"S+":return{zh:"锅气套娃，双倍铸铁风味。",en:"Pan-seared pan. Peak iron."};case"S":return{zh:"以锅煎锅，开锅养油达到宗师境界！",en:"Double-seasoned cast-iron mastery."};case"A":return{zh:"小锅油润发亮，离铁锅套娃巅峰只差一甩。",en:"Glossy mini-skillet — one more toss for peak iron."};case"B":return e.sideDiff>=35?{zh:"小锅只养了一面油，赶紧翻面双修！",en:"Only seasoned one side of the pan — flip it!"}:{zh:"锅气初成，再晃几下让热油裹满小锅底。",en:"Building wok hei — swirl oil around the mini-skillet."};case"C":return e.rawPct>=75?{zh:"两口冷锅大眼瞪小眼，先听滋啦声！",en:"Two cold pans staring at each other. Heat it up!"}:{zh:"小锅受热不均，稳住中火继续养锅。",en:"Patchy seasoning — steady heat coats the iron evenly."}}if(i==="gyoza")switch(t){case"CHARCOAL":return{zh:"冰花脆底变炭底，只剩锅巴味了！",en:"Charred gyoza bottoms. Too much heat!"};case"S+":return{zh:"冰花脆底金黄起酥，一口爆汁！",en:"Lacy golden skirt, crisp & juicy gyoza perfection."};case"S":return{zh:"底脆皮弹，居酒屋大将都要点头！",en:"Izakaya-grade crispy sear on every crescent."};case"A":return e.escapedCount>0?{zh:"留在锅里的煎饺超香，就是飞出去了一颗。",en:"Crispy sear on the survivors — lost one over the rim!"}:{zh:"焦香酥脆，边角再走点油就出完美冰花。",en:"Crisp crust — swirl oil for full lacy golden crunch."};case"B":return e.sideDiff>=35?{zh:"脆底快好了，记得翻面把褶皱脊也煎香！",en:"Crisp bottoms ready — flip to toast the pleated tops!"}:{zh:"四颗熟度不一，多晃锅让油匀到每颗饺底。",en:"Uneven batch — tilt oil across all four gyoza."};case"C":return e.rawPct>=75?{zh:"面皮还白着呢，听完滋啦声再出锅！",en:"Pale dough! Wait for that crispy golden skirt."}:{zh:"有的焦了有的生，控住中火晃锅最稳。",en:"Mixed batch — medium flame and gentle swirls win."}}switch(t){case"CHARCOAL":return{zh:"黑暗料理：焦炭风味，快开抽油烟机！",en:"Pure charcoal. Turn on the range hood and try again."};case"S+":return{zh:"米其林级焦糖壳，两面无死角金黄！",en:"Michelin-grade Maillard crust on every square inch."};case"S":return{zh:"火候老道！色泽油亮，香气直接拉满。",en:"Locked-in heat control. Rich amber sear all around."};case"A":return e.escapedCount>0?{zh:"锅里这几块火候很棒，就是飞出去了一点。",en:"Great sear on what stayed in the pan!"}:{zh:"外焦里嫩，边角再走一遍油就封神。",en:"Tasty sear — tilt oil into the corners for S+."};case"B":return e.sideDiff>=35?{zh:"两面熟度不均，早一点颠勺翻面！",en:"Uneven sides — flip earlier for balanced crust."}:e.burntPct>e.rawPct?{zh:"火有点猛，局部过焦，多晃锅走油。",en:"A bit too hot — swirl oil to guard hot spots."}:{zh:"差一口火候，再多滋几秒就能出焦香。",en:"Almost there — give it a few more seconds of sizzle."};case"C":return e.rawPct>=75?{zh:"还是生的！回锅听完滋啦声再出盘。",en:"Still raw! Let it sizzle before plating."}:e.escapedCount>0?{zh:"颠得太猛飞出锅了，轻抖手腕就好。",en:"Wild toss! A gentler flick keeps dinner in the skillet."}:{zh:"生熟混杂，控住中火走油最稳。",en:"Patchy heat — tilt gently to coat every edge in oil."}}}function Eu(i){const t=i.bodies.length;let e=0,n=0,r=0,s=0,a=0,o=0,l=0,c=0,h=0,u=0,d=0;for(const N of i.bodies){if(N.escaped){e+=1;continue}for(let z=0;z<N.faceA.length;z+=1){const W=N.faceA[z];n+=1,o+=1,W<di?(s+=1,u+=(di-W)/di):W<=Vs?(r+=1,l+=1):(a+=1,d+=Math.min(1.5,(W-Vs)/.25))}for(let z=0;z<N.faceB.length;z+=1){const W=N.faceB[z];n+=1,c+=1,W<di?(s+=1,u+=(di-W)/di):W<=Vs?(r+=1,h+=1):(a+=1,d+=Math.min(1.5,(W-Vs)/.25))}}if(n===0||t>0&&e===t){const N=Tl(i.presetId,"SPILLED",{escapedCount:e,allEscaped:!0,rawPct:0,burntPct:0,sideDiff:0});return{goldenPct:0,rawPct:0,burntPct:0,escapedCount:e,totalCount:t,score:0,grade:"SPILLED",chefLineZh:N.zh,chefLineEn:N.en,faceAGoldenPct:0,faceBGoldenPct:0}}const f=r/n,g=s/n,v=a/n,m=o>0?l/o:0,p=c>0?h/c:0,M=Math.round(f*100),y=Math.round(g*100),x=Math.round(v*100),L=Math.round(m*100),T=Math.round(p*100),w=g*48+u/n*52,D=v*96+d/n*104,S=Math.abs(m-p)*14,_=t>0?e/t*38:0,R=100-w-D-S-_,F=Math.round(we(R,0,100));let I;x>=32||x>=20&&F<25?I="CHARCOAL":F>=93&&x<=2&&e===0?I="S+":F>=84&&x<=7&&e===0?I="S":F>=70&&x<=15?I="A":F>=48?I="B":I="C";const A=Tl(i.presetId,I,{escapedCount:e,allEscaped:!1,rawPct:y,burntPct:x,sideDiff:Math.abs(L-T)});return{goldenPct:M,rawPct:y,burntPct:x,escapedCount:e,totalCount:t,score:F,grade:I,chefLineZh:A.zh,chefLineEn:A.en,faceAGoldenPct:L,faceBGoldenPct:T}}const Ws=Math.PI/180,El=180/Math.PI,wu=15,Au=1.1,hh=520;function ke(i,t,e){return i<t?t:i>e?e:i}function $a(i){const t=Math.hypot(i.w,i.x,i.y,i.z);if(t<=1e-12)return{w:1,x:0,y:0,z:0};const e=1/t;return{w:i.w*e,x:i.x*e,y:i.y*e,z:i.z*e}}function Cu(i){return{w:i.w,x:-i.x,y:-i.y,z:-i.z}}function uh(i,t){return{w:i.w*t.w-i.x*t.x-i.y*t.y-i.z*t.z,x:i.w*t.x+i.x*t.w+i.y*t.z-i.z*t.y,y:i.w*t.y-i.x*t.z+i.y*t.w+i.z*t.x,z:i.w*t.z+i.x*t.y-i.y*t.x+i.z*t.w}}function Ru(i,t,e,n=0){const r=i*Ws,s=t*Ws,a=e*Ws,o=Math.cos(r*.5),l=Math.sin(r*.5),c=Math.cos(s*.5),h=Math.sin(s*.5),u=Math.cos(a*.5),d=Math.sin(a*.5),f={w:o*c*u-l*h*d,x:o*h*u-l*c*d,y:o*c*d+l*h*u,z:l*c*u+o*h*d};if(n===0)return $a(f);const g=-n*Ws*.5,v={w:Math.cos(g),x:0,y:0,z:Math.sin(g)};return $a(uh(f,v))}function wl(i,t,e){const n=Math.abs(i);if(n<=t)return 0;const r=Math.max(.5,e-t),s=ke((n-t)/r,0,1);return i>=0?s:-s}function Pu(i,t,e=wu,n=Au){const r=$a(uh(Cu(i),t)),s=ke(2*(r.x*r.z+r.w*r.y),-1,1),a=ke(2*(r.y*r.z-r.w*r.x),-1,1),o=Math.asin(s)*El,l=Math.asin(-a)*El,c=wl(o,n,e),h=wl(l,n,e);return{normX:c,normY:h,tiltX:c*le,tiltY:h*le,rollDeg:o,pitchDeg:l}}function cs(){return{prevLinear:null,prevTotal:null,lastFlickAtMs:-1/0}}function Al(i){if(!i||i.x===null&&i.y===null&&i.z===null)return null;const t=i.x??0,e=i.y??0,n=i.z??0;return!Number.isFinite(t)||!Number.isFinite(e)||!Number.isFinite(n)?null:{x:t,y:e,z:n}}function Lu(i,t,e,n=hh){const r=Al(t.acceleration),s=Al(t.accelerationIncludingGravity);let a=0;r&&(i.prevLinear&&(a=Math.hypot(r.x-i.prevLinear.x,r.y-i.prevLinear.y,r.z-i.prevLinear.z)),i.prevLinear=r);let o=0;s&&(i.prevTotal&&(o=Math.hypot(s.x-i.prevTotal.x,s.y-i.prevTotal.y,s.z-i.prevTotal.z)),i.prevTotal=s);const l=r?a:o,c=r?Math.hypot(r.x,r.y,r.z):0,h=t.rotationRate?.beta,u=typeof h=="number"&&Number.isFinite(h)?h:0,d=Math.max(0,u);if(e-i.lastFlickAtMs<n)return{triggered:!1,strength:0,jerkMag:l,upwardRotBeta:d};const f=l>=6.4,g=d>=185&&(l>=2.2||c>=3.2),v=d>=290;if(!f&&!g&&!v)return{triggered:!1,strength:0,jerkMag:l,upwardRotBeta:d};i.lastFlickAtMs=e;const m=ke((l-5.2)/9,0,1),p=ke((d-165)/220,0,1);return{triggered:!0,strength:ke(.72+Math.max(m,p)*.28,.72,1),jerkMag:l,upwardRotBeta:d}}function Du(i,t,e,n=hh){const s={x:t.x*9.81,y:t.y*9.81,z:t.z*9.81};let a=0;if(i.prevTotal&&(a=Math.hypot(s.x-i.prevTotal.x,s.y-i.prevTotal.y,s.z-i.prevTotal.z)),i.prevTotal=s,e-i.lastFlickAtMs<n)return{triggered:!1,strength:0,jerkMag:a,upwardRotBeta:0};const o=Math.hypot(t.x,t.y,t.z),l=Math.abs(o-1);return a>=6.4||l>=.75&&a>=3?(i.lastFlickAtMs=e,{triggered:!0,strength:ke(.72+Math.max((a-5.5)/9,(l-.65)*.6)*.28,.72,1),jerkMag:a,upwardRotBeta:0}):{triggered:!1,strength:0,jerkMag:a,upwardRotBeta:0}}function Iu(){if(typeof window>"u")return 0;if(typeof window.screen?.orientation?.angle=="number")return window.screen.orientation.angle;const i=window.orientation;return typeof i=="number"?i:0}class ku{targetEl;callbacks;mode="TOUCH";flame="medium";activePointerId=null;dragStartX=0;dragStartY=0;pointerTiltX=0;pointerTiltY=0;lastSamples=[];keysDown=new Set;keyTiltX=0;keyTiltY=0;gyroListening=!1;zeroQuat=null;latestOrientationQuat=null;gyroTiltX=0;gyroTiltY=0;flickState=cs();wxFlickState=cs();pendingFlipImpulse=0;hasTriggeredGesture=!1;wxApi=null;gyroPermission="prompt";constructor(t,e={}){this.targetEl=t,this.callbacks=e,this.gyroPermission=this.detectInitialGyroPermission(),this.bindEvents()}getMode(){return this.mode}getGyroPermission(){return this.gyroPermission}hasLikelyGyroHardware(){if(this.wxApi)return!0;if(typeof window>"u"||typeof navigator>"u")return!1;const t="DeviceOrientationEvent"in window,e="DeviceMotionEvent"in window;if(!t&&!e)return!1;const n=navigator.maxTouchPoints||0,r=/Mobi|Android|iPhone|iPad|iPod|HarmonyOS|MicroMessenger/i.test(navigator.userAgent||"");return n>0||r}detectInitialGyroPermission(){if(typeof window>"u"||!this.hasLikelyGyroHardware())return"unsupported";const t=window.DeviceOrientationEvent,e=window.DeviceMotionEvent;return typeof t?.requestPermission=="function"||typeof e?.requestPermission=="function"?"prompt":"granted"}getFlame(){return this.flame}setFlame(t){this.flame=t,this.callbacks.onFlameChange?.(t)}triggerFlip(t=.92){this.notifyGesture(),this.pendingFlipImpulse=Math.max(this.pendingFlipImpulse,ke(t,.25,1))}recalibrateGyro(){this.zeroQuat=this.latestOrientationQuat,this.gyroTiltX=0,this.gyroTiltY=0}async enableGyro(){if(this.notifyGesture(),typeof window>"u")return{ok:!1,reason:"No browser environment"};if(!this.hasLikelyGyroHardware())return this.gyroPermission="unsupported",this.callbacks.onModeChange?.("TOUCH","当前设备不支持陀螺仪，保持触控模式"),{ok:!1,reason:"Device sensors unavailable"};try{const t=window.DeviceOrientationEvent;if(t&&typeof t.requestPermission=="function"&&await t.requestPermission()!=="granted")return this.gyroPermission="denied",this.callbacks.onModeChange?.("TOUCH","未授予陀螺仪权限"),{ok:!1,reason:"Orientation permission denied"};const e=window.DeviceMotionEvent;if(e&&typeof e.requestPermission=="function"&&await e.requestPermission()!=="granted")return this.gyroPermission="denied",this.callbacks.onModeChange?.("TOUCH","未授予体感加速度权限"),{ok:!1,reason:"Motion permission denied"}}catch{return this.gyroPermission="denied",this.callbacks.onModeChange?.("TOUCH","体感权限请求失败（需安全连接）"),{ok:!1,reason:"Sensor permission request failed"}}return this.zeroQuat=null,this.latestOrientationQuat=null,this.flickState=cs(),this.wxFlickState=cs(),this.gyroTiltX=0,this.gyroTiltY=0,this.gyroPermission="granted",this.mode="GYRO",this.attachSensorListeners(),this.callbacks.onModeChange?.("GYRO","体感已开启 · 已自动校平"),{ok:!0}}disableGyro(){this.mode="TOUCH",this.detachSensorListeners(),this.zeroQuat=null,this.latestOrientationQuat=null,this.gyroTiltX=0,this.gyroTiltY=0,this.callbacks.onModeChange?.("TOUCH")}async toggleGyro(){return this.mode==="GYRO"?(this.disableGyro(),!1):(await this.enableGyro()).ok}attachWeChatAccelerometer(t){this.wxApi=t,this.gyroPermission="granted",this.wxFlickState=cs(),t.startAccelerometer({interval:"game"}),t.onAccelerometerChange(e=>{if(this.mode!=="GYRO")return;const n=le/.28,r=ke(e.x*n,-le,le),s=ke(-e.y*n,-le,le);this.gyroTiltX+=(r-this.gyroTiltX)*.22,this.gyroTiltY+=(s-this.gyroTiltY)*.22;const a=typeof performance<"u"?performance.now():Date.now(),o=Du(this.wxFlickState,e,a);o.triggered&&this.triggerFlip(o.strength)})}sample(t){const e=this.keysDown.has("ArrowLeft")||this.keysDown.has("KeyA"),n=this.keysDown.has("ArrowRight")||this.keysDown.has("KeyD"),r=this.keysDown.has("ArrowUp")||this.keysDown.has("KeyW"),s=this.keysDown.has("ArrowDown")||this.keysDown.has("KeyS"),a=(n?1:0)-(e?1:0),o=(s?1:0)-(r?1:0),l=Math.min(1,t*12);if(this.keyTiltX+=(a*le-this.keyTiltX)*l,this.keyTiltY+=(o*le-this.keyTiltY)*l,this.activePointerId===null){const d=Math.exp(-8.5*t);this.pointerTiltX*=d,this.pointerTiltY*=d,Math.abs(this.pointerTiltX)<.002&&(this.pointerTiltX=0),Math.abs(this.pointerTiltY)<.002&&(this.pointerTiltY=0)}let c,h;this.mode==="GYRO"?(c=ke(this.gyroTiltX+this.keyTiltX,-le,le),h=ke(this.gyroTiltY+this.keyTiltY,-le,le)):(c=ke(this.pointerTiltX+this.keyTiltX,-le,le),h=ke(this.pointerTiltY+this.keyTiltY,-le,le));const u=this.pendingFlipImpulse;return this.pendingFlipImpulse=0,{tiltX:c,tiltY:h,flame:this.flame,flipImpulse:u}}dispose(){this.detachSensorListeners(),this.targetEl.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp)}notifyGesture(){this.hasTriggeredGesture||(this.hasTriggeredGesture=!0,this.callbacks.onFirstGesture?.())}bindEvents(){this.targetEl.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp)}attachSensorListeners(){this.gyroListening||(this.gyroListening=!0,window.addEventListener("deviceorientation",this.onDeviceOrientation),window.addEventListener("devicemotion",this.onDeviceMotion))}detachSensorListeners(){this.gyroListening&&(this.gyroListening=!1,window.removeEventListener("deviceorientation",this.onDeviceOrientation),window.removeEventListener("devicemotion",this.onDeviceMotion))}onPointerDown=t=>{if(t.target===this.targetEl){this.notifyGesture(),this.activePointerId=t.pointerId,this.dragStartX=t.clientX,this.dragStartY=t.clientY,this.lastSamples=[{t:performance.now(),x:t.clientX,y:t.clientY}];try{this.targetEl.setPointerCapture(t.pointerId)}catch{}}};onPointerMove=t=>{if(this.activePointerId!==t.pointerId)return;const e=performance.now();for(this.lastSamples.push({t:e,x:t.clientX,y:t.clientY});this.lastSamples.length>8&&e-this.lastSamples[0].t>120;)this.lastSamples.shift();if(this.mode==="TOUCH"){const n=Math.min(window.innerWidth,window.innerHeight)*.24,r=Math.max(95,Math.min(185,n)),s=t.clientX-this.dragStartX,a=t.clientY-this.dragStartY;this.pointerTiltX=ke(s/r*le,-le,le),this.pointerTiltY=ke(a/r*le,-le,le)}};onPointerUp=t=>{if(this.activePointerId===t.pointerId){if(this.activePointerId=null,this.lastSamples.length>=2){const e=this.lastSamples[0],n=this.lastSamples[this.lastSamples.length-1],r=Math.max(.016,(n.t-e.t)/1e3),s=n.y-e.y,a=n.x-e.x,o=s/r;if(s<-44&&o<-520&&Math.abs(s)>Math.abs(a)*1.15){const l=ke(Math.abs(o)/1450,.72,1);this.triggerFlip(l)}}this.lastSamples=[]}};onKeyDown=t=>{if(this.notifyGesture(),this.keysDown.add(t.code),t.code==="Space")t.preventDefault(),t.repeat||this.triggerFlip(.92);else if(t.code==="Digit1")this.setFlame("low");else if(t.code==="Digit2")this.setFlame("medium");else if(t.code==="Digit3")this.setFlame("high");else if(t.code==="KeyF"&&!t.repeat){const e=["low","medium","high"],n=e[(e.indexOf(this.flame)+1)%e.length];this.setFlame(n)}else t.code==="KeyR"&&!t.repeat?this.callbacks.onQuickReset?.():t.code==="Enter"&&!t.repeat&&this.callbacks.onQuickPlate?.()};onKeyUp=t=>{this.keysDown.delete(t.code)};onDeviceOrientation=t=>{if(this.mode!=="GYRO"||t.beta===null||t.gamma===null)return;const e=t.alpha??0,n=Iu(),r=Ru(e,t.beta,t.gamma,n);this.latestOrientationQuat=r,this.zeroQuat||(this.zeroQuat=r);const{tiltX:s,tiltY:a}=Pu(this.zeroQuat,r);this.gyroTiltX+=(s-this.gyroTiltX)*.24,this.gyroTiltY+=(a-this.gyroTiltY)*.24};onDeviceMotion=t=>{if(this.mode!=="GYRO")return;const e=typeof performance<"u"?performance.now():Date.now(),n=Lu(this.flickState,t,e);n.triggered&&this.triggerFlip(n.strength)}}function Cl(){try{if(typeof navigator>"u")return;const i=navigator;i.audioSession&&i.audioSession.type!=="playback"&&(i.audioSession.type="playback")}catch{}}function Fu(i=800,t=8e3){const e=i*2,n=new ArrayBuffer(44+e),r=new DataView(n),s=(a,o)=>{for(let l=0;l<o.length;l+=1)r.setUint8(a+l,o.charCodeAt(l))};return s(0,"RIFF"),r.setUint32(4,36+e,!0),s(8,"WAVE"),s(12,"fmt "),r.setUint32(16,16,!0),r.setUint16(20,1,!0),r.setUint16(22,1,!0),r.setUint32(24,t,!0),r.setUint32(28,t*2,!0),r.setUint16(32,2,!0),r.setUint16(34,16,!0),s(36,"data"),r.setUint32(40,e,!0),new Uint8Array(n)}let hs=null;function zu(){if(hs)return hs;const i=Fu(400,8e3);if(typeof btoa=="function"){let t="";for(let e=0;e<i.length;e+=1)t+=String.fromCharCode(i[e]);hs=`data:audio/wav;base64,${btoa(t)}`}else hs="";return hs}function us(){const i=globalThis.wx;return i&&typeof i=="object"?i:null}function Uu(i){if(!i)return!1;try{const t=i.getDeviceInfo?.()??i.getSystemInfoSync?.();if(!t||String(t.platform??"").toLowerCase()!=="ios")return!1;const n=String(t.system??"").match(/(\d+)(?:\.(\d+))?/);if(!n)return!1;const r=Number(n[1]),s=Number(n[2]??"0");return r>17||r===17&&s>=5}catch{return!1}}class Nu{ctx=null;silentAudioEl=null;rawBuffers=new Map;callbacks;lifecycleBound=!1;hidden=!1;iosUnmuted=!1;constructor(t={}){this.callbacks=t,Cl()}getContext(){return this.ctx}isHidden(){return this.hidden}hasRawBuffer(t){return this.rawBuffers.has(t)}unmuteIOS(){if(Cl(),this.iosUnmuted||typeof document>"u")return;const t=zu();if(t)try{const e=document.createElement("audio");e.setAttribute("playsinline",""),e.setAttribute("webkit-playsinline",""),e.preload="auto",e.loop=!1,e.muted=!1,e.src=t,this.silentAudioEl=e;const n=e.play?.();n&&typeof n.catch=="function"&&n.catch(()=>{}),this.iosUnmuted=!0}catch{}}ensureContext(){return this.unmuteIOS(),this.bindLifecycle(),this.ctx||(this.ctx=this.createRawContext()),this.ctx&&this.ctx.state==="suspended"&&!this.hidden&&this.ctx.resume?.().catch(()=>{}),this.ctx}async loadAndDecode(t,e=this.ctx){if(!e||typeof e.decodeAudioData!="function")return null;let n=this.rawBuffers.get(t);if(!n){const r=await this.fetchRawArrayBuffer(t);if(!r||r.byteLength===0)return null;n=r,this.rawBuffers.set(t,n)}try{const r=n.slice(0);return await e.decodeAudioData(r)}catch{return null}}rebuildContext(){if(this.ctx){try{this.ctx.close?.().catch(()=>{})}catch{}this.ctx=null}const t=this.createRawContext();return this.ctx=t,t&&(t.state==="suspended"&&!this.hidden&&t.resume?.().catch(()=>{}),this.callbacks.onContextRebuilt?.(t)),t}dispose(){if(this.unbindLifecycle(),this.silentAudioEl){try{this.silentAudioEl.pause?.(),this.silentAudioEl.src=""}catch{}this.silentAudioEl=null}if(this.ctx){try{this.ctx.close?.().catch(()=>{})}catch{}this.ctx=null}this.rawBuffers.clear()}createRawContext(){const t=us();if(t&&typeof t.createWebAudioContext=="function")try{return t.createWebAudioContext()}catch{}if(typeof window>"u")return null;const e=window.AudioContext||window.webkitAudioContext;return e?new e:null}async fetchRawArrayBuffer(t){const e=us();if(e&&typeof e.getFileSystemManager=="function"){const n=e.getFileSystemManager(),r=t.replace(/^\.\//,""),s=await new Promise(a=>{try{n.readFile({filePath:r,success:o=>{a(o.data instanceof ArrayBuffer?o.data:null)},fail:()=>a(null)})}catch{a(null)}});if(s)return s}if(typeof fetch!="function")return null;try{const n=await fetch(t);return n.ok?await n.arrayBuffer():null}catch{return null}}handleVisibilityChange=()=>{const t=typeof document<"u"?!!document.hidden:!1;this.setHiddenState(t)};handlePageHide=()=>{this.setHiddenState(!0)};handlePageShow=()=>{this.setHiddenState(!1)};handleWeChatHide=()=>{this.setHiddenState(!0)};handleWeChatShow=()=>{this.hidden=!1;const t=us();if(this.ctx&&Uu(t)){this.rebuildContext(),this.callbacks.onVisibilityChange?.(!0);return}this.setHiddenState(!1)};setHiddenState(t){if(this.hidden=t,t){this.callbacks.onVisibilityChange?.(!1),this.ctx&&this.ctx.state==="running"&&typeof this.ctx.suspend=="function"&&this.ctx.suspend().catch(()=>{});try{this.silentAudioEl?.pause?.()}catch{}}else this.ctx&&this.ctx.state==="suspended"&&typeof this.ctx.resume=="function"&&this.ctx.resume().catch(()=>{}),this.callbacks.onVisibilityChange?.(!0)}bindLifecycle(){if(this.lifecycleBound)return;this.lifecycleBound=!0,typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.handlePageHide),window.addEventListener("pageshow",this.handlePageShow));const t=us();t&&(t.onHide?.(this.handleWeChatHide),t.onShow?.(this.handleWeChatShow),t.onAudioInterruptionBegin?.(this.handleWeChatHide),t.onAudioInterruptionEnd?.(this.handleWeChatShow))}unbindLifecycle(){if(!this.lifecycleBound)return;this.lifecycleBound=!1,typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.handlePageHide),window.removeEventListener("pageshow",this.handlePageShow));const t=us();t&&(t.offHide?.(this.handleWeChatHide),t.offShow?.(this.handleWeChatShow),t.offAudioInterruptionBegin?.(this.handleWeChatHide),t.offAudioInterruptionEnd?.(this.handleWeChatShow))}}const Bu=55,Ou=1500,Gu={"flip-launch":"light","land-light":"light","land-medium":"medium","land-heavy":"heavy","rim-clink":"light","burn-warn":"light","flame-click":"light","plate-clink":"medium","ui-tap":"light"},Hu={"flip-launch":12,"land-light":16,"land-medium":24,"land-heavy":32,"rim-clink":[10,26,12],"burn-warn":[10,45,10],"flame-click":10,"plate-clink":[12,32,20],"ui-tap":10};function dh(){const i=globalThis.wx;return i&&typeof i.vibrateShort=="function"?i:null}function Vu(){if(typeof navigator>"u"||typeof document>"u")return!1;const i=navigator.userAgent||"";return/iPad|iPhone|iPod/i.test(i)?!0:navigator.platform==="MacIntel"&&(navigator.maxTouchPoints??0)>1}function Wu(){return dh()?"wechat":typeof navigator<"u"&&typeof navigator.vibrate=="function"?"android-vibrate":Vu()?"ios-switch":"noop"}function Xu(){return typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now()}function qu(i={}){const t=i.backend??Wu(),e=i.nowMs??Xu,n=i.isMuted??(()=>!1);let r=-1/0,s=-1/0;const a=(l,c=!1)=>{if(c||n()||t==="ios-switch"||t==="noop")return!1;const h=e();if(h-r<Bu||l==="burn-warn"&&h-s<Ou)return!1;if(t==="wechat"){const u=dh();if(!u)return!1;const d=Gu[l];try{u.vibrateShort({type:d,fail:f=>{const g=String(f?.errMsg??"");if(g.includes("style is not support")||g.includes("not support"))try{u.vibrateShort({})}catch{}}})}catch{try{u.vibrateShort({})}catch{return!1}}return r=h,l==="burn-warn"&&(s=h),!0}if(t==="android-vibrate"){if(typeof navigator>"u"||typeof navigator.vibrate!="function")return!1;try{const u=!!navigator.vibrate(Hu[l]);return u&&(r=h,l==="burn-warn"&&(s=h)),u}catch{return!1}}return!1};return{backend:t,trigger:a,attachButton:(l,c="ui-tap")=>{if(t==="ios-switch"&&typeof document<"u"){const h=l.style.position,u=l.style.overflow;l.style.position||(l.style.position="relative"),l.style.overflow="hidden";const d=document.createElement("input");d.type="checkbox",d.setAttribute("switch",""),d.setAttribute("aria-hidden","true"),d.tabIndex=-1,d.dataset.iosHapticSwitch="1",d.style.position="absolute",d.style.inset="0",d.style.width="100%",d.style.height="100%",d.style.margin="0",d.style.padding="0",d.style.opacity="0",d.style.cursor="pointer",d.style.zIndex="2";let f=!1;const g=m=>{m.stopPropagation()},v=()=>{if(!(f||l.disabled)){f=!0;try{l.click()}finally{f=!1}}};return d.addEventListener("click",g),d.addEventListener("change",v),l.appendChild(d),()=>{d.removeEventListener("click",g),d.removeEventListener("change",v),d.parentElement===l&&l.removeChild(d),l.style.position=h,l.style.overflow=u}}if(t==="wechat"||t==="android-vibrate"){const h=()=>{a(c)};return l.addEventListener("click",h),()=>{l.removeEventListener("click",h)}}return()=>{}}}}const Yu=.5;function Je(i,t,e){return i<t?t:i>e?e:i}function $u(i){return i.seed=i.seed*16807%2147483647,(i.seed-1)/2147483646}function Zu(i,t=1337){const e={seed:t};let n=0;for(let r=0;r<i.length;r+=1){const s=$u(e)*2-1,a=s*.72+n*.28;n=s,i[r]=a*.65}}const Xs={sizzleBed:"./audio/sizzle-bed.mp3",crustCrackle:"./audio/crust-crackle.mp3",searDrop:"./audio/sear-drop.mp3",ironClang:"./audio/iron-clang.mp3"},Qr=.5,Ku=4,Ju=2.5,ju=6,ta=.85;class Qu{adapter;haptics;disableAssetFetch;ctx=null;fallbackNoiseBuffer=null;sizzleBedBuffer=null;crustCrackleBuffer=null;searDropBuffer=null;ironClangBuffer=null;masterGain=null;compressor=null;sizzlePanner=null;bedSource=null;bedFilter=null;bedGain=null;crackleSource=null;crackleFilter=null;crackleGain=null;persistentNodeCount=0;coreLoopNodeCount=0;activeVoices=0;assetsLoading=!1;assetsLoadedForCtx=null;lastRimAudioTime=-1/0;muted=!1;unlocked=!1;disposed=!1;constructor(t={}){this.disableAssetFetch=t.disableAssetFetch??!1,this.haptics=t.haptics??qu({isMuted:()=>this.muted}),this.adapter=new Nu({onVisibilityChange:e=>this.handleVisibilityChange(e),onContextRebuilt:e=>this.handleContextRebuilt(e)})}getHaptics(){return this.haptics}getGraphStats(){const t=[this.fallbackNoiseBuffer,this.sizzleBedBuffer,this.crustCrackleBuffer,this.searDropBuffer,this.ironClangBuffer];let e=0;for(const n of t)n&&(e+=n.length*n.numberOfChannels*4);return{persistentNodes:this.persistentNodeCount,coreLoopNodes:this.coreLoopNodeCount,activeVoices:this.activeVoices,decodedPcmBytes:e,usingRealBeds:!!(this.sizzleBedBuffer&&this.crustCrackleBuffer)}}unlock(){if(this.disposed)return;const t=this.adapter.ensureContext();t&&(this.ctx!==t&&(this.ctx=t,this.setupGraph(t)),t.state==="suspended"&&!this.adapter.isHidden()&&t.resume?.().catch(()=>{}),this.unlocked=!0,!this.disableAssetFetch&&!this.assetsLoading&&this.assetsLoadedForCtx!==t&&this.loadRealAssets(t))}isMuted(){return this.muted}setMuted(t){this.muted=t,this.applyMasterGain()}toggleMute(){return this.setMuted(!this.muted),this.muted}update(t,e,n="steak"){if(!this.ctx||!this.unlocked||this.ctx.state!=="running"||this.adapter.isHidden())return;const r=this.ctx.currentTime,s=Je(t.sizzleIntensity,0,1.5),a=Je(t.activeOilCoverage,0,1),o=Je(t.burnIntensity,0,1.5),l=Math.max(0,1-t.airborneRatio*1.15),c=s*l,u=l<.05||c<.02?.018:.045;if(this.bedGain&&this.bedFilter&&this.bedSource){const m=this.sizzleBedBuffer?1:.42,p=c*(.28+a*.24)*m,M=860+c*980+a*320,y=Je(.9+c*.2+(1-a)*.04,.88,1.16);this.bedGain.gain.setTargetAtTime(p,r,u),this.bedFilter.frequency.setTargetAtTime(M,r,.06),this.bedSource.playbackRate.setTargetAtTime(y,r,.08)}const d=1-a,f=c>.28?Je((c-.28)*d*1.35,0,1):0,g=o>.1?Je((o-.08)*1.15,0,1):0,v=Math.max(c*(.46+a*.28),f*.85,g)*l;if(this.crackleGain&&this.crackleFilter&&this.crackleSource){const m=this.crustCrackleBuffer?1:.32,p=v*.44*m,M=g>.15||d>.72?5e3+g*2200+f*900:2600+c*1600+a*500,y=Je(.92+c*.16+g*.08,.88,1.18);this.crackleGain.gain.setTargetAtTime(p,r,u),this.crackleFilter.frequency.setTargetAtTime(M,r,.05),this.crackleSource.playbackRate.setTargetAtTime(y,r,.08)}if(this.sizzlePanner){const m=Je(t.sizzlePanX*.65,-.65,.65);this.sizzlePanner.pan.setTargetAtTime(m,r,.06)}if(o>.75&&l>.5&&this.haptics.trigger("burn-warn",this.muted),t.flipLaunched>0&&(this.playFlipSwoosh(),this.haptics.trigger("flip-launch",this.muted)),t.landedImpact>.35){const m=Je(t.landedImpact/3.2,.2,1);this.playLandingSearBurst(m,a,n);const p=n==="mini-pan"||t.landedImpact>2.2?"land-heavy":n==="gyoza"||t.landedImpact<1.1?"land-light":"land-medium";this.haptics.trigger(p,this.muted)}t.rimImpact>.12&&r-this.lastRimAudioTime>=.11&&(this.lastRimAudioTime=r,this.playRimImpact(Je(t.rimImpact,.12,1),n),this.haptics.trigger("rim-clink",this.muted)),t.escapedNow>0&&this.playEscapedFlyOut()}playDropIn(t="steak"){!this.ctx||!this.unlocked||this.muted||this.adapter.isHidden()||(this.ctx.state==="suspended"&&this.ctx.resume?.().catch(()=>{}),this.playLandingSearBurst(.45,.72,t))}playFlameClick(t="medium"){if(this.haptics.trigger("flame-click",this.muted),!this.ctx||!this.unlocked||this.muted||this.adapter.isHidden())return;this.ctx.state==="suspended"&&this.ctx.resume?.().catch(()=>{});const e=this.ctx.currentTime,n=this.getOneShotDestination();if(!n)return;const r=this.ctx.createOscillator(),s=this.ctx.createGain();if(this.acquireVoice(r,[r,s])){const a=t==="high"?1950:t==="low"?1320:1620;r.type="triangle",r.frequency.setValueAtTime(a,e),r.frequency.exponentialRampToValueAtTime(a*.45,e+.018),s.gain.setValueAtTime(1e-4,e),s.gain.linearRampToValueAtTime(.16,e+.002),s.gain.exponentialRampToValueAtTime(1e-4,e+.022),r.connect(s),s.connect(n),r.start(e),r.stop(e+.026)}if(this.fallbackNoiseBuffer){const a=this.ctx.createBufferSource();a.buffer=this.fallbackNoiseBuffer;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.Q.value=1.4;const l=t==="high"?680:t==="low"?320:480;o.frequency.setValueAtTime(l,e+.008),o.frequency.exponentialRampToValueAtTime(140,e+.12);const c=this.ctx.createGain(),h=t==="high"?.2:t==="low"?.09:.14;c.gain.setValueAtTime(1e-4,e+.008),c.gain.linearRampToValueAtTime(h,e+.024),c.gain.exponentialRampToValueAtTime(1e-4,e+.13),this.acquireVoice(a,[a,o,c])&&(a.connect(o),o.connect(c),c.connect(n),a.start(e+.008,.04,.14))}}playPlateClink(t){if(this.haptics.trigger("plate-clink",this.muted),!this.ctx||!this.masterGain||this.muted||this.adapter.isHidden())return;this.ctx.state==="suspended"&&this.ctx.resume?.().catch(()=>{});const e=this.ctx.currentTime,n=this.getOneShotDestination();if(!n)return;const r=[{freq:2140,gain:.19,decay:.22},{freq:3420,gain:.12,decay:.16},{freq:5280,gain:.06,decay:.1}];for(const s of r){const a=this.ctx.createOscillator(),o=this.ctx.createGain();if(!this.acquireVoice(a,[a,o]))break;a.type="sine",a.frequency.setValueAtTime(s.freq,e),a.frequency.exponentialRampToValueAtTime(s.freq*.985,e+s.decay),o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(s.gain,e+.004),o.gain.exponentialRampToValueAtTime(1e-4,e+s.decay),a.connect(o),o.connect(n),a.start(e),a.stop(e+s.decay+.02)}if(t==="S+"||t==="S"){const s=this.ctx.createOscillator(),a=this.ctx.createGain();this.acquireVoice(s,[s,a])&&(s.type="sine",s.frequency.setValueAtTime(t==="S+"?880:784,e+.06),s.frequency.exponentialRampToValueAtTime(t==="S+"?1318.5:1046.5,e+.18),a.gain.setValueAtTime(1e-4,e+.06),a.gain.linearRampToValueAtTime(.09,e+.08),a.gain.exponentialRampToValueAtTime(1e-4,e+.36),s.connect(a),a.connect(n),s.start(e+.06),s.stop(e+.38))}else if(t==="CHARCOAL"||t==="SPILLED"){const s=this.ctx.createOscillator(),a=this.ctx.createGain();this.acquireVoice(s,[s,a])&&(s.type="triangle",s.frequency.setValueAtTime(t==="SPILLED"?210:165,e+.07),s.frequency.exponentialRampToValueAtTime(t==="SPILLED"?72:82,e+.3),a.gain.setValueAtTime(1e-4,e+.07),a.gain.linearRampToValueAtTime(.14,e+.09),a.gain.exponentialRampToValueAtTime(1e-4,e+.32),s.connect(a),a.connect(n),s.start(e+.07),s.stop(e+.34))}}dispose(){this.disposed=!0,this.stopBedSources(),this.ctx=null,this.masterGain=null,this.compressor=null,this.sizzlePanner=null,this.bedFilter=null,this.bedGain=null,this.crackleFilter=null,this.crackleGain=null,this.fallbackNoiseBuffer=null,this.sizzleBedBuffer=null,this.crustCrackleBuffer=null,this.searDropBuffer=null,this.ironClangBuffer=null,this.persistentNodeCount=0,this.coreLoopNodeCount=0,this.activeVoices=0,this.adapter.dispose()}handleVisibilityChange(t){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(e);const n=t&&!this.muted?ta:0;this.masterGain.gain.setTargetAtTime(n,e,.015)}handleContextRebuilt(t){this.disposed||(this.stopBedSources(),this.ctx=t,this.sizzleBedBuffer=null,this.crustCrackleBuffer=null,this.searDropBuffer=null,this.ironClangBuffer=null,this.assetsLoadedForCtx=null,this.setupGraph(t),this.disableAssetFetch||this.loadRealAssets(t))}applyMasterGain(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t);const e=this.muted||this.adapter.isHidden()?0:ta;this.masterGain.gain.setTargetAtTime(e,t,.02)}getOneShotDestination(){return this.compressor??this.masterGain}acquireVoice(t,e){if(this.activeVoices>=ju)return!1;this.activeVoices+=1;let n=!1;const r=()=>{if(!n){n=!0,this.activeVoices=Math.max(0,this.activeVoices-1);for(const s of e)try{s.disconnect?.()}catch{}}};return t.onended=r,!0}stopBedSources(){for(const t of[this.bedSource,this.crackleSource])if(t){try{t.stop()}catch{}try{t.disconnect?.()}catch{}}this.bedSource=null,this.crackleSource=null}setupGraph(t){const e=Math.min(t.sampleRate||32e3,32e3),n=Math.max(512,Math.round(e*Yu)),r=t.createBuffer(1,n,e);Zu(r.getChannelData(0),1337),this.fallbackNoiseBuffer=r;let s=0;const a=t.createGain();a.gain.value=this.muted||this.adapter.isHidden()?0:ta,a.connect(t.destination),this.masterGain=a,s+=1;let o=a;if(typeof t.createDynamicsCompressor=="function"){const m=t.createDynamicsCompressor();m.threshold.value=-14,m.knee.value=12,m.ratio.value=6,m.attack.value=.003,m.release.value=.12,m.connect(a),this.compressor=m,o=m,s+=1}else this.compressor=null;let l=o;if(typeof t.createStereoPanner=="function"){const m=t.createStereoPanner();m.pan.value=0,m.connect(o),this.sizzlePanner=m,l=m,s+=1}else this.sizzlePanner=null;const c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=1250,c.Q.value=.72;const h=t.createGain();h.gain.value=0,c.connect(h),h.connect(l),this.bedFilter=c,this.bedGain=h;const u=t.createBiquadFilter();u.type="highpass",u.frequency.value=3200,u.Q.value=.7;const d=t.createGain();d.gain.value=0,u.connect(d),d.connect(l),this.crackleFilter=u,this.crackleGain=d;const f=t.currentTime,g=this.createBedSource(t,r,!1,0,f);g.connect(c),this.bedSource=g;const v=this.createBedSource(t,r,!1,0,f);v.connect(u),this.crackleSource=v,this.coreLoopNodeCount=6,this.persistentNodeCount=s+this.coreLoopNodeCount}createBedSource(t,e,n,r,s){const a=t.createBufferSource();if(a.buffer=e,a.loop=!0,n){const o=r+Qr;(typeof e.duration=="number"&&e.duration>0?e.duration:e.length/Math.max(1,t.sampleRate||32e3))>=o-.05?(a.loopStart=Qr,a.loopEnd=o,a.start(s,Qr)):a.start(s,0)}else a.start(s,0);return a}async loadRealAssets(t){this.assetsLoading=!0;try{const[e,n,r,s]=await Promise.all([this.adapter.loadAndDecode(Xs.sizzleBed,t),this.adapter.loadAndDecode(Xs.crustCrackle,t),this.adapter.loadAndDecode(Xs.searDrop,t),this.adapter.loadAndDecode(Xs.ironClang,t)]);if(this.disposed||this.ctx!==t)return;this.assetsLoadedForCtx=t,r&&(this.searDropBuffer=r),s&&(this.ironClangBuffer=s);const a=t.currentTime+.01;if(e&&this.bedFilter){this.sizzleBedBuffer=e;const o=this.bedSource,l=this.createBedSource(t,e,!0,Ku,a);l.connect(this.bedFilter),this.bedSource=l;try{o?.stop(a),o?.disconnect?.()}catch{}}if(n&&this.crackleFilter){this.crustCrackleBuffer=n;const o=this.crackleSource,l=this.createBedSource(t,n,!0,Ju,a);l.connect(this.crackleFilter),this.crackleSource=l;try{o?.stop(a),o?.disconnect?.()}catch{}}}finally{this.assetsLoading=!1}}playFlipSwoosh(){if(!this.ctx||!this.fallbackNoiseBuffer||this.muted)return;const t=this.getOneShotDestination();if(!t)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.fallbackNoiseBuffer;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.Q.value=2.4,r.frequency.setValueAtTime(280,e),r.frequency.exponentialRampToValueAtTime(1240,e+.1),r.frequency.exponentialRampToValueAtTime(340,e+.23);const s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.linearRampToValueAtTime(.24,e+.05),s.gain.exponentialRampToValueAtTime(1e-4,e+.24),this.acquireVoice(n,[n,r,s])&&(n.connect(r),r.connect(s),s.connect(t),n.start(e,0,.26))}playLandingSearBurst(t,e,n){if(!this.ctx||this.muted)return;const r=this.getOneShotDestination();if(!r)return;const s=this.ctx.currentTime;if(this.searDropBuffer){const u=this.ctx.createBufferSource();u.buffer=this.searDropBuffer,u.playbackRate.value=Je(.94+t*.14,.9,1.12);const d=this.ctx.createGain(),f=(.58+t*.42)*(.76+e*.24);d.gain.setValueAtTime(1e-4,s),d.gain.linearRampToValueAtTime(f,s+.008),d.gain.exponentialRampToValueAtTime(1e-4,s+.72),this.acquireVoice(u,[u,d])&&(u.connect(d),d.connect(r),u.start(s,0,.76))}else if(this.fallbackNoiseBuffer){const u=this.ctx.createBufferSource();u.buffer=this.fallbackNoiseBuffer;const d=this.ctx.createBiquadFilter();d.type="bandpass",d.Q.value=.72,d.frequency.setValueAtTime(1450,s),d.frequency.exponentialRampToValueAtTime(4800+e*1200,s+.045),d.frequency.exponentialRampToValueAtTime(2500,s+.34);const f=this.ctx.createGain(),g=(.34+t*.28)*(.7+e*.3);f.gain.setValueAtTime(1e-4,s),f.gain.linearRampToValueAtTime(g,s+.01),f.gain.exponentialRampToValueAtTime(1e-4,s+.36),this.acquireVoice(u,[u,d,f])&&(u.connect(d),d.connect(f),f.connect(r),u.start(s,0,.38))}const a=n==="mini-pan"?1.15:n==="steak"||n==="tv"?1:n==="phone"?.78:.68,o=this.ctx.createOscillator(),l=this.ctx.createGain();this.acquireVoice(o,[o,l])&&(o.type="sine",o.frequency.setValueAtTime(82,s),o.frequency.exponentialRampToValueAtTime(58,s+.065),l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(.32*t*a,s+.005),l.gain.exponentialRampToValueAtTime(1e-4,s+.072),o.connect(l),l.connect(r),o.start(s),o.stop(s+.08));const c=this.ctx.createOscillator(),h=this.ctx.createGain();if(this.acquireVoice(c,[c,h])&&(c.type="triangle",c.frequency.setValueAtTime(190,s),c.frequency.exponentialRampToValueAtTime(95,s+.045),h.gain.setValueAtTime(1e-4,s),h.gain.linearRampToValueAtTime(.24*t*a,s+.004),h.gain.exponentialRampToValueAtTime(1e-4,s+.052),c.connect(h),h.connect(r),c.start(s),c.stop(s+.06)),n==="mini-pan")this.playCastIronClang(t*.78,.96);else if(n==="phone"||n==="tv"){const u=n==="phone"?2480:1220,d=n==="phone"?.048:.062,f=this.ctx.createOscillator(),g=this.ctx.createGain();this.acquireVoice(f,[f,g])&&(f.type="sine",f.frequency.setValueAtTime(u,s),f.frequency.exponentialRampToValueAtTime(u*.92,s+d),g.gain.setValueAtTime(1e-4,s),g.gain.linearRampToValueAtTime(.14*t,s+.002),g.gain.exponentialRampToValueAtTime(1e-4,s+d),f.connect(g),g.connect(r),f.start(s),f.stop(s+d+.015));const v=this.ctx.createOscillator(),m=this.ctx.createGain();this.acquireVoice(v,[v,m])&&(v.type="triangle",v.frequency.setValueAtTime(n==="phone"?310:215,s),v.frequency.exponentialRampToValueAtTime(105,s+.048),m.gain.setValueAtTime(1e-4,s),m.gain.linearRampToValueAtTime(.18*t,s+.003),m.gain.exponentialRampToValueAtTime(1e-4,s+.056),v.connect(m),m.connect(r),v.start(s),v.stop(s+.065))}else if(n==="gyoza"){const u=this.ctx.createOscillator(),d=this.ctx.createGain();this.acquireVoice(u,[u,d])&&(u.type="triangle",u.frequency.setValueAtTime(1480,s),u.frequency.exponentialRampToValueAtTime(620,s+.032),d.gain.setValueAtTime(1e-4,s),d.gain.linearRampToValueAtTime(.09*t,s+.002),d.gain.exponentialRampToValueAtTime(1e-4,s+.038),u.connect(d),d.connect(r),u.start(s),u.stop(s+.045))}}playRimImpact(t,e){const n=e==="mini-pan"?1.05:e==="phone"?1.32:1.18,r=e==="mini-pan"?.56:e==="phone"?.42:.34;this.playCastIronClang(t*r,n)}playCastIronClang(t,e){if(!this.ctx||this.muted)return;const n=this.getOneShotDestination();if(!n)return;const r=this.ctx.currentTime;if(this.ironClangBuffer){const o=this.ctx.createBufferSource();o.buffer=this.ironClangBuffer,o.playbackRate.value=e;const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(Je(t,.05,.85),r+.004),l.gain.exponentialRampToValueAtTime(1e-4,r+.44),this.acquireVoice(o,[o,l])&&(o.connect(l),l.connect(n),o.start(r,0,.46));return}const s=this.ctx.createOscillator(),a=this.ctx.createGain();this.acquireVoice(s,[s,a])&&(s.type="triangle",s.frequency.setValueAtTime(920*e,r),s.frequency.exponentialRampToValueAtTime(840*e,r+.16),a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(Je(t*.45,.04,.36),r+.003),a.gain.exponentialRampToValueAtTime(1e-4,r+.18),s.connect(a),a.connect(n),s.start(r),s.stop(r+.2))}playEscapedFlyOut(){if(!this.ctx||this.muted)return;const t=this.getOneShotDestination();if(!t)return;const e=this.ctx.currentTime;if(this.fallbackNoiseBuffer){const s=this.ctx.createBufferSource();s.buffer=this.fallbackNoiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.Q.value=3.2,a.frequency.setValueAtTime(420,e),a.frequency.exponentialRampToValueAtTime(1620,e+.13),a.frequency.exponentialRampToValueAtTime(260,e+.34);const o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.22,e+.07),o.gain.exponentialRampToValueAtTime(1e-4,e+.36),this.acquireVoice(s,[s,a,o])&&(s.connect(a),a.connect(o),o.connect(t),s.start(e,0,.38))}const n=this.ctx.createOscillator(),r=this.ctx.createGain();this.acquireVoice(n,[n,r])&&(n.type="sine",n.frequency.setValueAtTime(132,e+.26),n.frequency.exponentialRampToValueAtTime(52,e+.36),r.gain.setValueAtTime(1e-4,e+.26),r.gain.linearRampToValueAtTime(.18,e+.27),r.gain.exponentialRampToValueAtTime(1e-4,e+.38),n.connect(r),r.connect(t),n.start(e+.26),n.stop(e+.4))}}const Rl=[{id:"pbr",labelZh:"写实",labelEn:"PBR",title:"写实 PBR · Tactile Photo"},{id:"cel",labelZh:"赛璐璐",labelEn:"Cel",title:"赛璐璐 · Storybook Toon"},{id:"pixel",labelZh:"3D像素",labelEn:"Pixel",title:"3D 像素 · Crisp Pixel 3D"}],fh="sizzle:art-style";function Pl(i){if(!i)return null;const t=i.trim().toLowerCase();return t==="pbr"||t==="cel"||t==="pixel"?t:null}function td(){try{const i=new URLSearchParams(window.location.search),t=Pl(i.get("art"));if(t)return t}catch{}try{const i=Pl(window.localStorage.getItem(fh));if(i)return i}catch{}return"pbr"}function ed(i){try{window.localStorage.setItem(fh,i)}catch{}try{const t=new URL(window.location.href);t.searchParams.set("art",i),window.history.replaceState(null,"",t.toString())}catch{}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qo="174",nd=0,Ll=1,id=2,ph=1,mh=2,kn=3,Wn=0,ze=1,bn=2,ei=0,$i=1,Dr=2,Dl=3,Il=4,sd=5,vi=100,rd=101,ad=102,od=103,ld=104,cd=200,hd=201,ud=202,dd=203,Za=204,Ka=205,fd=206,pd=207,md=208,gd=209,vd=210,xd=211,_d=212,yd=213,Md=214,Ja=0,ja=1,Qa=2,ji=3,to=4,eo=5,no=6,io=7,gh=0,Sd=1,bd=2,Tn=0,Td=1,Ed=2,wd=3,so=4,Ad=5,Cd=6,Rd=7,vh=300,Qi=301,ts=302,ro=303,ao=304,Xr=306,Fe=1e3,Nn=1001,oo=1002,ee=1003,Pd=1004,qs=1005,Ae=1006,ea=1007,xn=1008,sn=1009,xh=1010,_h=1011,Is=1012,Yo=1013,Mi=1014,Bn=1015,Ns=1016,$o=1017,Zo=1018,es=1020,yh=35902,Mh=1021,Sh=1022,Xe=1023,bh=1024,Th=1025,Zi=1026,ns=1027,Eh=1028,Ko=1029,wh=1030,Jo=1031,jo=1033,Er=33776,wr=33777,Ar=33778,Cr=33779,lo=35840,co=35841,ho=35842,uo=35843,fo=36196,po=37492,mo=37496,go=37808,vo=37809,xo=37810,_o=37811,yo=37812,Mo=37813,So=37814,bo=37815,To=37816,Eo=37817,wo=37818,Ao=37819,Co=37820,Ro=37821,Rr=36492,Po=36494,Lo=36495,Ah=36283,Do=36284,Io=36285,ko=36286,Ld=3200,Dd=3201,Qo=0,Id=1,cn="",he="srgb",is="srgb-linear",Ir="linear",oe="srgb",wi=7680,kl=519,kd=512,Fd=513,zd=514,Ch=515,Ud=516,Nd=517,Bd=518,Od=519,Fo=35044,Fl="300 es",On=2e3,kr=2001;class as{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zl=1234567;const Es=Math.PI/180,ks=180/Math.PI;function En(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function tl(i,t){return(i%t+t)%t}function Gd(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Hd(i,t,e){return i!==t?(e-i)/(t-i):0}function ws(i,t,e){return(1-e)*i+e*t}function Vd(i,t,e,n){return ws(i,t,1-Math.exp(-e*n))}function Wd(i,t=1){return t-Math.abs(tl(i,t*2)-t)}function Xd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function qd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Yd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function $d(i,t){return i+Math.random()*(t-i)}function Zd(i){return i*(.5-Math.random())}function Kd(i){i!==void 0&&(zl=i);let t=zl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jd(i){return i*Es}function jd(i){return i*ks}function Qd(i){return(i&i-1)===0&&i!==0}function tf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ef(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nf(i,t,e,n,r){const s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),d=a((t-n)/2),f=s((n-t)/2),g=a((n-t)/2);switch(r){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function vn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ds={DEG2RAD:Es,RAD2DEG:ks,generateUUID:En,clamp:Yt,euclideanModulo:tl,mapLinear:Gd,inverseLerp:Hd,lerp:ws,damp:Vd,pingpong:Wd,smoothstep:Xd,smootherstep:qd,randInt:Yd,randFloat:$d,randFloatSpread:Zd,seededRandom:Kd,degToRad:Jd,radToDeg:jd,isPowerOfTwo:Qd,ceilPowerOfTwo:tf,floorPowerOfTwo:ef,setQuaternionFromProperEuler:nf,normalize:ae,denormalize:vn};class nt{constructor(t=0,e=0){nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,n,r,s,a,o,l,c){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=r[0],m=r[3],p=r[6],M=r[1],y=r[4],x=r[7],L=r[2],T=r[5],w=r[8];return s[0]=a*v+o*M+l*L,s[3]=a*m+o*y+l*T,s[6]=a*p+o*x+l*w,s[1]=c*v+h*M+u*L,s[4]=c*m+h*y+u*T,s[7]=c*p+h*x+u*w,s[2]=d*v+f*M+g*L,s[5]=d*m+f*y+g*T,s[8]=d*p+f*x+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,g=e*u+n*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(r*c-h*n)*v,t[2]=(o*n-r*a)*v,t[3]=d*v,t[4]=(h*e-r*l)*v,t[5]=(r*s-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(na.makeScale(t,e)),this}rotate(t){return this.premultiply(na.makeRotation(-t)),this}translate(t,e){return this.premultiply(na.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const na=new Wt;function Rh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sf(){const i=Fr("canvas");return i.style.display="block",i}const Ul={};function fi(i){i in Ul||(Ul[i]=!0,console.warn(i))}function rf(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function af(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function of(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Nl=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bl=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lf(){const i={enabled:!0,workingColorSpace:is,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===oe&&(r.r=Hn(r.r),r.g=Hn(r.g),r.b=Hn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(r.r=Ki(r.r),r.g=Ki(r.g),r.b=Ki(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===cn?Ir:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[is]:{primaries:t,whitePoint:n,transfer:Ir,toXYZ:Nl,fromXYZ:Bl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:he},outputColorSpaceConfig:{drawingBufferColorSpace:he}},[he]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:Nl,fromXYZ:Bl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:he}}}),i}const Qt=lf();function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ai;class cf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ai===void 0&&(Ai=Fr("canvas")),Ai.width=t.width,Ai.height=t.height;const n=Ai.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ai}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Fr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Hn(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hn(e[n]/255)*255):e[n]=Hn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let hf=0;class el{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=En(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ia(r[a].image)):s.push(ia(r[a]))}else s=ia(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function ia(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let uf=0;class Oe extends as{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,n=Nn,r=Nn,s=Ae,a=xn,o=Xe,l=sn,c=Oe.DEFAULT_ANISOTROPY,h=cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=En(),this.name="",this.source=new el(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fe:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fe:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=vh;Oe.DEFAULT_ANISOTROPY=1;class te{constructor(t=0,e=0,n=0,r=1){te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(f+1)/2,L=(p+1)/2,T=(h+d)/4,w=(u+v)/4,D=(g+m)/4;return y>x&&y>L?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=T/n,s=w/n):x>L?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=T/r,s=D/r):L<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),n=w/s,r=D/s),this.set(n,r,s,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class df extends as{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e);const r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ae,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Oe(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new el(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ni extends df{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ph extends Oe{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ee,this.minFilter=ee,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ff extends Oe{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ee,this.minFilter=ee,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bs{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3];const d=s[a+0],f=s[a+1],g=s[a+2],v=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*v,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const L=Math.sqrt(y),T=Math.atan2(L,p*M);m=Math.sin(m*T)/L,o=Math.sin(o*T)/L}const x=o*M;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-o){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),d=l(n/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*r+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,n=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ol.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ol.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sa.copy(this).projectOnVector(t),this.sub(sa)}reflect(t){return this.sub(sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sa=new k,Ol=new Bs;class Os{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fn):fn.fromBufferAttribute(s,a),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ys.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(t.matrixWorld),this.union(Ys)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fs),$s.subVectors(this.max,fs),Ci.subVectors(t.a,fs),Ri.subVectors(t.b,fs),Pi.subVectors(t.c,fs),qn.subVectors(Ri,Ci),Yn.subVectors(Pi,Ri),ri.subVectors(Ci,Pi);let e=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-ri.z,ri.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,ri.z,0,-ri.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-ri.y,ri.x,0];return!ra(e,Ci,Ri,Pi,$s)||(e=[1,0,0,0,1,0,0,0,1],!ra(e,Ci,Ri,Pi,$s))?!1:(Zs.crossVectors(qn,Yn),e=[Zs.x,Zs.y,Zs.z],ra(e,Ci,Ri,Pi,$s))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Rn=[new k,new k,new k,new k,new k,new k,new k,new k],fn=new k,Ys=new Os,Ci=new k,Ri=new k,Pi=new k,qn=new k,Yn=new k,ri=new k,fs=new k,$s=new k,Zs=new k,ai=new k;function ra(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ai.fromArray(i,s);const o=r.x*Math.abs(ai.x)+r.y*Math.abs(ai.y)+r.z*Math.abs(ai.z),l=t.dot(ai),c=e.dot(ai),h=n.dot(ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const pf=new Os,ps=new k,aa=new k;class nl{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):pf.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ps.subVectors(t,this.center);const e=ps.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(ps,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(aa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ps.copy(t.center).add(aa)),this.expandByPoint(ps.copy(t.center).sub(aa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Pn=new k,oa=new k,Ks=new k,$n=new k,la=new k,Js=new k,ca=new k;class mf{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){oa.copy(t).add(e).multiplyScalar(.5),Ks.copy(e).sub(t).normalize(),$n.copy(this.origin).sub(oa);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Ks),o=$n.dot(this.direction),l=-$n.dot(Ks),c=$n.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(oa).addScaledVector(Ks,d),f}intersectSphere(t,e){Pn.subVectors(t.center,this.origin);const n=Pn.dot(this.direction),r=Pn.dot(Pn)-n*n,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,n,r,s){la.subVectors(e,t),Js.subVectors(n,t),ca.crossVectors(la,Js);let a=this.direction.dot(ca),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;$n.subVectors(this.origin,t);const l=o*this.direction.dot(Js.crossVectors($n,Js));if(l<0)return null;const c=o*this.direction.dot(la.cross($n));if(c<0||l+c>a)return null;const h=-o*$n.dot(ca);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,n,r,s,a,o,l,c,h,u,d,f,g,v,m){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,u,d,f,g,v,m)}set(t,e,n,r,s,a,o,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/Li.setFromMatrixColumn(t,0).length(),s=1/Li.setFromMatrixColumn(t,1).length(),a=1/Li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gf,t,vf)}lookAt(t,e,n){const r=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),Zn.crossVectors(n,je),Zn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),Zn.crossVectors(n,je)),Zn.normalize(),js.crossVectors(je,Zn),r[0]=Zn.x,r[4]=js.x,r[8]=je.x,r[1]=Zn.y,r[5]=js.y,r[9]=je.y,r[2]=Zn.z,r[6]=js.z,r[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],y=n[7],x=n[11],L=n[15],T=r[0],w=r[4],D=r[8],S=r[12],_=r[1],R=r[5],F=r[9],I=r[13],A=r[2],N=r[6],z=r[10],W=r[14],U=r[3],K=r[7],Z=r[11],at=r[15];return s[0]=a*T+o*_+l*A+c*U,s[4]=a*w+o*R+l*N+c*K,s[8]=a*D+o*F+l*z+c*Z,s[12]=a*S+o*I+l*W+c*at,s[1]=h*T+u*_+d*A+f*U,s[5]=h*w+u*R+d*N+f*K,s[9]=h*D+u*F+d*z+f*Z,s[13]=h*S+u*I+d*W+f*at,s[2]=g*T+v*_+m*A+p*U,s[6]=g*w+v*R+m*N+p*K,s[10]=g*D+v*F+m*z+p*Z,s[14]=g*S+v*I+m*W+p*at,s[3]=M*T+y*_+x*A+L*U,s[7]=M*w+y*R+x*N+L*K,s[11]=M*D+y*F+x*z+L*Z,s[15]=M*S+y*I+x*W+L*at,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*l*u-r*c*u-s*o*d+n*c*d+r*o*f-n*l*f)+v*(+e*l*f-e*c*d+s*a*d-r*a*f+r*c*h-s*l*h)+m*(+e*c*u-e*o*f-s*a*u+n*a*f+s*o*h-n*c*h)+p*(-r*o*h-e*l*u+e*o*d+r*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,y=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,x=h*v*c-g*u*c+g*o*f-a*v*f-h*o*p+a*u*p,L=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,T=e*M+n*y+r*x+s*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/T;return t[0]=M*w,t[1]=(v*d*s-u*m*s-v*r*f+n*m*f+u*r*p-n*d*p)*w,t[2]=(o*m*s-v*l*s+v*r*c-n*m*c-o*r*p+n*l*p)*w,t[3]=(u*l*s-o*d*s-u*r*c+n*d*c+o*r*f-n*l*f)*w,t[4]=y*w,t[5]=(h*m*s-g*d*s+g*r*f-e*m*f-h*r*p+e*d*p)*w,t[6]=(g*l*s-a*m*s-g*r*c+e*m*c+a*r*p-e*l*p)*w,t[7]=(a*d*s-h*l*s+h*r*c-e*d*c-a*r*f+e*l*f)*w,t[8]=x*w,t[9]=(g*u*s-h*v*s-g*n*f+e*v*f+h*n*p-e*u*p)*w,t[10]=(a*v*s-g*o*s+g*n*c-e*v*c-a*n*p+e*o*p)*w,t[11]=(h*o*s-a*u*s-h*n*c+e*u*c+a*n*f-e*o*f)*w,t[12]=L*w,t[13]=(h*v*r-g*u*r+g*n*d-e*v*d-h*n*m+e*u*m)*w,t[14]=(g*o*r-a*v*r-g*n*l+e*v*l+a*n*m-e*o*m)*w,t[15]=(a*u*r-h*o*r+h*n*l-e*u*l-a*n*d+e*o*d)*w,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,g=s*u,v=a*h,m=a*u,p=o*u,M=l*c,y=l*h,x=l*u,L=n.x,T=n.y,w=n.z;return r[0]=(1-(v+p))*L,r[1]=(f+x)*L,r[2]=(g-y)*L,r[3]=0,r[4]=(f-x)*T,r[5]=(1-(d+p))*T,r[6]=(m+M)*T,r[7]=0,r[8]=(g+y)*w,r[9]=(m-M)*w,r[10]=(1-(d+v))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=Li.set(r[0],r[1],r[2]).length();const a=Li.set(r[4],r[5],r[6]).length(),o=Li.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],pn.copy(this);const c=1/s,h=1/a,u=1/o;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,e.setFromRotationMatrix(pn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=On){const l=this.elements,c=2*s/(e-t),h=2*s/(n-r),u=(e+t)/(e-t),d=(n+r)/(n-r);let f,g;if(o===On)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===kr)f=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=On){const l=this.elements,c=1/(e-t),h=1/(n-r),u=1/(a-s),d=(e+t)*c,f=(n+r)*h;let g,v;if(o===On)g=(a+s)*u,v=-2*u;else if(o===kr)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Li=new k,pn=new de,gf=new k(0,0,0),vf=new k(1,1,1),Zn=new k,js=new k,je=new k,Gl=new de,Hl=new Bs;class wn{constructor(t=0,e=0,n=0,r=wn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hl.setFromEuler(this),this.setFromQuaternion(Hl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wn.DEFAULT_ORDER="XYZ";class Lh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let xf=0;const Vl=new k,Di=new Bs,Ln=new de,Qs=new k,ms=new k,_f=new k,yf=new Bs,Wl=new k(1,0,0),Xl=new k(0,1,0),ql=new k(0,0,1),Yl={type:"added"},Mf={type:"removed"},Ii={type:"childadded",child:null},ha={type:"childremoved",child:null};class De extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=De.DEFAULT_UP.clone();const t=new k,e=new wn,n=new Bs,r=new k(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new de},normalMatrix:{value:new Wt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=De.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.multiply(Di),this}rotateOnWorldAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.premultiply(Di),this}rotateX(t){return this.rotateOnAxis(Wl,t)}rotateY(t){return this.rotateOnAxis(Xl,t)}rotateZ(t){return this.rotateOnAxis(ql,t)}translateOnAxis(t,e){return Vl.copy(t).applyQuaternion(this.quaternion),this.position.add(Vl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wl,t)}translateY(t){return this.translateOnAxis(Xl,t)}translateZ(t){return this.translateOnAxis(ql,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qs.copy(t):Qs.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(ms,Qs,this.up):Ln.lookAt(Qs,ms,this.up),this.quaternion.setFromRotationMatrix(Ln),r&&(Ln.extractRotation(r.matrixWorld),Di.setFromRotationMatrix(Ln),this.quaternion.premultiply(Di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yl),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mf),ha.child=t,this.dispatchEvent(ha),ha.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yl),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,t,_f),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,yf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}De.DEFAULT_UP=new k(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new k,Dn=new k,ua=new k,In=new k,ki=new k,Fi=new k,$l=new k,da=new k,fa=new k,pa=new k,ma=new te,ga=new te,va=new te;class hn{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),mn.subVectors(t,e),r.cross(mn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){mn.subVectors(r,e),Dn.subVectors(n,e),ua.subVectors(t,e);const a=mn.dot(mn),o=mn.dot(Dn),l=mn.dot(ua),c=Dn.dot(Dn),h=Dn.dot(ua),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,In.x),l.addScaledVector(a,In.y),l.addScaledVector(o,In.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return ma.setScalar(0),ga.setScalar(0),va.setScalar(0),ma.fromBufferAttribute(t,e),ga.fromBufferAttribute(t,n),va.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(ma,s.x),a.addScaledVector(ga,s.y),a.addScaledVector(va,s.z),a}static isFrontFacing(t,e,n,r){return mn.subVectors(n,e),Dn.subVectors(t,e),mn.cross(Dn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),mn.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return hn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let a,o;ki.subVectors(r,n),Fi.subVectors(s,n),da.subVectors(t,n);const l=ki.dot(da),c=Fi.dot(da);if(l<=0&&c<=0)return e.copy(n);fa.subVectors(t,r);const h=ki.dot(fa),u=Fi.dot(fa);if(h>=0&&u<=h)return e.copy(r);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ki,a);pa.subVectors(t,s);const f=ki.dot(pa),g=Fi.dot(pa);if(g>=0&&f<=g)return e.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Fi,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return $l.subVectors(s,r),o=(u-h)/(u-h+(f-g)),e.copy(r).addScaledVector($l,o);const p=1/(m+v+d);return a=v*p,o=d*p,e.copy(n).addScaledVector(ki,a).addScaledVector(Fi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},tr={h:0,s:0,l:0};function xa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Pt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=he){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=Qt.workingColorSpace){if(t=tl(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=xa(a,s,t+1/3),this.g=xa(a,s,t),this.b=xa(a,s,t-1/3)}return Qt.toWorkingColorSpace(this,r),this}setStyle(t,e=he){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=he){const n=Dh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}copyLinearToSRGB(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=he){return Qt.fromWorkingColorSpace(Be.copy(this),t),Math.round(Yt(Be.r*255,0,255))*65536+Math.round(Yt(Be.g*255,0,255))*256+Math.round(Yt(Be.b*255,0,255))}getHexString(t=he){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(Be.copy(this),e);const n=Be.r,r=Be.g,s=Be.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=he){Qt.fromWorkingColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,r=Be.b;return t!==he?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(tr);const n=ws(Kn.h,tr.h,e),r=ws(Kn.s,tr.s,e),s=ws(Kn.l,tr.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new Pt;Pt.NAMES=Dh;let Sf=0;class Ti extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=En(),this.name="",this.type="Material",this.blending=$i,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=Ka,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wi,this.stencilZFail=wi,this.stencilZPass=wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Za&&(n.blendSrc=this.blendSrc),this.blendDst!==Ka&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Qn extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new k,er=new nt;let bf=0;class qe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fo,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)er.fromBufferAttribute(this,e),er.applyMatrix3(t),this.setXY(e,er.x,er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),r=ae(r,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fo&&(t.usage=this.usage),t}}class Ih extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class kh extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class pe extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Tf=0;const on=new de,_a=new De,zi=new k,Qe=new Os,gs=new Os,Pe=new k;class Ye extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rh(t)?kh:Ih)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Wt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return _a.lookAt(t),_a.updateMatrix(),this.applyMatrix4(_a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pe(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Os);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];Qe.setFromBufferAttribute(s),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nl);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Pe.addVectors(Qe.min,gs.min),Qe.expandByPoint(Pe),Pe.addVectors(Qe.max,gs.max),Qe.expandByPoint(Pe)):(Qe.expandByPoint(gs.min),Qe.expandByPoint(gs.max))}Qe.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Pe.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Pe));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pe.fromBufferAttribute(o,c),l&&(zi.fromBufferAttribute(t,c),Pe.add(zi)),r=Math.max(r,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new k,l[D]=new k;const c=new k,h=new k,u=new k,d=new nt,f=new nt,g=new nt,v=new k,m=new k;function p(D,S,_){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,_),d.fromBufferAttribute(s,D),f.fromBufferAttribute(s,S),g.fromBufferAttribute(s,_),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),o[D].add(v),o[S].add(v),o[_].add(v),l[D].add(m),l[S].add(m),l[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,S=M.length;D<S;++D){const _=M[D],R=_.start,F=_.count;for(let I=R,A=R+F;I<A;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const y=new k,x=new k,L=new k,T=new k;function w(D){L.fromBufferAttribute(r,D),T.copy(L);const S=o[D];y.copy(S),y.sub(L.multiplyScalar(L.dot(S))).normalize(),x.crossVectors(T,S);const R=x.dot(l[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,R)}for(let D=0,S=M.length;D<S;++D){const _=M[D],R=_.start,F=_.count;for(let I=R,A=R+F;I<A;I+=3)w(t.getX(I+0)),w(t.getX(I+1)),w(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const r=new k,s=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ye,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const r=t.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zl=new de,oi=new mf,nr=new nl,Kl=new k,ir=new k,sr=new k,rr=new k,ya=new k,ar=new k,Jl=new k,or=new k;class Gt extends De{constructor(t=new Ye,e=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){ar.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(ya.fromBufferAttribute(u,t),a?ar.addScaledVector(ya,h):ar.addScaledVector(ya.sub(e),h))}e.add(ar)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(s),oi.copy(t.ray).recast(t.near),!(nr.containsPoint(oi.origin)===!1&&(oi.intersectSphere(nr,Kl)===null||oi.origin.distanceToSquared(Kl)>(t.far-t.near)**2))&&(Zl.copy(s).invert(),oi.copy(t.ray).applyMatrix4(Zl),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,L=y;x<L;x+=3){const T=o.getX(x),w=o.getX(x+1),D=o.getX(x+2);r=lr(this,p,t,n,c,h,u,T,w,D),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);r=lr(this,a,t,n,c,h,u,M,y,x),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,L=y;x<L;x+=3){const T=x,w=x+1,D=x+2;r=lr(this,p,t,n,c,h,u,T,w,D),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=m,y=m+1,x=m+2;r=lr(this,a,t,n,c,h,u,M,y,x),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function Ef(i,t,e,n,r,s,a,o){let l;if(t.side===ze?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===Wn,o),l===null)return null;or.copy(o),or.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(or);return c<e.near||c>e.far?null:{distance:c,point:or.clone(),object:i}}function lr(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,ir),i.getVertexPosition(l,sr),i.getVertexPosition(c,rr);const h=Ef(i,t,e,n,ir,sr,rr,Jl);if(h){const u=new k;hn.getBarycoord(Jl,ir,sr,rr,u),r&&(h.uv=hn.getInterpolatedAttribute(r,o,l,c,u,new nt)),s&&(h.uv1=hn.getInterpolatedAttribute(s,o,l,c,u,new nt)),a&&(h.normal=hn.getInterpolatedAttribute(a,o,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new k,materialIndex:0};hn.getNormal(ir,sr,rr,d.normal),h.face=d,h.barycoord=u}return h}class Vn extends Ye{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,r,a,2),g("x","z","y",1,-1,t,n,-e,r,a,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(u,2));function g(v,m,p,M,y,x,L,T,w,D,S){const _=x/w,R=L/D,F=x/2,I=L/2,A=T/2,N=w+1,z=D+1;let W=0,U=0;const K=new k;for(let Z=0;Z<z;Z++){const at=Z*R-I;for(let ut=0;ut<N;ut++){const Mt=ut*_-F;K[v]=Mt*M,K[m]=at*y,K[p]=A,c.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[p]=T>0?1:-1,h.push(K.x,K.y,K.z),u.push(ut/w),u.push(1-Z/D),W+=1}}for(let Z=0;Z<D;Z++)for(let at=0;at<w;at++){const ut=d+at+N*Z,Mt=d+at+N*(Z+1),q=d+(at+1)+N*(Z+1),et=d+(at+1)+N*Z;l.push(ut,Mt,et),l.push(Mt,q,et),U+=6}o.addGroup(f,U,S),f+=U,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ss(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Ve(i){const t={};for(let e=0;e<i.length;e++){const n=ss(i[e]);for(const r in n)t[r]=n[r]}return t}function wf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}const Af={clone:ss,merge:Ve};var Cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yn extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cf,this.fragmentShader=Rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=wf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class zh extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=On}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Jn=new k,jl=new nt,Ql=new nt;class tn extends zh{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Es*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(Es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,jl,Ql),e.subVectors(Ql,jl)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Es*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ui=-90,Ni=1;class Pf extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new tn(Ui,Ni,t,e);r.layers=this.layers,this.add(r);const s=new tn(Ui,Ni,t,e);s.layers=this.layers,this.add(s);const a=new tn(Ui,Ni,t,e);a.layers=this.layers,this.add(a);const o=new tn(Ui,Ni,t,e);o.layers=this.layers,this.add(o);const l=new tn(Ui,Ni,t,e);l.layers=this.layers,this.add(l);const c=new tn(Ui,Ni,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Uh extends Oe{constructor(t,e,n,r,s,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Qi,super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Lf extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Uh(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ae}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Vn(5,5,5),s=new yn({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:ei});s.uniforms.tEquirect.value=e;const a=new Gt(r,s),o=e.minFilter;return e.minFilter===xn&&(e.minFilter=Ae),new Pf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,r){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}}class Mn extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Df={type:"move"};class Ma{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Df)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class zo extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class If{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fo,this.updateRanges=[],this.version=0,this.uuid=En()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const He=new k;class zr{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=vn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=vn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=vn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=vn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),r=ae(r,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new zr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Nh extends Ti{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Bi;const vs=new k,Oi=new k,Gi=new k,Hi=new nt,xs=new nt,Bh=new de,cr=new k,_s=new k,hr=new k,tc=new nt,Sa=new nt,ec=new nt;class kf extends De{constructor(t=new Nh){if(super(),this.isSprite=!0,this.type="Sprite",Bi===void 0){Bi=new Ye;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new If(e,5);Bi.setIndex([0,1,2,0,2,3]),Bi.setAttribute("position",new zr(n,3,0,!1)),Bi.setAttribute("uv",new zr(n,2,3,!1))}this.geometry=Bi,this.material=t,this.center=new nt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Oi.setFromMatrixScale(this.matrixWorld),Bh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Oi.multiplyScalar(-Gi.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const a=this.center;ur(cr.set(-.5,-.5,0),Gi,a,Oi,r,s),ur(_s.set(.5,-.5,0),Gi,a,Oi,r,s),ur(hr.set(.5,.5,0),Gi,a,Oi,r,s),tc.set(0,0),Sa.set(1,0),ec.set(1,1);let o=t.ray.intersectTriangle(cr,_s,hr,!1,vs);if(o===null&&(ur(_s.set(-.5,.5,0),Gi,a,Oi,r,s),Sa.set(0,1),o=t.ray.intersectTriangle(cr,hr,_s,!1,vs),o===null))return;const l=t.ray.origin.distanceTo(vs);l<t.near||l>t.far||e.push({distance:l,point:vs.clone(),uv:hn.getInterpolation(vs,cr,_s,hr,tc,Sa,ec,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ur(i,t,e,n,r,s){Hi.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(xs.x=s*Hi.x-r*Hi.y,xs.y=r*Hi.x+s*Hi.y):xs.copy(Hi),i.copy(t),i.x+=xs.x,i.y+=xs.y,i.applyMatrix4(Bh)}class Ur extends Oe{constructor(t=null,e=1,n=1,r,s,a,o,l,c=ee,h=ee,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ba=new k,Ff=new k,zf=new Wt;class pi{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=ba.subVectors(n,e).cross(Ff.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ba),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||zf.getNormalMatrix(t),r=this.coplanarPoint(ba).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const li=new nl,dr=new k;class il{constructor(t=new pi,e=new pi,n=new pi,r=new pi,s=new pi,a=new pi){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On){const n=this.planes,r=t.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],f=r[8],g=r[9],v=r[10],m=r[11],p=r[12],M=r[13],y=r[14],x=r[15];if(n[0].setComponents(l-s,d-c,m-f,x-p).normalize(),n[1].setComponents(l+s,d+c,m+f,x+p).normalize(),n[2].setComponents(l+a,d+h,m+g,x+M).normalize(),n[3].setComponents(l-a,d-h,m-g,x-M).normalize(),n[4].setComponents(l-o,d-u,m-v,x-y).normalize(),e===On)n[5].setComponents(l+o,d+u,m+v,x+y).normalize();else if(e===kr)n[5].setComponents(o,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(t){return li.center.set(0,0,0),li.radius=.7071067811865476,li.applyMatrix4(t.matrixWorld),this.intersectsSphere(li)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(dr.x=r.normal.x>0?t.max.x:t.min.x,dr.y=r.normal.y>0?t.max.y:t.min.y,dr.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(dr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Le extends Oe{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Oh extends Oe{constructor(t,e,n,r,s,a,o,l,c,h=Zi){if(h!==Zi&&h!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Zi&&(n=Mi),n===void 0&&h===ns&&(n=es),super(null,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ee,this.minFilter=l!==void 0?l:ee,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new el(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class An{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);const h=n[r],d=n[r+1]-h,f=(a-h)/d;return(r+f)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new nt:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new k,r=[],s=[],a=[],o=new k,l=new de;for(let f=0;f<=t;f++){const g=f/t;r[f]=this.getTangentAt(g,new k)}s[0]=new k,a[0]=new k;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Yt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(Yt(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class sl extends An{constructor(t=0,e=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new nt){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Uf extends sl{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function rl(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,r(a,o,d,f)},calc:function(s){const a=s*s,o=a*s;return i+t*s+e*a+n*o}}}const fr=new k,Ta=new rl,Ea=new rl,wa=new rl;class Nf extends An{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new k){const n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(fr.subVectors(r[0],r[1]).add(r[0]),c=fr);const u=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(fr.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=fr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Ta.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),Ea.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),wa.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Ta.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ea.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),wa.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ta.calc(l),Ea.calc(l),wa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new k().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function nc(i,t,e,n,r){const s=(n-t)*.5,a=(r-e)*.5,o=i*i,l=i*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*i+e}function Bf(i,t){const e=1-i;return e*e*t}function Of(i,t){return 2*(1-i)*i*t}function Gf(i,t){return i*i*t}function As(i,t,e,n){return Bf(i,t)+Of(i,e)+Gf(i,n)}function Hf(i,t){const e=1-i;return e*e*e*t}function Vf(i,t){const e=1-i;return 3*e*e*i*t}function Wf(i,t){return 3*(1-i)*i*i*t}function Xf(i,t){return i*i*i*t}function Cs(i,t,e,n,r){return Hf(i,t)+Vf(i,e)+Wf(i,n)+Xf(i,r)}class Gh extends An{constructor(t=new nt,e=new nt,n=new nt,r=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new nt){const n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Cs(t,r.x,s.x,a.x,o.x),Cs(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class qf extends An{constructor(t=new k,e=new k,n=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new k){const n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Cs(t,r.x,s.x,a.x,o.x),Cs(t,r.y,s.y,a.y,o.y),Cs(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hh extends An{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yf extends An{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vh extends An{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){const n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(As(t,r.x,s.x,a.x),As(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $f extends An{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){const n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(As(t,r.x,s.x,a.x),As(t,r.y,s.y,a.y),As(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wh extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){const n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(nc(o,l.x,c.x,h.x,u.x),nc(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new nt().fromArray(r))}return this}}var Uo=Object.freeze({__proto__:null,ArcCurve:Uf,CatmullRomCurve3:Nf,CubicBezierCurve:Gh,CubicBezierCurve3:qf,EllipseCurve:sl,LineCurve:Hh,LineCurve3:Yf,QuadraticBezierCurve:Vh,QuadraticBezierCurve3:$f,SplineCurve:Wh});class Zf extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new Uo[r.type]().fromJSON(r))}return this}}class Nr extends Zf{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Hh(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new Vh(this.currentPoint.clone(),new nt(t,e),new nt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){const o=new Gh(this.currentPoint.clone(),new nt(t,e),new nt(n,r),new nt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Wh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){const c=new sl(t,e,n,r,s,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Rs extends Ye{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Yt(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],h=1/e,u=new k,d=new nt,f=new k,g=new k,v=new k;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let M=0;M<=e;M++){const y=n+M*h*r,x=Math.sin(y),L=Math.cos(y);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*x,u.y=t[T].y,u.z=t[T].x*L,a.push(u.x,u.y,u.z),d.x=M/e,d.y=T/(t.length-1),o.push(d.x,d.y);const w=l[3*T+0]*x,D=l[3*T+1],S=l[3*T+0]*L;c.push(w,D,S)}}for(let M=0;M<e;M++)for(let y=0;y<t.length-1;y++){const x=y+M*t.length,L=x,T=x+t.length,w=x+t.length+1,D=x+1;s.push(L,T,D),s.push(w,D,T)}this.setIndex(s),this.setAttribute("position",new pe(a,3)),this.setAttribute("uv",new pe(o,2)),this.setAttribute("normal",new pe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rs(t.points,t.segments,t.phiStart,t.phiLength)}}class Ps extends Ye{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);const s=[],a=[],o=[],l=[],c=new k,h=new nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*r;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(o,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ps(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class zn extends Ye{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(d,3)),this.setAttribute("uv",new pe(f,2));function M(){const x=new k,L=new k;let T=0;const w=(e-t)/n;for(let D=0;D<=s;D++){const S=[],_=D/s,R=_*(e-t)+t;for(let F=0;F<=r;F++){const I=F/r,A=I*l+o,N=Math.sin(A),z=Math.cos(A);L.x=R*N,L.y=-_*n+m,L.z=R*z,u.push(L.x,L.y,L.z),x.set(N,w,z).normalize(),d.push(x.x,x.y,x.z),f.push(I,1-_),S.push(g++)}v.push(S)}for(let D=0;D<r;D++)for(let S=0;S<s;S++){const _=v[S][D],R=v[S+1][D],F=v[S+1][D+1],I=v[S][D+1];(t>0||S!==0)&&(h.push(_,R,I),T+=3),(e>0||S!==s-1)&&(h.push(R,F,I),T+=3)}c.addGroup(p,T,0),p+=T}function y(x){const L=g,T=new nt,w=new k;let D=0;const S=x===!0?t:e,_=x===!0?1:-1;for(let F=1;F<=r;F++)u.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),g++;const R=g;for(let F=0;F<=r;F++){const A=F/r*l+o,N=Math.cos(A),z=Math.sin(A);w.x=S*z,w.y=m*_,w.z=S*N,u.push(w.x,w.y,w.z),d.push(0,_,0),T.x=N*.5+.5,T.y=z*.5*_+.5,f.push(T.x,T.y),g++}for(let F=0;F<r;F++){const I=L+F,A=R+F;x===!0?h.push(A,A+1,I):h.push(A+1,A,I),D+=3}c.addGroup(p,D,x===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class rs extends Nr{constructor(t){super(t),this.uuid=En(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new Nr().fromJSON(r))}return this}}class Kf{static triangulate(t,e,n=2){const r=e&&e.length,s=r?e[0]*n:t.length;let a=Xh(t,0,s,n,!0);const o=[];if(!a||a.next===a.prev)return o;let l,c,h,u,d,f,g;if(r&&(a=ep(t,e,a,n)),t.length>80*n){l=h=t[0],c=u=t[1];for(let v=n;v<s;v+=n)d=t[v],f=t[v+1],d<l&&(l=d),f<c&&(c=f),d>h&&(h=d),f>u&&(u=f);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return Fs(a,o,n,l,c,g,0),o}}function Xh(i,t,e,n,r){let s,a;if(r===dp(i,t,e,n)>0)for(s=t;s<e;s+=n)a=ic(s,i[s],i[s+1],a);else for(s=e-n;s>=t;s-=n)a=ic(s,i[s],i[s+1],a);return a&&qr(a,a.next)&&(Us(a),a=a.next),a}function Si(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(qr(e,e.next)||ve(e.prev,e,e.next)===0)){if(Us(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fs(i,t,e,n,r,s,a){if(!i)return;!a&&s&&ap(i,n,r,s);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,s?jf(i,n,r,s):Jf(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Us(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Qf(Si(i),t,e),Fs(i,t,e,n,r,s,2)):a===2&&tp(i,t,e,n,r,s):Fs(Si(i),t,e,n,r,s,1);break}}}function Jf(i){const t=i.prev,e=i,n=i.next;if(ve(t,e,n)>=0)return!1;const r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,f=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&qi(r,o,s,l,a,c,g.x,g.y)&&ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function jf(i,t,e,n){const r=i.prev,s=i,a=i.next;if(ve(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=No(f,g,t,e,n),M=No(v,m,t,e,n);let y=i.prevZ,x=i.nextZ;for(;y&&y.z>=p&&x&&x.z<=M;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==r&&y!==a&&qi(o,h,l,u,c,d,y.x,y.y)&&ve(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==a&&qi(o,h,l,u,c,d,x.x,x.y)&&ve(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==r&&y!==a&&qi(o,h,l,u,c,d,y.x,y.y)&&ve(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==a&&qi(o,h,l,u,c,d,x.x,x.y)&&ve(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Qf(i,t,e){let n=i;do{const r=n.prev,s=n.next.next;!qr(r,s)&&qh(r,n,n.next,s)&&zs(r,s)&&zs(s,r)&&(t.push(r.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Us(n),Us(n.next),n=i=s),n=n.next}while(n!==i);return Si(n)}function tp(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&cp(a,o)){let l=Yh(a,o);a=Si(a,a.next),l=Si(l,l.next),Fs(a,t,e,n,r,s,0),Fs(l,t,e,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function ep(i,t,e,n){const r=[];let s,a,o,l,c;for(s=0,a=t.length;s<a;s++)o=t[s]*n,l=s<a-1?t[s+1]*n:i.length,c=Xh(i,o,l,n,!1),c===c.next&&(c.steiner=!0),r.push(lp(c));for(r.sort(np),s=0;s<r.length;s++)e=ip(r[s],e);return e}function np(i,t){return i.x-t.x}function ip(i,t){const e=sp(i,t);if(!e)return t;const n=Yh(e,i);return Si(n,n.next),Si(e,e.next)}function sp(i,t){let e=t,n=-1/0,r;const s=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>n&&(n=d,r=e.x<e.next.x?e:e.next,d===s))return r}e=e.next}while(e!==t);if(!r)return null;const o=r,l=r.x,c=r.y;let h=1/0,u;e=r;do s>=e.x&&e.x>=l&&s!==e.x&&qi(a<c?s:n,a,l,c,a<c?n:s,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(s-e.x),zs(e,i)&&(u<h||u===h&&(e.x>r.x||e.x===r.x&&rp(r,e)))&&(r=e,h=u)),e=e.next;while(e!==o);return r}function rp(i,t){return ve(i.prev,i,t.prev)<0&&ve(t.next,i,i.next)<0}function ap(i,t,e,n){let r=i;do r.z===0&&(r.z=No(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,op(r)}function op(i){let t,e,n,r,s,a,o,l,c=1;do{for(e=i,i=null,s=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(r=e,e=e.nextZ,o--):(r=n,n=n.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;e=n}s.nextZ=null,c*=2}while(a>1);return i}function No(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function lp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function qi(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function cp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!hp(i,t)&&(zs(i,t)&&zs(t,i)&&up(i,t)&&(ve(i.prev,i,t.prev)||ve(i,t.prev,t))||qr(i,t)&&ve(i.prev,i,i.next)>0&&ve(t.prev,t,t.next)>0)}function ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function qr(i,t){return i.x===t.x&&i.y===t.y}function qh(i,t,e,n){const r=mr(ve(i,t,e)),s=mr(ve(i,t,n)),a=mr(ve(e,n,i)),o=mr(ve(e,n,t));return!!(r!==s&&a!==o||r===0&&pr(i,e,t)||s===0&&pr(i,n,t)||a===0&&pr(e,i,n)||o===0&&pr(e,t,n))}function pr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function mr(i){return i>0?1:i<0?-1:0}function hp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&qh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function zs(i,t){return ve(i.prev,i,i.next)<0?ve(i,t,i.next)>=0&&ve(i,i.prev,t)>=0:ve(i,t,i.prev)<0||ve(i,i.next,t)<0}function up(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Yh(i,t){const e=new Bo(i.i,i.x,i.y),n=new Bo(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function ic(i,t,e,n){const r=new Bo(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Us(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bo(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function dp(i,t,e,n){let r=0;for(let s=t,a=e-n;s<e;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}class Ls{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return Ls.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];sc(t),rc(n,t);let a=t.length;e.forEach(sc);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,rc(n,e[l]);const o=Kf.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function sc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function rc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ji extends Ye{constructor(t=new rs([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new pe(r,3)),this.setAttribute("uv",new pe(s,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:fp;let y,x=!1,L,T,w,D;p&&(y=p.getSpacedPoints(h),x=!0,d=!1,L=p.computeFrenetFrames(h,!1),T=new k,w=new k,D=new k),d||(m=0,f=0,g=0,v=0);const S=o.extractPoints(c);let _=S.shape;const R=S.holes;if(!Ls.isClockWise(_)){_=_.reverse();for(let X=0,G=R.length;X<G;X++){const P=R[X];Ls.isClockWise(P)&&(R[X]=P.reverse())}}const I=Ls.triangulateShape(_,R),A=_;for(let X=0,G=R.length;X<G;X++){const P=R[X];_=_.concat(P)}function N(X,G,P){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(G,P)}const z=_.length,W=I.length;function U(X,G,P){let bt,tt,ht;const ot=X.x-G.x,It=X.y-G.y,pt=P.x-X.x,C=P.y-X.y,b=ot*ot+It*It,V=ot*C-It*pt;if(Math.abs(V)>Number.EPSILON){const j=Math.sqrt(b),st=Math.sqrt(pt*pt+C*C),Q=G.x-It/j,Lt=G.y+ot/j,gt=P.x-C/st,Et=P.y+pt/st,Zt=((gt-Q)*C-(Et-Lt)*pt)/(ot*C-It*pt);bt=Q+ot*Zt-X.x,tt=Lt+It*Zt-X.y;const ct=bt*bt+tt*tt;if(ct<=2)return new nt(bt,tt);ht=Math.sqrt(ct/2)}else{let j=!1;ot>Number.EPSILON?pt>Number.EPSILON&&(j=!0):ot<-Number.EPSILON?pt<-Number.EPSILON&&(j=!0):Math.sign(It)===Math.sign(C)&&(j=!0),j?(bt=-It,tt=ot,ht=Math.sqrt(b)):(bt=ot,tt=It,ht=Math.sqrt(b/2))}return new nt(bt/ht,tt/ht)}const K=[];for(let X=0,G=A.length,P=G-1,bt=X+1;X<G;X++,P++,bt++)P===G&&(P=0),bt===G&&(bt=0),K[X]=U(A[X],A[P],A[bt]);const Z=[];let at,ut=K.concat();for(let X=0,G=R.length;X<G;X++){const P=R[X];at=[];for(let bt=0,tt=P.length,ht=tt-1,ot=bt+1;bt<tt;bt++,ht++,ot++)ht===tt&&(ht=0),ot===tt&&(ot=0),at[bt]=U(P[bt],P[ht],P[ot]);Z.push(at),ut=ut.concat(at)}for(let X=0;X<m;X++){const G=X/m,P=f*Math.cos(G*Math.PI/2),bt=g*Math.sin(G*Math.PI/2)+v;for(let tt=0,ht=A.length;tt<ht;tt++){const ot=N(A[tt],K[tt],bt);it(ot.x,ot.y,-P)}for(let tt=0,ht=R.length;tt<ht;tt++){const ot=R[tt];at=Z[tt];for(let It=0,pt=ot.length;It<pt;It++){const C=N(ot[It],at[It],bt);it(C.x,C.y,-P)}}}const Mt=g+v;for(let X=0;X<z;X++){const G=d?N(_[X],ut[X],Mt):_[X];x?(w.copy(L.normals[0]).multiplyScalar(G.x),T.copy(L.binormals[0]).multiplyScalar(G.y),D.copy(y[0]).add(w).add(T),it(D.x,D.y,D.z)):it(G.x,G.y,0)}for(let X=1;X<=h;X++)for(let G=0;G<z;G++){const P=d?N(_[G],ut[G],Mt):_[G];x?(w.copy(L.normals[X]).multiplyScalar(P.x),T.copy(L.binormals[X]).multiplyScalar(P.y),D.copy(y[X]).add(w).add(T),it(D.x,D.y,D.z)):it(P.x,P.y,u/h*X)}for(let X=m-1;X>=0;X--){const G=X/m,P=f*Math.cos(G*Math.PI/2),bt=g*Math.sin(G*Math.PI/2)+v;for(let tt=0,ht=A.length;tt<ht;tt++){const ot=N(A[tt],K[tt],bt);it(ot.x,ot.y,u+P)}for(let tt=0,ht=R.length;tt<ht;tt++){const ot=R[tt];at=Z[tt];for(let It=0,pt=ot.length;It<pt;It++){const C=N(ot[It],at[It],bt);x?it(C.x,C.y+y[h-1].y,y[h-1].x+P):it(C.x,C.y,u+P)}}}q(),et();function q(){const X=r.length/3;if(d){let G=0,P=z*G;for(let bt=0;bt<W;bt++){const tt=I[bt];dt(tt[2]+P,tt[1]+P,tt[0]+P)}G=h+m*2,P=z*G;for(let bt=0;bt<W;bt++){const tt=I[bt];dt(tt[0]+P,tt[1]+P,tt[2]+P)}}else{for(let G=0;G<W;G++){const P=I[G];dt(P[2],P[1],P[0])}for(let G=0;G<W;G++){const P=I[G];dt(P[0]+z*h,P[1]+z*h,P[2]+z*h)}}n.addGroup(X,r.length/3-X,0)}function et(){const X=r.length/3;let G=0;ft(A,G),G+=A.length;for(let P=0,bt=R.length;P<bt;P++){const tt=R[P];ft(tt,G),G+=tt.length}n.addGroup(X,r.length/3-X,1)}function ft(X,G){let P=X.length;for(;--P>=0;){const bt=P;let tt=P-1;tt<0&&(tt=X.length-1);for(let ht=0,ot=h+m*2;ht<ot;ht++){const It=z*ht,pt=z*(ht+1),C=G+bt+It,b=G+tt+It,V=G+tt+pt,j=G+bt+pt;Dt(C,b,V,j)}}}function it(X,G,P){l.push(X),l.push(G),l.push(P)}function dt(X,G,P){Tt(X),Tt(G),Tt(P);const bt=r.length/3,tt=M.generateTopUV(n,r,bt-3,bt-2,bt-1);Ht(tt[0]),Ht(tt[1]),Ht(tt[2])}function Dt(X,G,P,bt){Tt(X),Tt(G),Tt(bt),Tt(G),Tt(P),Tt(bt);const tt=r.length/3,ht=M.generateSideWallUV(n,r,tt-6,tt-3,tt-2,tt-1);Ht(ht[0]),Ht(ht[1]),Ht(ht[3]),Ht(ht[1]),Ht(ht[2]),Ht(ht[3])}function Tt(X){r.push(l[X*3+0]),r.push(l[X*3+1]),r.push(l[X*3+2])}function Ht(X){s.push(X.x),s.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return pp(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,a=t.shapes.length;s<a;s++){const o=e[t.shapes[s]];n.push(o)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Uo[r.type]().fromJSON(r)),new Ji(n,t.options)}}const fp={generateTopUV:function(i,t,e,n,r){const s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[r*3],h=t[r*3+1];return[new nt(s,a),new nt(o,l),new nt(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[r*3],f=t[r*3+1],g=t[r*3+2],v=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new nt(a,1-l),new nt(c,1-u),new nt(d,1-g),new nt(v,1-p)]:[new nt(o,1-l),new nt(h,1-u),new nt(f,1-g),new nt(m,1-p)]}};function pp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Gn extends Ye{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const M=p*d-a;for(let y=0;y<c;y++){const x=y*u-s;g.push(x,-M,0),v.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const y=M+c*p,x=M+c*(p+1),L=M+1+c*(p+1),T=M+1+c*p;f.push(y,x,T),f.push(x,L,T)}this.setIndex(f),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(v,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Br extends Ye{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new k,d=new k,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const M=[],y=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let L=0;L<=e;L++){const T=L/e;u.x=-t*Math.cos(r+T*s)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(r+T*s)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(T+x,1-y),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const y=h[p][M+1],x=h[p][M],L=h[p+1][M],T=h[p+1][M+1];(p!==0||a>0)&&f.push(y,x,T),(p!==n-1||l<Math.PI)&&f.push(x,L,T)}this.setIndex(f),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(v,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Br(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Un extends Ye{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const a=[],o=[],l=[],c=[],h=new k,u=new k,d=new k;for(let f=0;f<=n;f++)for(let g=0;g<=r;g++){const v=g/r*s,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/r),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=r;g++){const v=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,p=(r+1)*(f-1)+g,M=(r+1)*f+g;a.push(v,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(l,3)),this.setAttribute("uv",new pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ln extends Ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $h extends ln{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Te extends Ti{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Pt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class mp extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gp extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class al extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class vp extends al{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Aa=new de,ac=new k,oc=new k;class Zh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new il,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ac.setFromMatrixPosition(t.matrixWorld),e.position.copy(ac),oc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(oc),e.updateMatrixWorld(),Aa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Aa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Aa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const lc=new de,ys=new k,Ca=new k;class xp extends Zh{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new te(2,1,1,1),new te(0,1,1,1),new te(3,1,1,1),new te(1,1,1,1),new te(3,0,1,1),new te(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ys.setFromMatrixPosition(t.matrixWorld),n.position.copy(ys),Ca.copy(n.position),Ca.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ca),n.updateMatrixWorld(),r.makeTranslation(-ys.x,-ys.y,-ys.z),lc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lc)}}class Kh extends al{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new xp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ol extends zh{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class _p extends Zh{constructor(){super(new ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cc extends al{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new _p}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class yp extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function hc(i,t,e,n){const r=Mp(n);switch(e){case Mh:return i*t;case bh:return i*t;case Th:return i*t*2;case Eh:return i*t/r.components*r.byteLength;case Ko:return i*t/r.components*r.byteLength;case wh:return i*t*2/r.components*r.byteLength;case Jo:return i*t*2/r.components*r.byteLength;case Sh:return i*t*3/r.components*r.byteLength;case Xe:return i*t*4/r.components*r.byteLength;case jo:return i*t*4/r.components*r.byteLength;case Er:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ar:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case co:case uo:return Math.max(i,16)*Math.max(t,8)/4;case lo:case ho:return Math.max(i,8)*Math.max(t,8)/2;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case So:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case To:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Co:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rr:case Po:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ah:case Do:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Io:case ko:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mp(i){switch(i){case sn:case xh:return{byteLength:1,components:1};case Is:case _h:case Ns:return{byteLength:2,components:1};case $o:case Zo:return{byteLength:2,components:4};case Mi:case Yo:case Bn:return{byteLength:4,components:1};case yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qo);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Jh(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Sp(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tp=`#ifdef USE_ALPHAHASH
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
#endif`,Ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rp=`#ifdef USE_AOMAP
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
#endif`,Pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lp=`#ifdef USE_BATCHING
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
#endif`,Dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ip=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zp=`#ifdef USE_IRIDESCENCE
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
#endif`,Up=`#ifdef USE_BUMPMAP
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qp=`#define PI 3.141592653589793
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
} // validated`,Yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$p=`vec3 transformedNormal = objectNormal;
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
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",t0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h0=`#ifdef USE_GRADIENTMAP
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
}`,u0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p0=`uniform bool receiveShadow;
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
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y0=`PhysicalMaterial material;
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
#endif`,M0=`struct PhysicalMaterial {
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
}`,S0=`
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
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
#endif`,T0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D0=`#if defined( USE_POINTS_UV )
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
#endif`,I0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,U0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`#ifdef USE_MORPHTARGETS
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
#endif`,B0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,X0=`#ifdef USE_NORMALMAP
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
#endif`,q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,om=`float getShadowMask() {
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
}`,lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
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
}`,Rm=`#if DEPTH_PACKING == 3200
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
}`,Pm=`#define DISTANCE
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
}`,Lm=`#define DISTANCE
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Im=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`uniform float scale;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,Um=`uniform vec3 diffuse;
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
}`,Nm=`#define LAMBERT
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
}`,Bm=`#define LAMBERT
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
}`,Om=`#define MATCAP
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
}`,Gm=`#define MATCAP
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
}`,Hm=`#define NORMAL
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
}`,Vm=`#define NORMAL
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define PHONG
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
}`,qm=`#define STANDARD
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
}`,Ym=`#define STANDARD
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
}`,$m=`#define TOON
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
}`,Zm=`#define TOON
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
}`,Km=`uniform float size;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,Qm=`uniform vec3 color;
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
}`,tg=`uniform float rotation;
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
}`,eg=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:bp,alphahash_pars_fragment:Tp,alphamap_fragment:Ep,alphamap_pars_fragment:wp,alphatest_fragment:Ap,alphatest_pars_fragment:Cp,aomap_fragment:Rp,aomap_pars_fragment:Pp,batching_pars_vertex:Lp,batching_vertex:Dp,begin_vertex:Ip,beginnormal_vertex:kp,bsdfs:Fp,iridescence_fragment:zp,bumpmap_pars_fragment:Up,clipping_planes_fragment:Np,clipping_planes_pars_fragment:Bp,clipping_planes_pars_vertex:Op,clipping_planes_vertex:Gp,color_fragment:Hp,color_pars_fragment:Vp,color_pars_vertex:Wp,color_vertex:Xp,common:qp,cube_uv_reflection_fragment:Yp,defaultnormal_vertex:$p,displacementmap_pars_vertex:Zp,displacementmap_vertex:Kp,emissivemap_fragment:Jp,emissivemap_pars_fragment:jp,colorspace_fragment:Qp,colorspace_pars_fragment:t0,envmap_fragment:e0,envmap_common_pars_fragment:n0,envmap_pars_fragment:i0,envmap_pars_vertex:s0,envmap_physical_pars_fragment:m0,envmap_vertex:r0,fog_vertex:a0,fog_pars_vertex:o0,fog_fragment:l0,fog_pars_fragment:c0,gradientmap_pars_fragment:h0,lightmap_pars_fragment:u0,lights_lambert_fragment:d0,lights_lambert_pars_fragment:f0,lights_pars_begin:p0,lights_toon_fragment:g0,lights_toon_pars_fragment:v0,lights_phong_fragment:x0,lights_phong_pars_fragment:_0,lights_physical_fragment:y0,lights_physical_pars_fragment:M0,lights_fragment_begin:S0,lights_fragment_maps:b0,lights_fragment_end:T0,logdepthbuf_fragment:E0,logdepthbuf_pars_fragment:w0,logdepthbuf_pars_vertex:A0,logdepthbuf_vertex:C0,map_fragment:R0,map_pars_fragment:P0,map_particle_fragment:L0,map_particle_pars_fragment:D0,metalnessmap_fragment:I0,metalnessmap_pars_fragment:k0,morphinstance_vertex:F0,morphcolor_vertex:z0,morphnormal_vertex:U0,morphtarget_pars_vertex:N0,morphtarget_vertex:B0,normal_fragment_begin:O0,normal_fragment_maps:G0,normal_pars_fragment:H0,normal_pars_vertex:V0,normal_vertex:W0,normalmap_pars_fragment:X0,clearcoat_normal_fragment_begin:q0,clearcoat_normal_fragment_maps:Y0,clearcoat_pars_fragment:$0,iridescence_pars_fragment:Z0,opaque_fragment:K0,packing:J0,premultiplied_alpha_fragment:j0,project_vertex:Q0,dithering_fragment:tm,dithering_pars_fragment:em,roughnessmap_fragment:nm,roughnessmap_pars_fragment:im,shadowmap_pars_fragment:sm,shadowmap_pars_vertex:rm,shadowmap_vertex:am,shadowmask_pars_fragment:om,skinbase_vertex:lm,skinning_pars_vertex:cm,skinning_vertex:hm,skinnormal_vertex:um,specularmap_fragment:dm,specularmap_pars_fragment:fm,tonemapping_fragment:pm,tonemapping_pars_fragment:mm,transmission_fragment:gm,transmission_pars_fragment:vm,uv_pars_fragment:xm,uv_pars_vertex:_m,uv_vertex:ym,worldpos_vertex:Mm,background_vert:Sm,background_frag:bm,backgroundCube_vert:Tm,backgroundCube_frag:Em,cube_vert:wm,cube_frag:Am,depth_vert:Cm,depth_frag:Rm,distanceRGBA_vert:Pm,distanceRGBA_frag:Lm,equirect_vert:Dm,equirect_frag:Im,linedashed_vert:km,linedashed_frag:Fm,meshbasic_vert:zm,meshbasic_frag:Um,meshlambert_vert:Nm,meshlambert_frag:Bm,meshmatcap_vert:Om,meshmatcap_frag:Gm,meshnormal_vert:Hm,meshnormal_frag:Vm,meshphong_vert:Wm,meshphong_frag:Xm,meshphysical_vert:qm,meshphysical_frag:Ym,meshtoon_vert:$m,meshtoon_frag:Zm,points_vert:Km,points_frag:Jm,shadow_vert:jm,shadow_frag:Qm,sprite_vert:tg,sprite_frag:eg},mt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Sn={basic:{uniforms:Ve([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ve([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ve([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ve([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ve([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ve([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ve([mt.points,mt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ve([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ve([mt.common,mt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ve([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ve([mt.sprite,mt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Ve([mt.common,mt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Ve([mt.lights,mt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Sn.physical={uniforms:Ve([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const gr={r:0,b:0,g:0},ci=new wn,ng=new de;function ig(i,t,e,n,r,s,a){const o=new Pt(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const L=g(y);L===null?p(o,l):L&&L.isColor&&(p(L,1),x=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,x){const L=g(x);L&&(L.isCubeTexture||L.mapping===Xr)?(h===void 0&&(h=new Gt(new Vn(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:ss(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,w,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),ci.copy(x.backgroundRotation),ci.x*=-1,ci.y*=-1,ci.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(ci)),h.material.toneMapped=Qt.getTransfer(L.colorSpace)!==oe,(u!==L||d!==L.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=L,d=L.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new Gt(new Gn(2,2),new yn({name:"BackgroundMaterial",uniforms:ss(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(L.colorSpace)!==oe,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||d!==L.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=L,d=L.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(gr,Fh(i)),n.buffers.color.setClear(gr.r,gr.g,gr.b,x,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:v,addToRenderList:m,dispose:M}}function sg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,a=!1;function o(_,R,F,I,A){let N=!1;const z=u(I,F,R);s!==z&&(s=z,c(s.object)),N=f(_,I,F,A),N&&g(_,I,F,A),A!==null&&t.update(A,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,x(_,R,F,I),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,R,F){const I=F.wireframe===!0;let A=n[_.id];A===void 0&&(A={},n[_.id]=A);let N=A[R.id];N===void 0&&(N={},A[R.id]=N);let z=N[I];return z===void 0&&(z=d(l()),N[I]=z),z}function d(_){const R=[],F=[],I=[];for(let A=0;A<e;A++)R[A]=0,F[A]=0,I[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:I,object:_,attributes:{},index:null}}function f(_,R,F,I){const A=s.attributes,N=R.attributes;let z=0;const W=F.getAttributes();for(const U in W)if(W[U].location>=0){const Z=A[U];let at=N[U];if(at===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(at=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(at=_.instanceColor)),Z===void 0||Z.attribute!==at||at&&Z.data!==at.data)return!0;z++}return s.attributesNum!==z||s.index!==I}function g(_,R,F,I){const A={},N=R.attributes;let z=0;const W=F.getAttributes();for(const U in W)if(W[U].location>=0){let Z=N[U];Z===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor));const at={};at.attribute=Z,Z&&Z.data&&(at.data=Z.data),A[U]=at,z++}s.attributes=A,s.attributesNum=z,s.index=I}function v(){const _=s.newAttributes;for(let R=0,F=_.length;R<F;R++)_[R]=0}function m(_){p(_,0)}function p(_,R){const F=s.newAttributes,I=s.enabledAttributes,A=s.attributeDivisors;F[_]=1,I[_]===0&&(i.enableVertexAttribArray(_),I[_]=1),A[_]!==R&&(i.vertexAttribDivisor(_,R),A[_]=R)}function M(){const _=s.newAttributes,R=s.enabledAttributes;for(let F=0,I=R.length;F<I;F++)R[F]!==_[F]&&(i.disableVertexAttribArray(F),R[F]=0)}function y(_,R,F,I,A,N,z){z===!0?i.vertexAttribIPointer(_,R,F,A,N):i.vertexAttribPointer(_,R,F,I,A,N)}function x(_,R,F,I){v();const A=I.attributes,N=F.getAttributes(),z=R.defaultAttributeValues;for(const W in N){const U=N[W];if(U.location>=0){let K=A[W];if(K===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(K=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(K=_.instanceColor)),K!==void 0){const Z=K.normalized,at=K.itemSize,ut=t.get(K);if(ut===void 0)continue;const Mt=ut.buffer,q=ut.type,et=ut.bytesPerElement,ft=q===i.INT||q===i.UNSIGNED_INT||K.gpuType===Yo;if(K.isInterleavedBufferAttribute){const it=K.data,dt=it.stride,Dt=K.offset;if(it.isInstancedInterleavedBuffer){for(let Tt=0;Tt<U.locationSize;Tt++)p(U.location+Tt,it.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Tt=0;Tt<U.locationSize;Tt++)m(U.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let Tt=0;Tt<U.locationSize;Tt++)y(U.location+Tt,at/U.locationSize,q,Z,dt*et,(Dt+at/U.locationSize*Tt)*et,ft)}else{if(K.isInstancedBufferAttribute){for(let it=0;it<U.locationSize;it++)p(U.location+it,K.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let it=0;it<U.locationSize;it++)m(U.location+it);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let it=0;it<U.locationSize;it++)y(U.location+it,at/U.locationSize,q,Z,at*et,at/U.locationSize*it*et,ft)}}else if(z!==void 0){const Z=z[W];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(U.location,Z);break;case 3:i.vertexAttrib3fv(U.location,Z);break;case 4:i.vertexAttrib4fv(U.location,Z);break;default:i.vertexAttrib1fv(U.location,Z)}}}}M()}function L(){D();for(const _ in n){const R=n[_];for(const F in R){const I=R[F];for(const A in I)h(I[A].object),delete I[A];delete R[F]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;const R=n[_.id];for(const F in R){const I=R[F];for(const A in I)h(I[A].object),delete I[A];delete R[F]}delete n[_.id]}function w(_){for(const R in n){const F=n[R];if(F[_.id]===void 0)continue;const I=F[_.id];for(const A in I)h(I[A].object),delete I[A];delete F[_.id]}}function D(){S(),a=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:S,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function rg(i,t,e){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ag(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(w){return!(w!==Xe&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const D=w===Ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==sn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Bn&&!D)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:L,maxSamples:T}}function og(i){const t=this;let e=null,n=0,r=!1,s=!1;const a=new pi,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||r;return r=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{const M=s?0:n,y=M*4;let x=p.clippingState||null;l.value=x,x=h(g,d,y,f);for(let L=0;L!==y;++L)x[L]=e[L];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==v;++y,x+=4)a.copy(u[y]).applyMatrix4(M,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function lg(i){let t=new WeakMap;function e(a,o){return o===ro?a.mapping=Qi:o===ao&&(a.mapping=ts),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ro||o===ao)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Lf(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",r),e(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Yi=4,uc=[.125,.215,.35,.446,.526,.582],xi=20,Ra=new ol,dc=new Pt;let Pa=null,La=0,Da=0,Ia=!1;const mi=(1+Math.sqrt(5))/2,Vi=1/mi,fc=[new k(-mi,Vi,0),new k(mi,Vi,0),new k(-Vi,0,mi),new k(Vi,0,mi),new k(0,mi,-Vi),new k(0,mi,Vi),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],cg=new k;class Oo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:a=256,position:o=cg}=s;Pa=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pa,La,Da),this._renderer.xr.enabled=Ia,t.scissorTest=!1,vr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pa=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ae,minFilter:Ae,generateMipmaps:!1,type:Ns,format:Xe,colorSpace:is,depthBuffer:!1},r=pc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hg(s)),this._blurMaterial=ug(s,t,e)}return r}_compileMaterial(t){const e=new Gt(this._lodPlanes[0],t);this._renderer.compile(e,Ra)}_sceneToCubeUV(t,e,n,r,s){const l=new tn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(dc),u.toneMapping=Tn,u.autoClear=!1;const g=new Qn({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),v=new Gt(new Vn,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(dc),m=!0);for(let M=0;M<6;M++){const y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[M],s.y,s.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[M]));const x=this._cubeSize;vr(r,y*x,M>2?x:0,x,x),u.setRenderTarget(r),m&&u.render(v,l),u.render(t,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===Qi||t.mapping===ts;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=gc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mc());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Gt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;vr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ra)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=fc[(r-s-1)%fc.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Gt(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*xi-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):xi;m>xi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xi}`);const p=[];let M=0;for(let w=0;w<xi;++w){const D=w/v,S=Math.exp(-D*D/2);p.push(S),w===0?M+=S:w<m&&(M+=2*S)}for(let w=0;w<p.length;w++)p[w]=p[w]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const x=this._sizeLods[r],L=3*x*(r>y-Yi?r-y+Yi:0),T=4*(this._cubeSize-x);vr(e,L,T,3*x,2*x),l.setRenderTarget(e),l.render(u,Ra)}}function hg(i){const t=[],e=[],n=[];let r=i;const s=i-Yi+1+uc.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let l=1/o;a>i-Yi?l=uc[a-i+Yi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),y=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let T=0;T<f;T++){const w=T%3*2/3-1,D=T>2?0:-1,S=[w,D,0,w+2/3,D,0,w+2/3,D+1,0,w,D,0,w+2/3,D+1,0,w,D+1,0];M.set(S,v*g*T),y.set(d,m*g*T);const _=[T,T,T,T,T,T];x.set(_,p*g*T)}const L=new Ye;L.setAttribute("position",new qe(M,v)),L.setAttribute("uv",new qe(y,m)),L.setAttribute("faceIndex",new qe(x,p)),t.push(L),r>Yi&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function pc(i,t,e){const n=new ni(i,t,e);return n.texture.mapping=Xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vr(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function ug(i,t,e){const n=new Float32Array(xi),r=new k(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ll(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function mc(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ll(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function gc(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function ll(){return`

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
	`}function dg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ro||l===ao,h=l===Qi||l===ts;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Oo(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&r(f)?(e===null&&(e=new Oo(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function fg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&fi("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function pg(i,t,e,n){const r={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let y=0,x=M.length;y<x;y+=3){const L=M[y+0],T=M[y+1],w=M[y+2];d.push(L,T,T,w,w,L)}}else if(g!==void 0){const M=g.array;v=g.version;for(let y=0,x=M.length/3-1;y<x;y+=3){const L=y+0,T=y+1,w=y+2;d.push(L,T,T,w,w,L)}}else return;const m=new(Rh(d)?kh:Ih)(d,1);m.version=v;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function mg(i,t,e){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,s,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];e.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function gg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function vg(i,t,e){const n=new WeakMap,r=new te;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let _=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",_)};var f=_;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let L=o.attributes.position.count*x,T=1;L>t.maxTextureSize&&(T=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const w=new Float32Array(L*T*4*u),D=new Ph(w,L,T,u);D.type=Bn,D.needsUpdate=!0;const S=x*4;for(let R=0;R<u;R++){const F=p[R],I=M[R],A=y[R],N=L*T*4*R;for(let z=0;z<F.count;z++){const W=z*S;g===!0&&(r.fromBufferAttribute(F,z),w[N+W+0]=r.x,w[N+W+1]=r.y,w[N+W+2]=r.z,w[N+W+3]=0),v===!0&&(r.fromBufferAttribute(I,z),w[N+W+4]=r.x,w[N+W+5]=r.y,w[N+W+6]=r.z,w[N+W+7]=0),m===!0&&(r.fromBufferAttribute(A,z),w[N+W+8]=r.x,w[N+W+9]=r.y,w[N+W+10]=r.z,w[N+W+11]=A.itemSize===4?r.w:1)}}d={count:u,texture:D,size:new nt(L,T)},n.set(o,d),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function xg(i,t,e,n){let r=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const jh=new Oe,vc=new Oh(1,1),Qh=new Ph,tu=new ff,eu=new Uh,xc=[],_c=[],yc=new Float32Array(16),Mc=new Float32Array(9),Sc=new Float32Array(4);function os(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=xc[r];if(s===void 0&&(s=new Float32Array(r),xc[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yr(i,t){let e=_c[t];e===void 0&&(e=new Int32Array(t),_c[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _g(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function Sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function bg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Sc.set(n),i.uniformMatrix2fv(this.addr,!1,Sc),Re(e,n)}}function Tg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Mc.set(n),i.uniformMatrix3fv(this.addr,!1,Mc),Re(e,n)}}function Eg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;yc.set(n),i.uniformMatrix4fv(this.addr,!1,yc),Re(e,n)}}function wg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function Cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function Rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function Pg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function Dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function Ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function kg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(vc.compareFunction=Ch,s=vc):s=jh,e.setTexture2D(t||s,r)}function Fg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||tu,r)}function zg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||eu,r)}function Ug(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Qh,r)}function Ng(i){switch(i){case 5126:return _g;case 35664:return yg;case 35665:return Mg;case 35666:return Sg;case 35674:return bg;case 35675:return Tg;case 35676:return Eg;case 5124:case 35670:return wg;case 35667:case 35671:return Ag;case 35668:case 35672:return Cg;case 35669:case 35673:return Rg;case 5125:return Pg;case 36294:return Lg;case 36295:return Dg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return Ug}}function Bg(i,t){i.uniform1fv(this.addr,t)}function Og(i,t){const e=os(t,this.size,2);i.uniform2fv(this.addr,e)}function Gg(i,t){const e=os(t,this.size,3);i.uniform3fv(this.addr,e)}function Hg(i,t){const e=os(t,this.size,4);i.uniform4fv(this.addr,e)}function Vg(i,t){const e=os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wg(i,t){const e=os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xg(i,t){const e=os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qg(i,t){i.uniform1iv(this.addr,t)}function Yg(i,t){i.uniform2iv(this.addr,t)}function $g(i,t){i.uniform3iv(this.addr,t)}function Zg(i,t){i.uniform4iv(this.addr,t)}function Kg(i,t){i.uniform1uiv(this.addr,t)}function Jg(i,t){i.uniform2uiv(this.addr,t)}function jg(i,t){i.uniform3uiv(this.addr,t)}function Qg(i,t){i.uniform4uiv(this.addr,t)}function tv(i,t,e){const n=this.cache,r=t.length,s=Yr(e,r);Ce(n,s)||(i.uniform1iv(this.addr,s),Re(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||jh,s[a])}function ev(i,t,e){const n=this.cache,r=t.length,s=Yr(e,r);Ce(n,s)||(i.uniform1iv(this.addr,s),Re(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||tu,s[a])}function nv(i,t,e){const n=this.cache,r=t.length,s=Yr(e,r);Ce(n,s)||(i.uniform1iv(this.addr,s),Re(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||eu,s[a])}function iv(i,t,e){const n=this.cache,r=t.length,s=Yr(e,r);Ce(n,s)||(i.uniform1iv(this.addr,s),Re(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Qh,s[a])}function sv(i){switch(i){case 5126:return Bg;case 35664:return Og;case 35665:return Gg;case 35666:return Hg;case 35674:return Vg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return $g;case 35669:case 35673:return Zg;case 5125:return Kg;case 36294:return Jg;case 36295:return jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}class rv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ng(e.type)}}class av{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sv(e.type)}}class ov{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],n)}}}const ka=/(\w+)(\])?(\[|\.)?/g;function bc(i,t){i.seq.push(t),i.map[t.id]=t}function lv(i,t,e){const n=i.name,r=n.length;for(ka.lastIndex=0;;){const s=ka.exec(n),a=ka.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){bc(e,c===void 0?new rv(o,i,t):new av(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new ov(o),bc(e,u)),e=u}}}class Pr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);lv(s,a,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&n.push(a)}return n}}function Tc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const cv=37297;let hv=0;function uv(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Ec=new Wt;function dv(i){Qt._getMatrix(Ec,Qt.workingColorSpace,i);const t=`mat3( ${Ec.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case Ir:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+uv(i.getShaderSource(t),a)}else return r}function fv(i,t){const e=dv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function pv(i,t){let e;switch(t){case Td:e="Linear";break;case Ed:e="Reinhard";break;case wd:e="Cineon";break;case so:e="ACESFilmic";break;case Cd:e="AgX";break;case Rd:e="Neutral";break;case Ad:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const xr=new k;function mv(){Qt.getLuminanceCoefficients(xr);const i=xr.x.toFixed(4),t=xr.y.toFixed(4),e=xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function vv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ts(i){return i!==""}function Ac(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const _v=/^[ \t]*#include +<([\w\d./]+)>/gm;function Go(i){return i.replace(_v,Mv)}const yv=new Map;function Mv(i,t){let e=qt[t];if(e===void 0){const n=yv.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Go(e)}const Sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rc(i){return i.replace(Sv,bv)}function bv(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Pc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Tv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ph?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===mh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===kn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ev(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qi:case ts:t="ENVMAP_TYPE_CUBE";break;case Xr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ts:t="ENVMAP_MODE_REFRACTION";break}return t}function Av(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gh:t="ENVMAP_BLENDING_MULTIPLY";break;case Sd:t="ENVMAP_BLENDING_MIX";break;case bd:t="ENVMAP_BLENDING_ADD";break}return t}function Cv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Rv(i,t,e,n){const r=i.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Tv(e),c=Ev(e),h=wv(e),u=Av(e),d=Cv(e),f=gv(e),g=vv(s),v=r.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ts).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ts).join(`
`),p.length>0&&(p+=`
`)):(m=[Pc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),p=[Pc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Tn?"#define TONE_MAPPING":"",e.toneMapping!==Tn?qt.tonemapping_pars_fragment:"",e.toneMapping!==Tn?pv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,fv("linearToOutputTexel",e.outputColorSpace),mv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ts).join(`
`)),a=Go(a),a=Ac(a,e),a=Cc(a,e),o=Go(o),o=Ac(o,e),o=Cc(o,e),a=Rc(a),o=Rc(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+m+a,x=M+p+o,L=Tc(r,r.VERTEX_SHADER,y),T=Tc(r,r.FRAGMENT_SHADER,x);r.attachShader(v,L),r.attachShader(v,T),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(R){if(i.debug.checkShaderErrors){const F=r.getProgramInfoLog(v).trim(),I=r.getShaderInfoLog(L).trim(),A=r.getShaderInfoLog(T).trim();let N=!0,z=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,L,T);else{const W=wc(r,L,"vertex"),U=wc(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+W+`
`+U)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(I===""||A==="")&&(z=!1);z&&(R.diagnostics={runnable:N,programLog:F,vertexShader:{log:I,prefix:m},fragmentShader:{log:A,prefix:p}})}r.deleteShader(L),r.deleteShader(T),D=new Pr(r,v),S=xv(r,v)}let D;this.getUniforms=function(){return D===void 0&&w(this),D};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,cv)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=T,this}let Pv=0;class Lv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Dv(t),e.set(t,n)),n}}class Dv{constructor(t){this.id=Pv++,this.code=t,this.usedTimes=0}}function Iv(i,t,e,n,r,s,a){const o=new Lh,l=new Lv,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,_,R,F,I){const A=F.fog,N=I.geometry,z=S.isMeshStandardMaterial?F.environment:null,W=(S.isMeshStandardMaterial?e:t).get(S.envMap||z),U=W&&W.mapping===Xr?W.image.height:null,K=g[S.type];S.precision!==null&&(f=r.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const Z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,at=Z!==void 0?Z.length:0;let ut=0;N.morphAttributes.position!==void 0&&(ut=1),N.morphAttributes.normal!==void 0&&(ut=2),N.morphAttributes.color!==void 0&&(ut=3);let Mt,q,et,ft;if(K){const se=Sn[K];Mt=se.vertexShader,q=se.fragmentShader}else Mt=S.vertexShader,q=S.fragmentShader,l.update(S),et=l.getVertexShaderID(S),ft=l.getFragmentShaderID(S);const it=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Dt=I.isInstancedMesh===!0,Tt=I.isBatchedMesh===!0,Ht=!!S.map,X=!!S.matcap,G=!!W,P=!!S.aoMap,bt=!!S.lightMap,tt=!!S.bumpMap,ht=!!S.normalMap,ot=!!S.displacementMap,It=!!S.emissiveMap,pt=!!S.metalnessMap,C=!!S.roughnessMap,b=S.anisotropy>0,V=S.clearcoat>0,j=S.dispersion>0,st=S.iridescence>0,Q=S.sheen>0,Lt=S.transmission>0,gt=b&&!!S.anisotropyMap,Et=V&&!!S.clearcoatMap,Zt=V&&!!S.clearcoatNormalMap,ct=V&&!!S.clearcoatRoughnessMap,At=st&&!!S.iridescenceMap,zt=st&&!!S.iridescenceThicknessMap,Nt=Q&&!!S.sheenColorMap,Ct=Q&&!!S.sheenRoughnessMap,Kt=!!S.specularMap,Xt=!!S.specularColorMap,ce=!!S.specularIntensityMap,B=Lt&&!!S.transmissionMap,vt=Lt&&!!S.thicknessMap,J=!!S.gradientMap,rt=!!S.alphaMap,St=S.alphaTest>0,_t=!!S.alphaHash,Vt=!!S.extensions;let _e=Tn;S.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(_e=i.toneMapping);const Ue={shaderID:K,shaderType:S.type,shaderName:S.name,vertexShader:Mt,fragmentShader:q,defines:S.defines,customVertexShaderID:et,customFragmentShaderID:ft,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Tt,batchingColor:Tt&&I._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&I.instanceColor!==null,instancingMorph:Dt&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:is,alphaToCoverage:!!S.alphaToCoverage,map:Ht,matcap:X,envMap:G,envMapMode:G&&W.mapping,envMapCubeUVHeight:U,aoMap:P,lightMap:bt,bumpMap:tt,normalMap:ht,displacementMap:d&&ot,emissiveMap:It,normalMapObjectSpace:ht&&S.normalMapType===Id,normalMapTangentSpace:ht&&S.normalMapType===Qo,metalnessMap:pt,roughnessMap:C,anisotropy:b,anisotropyMap:gt,clearcoat:V,clearcoatMap:Et,clearcoatNormalMap:Zt,clearcoatRoughnessMap:ct,dispersion:j,iridescence:st,iridescenceMap:At,iridescenceThicknessMap:zt,sheen:Q,sheenColorMap:Nt,sheenRoughnessMap:Ct,specularMap:Kt,specularColorMap:Xt,specularIntensityMap:ce,transmission:Lt,transmissionMap:B,thicknessMap:vt,gradientMap:J,opaque:S.transparent===!1&&S.blending===$i&&S.alphaToCoverage===!1,alphaMap:rt,alphaTest:St,alphaHash:_t,combine:S.combine,mapUv:Ht&&v(S.map.channel),aoMapUv:P&&v(S.aoMap.channel),lightMapUv:bt&&v(S.lightMap.channel),bumpMapUv:tt&&v(S.bumpMap.channel),normalMapUv:ht&&v(S.normalMap.channel),displacementMapUv:ot&&v(S.displacementMap.channel),emissiveMapUv:It&&v(S.emissiveMap.channel),metalnessMapUv:pt&&v(S.metalnessMap.channel),roughnessMapUv:C&&v(S.roughnessMap.channel),anisotropyMapUv:gt&&v(S.anisotropyMap.channel),clearcoatMapUv:Et&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&v(S.sheenRoughnessMap.channel),specularMapUv:Kt&&v(S.specularMap.channel),specularColorMapUv:Xt&&v(S.specularColorMap.channel),specularIntensityMapUv:ce&&v(S.specularIntensityMap.channel),transmissionMapUv:B&&v(S.transmissionMap.channel),thicknessMapUv:vt&&v(S.thicknessMap.channel),alphaMapUv:rt&&v(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ht||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Ht||rt),fog:!!A,useFog:S.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:dt,skinning:I.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:ut,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:Ht&&S.map.isVideoTexture===!0&&Qt.getTransfer(S.map.colorSpace)===oe,decodeVideoTextureEmissive:It&&S.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(S.emissiveMap.colorSpace)===oe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===bn,flipSided:S.side===ze,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Vt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&S.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function p(S){const _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)_.push(R),_.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(M(_,S),y(_,S),_.push(i.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function M(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function y(S,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){const _=g[S.type];let R;if(_){const F=Sn[_];R=Af.clone(F.uniforms)}else R=S.uniforms;return R}function L(S,_){let R;for(let F=0,I=h.length;F<I;F++){const A=h[F];if(A.cacheKey===_){R=A,++R.usedTimes;break}}return R===void 0&&(R=new Rv(i,_,S,s),h.push(R)),R}function T(S){if(--S.usedTimes===0){const _=h.indexOf(S);h[_]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:L,releaseProgram:T,releaseShaderCache:w,programs:h,dispose:D}}function kv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function Fv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Lc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Dc(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(u,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):e.push(p)}function l(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Fv),n.length>1&&n.sort(d||Lc),r.length>1&&r.sort(d||Lc)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function zv(){let i=new WeakMap;function t(n,r){const s=i.get(n);let a;return s===void 0?(a=new Dc,i.set(n,[a])):r>=s.length?(a=new Dc,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Uv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Pt};break;case"SpotLight":e={position:new k,direction:new k,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Nv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Bv=0;function Ov(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gv(i){const t=new Uv,e=Nv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);const r=new k,s=new de,a=new de;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,y=0,x=0,L=0,T=0,w=0;c.sort(Ov);for(let S=0,_=c.length;S<_;S++){const R=c[S],F=R.color,I=R.intensity,A=R.distance,N=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=F.r*I,u+=F.g*I,d+=F.b*I;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],I);w++}else if(R.isDirectionalLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const W=R.shadow,U=e.get(R);U.shadowIntensity=W.intensity,U.shadowBias=W.bias,U.shadowNormalBias=W.normalBias,U.shadowRadius=W.radius,U.shadowMapSize=W.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=R.shadow.matrix,M++}n.directional[f]=z,f++}else if(R.isSpotLight){const z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(F).multiplyScalar(I),z.distance=A,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[v]=z;const W=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,W.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[v]=W.matrix,R.castShadow){const U=e.get(R);U.shadowIntensity=W.intensity,U.shadowBias=W.bias,U.shadowNormalBias=W.normalBias,U.shadowRadius=W.radius,U.shadowMapSize=W.mapSize,n.spotShadow[v]=U,n.spotShadowMap[v]=N,x++}v++}else if(R.isRectAreaLight){const z=t.get(R);z.color.copy(F).multiplyScalar(I),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=z,m++}else if(R.isPointLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){const W=R.shadow,U=e.get(R);U.shadowIntensity=W.intensity,U.shadowBias=W.bias,U.shadowNormalBias=W.normalBias,U.shadowRadius=W.radius,U.shadowMapSize=W.mapSize,U.shadowCameraNear=W.camera.near,U.shadowCameraFar=W.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=z,g++}else if(R.isHemisphereLight){const z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(I),z.groundColor.copy(R.groundColor).multiplyScalar(I),n.hemi[p]=z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==M||D.numPointShadows!==y||D.numSpotShadows!==x||D.numSpotMaps!==L||D.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+L-T,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,D.directionalLength=f,D.pointLength=g,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=M,D.numPointShadows=y,D.numSpotShadows=x,D.numSpotMaps=L,D.numLightProbes=w,n.version=Bv++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const y=c[p];if(y.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),u++}else if(y.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(y.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Ic(i){const t=new Gv(i),e=[],n=[];function r(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Hv(i){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new Ic(i),t.set(r,[o])):s>=a.length?(o=new Ic(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Vv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wv=`uniform sampler2D shadow_pass;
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
}`;function Xv(i,t,e){let n=new il;const r=new nt,s=new nt,a=new te,o=new mp({depthPacking:Dd}),l=new gp,c={},h=e.maxTextureSize,u={[Wn]:ze,[ze]:Wn,[bn]:bn},d=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:Vv,fragmentShader:Wv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ye;g.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Gt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ph;let p=this.type;this.render=function(T,w,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const S=i.getRenderTarget(),_=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ei),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const I=p!==kn&&this.type===kn,A=p===kn&&this.type!==kn;for(let N=0,z=T.length;N<z;N++){const W=T[N],U=W.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const K=U.getFrameExtents();if(r.multiply(K),s.copy(U.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/K.x),r.x=s.x*K.x,U.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/K.y),r.y=s.y*K.y,U.mapSize.y=s.y)),U.map===null||I===!0||A===!0){const at=this.type!==kn?{minFilter:ee,magFilter:ee}:{};U.map!==null&&U.map.dispose(),U.map=new ni(r.x,r.y,at),U.map.texture.name=W.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();const Z=U.getViewportCount();for(let at=0;at<Z;at++){const ut=U.getViewport(at);a.set(s.x*ut.x,s.y*ut.y,s.x*ut.z,s.y*ut.w),F.viewport(a),U.updateMatrices(W,at),n=U.getFrustum(),x(w,D,U.camera,W,this.type)}U.isPointLightShadow!==!0&&this.type===kn&&M(U,D),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,_,R)};function M(T,w){const D=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ni(r.x,r.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(w,null,D,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(w,null,D,f,v,null)}function y(T,w,D,S){let _=null;const R=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)_=R;else if(_=D.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const F=_.uuid,I=w.uuid;let A=c[F];A===void 0&&(A={},c[F]=A);let N=A[I];N===void 0&&(N=_.clone(),A[I]=N,w.addEventListener("dispose",L)),_=N}if(_.visible=w.visible,_.wireframe=w.wireframe,S===kn?_.side=w.shadowSide!==null?w.shadowSide:w.side:_.side=w.shadowSide!==null?w.shadowSide:u[w.side],_.alphaMap=w.alphaMap,_.alphaTest=w.alphaTest,_.map=w.map,_.clipShadows=w.clipShadows,_.clippingPlanes=w.clippingPlanes,_.clipIntersection=w.clipIntersection,_.displacementMap=w.displacementMap,_.displacementScale=w.displacementScale,_.displacementBias=w.displacementBias,_.wireframeLinewidth=w.wireframeLinewidth,_.linewidth=w.linewidth,D.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const F=i.properties.get(_);F.light=D}return _}function x(T,w,D,S,_){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===kn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);const I=t.update(T),A=T.material;if(Array.isArray(A)){const N=I.groups;for(let z=0,W=N.length;z<W;z++){const U=N[z],K=A[U.materialIndex];if(K&&K.visible){const Z=y(T,K,S,_);T.onBeforeShadow(i,T,w,D,I,Z,U),i.renderBufferDirect(D,null,I,Z,T,U),T.onAfterShadow(i,T,w,D,I,Z,U)}}}else if(A.visible){const N=y(T,A,S,_);T.onBeforeShadow(i,T,w,D,I,N,null),i.renderBufferDirect(D,null,I,N,T,null),T.onAfterShadow(i,T,w,D,I,N,null)}}const F=T.children;for(let I=0,A=F.length;I<A;I++)x(F[I],w,D,S,_)}function L(T){T.target.removeEventListener("dispose",L);for(const D in c){const S=c[D],_=T.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}const qv={[Ja]:ja,[Qa]:no,[to]:io,[ji]:eo,[ja]:Ja,[no]:Qa,[io]:to,[eo]:ji};function Yv(i,t){function e(){let B=!1;const vt=new te;let J=null;const rt=new te(0,0,0,0);return{setMask:function(St){J!==St&&!B&&(i.colorMask(St,St,St,St),J=St)},setLocked:function(St){B=St},setClear:function(St,_t,Vt,_e,Ue){Ue===!0&&(St*=_e,_t*=_e,Vt*=_e),vt.set(St,_t,Vt,_e),rt.equals(vt)===!1&&(i.clearColor(St,_t,Vt,_e),rt.copy(vt))},reset:function(){B=!1,J=null,rt.set(-1,0,0,0)}}}function n(){let B=!1,vt=!1,J=null,rt=null,St=null;return{setReversed:function(_t){if(vt!==_t){const Vt=t.get("EXT_clip_control");vt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);const _e=St;St=null,this.setClear(_e)}vt=_t},getReversed:function(){return vt},setTest:function(_t){_t?it(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(_t){J!==_t&&!B&&(i.depthMask(_t),J=_t)},setFunc:function(_t){if(vt&&(_t=qv[_t]),rt!==_t){switch(_t){case Ja:i.depthFunc(i.NEVER);break;case ja:i.depthFunc(i.ALWAYS);break;case Qa:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case to:i.depthFunc(i.EQUAL);break;case eo:i.depthFunc(i.GEQUAL);break;case no:i.depthFunc(i.GREATER);break;case io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=_t}},setLocked:function(_t){B=_t},setClear:function(_t){St!==_t&&(vt&&(_t=1-_t),i.clearDepth(_t),St=_t)},reset:function(){B=!1,J=null,rt=null,St=null,vt=!1}}}function r(){let B=!1,vt=null,J=null,rt=null,St=null,_t=null,Vt=null,_e=null,Ue=null;return{setTest:function(se){B||(se?it(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(se){vt!==se&&!B&&(i.stencilMask(se),vt=se)},setFunc:function(se,un,Cn){(J!==se||rt!==un||St!==Cn)&&(i.stencilFunc(se,un,Cn),J=se,rt=un,St=Cn)},setOp:function(se,un,Cn){(_t!==se||Vt!==un||_e!==Cn)&&(i.stencilOp(se,un,Cn),_t=se,Vt=un,_e=Cn)},setLocked:function(se){B=se},setClear:function(se){Ue!==se&&(i.clearStencil(se),Ue=se)},reset:function(){B=!1,vt=null,J=null,rt=null,St=null,_t=null,Vt=null,_e=null,Ue=null}}}const s=new e,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,y=null,x=null,L=null,T=null,w=new Pt(0,0,0),D=0,S=!1,_=null,R=null,F=null,I=null,A=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,W=0;const U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(U)[1]),z=W>=1):U.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),z=W>=2);let K=null,Z={};const at=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),Mt=new te().fromArray(at),q=new te().fromArray(ut);function et(B,vt,J,rt){const St=new Uint8Array(4),_t=i.createTexture();i.bindTexture(B,_t),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<J;Vt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(vt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return _t}const ft={};ft[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(ji),tt(!1),ht(Ll),it(i.CULL_FACE),P(ei);function it(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function dt(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Dt(B,vt){return u[B]!==vt?(i.bindFramebuffer(B,vt),u[B]=vt,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=vt),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function Tt(B,vt){let J=f,rt=!1;if(B){J=d.get(vt),J===void 0&&(J=[],d.set(vt,J));const St=B.textures;if(J.length!==St.length||J[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Vt=St.length;_t<Vt;_t++)J[_t]=i.COLOR_ATTACHMENT0+_t;J.length=St.length,rt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,rt=!0);rt&&i.drawBuffers(J)}function Ht(B){return g!==B?(i.useProgram(B),g=B,!0):!1}const X={[vi]:i.FUNC_ADD,[rd]:i.FUNC_SUBTRACT,[ad]:i.FUNC_REVERSE_SUBTRACT};X[od]=i.MIN,X[ld]=i.MAX;const G={[cd]:i.ZERO,[hd]:i.ONE,[ud]:i.SRC_COLOR,[Za]:i.SRC_ALPHA,[vd]:i.SRC_ALPHA_SATURATE,[md]:i.DST_COLOR,[fd]:i.DST_ALPHA,[dd]:i.ONE_MINUS_SRC_COLOR,[Ka]:i.ONE_MINUS_SRC_ALPHA,[gd]:i.ONE_MINUS_DST_COLOR,[pd]:i.ONE_MINUS_DST_ALPHA,[xd]:i.CONSTANT_COLOR,[_d]:i.ONE_MINUS_CONSTANT_COLOR,[yd]:i.CONSTANT_ALPHA,[Md]:i.ONE_MINUS_CONSTANT_ALPHA};function P(B,vt,J,rt,St,_t,Vt,_e,Ue,se){if(B===ei){v===!0&&(dt(i.BLEND),v=!1);return}if(v===!1&&(it(i.BLEND),v=!0),B!==sd){if(B!==m||se!==S){if((p!==vi||x!==vi)&&(i.blendEquation(i.FUNC_ADD),p=vi,x=vi),se)switch(B){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dr:i.blendFunc(i.ONE,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Il:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Il:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,y=null,L=null,T=null,w.set(0,0,0),D=0,m=B,S=se}return}St=St||vt,_t=_t||J,Vt=Vt||rt,(vt!==p||St!==x)&&(i.blendEquationSeparate(X[vt],X[St]),p=vt,x=St),(J!==M||rt!==y||_t!==L||Vt!==T)&&(i.blendFuncSeparate(G[J],G[rt],G[_t],G[Vt]),M=J,y=rt,L=_t,T=Vt),(_e.equals(w)===!1||Ue!==D)&&(i.blendColor(_e.r,_e.g,_e.b,Ue),w.copy(_e),D=Ue),m=B,S=!1}function bt(B,vt){B.side===bn?dt(i.CULL_FACE):it(i.CULL_FACE);let J=B.side===ze;vt&&(J=!J),tt(J),B.blending===$i&&B.transparent===!1?P(ei):P(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),s.setMask(B.colorWrite);const rt=B.stencilWrite;o.setTest(rt),rt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),It(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(B){_!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),_=B)}function ht(B){B!==nd?(it(i.CULL_FACE),B!==R&&(B===Ll?i.cullFace(i.BACK):B===id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),R=B}function ot(B){B!==F&&(z&&i.lineWidth(B),F=B)}function It(B,vt,J){B?(it(i.POLYGON_OFFSET_FILL),(I!==vt||A!==J)&&(i.polygonOffset(vt,J),I=vt,A=J)):dt(i.POLYGON_OFFSET_FILL)}function pt(B){B?it(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function C(B){B===void 0&&(B=i.TEXTURE0+N-1),K!==B&&(i.activeTexture(B),K=B)}function b(B,vt,J){J===void 0&&(K===null?J=i.TEXTURE0+N-1:J=K);let rt=Z[J];rt===void 0&&(rt={type:void 0,texture:void 0},Z[J]=rt),(rt.type!==B||rt.texture!==vt)&&(K!==J&&(i.activeTexture(J),K=J),i.bindTexture(B,vt||ft[B]),rt.type=B,rt.texture=vt)}function V(){const B=Z[K];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function j(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Lt(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function gt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Zt(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ct(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function At(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function zt(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Nt(B){Mt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Mt.copy(B))}function Ct(B){q.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),q.copy(B))}function Kt(B,vt){let J=c.get(vt);J===void 0&&(J=new WeakMap,c.set(vt,J));let rt=J.get(B);rt===void 0&&(rt=i.getUniformBlockIndex(vt,B.name),J.set(B,rt))}function Xt(B,vt){const rt=c.get(vt).get(B);l.get(vt)!==rt&&(i.uniformBlockBinding(vt,rt,B.__bindingPointIndex),l.set(vt,rt))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,Z={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,y=null,x=null,L=null,T=null,w=new Pt(0,0,0),D=0,S=!1,_=null,R=null,F=null,I=null,A=null,Mt.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:it,disable:dt,bindFramebuffer:Dt,drawBuffers:Tt,useProgram:Ht,setBlending:P,setMaterial:bt,setFlipSided:tt,setCullFace:ht,setLineWidth:ot,setPolygonOffset:It,setScissorTest:pt,activeTexture:C,bindTexture:b,unbindTexture:V,compressedTexImage2D:j,compressedTexImage3D:st,texImage2D:At,texImage3D:zt,updateUBOMapping:Kt,uniformBlockBinding:Xt,texStorage2D:Zt,texStorage3D:ct,texSubImage2D:Q,texSubImage3D:Lt,compressedTexSubImage2D:gt,compressedTexSubImage3D:Et,scissor:Nt,viewport:Ct,reset:ce}}function $v(i,t,e,n,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return f?new OffscreenCanvas(C,b):Fr("canvas")}function v(C,b,V){let j=1;const st=pt(C);if((st.width>V||st.height>V)&&(j=V/Math.max(st.width,st.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Q=Math.floor(j*st.width),Lt=Math.floor(j*st.height);u===void 0&&(u=g(Q,Lt));const gt=b?g(Q,Lt):u;return gt.width=Q,gt.height=Lt,gt.getContext("2d").drawImage(C,0,0,Q,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+Q+"x"+Lt+")."),gt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,b,V,j,st=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Q=b;if(b===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),b===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),b===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),b===i.RGBA){const Lt=st?Ir:Qt.getTransfer(j);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=Lt===oe?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(C,b){let V;return C?b===null||b===Mi||b===es?V=i.DEPTH24_STENCIL8:b===Bn?V=i.DEPTH32F_STENCIL8:b===Is&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Mi||b===es?V=i.DEPTH_COMPONENT24:b===Bn?V=i.DEPTH_COMPONENT32F:b===Is&&(V=i.DEPTH_COMPONENT16),V}function L(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==ee&&C.minFilter!==Ae?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function T(C){const b=C.target;b.removeEventListener("dispose",T),D(b),b.isVideoTexture&&h.delete(b)}function w(C){const b=C.target;b.removeEventListener("dispose",w),_(b)}function D(C){const b=n.get(C);if(b.__webglInit===void 0)return;const V=C.source,j=d.get(V);if(j){const st=j[b.__cacheKey];st.usedTimes--,st.usedTimes===0&&S(C),Object.keys(j).length===0&&d.delete(V)}n.remove(C)}function S(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const V=C.source,j=d.get(V);delete j[b.__cacheKey],a.memory.textures--}function _(C){const b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let st=0;st<b.__webglFramebuffer[j].length;st++)i.deleteFramebuffer(b.__webglFramebuffer[j][st]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=C.textures;for(let j=0,st=V.length;j<st;j++){const Q=n.get(V[j]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(V[j])}n.remove(C)}let R=0;function F(){R=0}function I(){const C=R;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),R+=1,C}function A(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function N(C,b){const V=n.get(C);if(C.isVideoTexture&&ot(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){const j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,C,b);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function z(C,b){const V=n.get(C);if(C.version>0&&V.__version!==C.version){q(V,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function W(C,b){const V=n.get(C);if(C.version>0&&V.__version!==C.version){q(V,C,b);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function U(C,b){const V=n.get(C);if(C.version>0&&V.__version!==C.version){et(V,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}const K={[Fe]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[oo]:i.MIRRORED_REPEAT},Z={[ee]:i.NEAREST,[Pd]:i.NEAREST_MIPMAP_NEAREST,[qs]:i.NEAREST_MIPMAP_LINEAR,[Ae]:i.LINEAR,[ea]:i.LINEAR_MIPMAP_NEAREST,[xn]:i.LINEAR_MIPMAP_LINEAR},at={[kd]:i.NEVER,[Od]:i.ALWAYS,[Fd]:i.LESS,[Ch]:i.LEQUAL,[zd]:i.EQUAL,[Bd]:i.GEQUAL,[Ud]:i.GREATER,[Nd]:i.NOTEQUAL};function ut(C,b){if(b.type===Bn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ae||b.magFilter===ea||b.magFilter===qs||b.magFilter===xn||b.minFilter===Ae||b.minFilter===ea||b.minFilter===qs||b.minFilter===xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,K[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,K[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,K[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Z[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Z[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,at[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ee||b.minFilter!==qs&&b.minFilter!==xn||b.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Mt(C,b){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",T));const j=b.source;let st=d.get(j);st===void 0&&(st={},d.set(j,st));const Q=A(b);if(Q!==C.__cacheKey){st[Q]===void 0&&(st[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),st[Q].usedTimes++;const Lt=st[C.__cacheKey];Lt!==void 0&&(st[C.__cacheKey].usedTimes--,Lt.usedTimes===0&&S(b)),C.__cacheKey=Q,C.__webglTexture=st[Q].texture}return V}function q(C,b,V){let j=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=i.TEXTURE_3D);const st=Mt(C,b),Q=b.source;e.bindTexture(j,C.__webglTexture,i.TEXTURE0+V);const Lt=n.get(Q);if(Q.version!==Lt.__version||st===!0){e.activeTexture(i.TEXTURE0+V);const gt=Qt.getPrimaries(Qt.workingColorSpace),Et=b.colorSpace===cn?null:Qt.getPrimaries(b.colorSpace),Zt=b.colorSpace===cn||gt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let ct=v(b.image,!1,r.maxTextureSize);ct=It(b,ct);const At=s.convert(b.format,b.colorSpace),zt=s.convert(b.type);let Nt=y(b.internalFormat,At,zt,b.colorSpace,b.isVideoTexture);ut(j,b);let Ct;const Kt=b.mipmaps,Xt=b.isVideoTexture!==!0,ce=Lt.__version===void 0||st===!0,B=Q.dataReady,vt=L(b,ct);if(b.isDepthTexture)Nt=x(b.format===ns,b.type),ce&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,Nt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Nt,ct.width,ct.height,0,At,zt,null));else if(b.isDataTexture)if(Kt.length>0){Xt&&ce&&e.texStorage2D(i.TEXTURE_2D,vt,Nt,Kt[0].width,Kt[0].height);for(let J=0,rt=Kt.length;J<rt;J++)Ct=Kt[J],Xt?B&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Ct.width,Ct.height,At,zt,Ct.data):e.texImage2D(i.TEXTURE_2D,J,Nt,Ct.width,Ct.height,0,At,zt,Ct.data);b.generateMipmaps=!1}else Xt?(ce&&e.texStorage2D(i.TEXTURE_2D,vt,Nt,ct.width,ct.height),B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,At,zt,ct.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,ct.width,ct.height,0,At,zt,ct.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Xt&&ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Nt,Kt[0].width,Kt[0].height,ct.depth);for(let J=0,rt=Kt.length;J<rt;J++)if(Ct=Kt[J],b.format!==Xe)if(At!==null)if(Xt){if(B)if(b.layerUpdates.size>0){const St=hc(Ct.width,Ct.height,b.format,b.type);for(const _t of b.layerUpdates){const Vt=Ct.data.subarray(_t*St/Ct.data.BYTES_PER_ELEMENT,(_t+1)*St/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,_t,Ct.width,Ct.height,1,At,Vt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Ct.width,Ct.height,ct.depth,At,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Nt,Ct.width,Ct.height,ct.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?B&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Ct.width,Ct.height,ct.depth,At,zt,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,Nt,Ct.width,Ct.height,ct.depth,0,At,zt,Ct.data)}else{Xt&&ce&&e.texStorage2D(i.TEXTURE_2D,vt,Nt,Kt[0].width,Kt[0].height);for(let J=0,rt=Kt.length;J<rt;J++)Ct=Kt[J],b.format!==Xe?At!==null?Xt?B&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Ct.width,Ct.height,At,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,J,Nt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?B&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Ct.width,Ct.height,At,zt,Ct.data):e.texImage2D(i.TEXTURE_2D,J,Nt,Ct.width,Ct.height,0,At,zt,Ct.data)}else if(b.isDataArrayTexture)if(Xt){if(ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Nt,ct.width,ct.height,ct.depth),B)if(b.layerUpdates.size>0){const J=hc(ct.width,ct.height,b.format,b.type);for(const rt of b.layerUpdates){const St=ct.data.subarray(rt*J/ct.data.BYTES_PER_ELEMENT,(rt+1)*J/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,ct.width,ct.height,1,At,zt,St)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,At,zt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,ct.width,ct.height,ct.depth,0,At,zt,ct.data);else if(b.isData3DTexture)Xt?(ce&&e.texStorage3D(i.TEXTURE_3D,vt,Nt,ct.width,ct.height,ct.depth),B&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,At,zt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,ct.width,ct.height,ct.depth,0,At,zt,ct.data);else if(b.isFramebufferTexture){if(ce)if(Xt)e.texStorage2D(i.TEXTURE_2D,vt,Nt,ct.width,ct.height);else{let J=ct.width,rt=ct.height;for(let St=0;St<vt;St++)e.texImage2D(i.TEXTURE_2D,St,Nt,J,rt,0,At,zt,null),J>>=1,rt>>=1}}else if(Kt.length>0){if(Xt&&ce){const J=pt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,vt,Nt,J.width,J.height)}for(let J=0,rt=Kt.length;J<rt;J++)Ct=Kt[J],Xt?B&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,At,zt,Ct):e.texImage2D(i.TEXTURE_2D,J,Nt,At,zt,Ct);b.generateMipmaps=!1}else if(Xt){if(ce){const J=pt(ct);e.texStorage2D(i.TEXTURE_2D,vt,Nt,J.width,J.height)}B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,zt,ct)}else e.texImage2D(i.TEXTURE_2D,0,Nt,At,zt,ct);m(b)&&p(j),Lt.__version=Q.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function et(C,b,V){if(b.image.length!==6)return;const j=Mt(C,b),st=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);const Q=n.get(st);if(st.version!==Q.__version||j===!0){e.activeTexture(i.TEXTURE0+V);const Lt=Qt.getPrimaries(Qt.workingColorSpace),gt=b.colorSpace===cn?null:Qt.getPrimaries(b.colorSpace),Et=b.colorSpace===cn||Lt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const Zt=b.isCompressedTexture||b.image[0].isCompressedTexture,ct=b.image[0]&&b.image[0].isDataTexture,At=[];for(let rt=0;rt<6;rt++)!Zt&&!ct?At[rt]=v(b.image[rt],!0,r.maxCubemapSize):At[rt]=ct?b.image[rt].image:b.image[rt],At[rt]=It(b,At[rt]);const zt=At[0],Nt=s.convert(b.format,b.colorSpace),Ct=s.convert(b.type),Kt=y(b.internalFormat,Nt,Ct,b.colorSpace),Xt=b.isVideoTexture!==!0,ce=Q.__version===void 0||j===!0,B=st.dataReady;let vt=L(b,zt);ut(i.TEXTURE_CUBE_MAP,b);let J;if(Zt){Xt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Kt,zt.width,zt.height);for(let rt=0;rt<6;rt++){J=At[rt].mipmaps;for(let St=0;St<J.length;St++){const _t=J[St];b.format!==Xe?Nt!==null?Xt?B&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,0,0,_t.width,_t.height,Nt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,Kt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,0,0,_t.width,_t.height,Nt,Ct,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,Kt,_t.width,_t.height,0,Nt,Ct,_t.data)}}}else{if(J=b.mipmaps,Xt&&ce){J.length>0&&vt++;const rt=pt(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Kt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(ct){Xt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,At[rt].width,At[rt].height,Nt,Ct,At[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Kt,At[rt].width,At[rt].height,0,Nt,Ct,At[rt].data);for(let St=0;St<J.length;St++){const Vt=J[St].image[rt].image;Xt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,0,0,Vt.width,Vt.height,Nt,Ct,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,Kt,Vt.width,Vt.height,0,Nt,Ct,Vt.data)}}else{Xt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Nt,Ct,At[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Kt,Nt,Ct,At[rt]);for(let St=0;St<J.length;St++){const _t=J[St];Xt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,0,0,Nt,Ct,_t.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,Kt,Nt,Ct,_t.image[rt])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),Q.__version=st.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ft(C,b,V,j,st,Q){const Lt=s.convert(V.format,V.colorSpace),gt=s.convert(V.type),Et=y(V.internalFormat,Lt,gt,V.colorSpace),Zt=n.get(b),ct=n.get(V);if(ct.__renderTarget=b,!Zt.__hasExternalTextures){const At=Math.max(1,b.width>>Q),zt=Math.max(1,b.height>>Q);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,Q,Et,At,zt,b.depth,0,Lt,gt,null):e.texImage2D(st,Q,Et,At,zt,0,Lt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ht(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,st,ct.__webglTexture,0,tt(b)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,st,ct.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(C,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const j=b.depthTexture,st=j&&j.isDepthTexture?j.type:null,Q=x(b.stencilBuffer,st),Lt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=tt(b);ht(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,Q,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,C)}else{const j=b.textures;for(let st=0;st<j.length;st++){const Q=j[st],Lt=s.convert(Q.format,Q.colorSpace),gt=s.convert(Q.type),Et=y(Q.internalFormat,Lt,gt,Q.colorSpace),Zt=tt(b);V&&ht(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,Et,b.width,b.height):ht(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt,Et,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Et,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),N(b.depthTexture,0);const st=j.__webglTexture,Q=tt(b);if(b.depthTexture.format===Zi)ht(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(b.depthTexture.format===ns)ht(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Dt(C){const b=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const j=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){const st=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",st)};j.addEventListener("dispose",st),b.__depthDisposeCallback=st}b.__boundDepthTexture=j}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");dt(b.__webglFramebuffer,C)}else if(V){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=i.createRenderbuffer(),it(b.__webglDepthbuffer[j],C,!1);else{const st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),it(b.__webglDepthbuffer,C,!1);else{const j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(C,b,V){const j=n.get(C);b!==void 0&&ft(j.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Dt(C)}function Ht(C){const b=C.texture,V=n.get(C),j=n.get(b);C.addEventListener("dispose",w);const st=C.textures,Q=C.isWebGLCubeRenderTarget===!0,Lt=st.length>1;if(Lt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=b.version,a.memory.textures++),Q){V.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[gt]=[];for(let Et=0;Et<b.mipmaps.length;Et++)V.__webglFramebuffer[gt][Et]=i.createFramebuffer()}else V.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let gt=0;gt<b.mipmaps.length;gt++)V.__webglFramebuffer[gt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let gt=0,Et=st.length;gt<Et;gt++){const Zt=n.get(st[gt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ht(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let gt=0;gt<st.length;gt++){const Et=st[gt];V.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[gt]);const Zt=s.convert(Et.format,Et.colorSpace),ct=s.convert(Et.type),At=y(Et.internalFormat,Zt,ct,Et.colorSpace,C.isXRRenderTarget===!0),zt=tt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,At,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,V.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),it(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),ut(i.TEXTURE_CUBE_MAP,b);for(let gt=0;gt<6;gt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)ft(V.__webglFramebuffer[gt][Et],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Et);else ft(V.__webglFramebuffer[gt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let gt=0,Et=st.length;gt<Et;gt++){const Zt=st[gt],ct=n.get(Zt);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),ut(i.TEXTURE_2D,Zt),ft(V.__webglFramebuffer,C,Zt,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,0),m(Zt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(gt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,j.__webglTexture),ut(gt,b),b.mipmaps&&b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)ft(V.__webglFramebuffer[Et],C,b,i.COLOR_ATTACHMENT0,gt,Et);else ft(V.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,gt,0);m(b)&&p(gt),e.unbindTexture()}C.depthBuffer&&Dt(C)}function X(C){const b=C.textures;for(let V=0,j=b.length;V<j;V++){const st=b[V];if(m(st)){const Q=M(C),Lt=n.get(st).__webglTexture;e.bindTexture(Q,Lt),p(Q),e.unbindTexture()}}}const G=[],P=[];function bt(C){if(C.samples>0){if(ht(C)===!1){const b=C.textures,V=C.width,j=C.height;let st=i.COLOR_BUFFER_BIT;const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(C),gt=b.length>1;if(gt)for(let Et=0;Et<b.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Et=0;Et<b.length;Et++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Et]);const Zt=n.get(b[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Zt,0)}i.blitFramebuffer(0,0,V,j,0,0,V,j,st,i.NEAREST),l===!0&&(G.length=0,P.length=0,G.push(i.COLOR_ATTACHMENT0+Et),C.depthBuffer&&C.resolveDepthBuffer===!1&&(G.push(Q),P.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Et=0;Et<b.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Et]);const Zt=n.get(b[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function tt(C){return Math.min(r.maxSamples,C.samples)}function ht(C){const b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ot(C){const b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function It(C,b){const V=C.colorSpace,j=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==is&&V!==cn&&(Qt.getTransfer(V)===oe?(j!==Xe||st!==sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function pt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=F,this.setTexture2D=N,this.setTexture2DArray=z,this.setTexture3D=W,this.setTextureCube=U,this.rebindTextures=Tt,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=ht}function Zv(i,t){function e(n,r=cn){let s;const a=Qt.getTransfer(r);if(n===sn)return i.UNSIGNED_BYTE;if(n===$o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return i.BYTE;if(n===_h)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===Yo)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Ns)return i.HALF_FLOAT;if(n===Mh)return i.ALPHA;if(n===Sh)return i.RGB;if(n===Xe)return i.RGBA;if(n===bh)return i.LUMINANCE;if(n===Th)return i.LUMINANCE_ALPHA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===ns)return i.DEPTH_STENCIL;if(n===Eh)return i.RED;if(n===Ko)return i.RED_INTEGER;if(n===wh)return i.RG;if(n===Jo)return i.RG_INTEGER;if(n===jo)return i.RGBA_INTEGER;if(n===Er||n===wr||n===Ar||n===Cr)if(a===oe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Er)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ar)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Er)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ar)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lo||n===co||n===ho||n===uo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===lo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===co)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ho)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fo||n===po||n===mo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===fo||n===po)return a===oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===mo)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===go||n===vo||n===xo||n===_o||n===yo||n===Mo||n===So||n===bo||n===To||n===Eo||n===wo||n===Ao||n===Co||n===Ro)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===go)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vo)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xo)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_o)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yo)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mo)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===So)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bo)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===To)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eo)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wo)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ao)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Co)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ro)return a===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rr||n===Po||n===Lo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Rr)return a===oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Po)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ah||n===Do||n===Io||n===ko)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Rr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Do)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Io)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ko)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jv=`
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

}`;class jv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const r=new Oe,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new yn({vertexShader:Kv,fragmentShader:Jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qv extends as{constructor(t,e){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=new jv,m=e.getContextAttributes();let p=null,M=null;const y=[],x=[],L=new nt;let T=null;const w=new tn;w.viewport=new te;const D=new tn;D.viewport=new te;const S=[w,D],_=new yp;let R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let et=y[q];return et===void 0&&(et=new Ma,y[q]=et),et.getTargetRaySpace()},this.getControllerGrip=function(q){let et=y[q];return et===void 0&&(et=new Ma,y[q]=et),et.getGripSpace()},this.getHand=function(q){let et=y[q];return et===void 0&&(et=new Ma,y[q]=et),et.getHandSpace()};function I(q){const et=x.indexOf(q.inputSource);if(et===-1)return;const ft=y[et];ft!==void 0&&(ft.update(q.inputSource,q.frame,c||a),ft.dispatchEvent({type:q.type,data:q.inputSource}))}function A(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",A),r.removeEventListener("inputsourceschange",N);for(let q=0;q<y.length;q++){const et=x[q];et!==null&&(x[q]=null,y[q].disconnect(et))}R=null,F=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,r=null,M=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(p=t.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",A),r.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(L),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,it=null,dt=null;m.depth&&(dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=m.stencil?ns:Zi,it=m.stencil?es:Mi);const Dt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:s};u=new XRWebGLBinding(r,e),d=u.createProjectionLayer(Dt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new ni(d.textureWidth,d.textureHeight,{format:Xe,type:sn,depthTexture:new Oh(d.textureWidth,d.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ft={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,ft),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ni(f.framebufferWidth,f.framebufferHeight,{format:Xe,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Mt.setContext(r),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function N(q){for(let et=0;et<q.removed.length;et++){const ft=q.removed[et],it=x.indexOf(ft);it>=0&&(x[it]=null,y[it].disconnect(ft))}for(let et=0;et<q.added.length;et++){const ft=q.added[et];let it=x.indexOf(ft);if(it===-1){for(let Dt=0;Dt<y.length;Dt++)if(Dt>=x.length){x.push(ft),it=Dt;break}else if(x[Dt]===null){x[Dt]=ft,it=Dt;break}if(it===-1)break}const dt=y[it];dt&&dt.connect(ft)}}const z=new k,W=new k;function U(q,et,ft){z.setFromMatrixPosition(et.matrixWorld),W.setFromMatrixPosition(ft.matrixWorld);const it=z.distanceTo(W),dt=et.projectionMatrix.elements,Dt=ft.projectionMatrix.elements,Tt=dt[14]/(dt[10]-1),Ht=dt[14]/(dt[10]+1),X=(dt[9]+1)/dt[5],G=(dt[9]-1)/dt[5],P=(dt[8]-1)/dt[0],bt=(Dt[8]+1)/Dt[0],tt=Tt*P,ht=Tt*bt,ot=it/(-P+bt),It=ot*-P;if(et.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(It),q.translateZ(ot),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),dt[10]===-1)q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const pt=Tt+ot,C=Ht+ot,b=tt-It,V=ht+(it-It),j=X*Ht/C*pt,st=G*Ht/C*pt;q.projectionMatrix.makePerspective(b,V,j,st,pt,C),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function K(q,et){et===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(et.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let et=q.near,ft=q.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(ft=v.depthFar)),_.near=D.near=w.near=et,_.far=D.far=w.far=ft,(R!==_.near||F!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,F=_.far),w.layers.mask=q.layers.mask|2,D.layers.mask=q.layers.mask|4,_.layers.mask=w.layers.mask|D.layers.mask;const it=q.parent,dt=_.cameras;K(_,it);for(let Dt=0;Dt<dt.length;Dt++)K(dt[Dt],it);dt.length===2?U(_,w,D):_.projectionMatrix.copy(w.projectionMatrix),Z(q,_,it)};function Z(q,et,ft){ft===null?q.matrix.copy(et.matrixWorld):(q.matrix.copy(ft.matrixWorld),q.matrix.invert(),q.matrix.multiply(et.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ks*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let at=null;function ut(q,et){if(h=et.getViewerPose(c||a),g=et,h!==null){const ft=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let it=!1;ft.length!==_.cameras.length&&(_.cameras.length=0,it=!0);for(let Tt=0;Tt<ft.length;Tt++){const Ht=ft[Tt];let X=null;if(f!==null)X=f.getViewport(Ht);else{const P=u.getViewSubImage(d,Ht);X=P.viewport,Tt===0&&(t.setRenderTargetTextures(M,P.colorTexture,d.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(M))}let G=S[Tt];G===void 0&&(G=new tn,G.layers.enable(Tt),G.viewport=new te,S[Tt]=G),G.matrix.fromArray(Ht.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(Ht.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(X.x,X.y,X.width,X.height),Tt===0&&(_.matrix.copy(G.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),it===!0&&_.cameras.push(G)}const dt=r.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){const Tt=u.getDepthInformation(ft[0]);Tt&&Tt.isValid&&Tt.texture&&v.init(t,Tt,r.renderState)}}for(let ft=0;ft<y.length;ft++){const it=x[ft],dt=y[ft];it!==null&&dt!==void 0&&dt.update(it,et,c||a)}at&&at(q,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const Mt=new Jh;Mt.setAnimationLoop(ut),this.setAnimationLoop=function(q){at=q},this.dispose=function(){}}}const hi=new wn,tx=new de;function ex(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Fh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,M,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),y=M.envMap,x=M.envMapRotation;y&&(m.envMap.value=y,hi.copy(x),hi.x*=-1,hi.y*=-1,hi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),m.envMapRotation.value.setFromMatrix4(tx.makeRotationFromEuler(hi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function nx(i,t,e,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const x=y.program;n.uniformBlockBinding(M,x)}function c(M,y){let x=r[M.id];x===void 0&&(g(M),x=h(M),r[M.id]=x,M.addEventListener("dispose",m));const L=y.program;n.updateUBOMapping(M,L);const T=t.render.frame;s[M.id]!==T&&(d(M),s[M.id]=T)}function h(M){const y=u();M.__bindingPointIndex=y;const x=i.createBuffer(),L=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,L,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const y=r[M.id],x=M.uniforms,L=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,w=x.length;T<w;T++){const D=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,_=D.length;S<_;S++){const R=D[S];if(f(R,T,S,L)===!0){const F=R.__offset,I=Array.isArray(R.value)?R.value:[R.value];let A=0;for(let N=0;N<I.length;N++){const z=I[N],W=v(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,F+A,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,A),A+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,y,x,L){const T=M.value,w=y+"_"+x;if(L[w]===void 0)return typeof T=="number"||typeof T=="boolean"?L[w]=T:L[w]=T.clone(),!0;{const D=L[w];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return L[w]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function g(M){const y=M.uniforms;let x=0;const L=16;for(let w=0,D=y.length;w<D;w++){const S=Array.isArray(y[w])?y[w]:[y[w]];for(let _=0,R=S.length;_<R;_++){const F=S[_],I=Array.isArray(F.value)?F.value:[F.value];for(let A=0,N=I.length;A<N;A++){const z=I[A],W=v(z),U=x%L,K=U%W.boundary,Z=U+K;x+=K,Z!==0&&L-Z<W.storage&&(x+=L-Z),F.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=W.storage}}}const T=x%L;return T>0&&(x+=L-T),M.__size=x,M.__cache={},this}function v(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){const y=M.target;y.removeEventListener("dispose",m);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(const M in r)i.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}class ix{constructor(t={}){const{canvas:e=sf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=he,this.toneMapping=Tn,this.toneMappingExposure=1;const x=this;let L=!1,T=0,w=0,D=null,S=-1,_=null;const R=new te,F=new te;let I=null;const A=new Pt(0);let N=0,z=e.width,W=e.height,U=1,K=null,Z=null;const at=new te(0,0,z,W),ut=new te(0,0,z,W);let Mt=!1;const q=new il;let et=!1,ft=!1;this.transmissionResolutionScale=1;const it=new de,dt=new de,Dt=new k,Tt=new te,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let X=!1;function G(){return D===null?U:1}let P=n;function bt(E,O){return e.getContext(E,O)}try{const E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${qo}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",_t,!1),P===null){const O="webgl2";if(P=bt(O,E),P===null)throw bt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let tt,ht,ot,It,pt,C,b,V,j,st,Q,Lt,gt,Et,Zt,ct,At,zt,Nt,Ct,Kt,Xt,ce,B;function vt(){tt=new fg(P),tt.init(),Xt=new Zv(P,tt),ht=new ag(P,tt,t,Xt),ot=new Yv(P,tt),ht.reverseDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),It=new gg(P),pt=new kv,C=new $v(P,tt,ot,pt,ht,Xt,It),b=new lg(x),V=new dg(x),j=new Sp(P),ce=new sg(P,j),st=new pg(P,j,It,ce),Q=new xg(P,st,j,It),Nt=new vg(P,ht,C),ct=new og(pt),Lt=new Iv(x,b,V,tt,ht,ce,ct),gt=new ex(x,pt),Et=new zv,Zt=new Hv(tt),zt=new ig(x,b,V,ot,Q,f,l),At=new Xv(x,Q,ht),B=new nx(P,It,ht,ot),Ct=new rg(P,tt,It),Kt=new mg(P,tt,It),It.programs=Lt.programs,x.capabilities=ht,x.extensions=tt,x.properties=pt,x.renderLists=Et,x.shadowMap=At,x.state=ot,x.info=It}vt();const J=new Qv(x,P);this.xr=J,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=tt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=tt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(E){E!==void 0&&(U=E,this.setSize(z,W,!1))},this.getSize=function(E){return E.set(z,W)},this.setSize=function(E,O,Y=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=E,W=O,e.width=Math.floor(E*U),e.height=Math.floor(O*U),Y===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(z*U,W*U).floor()},this.setDrawingBufferSize=function(E,O,Y){z=E,W=O,U=Y,e.width=Math.floor(E*Y),e.height=Math.floor(O*Y),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(at)},this.setViewport=function(E,O,Y,$){E.isVector4?at.set(E.x,E.y,E.z,E.w):at.set(E,O,Y,$),ot.viewport(R.copy(at).multiplyScalar(U).round())},this.getScissor=function(E){return E.copy(ut)},this.setScissor=function(E,O,Y,$){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,O,Y,$),ot.scissor(F.copy(ut).multiplyScalar(U).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(E){ot.setScissorTest(Mt=E)},this.setOpaqueSort=function(E){K=E},this.setTransparentSort=function(E){Z=E},this.getClearColor=function(E){return E.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,Y=!0){let $=0;if(E){let H=!1;if(D!==null){const lt=D.texture.format;H=lt===jo||lt===Jo||lt===Ko}if(H){const lt=D.texture.type,xt=lt===sn||lt===Mi||lt===Is||lt===es||lt===$o||lt===Zo,wt=zt.getClearColor(),Rt=zt.getClearAlpha(),Bt=wt.r,Ot=wt.g,kt=wt.b;xt?(g[0]=Bt,g[1]=Ot,g[2]=kt,g[3]=Rt,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=Bt,v[1]=Ot,v[2]=kt,v[3]=Rt,P.clearBufferiv(P.COLOR,0,v))}else $|=P.COLOR_BUFFER_BIT}O&&($|=P.DEPTH_BUFFER_BIT),Y&&($|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),zt.dispose(),Et.dispose(),Zt.dispose(),pt.dispose(),b.dispose(),V.dispose(),Q.dispose(),ce.dispose(),B.dispose(),Lt.dispose(),J.dispose(),J.removeEventListener("sessionstart",fl),J.removeEventListener("sessionend",pl),ii.stop()};function rt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const E=It.autoReset,O=At.enabled,Y=At.autoUpdate,$=At.needsUpdate,H=At.type;vt(),It.autoReset=E,At.enabled=O,At.autoUpdate=Y,At.needsUpdate=$,At.type=H}function _t(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Vt(E){const O=E.target;O.removeEventListener("dispose",Vt),_e(O)}function _e(E){Ue(E),pt.remove(E)}function Ue(E){const O=pt.get(E).programs;O!==void 0&&(O.forEach(function(Y){Lt.releaseProgram(Y)}),E.isShaderMaterial&&Lt.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,Y,$,H,lt){O===null&&(O=Ht);const xt=H.isMesh&&H.matrixWorld.determinant()<0,wt=cu(E,O,Y,$,H);ot.setMaterial($,xt);let Rt=Y.index,Bt=1;if($.wireframe===!0){if(Rt=st.getWireframeAttribute(Y),Rt===void 0)return;Bt=2}const Ot=Y.drawRange,kt=Y.attributes.position;let Jt=Ot.start*Bt,ne=(Ot.start+Ot.count)*Bt;lt!==null&&(Jt=Math.max(Jt,lt.start*Bt),ne=Math.min(ne,(lt.start+lt.count)*Bt)),Rt!==null?(Jt=Math.max(Jt,0),ne=Math.min(ne,Rt.count)):kt!=null&&(Jt=Math.max(Jt,0),ne=Math.min(ne,kt.count));const Se=ne-Jt;if(Se<0||Se===1/0)return;ce.setup(H,$,wt,Y,Rt);let ye,jt=Ct;if(Rt!==null&&(ye=j.get(Rt),jt=Kt,jt.setIndex(ye)),H.isMesh)$.wireframe===!0?(ot.setLineWidth($.wireframeLinewidth*G()),jt.setMode(P.LINES)):jt.setMode(P.TRIANGLES);else if(H.isLine){let Ft=$.linewidth;Ft===void 0&&(Ft=1),ot.setLineWidth(Ft*G()),H.isLineSegments?jt.setMode(P.LINES):H.isLineLoop?jt.setMode(P.LINE_LOOP):jt.setMode(P.LINE_STRIP)}else H.isPoints?jt.setMode(P.POINTS):H.isSprite&&jt.setMode(P.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)fi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),jt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))jt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ft=H._multiDrawStarts,Ie=H._multiDrawCounts,ie=H._multiDrawCount,dn=Rt?j.get(Rt).bytesPerElement:1,Ei=pt.get($).currentProgram.getUniforms();for(let Ke=0;Ke<ie;Ke++)Ei.setValue(P,"_gl_DrawID",Ke),jt.render(Ft[Ke]/dn,Ie[Ke])}else if(H.isInstancedMesh)jt.renderInstances(Jt,Se,H.count);else if(Y.isInstancedBufferGeometry){const Ft=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ie=Math.min(Y.instanceCount,Ft);jt.renderInstances(Jt,Se,Ie)}else jt.render(Jt,Se)};function se(E,O,Y){E.transparent===!0&&E.side===bn&&E.forceSinglePass===!1?(E.side=ze,E.needsUpdate=!0,Hs(E,O,Y),E.side=Wn,E.needsUpdate=!0,Hs(E,O,Y),E.side=bn):Hs(E,O,Y)}this.compile=function(E,O,Y=null){Y===null&&(Y=E),p=Zt.get(Y),p.init(O),y.push(p),Y.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),E!==Y&&E.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const $=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const lt=H.material;if(lt)if(Array.isArray(lt))for(let xt=0;xt<lt.length;xt++){const wt=lt[xt];se(wt,Y,H),$.add(wt)}else se(lt,Y,H),$.add(lt)}),p=y.pop(),$},this.compileAsync=function(E,O,Y=null){const $=this.compile(E,O,Y);return new Promise(H=>{function lt(){if($.forEach(function(xt){pt.get(xt).currentProgram.isReady()&&$.delete(xt)}),$.size===0){H(E);return}setTimeout(lt,10)}tt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let un=null;function Cn(E){un&&un(E)}function fl(){ii.stop()}function pl(){ii.start()}const ii=new Jh;ii.setAnimationLoop(Cn),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(E){un=E,J.setAnimationLoop(E),E===null?ii.stop():ii.start()},J.addEventListener("sessionstart",fl),J.addEventListener("sessionend",pl),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(O),O=J.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,O,D),p=Zt.get(E,y.length),p.init(O),y.push(p),dt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),q.setFromProjectionMatrix(dt),ft=this.localClippingEnabled,et=ct.init(this.clippingPlanes,ft),m=Et.get(E,M.length),m.init(),M.push(m),J.enabled===!0&&J.isPresenting===!0){const lt=x.xr.getDepthSensingMesh();lt!==null&&Zr(lt,O,-1/0,x.sortObjects)}Zr(E,O,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(K,Z),X=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,X&&zt.addToRenderList(m,E),this.info.render.frame++,et===!0&&ct.beginShadows();const Y=p.state.shadowsArray;At.render(Y,E,O),et===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,H=m.transmissive;if(p.setupLights(),O.isArrayCamera){const lt=O.cameras;if(H.length>0)for(let xt=0,wt=lt.length;xt<wt;xt++){const Rt=lt[xt];gl($,H,E,Rt)}X&&zt.render(E);for(let xt=0,wt=lt.length;xt<wt;xt++){const Rt=lt[xt];ml(m,E,Rt,Rt.viewport)}}else H.length>0&&gl($,H,E,O),X&&zt.render(E),ml(m,E,O);D!==null&&w===0&&(C.updateMultisampleRenderTarget(D),C.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(x,E,O),ce.resetDefaultState(),S=-1,_=null,y.pop(),y.length>0?(p=y[y.length-1],et===!0&&ct.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Zr(E,O,Y,$){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||q.intersectsSprite(E)){$&&Tt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(dt);const xt=Q.update(E),wt=E.material;wt.visible&&m.push(E,xt,wt,Y,Tt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||q.intersectsObject(E))){const xt=Q.update(E),wt=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Tt.copy(E.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Tt.copy(xt.boundingSphere.center)),Tt.applyMatrix4(E.matrixWorld).applyMatrix4(dt)),Array.isArray(wt)){const Rt=xt.groups;for(let Bt=0,Ot=Rt.length;Bt<Ot;Bt++){const kt=Rt[Bt],Jt=wt[kt.materialIndex];Jt&&Jt.visible&&m.push(E,xt,Jt,Y,Tt.z,kt)}}else wt.visible&&m.push(E,xt,wt,Y,Tt.z,null)}}const lt=E.children;for(let xt=0,wt=lt.length;xt<wt;xt++)Zr(lt[xt],O,Y,$)}function ml(E,O,Y,$){const H=E.opaque,lt=E.transmissive,xt=E.transparent;p.setupLightsView(Y),et===!0&&ct.setGlobalState(x.clippingPlanes,Y),$&&ot.viewport(R.copy($)),H.length>0&&Gs(H,O,Y),lt.length>0&&Gs(lt,O,Y),xt.length>0&&Gs(xt,O,Y),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function gl(E,O,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new ni(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?Ns:sn,minFilter:xn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));const lt=p.state.transmissionRenderTarget[$.id],xt=$.viewport||R;lt.setSize(xt.z*x.transmissionResolutionScale,xt.w*x.transmissionResolutionScale);const wt=x.getRenderTarget();x.setRenderTarget(lt),x.getClearColor(A),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear(),X&&zt.render(Y);const Rt=x.toneMapping;x.toneMapping=Tn;const Bt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),et===!0&&ct.setGlobalState(x.clippingPlanes,$),Gs(E,Y,$),C.updateMultisampleRenderTarget(lt),C.updateRenderTargetMipmap(lt),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let kt=0,Jt=O.length;kt<Jt;kt++){const ne=O[kt],Se=ne.object,ye=ne.geometry,jt=ne.material,Ft=ne.group;if(jt.side===bn&&Se.layers.test($.layers)){const Ie=jt.side;jt.side=ze,jt.needsUpdate=!0,vl(Se,Y,$,ye,jt,Ft),jt.side=Ie,jt.needsUpdate=!0,Ot=!0}}Ot===!0&&(C.updateMultisampleRenderTarget(lt),C.updateRenderTargetMipmap(lt))}x.setRenderTarget(wt),x.setClearColor(A,N),Bt!==void 0&&($.viewport=Bt),x.toneMapping=Rt}function Gs(E,O,Y){const $=O.isScene===!0?O.overrideMaterial:null;for(let H=0,lt=E.length;H<lt;H++){const xt=E[H],wt=xt.object,Rt=xt.geometry,Bt=$===null?xt.material:$,Ot=xt.group;wt.layers.test(Y.layers)&&vl(wt,O,Y,Rt,Bt,Ot)}}function vl(E,O,Y,$,H,lt){E.onBeforeRender(x,O,Y,$,H,lt),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(x,O,Y,$,E,lt),H.transparent===!0&&H.side===bn&&H.forceSinglePass===!1?(H.side=ze,H.needsUpdate=!0,x.renderBufferDirect(Y,O,$,H,E,lt),H.side=Wn,H.needsUpdate=!0,x.renderBufferDirect(Y,O,$,H,E,lt),H.side=bn):x.renderBufferDirect(Y,O,$,H,E,lt),E.onAfterRender(x,O,Y,$,H,lt)}function Hs(E,O,Y){O.isScene!==!0&&(O=Ht);const $=pt.get(E),H=p.state.lights,lt=p.state.shadowsArray,xt=H.state.version,wt=Lt.getParameters(E,H.state,lt,O,Y),Rt=Lt.getProgramCacheKey(wt);let Bt=$.programs;$.environment=E.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(E.isMeshStandardMaterial?V:b).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Bt===void 0&&(E.addEventListener("dispose",Vt),Bt=new Map,$.programs=Bt);let Ot=Bt.get(Rt);if(Ot!==void 0){if($.currentProgram===Ot&&$.lightsStateVersion===xt)return _l(E,wt),Ot}else wt.uniforms=Lt.getUniforms(E),E.onBeforeCompile(wt,x),Ot=Lt.acquireProgram(wt,Rt),Bt.set(Rt,Ot),$.uniforms=wt.uniforms;const kt=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(kt.clippingPlanes=ct.uniform),_l(E,wt),$.needsLights=uu(E),$.lightsStateVersion=xt,$.needsLights&&(kt.ambientLightColor.value=H.state.ambient,kt.lightProbe.value=H.state.probe,kt.directionalLights.value=H.state.directional,kt.directionalLightShadows.value=H.state.directionalShadow,kt.spotLights.value=H.state.spot,kt.spotLightShadows.value=H.state.spotShadow,kt.rectAreaLights.value=H.state.rectArea,kt.ltc_1.value=H.state.rectAreaLTC1,kt.ltc_2.value=H.state.rectAreaLTC2,kt.pointLights.value=H.state.point,kt.pointLightShadows.value=H.state.pointShadow,kt.hemisphereLights.value=H.state.hemi,kt.directionalShadowMap.value=H.state.directionalShadowMap,kt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,kt.spotShadowMap.value=H.state.spotShadowMap,kt.spotLightMatrix.value=H.state.spotLightMatrix,kt.spotLightMap.value=H.state.spotLightMap,kt.pointShadowMap.value=H.state.pointShadowMap,kt.pointShadowMatrix.value=H.state.pointShadowMatrix),$.currentProgram=Ot,$.uniformsList=null,Ot}function xl(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=Pr.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function _l(E,O){const Y=pt.get(E);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function cu(E,O,Y,$,H){O.isScene!==!0&&(O=Ht),C.resetTextureUnits();const lt=O.fog,xt=$.isMeshStandardMaterial?O.environment:null,wt=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:is,Rt=($.isMeshStandardMaterial?V:b).get($.envMap||xt),Bt=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ot=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),kt=!!Y.morphAttributes.position,Jt=!!Y.morphAttributes.normal,ne=!!Y.morphAttributes.color;let Se=Tn;$.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Se=x.toneMapping);const ye=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,jt=ye!==void 0?ye.length:0,Ft=pt.get($),Ie=p.state.lights;if(et===!0&&(ft===!0||E!==_)){const Ge=E===_&&$.id===S;ct.setState($,E,Ge)}let ie=!1;$.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Ie.state.version||Ft.outputColorSpace!==wt||H.isBatchedMesh&&Ft.batching===!1||!H.isBatchedMesh&&Ft.batching===!0||H.isBatchedMesh&&Ft.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ft.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ft.instancing===!1||!H.isInstancedMesh&&Ft.instancing===!0||H.isSkinnedMesh&&Ft.skinning===!1||!H.isSkinnedMesh&&Ft.skinning===!0||H.isInstancedMesh&&Ft.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ft.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ft.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ft.instancingMorph===!1&&H.morphTexture!==null||Ft.envMap!==Rt||$.fog===!0&&Ft.fog!==lt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==ct.numPlanes||Ft.numIntersection!==ct.numIntersection)||Ft.vertexAlphas!==Bt||Ft.vertexTangents!==Ot||Ft.morphTargets!==kt||Ft.morphNormals!==Jt||Ft.morphColors!==ne||Ft.toneMapping!==Se||Ft.morphTargetsCount!==jt)&&(ie=!0):(ie=!0,Ft.__version=$.version);let dn=Ft.currentProgram;ie===!0&&(dn=Hs($,O,H));let Ei=!1,Ke=!1,ls=!1;const fe=dn.getUniforms(),rn=Ft.uniforms;if(ot.useProgram(dn.program)&&(Ei=!0,Ke=!0,ls=!0),$.id!==S&&(S=$.id,Ke=!0),Ei||_!==E){ot.buffers.depth.getReversed()?(it.copy(E.projectionMatrix),af(it),of(it),fe.setValue(P,"projectionMatrix",it)):fe.setValue(P,"projectionMatrix",E.projectionMatrix),fe.setValue(P,"viewMatrix",E.matrixWorldInverse);const $e=fe.map.cameraPosition;$e!==void 0&&$e.setValue(P,Dt.setFromMatrixPosition(E.matrixWorld)),ht.logarithmicDepthBuffer&&fe.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&fe.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,Ke=!0,ls=!0)}if(H.isSkinnedMesh){fe.setOptional(P,H,"bindMatrix"),fe.setOptional(P,H,"bindMatrixInverse");const Ge=H.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),fe.setValue(P,"boneTexture",Ge.boneTexture,C))}H.isBatchedMesh&&(fe.setOptional(P,H,"batchingTexture"),fe.setValue(P,"batchingTexture",H._matricesTexture,C),fe.setOptional(P,H,"batchingIdTexture"),fe.setValue(P,"batchingIdTexture",H._indirectTexture,C),fe.setOptional(P,H,"batchingColorTexture"),H._colorsTexture!==null&&fe.setValue(P,"batchingColorTexture",H._colorsTexture,C));const an=Y.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&Nt.update(H,Y,dn),(Ke||Ft.receiveShadow!==H.receiveShadow)&&(Ft.receiveShadow=H.receiveShadow,fe.setValue(P,"receiveShadow",H.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(rn.envMap.value=Rt,rn.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(rn.envMapIntensity.value=O.environmentIntensity),Ke&&(fe.setValue(P,"toneMappingExposure",x.toneMappingExposure),Ft.needsLights&&hu(rn,ls),lt&&$.fog===!0&&gt.refreshFogUniforms(rn,lt),gt.refreshMaterialUniforms(rn,$,U,W,p.state.transmissionRenderTarget[E.id]),Pr.upload(P,xl(Ft),rn,C)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Pr.upload(P,xl(Ft),rn,C),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&fe.setValue(P,"center",H.center),fe.setValue(P,"modelViewMatrix",H.modelViewMatrix),fe.setValue(P,"normalMatrix",H.normalMatrix),fe.setValue(P,"modelMatrix",H.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Ge=$.uniformsGroups;for(let $e=0,Kr=Ge.length;$e<Kr;$e++){const si=Ge[$e];B.update(si,dn),B.bind(si,dn)}}return dn}function hu(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function uu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,O,Y){pt.get(E.texture).__webglTexture=O,pt.get(E.depthTexture).__webglTexture=Y;const $=pt.get(E);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Y===void 0,$.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,O){const Y=pt.get(E);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0};const du=P.createFramebuffer();this.setRenderTarget=function(E,O=0,Y=0){D=E,T=O,w=Y;let $=!0,H=null,lt=!1,xt=!1;if(E){const Rt=pt.get(E);if(Rt.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(P.FRAMEBUFFER,null),$=!1;else if(Rt.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Rt.__hasExternalTextures)C.rebindTextures(E,pt.get(E.texture).__webglTexture,pt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const kt=E.depthTexture;if(Rt.__boundDepthTexture!==kt){if(kt!==null&&pt.has(kt)&&(E.width!==kt.image.width||E.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const Bt=E.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(xt=!0);const Ot=pt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ot[O])?H=Ot[O][Y]:H=Ot[O],lt=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?H=pt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ot)?H=Ot[Y]:H=Ot,R.copy(E.viewport),F.copy(E.scissor),I=E.scissorTest}else R.copy(at).multiplyScalar(U).floor(),F.copy(ut).multiplyScalar(U).floor(),I=Mt;if(Y!==0&&(H=du),ot.bindFramebuffer(P.FRAMEBUFFER,H)&&$&&ot.drawBuffers(E,H),ot.viewport(R),ot.scissor(F),ot.setScissorTest(I),lt){const Rt=pt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,Rt.__webglTexture,Y)}else if(xt){const Rt=pt.get(E.texture),Bt=O;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.__webglTexture,Y,Bt)}else if(E!==null&&Y!==0){const Rt=pt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Rt.__webglTexture,Y)}S=-1},this.readRenderTargetPixels=function(E,O,Y,$,H,lt,xt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xt!==void 0&&(wt=wt[xt]),wt){ot.bindFramebuffer(P.FRAMEBUFFER,wt);try{const Rt=E.texture,Bt=Rt.format,Ot=Rt.type;if(!ht.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-$&&Y>=0&&Y<=E.height-H&&P.readPixels(O,Y,$,H,Xt.convert(Bt),Xt.convert(Ot),lt)}finally{const Rt=D!==null?pt.get(D).__webglFramebuffer:null;ot.bindFramebuffer(P.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(E,O,Y,$,H,lt,xt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xt!==void 0&&(wt=wt[xt]),wt){const Rt=E.texture,Bt=Rt.format,Ot=Rt.type;if(!ht.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=E.width-$&&Y>=0&&Y<=E.height-H){ot.bindFramebuffer(P.FRAMEBUFFER,wt);const kt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,kt),P.bufferData(P.PIXEL_PACK_BUFFER,lt.byteLength,P.STREAM_READ),P.readPixels(O,Y,$,H,Xt.convert(Bt),Xt.convert(Ot),0);const Jt=D!==null?pt.get(D).__webglFramebuffer:null;ot.bindFramebuffer(P.FRAMEBUFFER,Jt);const ne=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await rf(P,ne,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,kt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,lt),P.deleteBuffer(kt),P.deleteSync(ne),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,O=null,Y=0){E.isTexture!==!0&&(fi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,E=arguments[1]);const $=Math.pow(2,-Y),H=Math.floor(E.image.width*$),lt=Math.floor(E.image.height*$),xt=O!==null?O.x:0,wt=O!==null?O.y:0;C.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,Y,0,0,xt,wt,H,lt),ot.unbindTexture()};const fu=P.createFramebuffer(),pu=P.createFramebuffer();this.copyTextureToTexture=function(E,O,Y=null,$=null,H=0,lt=null){E.isTexture!==!0&&(fi("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,E=arguments[1],O=arguments[2],lt=arguments[3]||0,Y=null),lt===null&&(H!==0?(fi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=H,H=0):lt=0);let xt,wt,Rt,Bt,Ot,kt,Jt,ne,Se;const ye=E.isCompressedTexture?E.mipmaps[lt]:E.image;if(Y!==null)xt=Y.max.x-Y.min.x,wt=Y.max.y-Y.min.y,Rt=Y.isBox3?Y.max.z-Y.min.z:1,Bt=Y.min.x,Ot=Y.min.y,kt=Y.isBox3?Y.min.z:0;else{const an=Math.pow(2,-H);xt=Math.floor(ye.width*an),wt=Math.floor(ye.height*an),E.isDataArrayTexture?Rt=ye.depth:E.isData3DTexture?Rt=Math.floor(ye.depth*an):Rt=1,Bt=0,Ot=0,kt=0}$!==null?(Jt=$.x,ne=$.y,Se=$.z):(Jt=0,ne=0,Se=0);const jt=Xt.convert(O.format),Ft=Xt.convert(O.type);let Ie;O.isData3DTexture?(C.setTexture3D(O,0),Ie=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(C.setTexture2DArray(O,0),Ie=P.TEXTURE_2D_ARRAY):(C.setTexture2D(O,0),Ie=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);const ie=P.getParameter(P.UNPACK_ROW_LENGTH),dn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ei=P.getParameter(P.UNPACK_SKIP_PIXELS),Ke=P.getParameter(P.UNPACK_SKIP_ROWS),ls=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ye.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ye.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Bt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ot),P.pixelStorei(P.UNPACK_SKIP_IMAGES,kt);const fe=E.isDataArrayTexture||E.isData3DTexture,rn=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const an=pt.get(E),Ge=pt.get(O),$e=pt.get(an.__renderTarget),Kr=pt.get(Ge.__renderTarget);ot.bindFramebuffer(P.READ_FRAMEBUFFER,$e.__webglFramebuffer),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,Kr.__webglFramebuffer);for(let si=0;si<Rt;si++)fe&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pt.get(E).__webglTexture,H,kt+si),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pt.get(O).__webglTexture,lt,Se+si)),P.blitFramebuffer(Bt,Ot,xt,wt,Jt,ne,xt,wt,P.DEPTH_BUFFER_BIT,P.NEAREST);ot.bindFramebuffer(P.READ_FRAMEBUFFER,null),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||pt.has(E)){const an=pt.get(E),Ge=pt.get(O);ot.bindFramebuffer(P.READ_FRAMEBUFFER,fu),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,pu);for(let $e=0;$e<Rt;$e++)fe?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,an.__webglTexture,H,kt+$e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,an.__webglTexture,H),rn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ge.__webglTexture,lt,Se+$e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ge.__webglTexture,lt),H!==0?P.blitFramebuffer(Bt,Ot,xt,wt,Jt,ne,xt,wt,P.COLOR_BUFFER_BIT,P.NEAREST):rn?P.copyTexSubImage3D(Ie,lt,Jt,ne,Se+$e,Bt,Ot,xt,wt):P.copyTexSubImage2D(Ie,lt,Jt,ne,Bt,Ot,xt,wt);ot.bindFramebuffer(P.READ_FRAMEBUFFER,null),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else rn?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Ie,lt,Jt,ne,Se,xt,wt,Rt,jt,Ft,ye.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(Ie,lt,Jt,ne,Se,xt,wt,Rt,jt,ye.data):P.texSubImage3D(Ie,lt,Jt,ne,Se,xt,wt,Rt,jt,Ft,ye):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,lt,Jt,ne,xt,wt,jt,Ft,ye.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,lt,Jt,ne,ye.width,ye.height,jt,ye.data):P.texSubImage2D(P.TEXTURE_2D,lt,Jt,ne,xt,wt,jt,Ft,ye);P.pixelStorei(P.UNPACK_ROW_LENGTH,ie),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,dn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ei),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ke),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ls),lt===0&&O.generateMipmaps&&P.generateMipmap(Ie),ot.unbindTexture()},this.copyTextureToTexture3D=function(E,O,Y=null,$=null,H=0){return E.isTexture!==!0&&(fi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,$=arguments[1]||null,E=arguments[2],O=arguments[3],H=arguments[4]||0),fi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,O,Y,$,H)},this.initRenderTarget=function(E){pt.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),ot.unbindTexture()},this.resetState=function(){T=0,w=0,D=null,ot.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}}class sx extends zo{constructor(){super();const t=new Vn;t.deleteAttribute("uv");const e=new ln({side:ze}),n=new ln,r=new Kh(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new Gt(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new Gt(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new Gt(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new Gt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new Gt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new Gt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new Gt(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new Gt(t,Wi(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new Gt(t,Wi(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new Gt(t,Wi(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new Gt(t,Wi(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new Gt(t,Wi(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new Gt(t,Wi(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Wi(i){const t=new Qn;return t.color.setScalar(i),t}const rx=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];function nn(i,t,e){return i+(t-i)*e}function yt(i,t,e){return i<t?t:i>e?e:i}function ue(i,t,e){const n=yt(e,0,1);return{r:nn(i.r,t.r,n),g:nn(i.g,t.g,n),b:nn(i.b,t.b,n)}}function ti(i,t,e){const n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453123;return n-Math.floor(n)}function yi(i,t,e){const n=Math.floor(i),r=Math.floor(t),s=i-n,a=t-r,o=s*s*(3-2*s),l=a*a*(3-2*a),c=ti(n,r,e),h=ti(n+1,r,e),u=ti(n,r+1,e),d=ti(n+1,r+1,e);return nn(nn(c,h,o),nn(u,d,o),l)}function Lr(i,t,e){let n=0,r=.54,s=1;for(let a=0;a<3;a+=1)n+=r*yi(i*s,t*s,e+a*19.3),s*=2.08,r*=.48;return n}function Ee(i,t,e,n,r,s){const a=Math.min(s,n*.5,r*.5);i.beginPath(),i.moveTo(t+a,e),i.lineTo(t+n-a,e),i.quadraticCurveTo(t+n,e,t+n,e+a),i.lineTo(t+n,e+r-a),i.quadraticCurveTo(t+n,e+r,t+n-a,e+r),i.lineTo(t+a,e+r),i.quadraticCurveTo(t,e+r,t,e+r-a),i.lineTo(t,e+a),i.quadraticCurveTo(t,e,t+a,e),i.closePath()}const ax={steak:[{stop:0,color:{r:190,g:64,b:58}},{stop:.4,color:{r:162,g:82,b:62}},{stop:.72,color:{r:158,g:88,b:32}},{stop:.96,color:{r:114,g:54,b:18}},{stop:1.15,color:{r:62,g:29,b:14}},{stop:1.32,color:{r:24,g:20,b:18}}],gyoza:[{stop:0,color:{r:246,g:237,b:217}},{stop:.42,color:{r:238,g:212,b:152}},{stop:.74,color:{r:212,g:138,b:42}},{stop:.98,color:{r:158,g:82,b:20}},{stop:1.16,color:{r:82,g:38,b:14}},{stop:1.34,color:{r:24,g:19,b:17}}],phone:[{stop:0,color:{r:162,g:172,b:166}},{stop:.42,color:{r:196,g:168,b:120}},{stop:.76,color:{r:204,g:132,b:44}},{stop:1,color:{r:146,g:76,b:22}},{stop:1.16,color:{r:66,g:32,b:16}},{stop:1.34,color:{r:22,g:18,b:18}}],tv:[{stop:0,color:{r:214,g:198,b:168}},{stop:.42,color:{r:224,g:186,b:116}},{stop:.76,color:{r:206,g:132,b:42}},{stop:1,color:{r:146,g:74,b:22}},{stop:1.16,color:{r:72,g:34,b:15}},{stop:1.34,color:{r:24,g:19,b:17}}],"mini-pan":[{stop:0,color:{r:52,g:57,b:64}},{stop:.45,color:{r:112,g:82,b:48}},{stop:.78,color:{r:194,g:120,b:38}},{stop:1.02,color:{r:156,g:76,b:22}},{stop:1.18,color:{r:68,g:32,b:16}},{stop:1.34,color:{r:22,g:18,b:17}}]},ox={steak:[{maxCook:.35,color:{r:228,g:92,b:86}},{maxCook:.66,color:{r:204,g:116,b:68}},{maxCook:.95,color:{r:176,g:94,b:32}},{maxCook:1.14,color:{r:116,g:56,b:22}},{maxCook:9.9,color:{r:42,g:32,b:30}}],gyoza:[{maxCook:.36,color:{r:254,g:244,b:220}},{maxCook:.66,color:{r:248,g:214,b:132}},{maxCook:.98,color:{r:224,g:142,b:38}},{maxCook:1.16,color:{r:146,g:74,b:22}},{maxCook:9.9,color:{r:40,g:31,b:28}}],phone:[{maxCook:.36,color:{r:174,g:188,b:180}},{maxCook:.68,color:{r:234,g:188,b:108}},{maxCook:1,color:{r:218,g:136,b:42}},{maxCook:1.16,color:{r:126,g:64,b:24}},{maxCook:9.9,color:{r:36,g:28,b:28}}],tv:[{maxCook:.36,color:{r:232,g:216,b:184}},{maxCook:.68,color:{r:242,g:194,b:104}},{maxCook:1,color:{r:218,g:138,b:40}},{maxCook:1.16,color:{r:132,g:66,b:24}},{maxCook:9.9,color:{r:38,g:30,b:28}}],"mini-pan":[{maxCook:.38,color:{r:66,g:72,b:82}},{maxCook:.7,color:{r:158,g:112,b:56}},{maxCook:1.02,color:{r:216,g:134,b:42}},{maxCook:1.18,color:{r:118,g:58,b:24}},{maxCook:9.9,color:{r:34,g:28,b:26}}]},lx={steak:[{r:212,g:76,b:72},{r:184,g:100,b:64},{r:168,g:92,b:32},{r:112,g:52,b:20},{r:58,g:28,b:16},{r:28,g:22,b:22}],gyoza:[{r:250,g:240,b:214},{r:242,g:208,b:136},{r:218,g:140,b:40},{r:154,g:80,b:22},{r:82,g:40,b:16},{r:28,g:22,b:20}],phone:[{r:168,g:180,b:174},{r:220,g:178,b:104},{r:208,g:132,b:42},{r:142,g:72,b:22},{r:68,g:32,b:18},{r:24,g:20,b:20}],tv:[{r:222,g:206,b:174},{r:234,g:188,b:106},{r:212,g:134,b:40},{r:144,g:72,b:22},{r:72,g:34,b:16},{r:26,g:20,b:18}],"mini-pan":[{r:60,g:66,b:76},{r:140,g:98,b:50},{r:204,g:126,b:40},{r:144,g:70,b:22},{r:68,g:32,b:16},{r:24,g:20,b:18}]};function kc(i,t){const e=ax[i];if(t<=e[0].stop){const r=e[0].color;return{r:r.r,g:r.g,b:r.b}}for(let r=1;r<e.length;r+=1)if(t<=e[r].stop){const s=e[r-1],a=e[r],o=(t-s.stop)/Math.max(1e-4,a.stop-s.stop);return ue(s.color,a.color,o)}const n=e[e.length-1].color;return{r:n.r,g:n.g,b:n.b}}function Fc(i,t){const e=ox[i];for(let r=0;r<e.length;r+=1)if(t<=e[r].maxCook){const s=e[r].color;return{r:s.r,g:s.g,b:s.b}}const n=e[e.length-1].color;return{r:n.r,g:n.g,b:n.b}}function zc(i,t,e,n){const r=lx[i],s=yt(t/1.34,0,1)*(r.length-1),a=Math.floor(s),o=Math.min(r.length-1,a+1),l=s-a,c=(rx[(n&3)*4+(e&3)]+.5)/16,h=l>c?r[o]:r[a];return{r:h.r,g:h.g,b:h.b}}function cx(i,t,e,n,r){const s=yt(n,0,1)*(t-1),a=yt(r,0,1)*(e-1),o=Math.floor(s),l=Math.floor(a),c=Math.min(t-1,o+1),h=Math.min(e-1,l+1),u=s-o,d=a-l,f=i[l*t+o],g=i[l*t+c],v=i[h*t+o],m=i[h*t+c];return nn(nn(f,g,u),nn(v,m,u),d)}function nu(i,t,e,n){if(i!=="phone"&&i!=="tv"&&i!=="mini-pan"&&i!=="gyoza")return null;const r=document.createElement("canvas");r.width=e,r.height=n;const s=r.getContext("2d"),a=new Uint8Array(e*n);if(i==="gyoza"&&t==="B"){s.fillStyle="#F5EAD2",s.fillRect(0,0,e,n);const o=s.createRadialGradient(e*.5,n*.62,e*.04,e*.5,n*.62,e*.44);o.addColorStop(0,"rgba(232, 198, 152, 0.42)"),o.addColorStop(.55,"rgba(240, 218, 178, 0.22)"),o.addColorStop(1,"rgba(245, 234, 210, 0)"),s.fillStyle=o,s.fillRect(0,0,e,n),s.strokeStyle="#C9AE82",s.lineWidth=Math.max(3,n*.055),s.beginPath(),s.moveTo(e*.04,n*.66),s.quadraticCurveTo(e*.5,n*.04,e*.96,n*.66),s.stroke();const l=7;for(let h=0;h<l;h+=1){const d=.12+(h+.5)/l*.76,f=.14+Math.pow((d-.5)*2,2)*.36,g=e*d,v=n*f,m=(d-.5)*.14,p=e*(d-m),M=n*(f+.36);s.strokeStyle="rgba(154, 118, 72, 0.76)",s.lineWidth=Math.max(2.6,e*.025),s.lineCap="round",s.beginPath(),s.moveTo(g,v),s.quadraticCurveTo(g+e*.025,(v+M)*.52,p,M),s.stroke(),s.strokeStyle="rgba(255, 251, 240, 0.9)",s.lineWidth=Math.max(2,e*.018),s.beginPath(),s.moveTo(g+e*.024,v+1),s.quadraticCurveTo(g+e*.046,(v+M)*.52,p+e*.018,M-2),s.stroke()}return{baseCool:new Uint8ClampedArray(s.getImageData(0,0,e,n).data)}}if(i==="gyoza"&&t==="A"){s.fillStyle="#F3E7CC",s.fillRect(0,0,e,n);const o=s.createRadialGradient(e*.5,n*.52,e*.08,e*.5,n*.52,e*.44);o.addColorStop(0,"rgba(235, 214, 174, 0.55)"),o.addColorStop(.7,"rgba(240, 224, 188, 0.2)"),o.addColorStop(1,"rgba(210, 184, 138, 0.45)"),s.fillStyle=o,s.fillRect(0,0,e,n),s.strokeStyle="rgba(182, 146, 92, 0.42)",s.lineWidth=1.4;for(let c=0;c<14;c+=1){const h=c/14*Math.PI*2,u=e*(.5+Math.cos(h)*.36),d=n*(.54+Math.sin(h)*.28);s.beginPath(),s.arc(u,d,Math.max(2.5,e*.028),0,Math.PI*2),s.stroke()}return{baseCool:new Uint8ClampedArray(s.getImageData(0,0,e,n).data)}}if(i==="phone"&&t==="A"){const o=v=>{s.fillStyle="#181C22",s.fillRect(0,0,e,n);const m=Math.max(4,Math.round(e*.055)),p=Math.max(5,Math.round(n*.036)),M=e-m*2,y=n-p*2;Ee(s,m,p,M,y,Math.round(e*.12));const x=s.createLinearGradient(0,p,M,p+y);v?(x.addColorStop(0,"#2B1726"),x.addColorStop(.45,"#592338"),x.addColorStop(.8,"#9A3D2C"),x.addColorStop(1,"#261420")):(x.addColorStop(0,"#162447"),x.addColorStop(.45,"#26437A"),x.addColorStop(.78,"#C86D4A"),x.addColorStop(1,"#1E2544")),s.fillStyle=x,s.fill(),s.save(),Ee(s,m,p,M,y,Math.round(e*.12)),s.clip();const L=s.createRadialGradient(e*.28,n*.42,2,e*.28,n*.42,e*.42);L.addColorStop(0,v?"rgba(255, 118, 66, 0.55)":"rgba(110, 198, 255, 0.44)"),L.addColorStop(1,"rgba(0, 0, 0, 0)"),s.fillStyle=L,s.fillRect(m,p,M,y);const T=s.createRadialGradient(e*.78,n*.68,2,e*.78,n*.68,e*.44);T.addColorStop(0,"rgba(255, 186, 102, 0.42)"),T.addColorStop(1,"rgba(0, 0, 0, 0)"),s.fillStyle=T,s.fillRect(m,p,M,y);const w=M*.31,D=Math.max(6,y*.036);Ee(s,(e-w)*.5,p+y*.022,w,D,D*.5),s.fillStyle="#090B0E",s.fill();const S=p+y*.048,_=m+M*.075;s.fillStyle="#F5F8FF";for(let ut=0;ut<4;ut+=1){const Mt=Math.max(2,Math.round((ut+1)*y*.0065)),q=Math.max(2,Math.round(M*.02));s.fillRect(_+ut*(q+1.5),S-Mt,q,Mt)}const R=M*.145,F=Math.max(5,y*.028),I=m+M-R-M*.08,A=S-F+1;s.strokeStyle=v?"#FF5247":"#F2F6FF",s.lineWidth=Math.max(1.2,e*.01),Ee(s,I,A,R,F,2.5),s.stroke(),s.fillStyle=v?"#FF4136":"#57E37A";const N=v?.28:.82;if(s.fillRect(I+2,A+2,Math.max(2,(R-4)*N),Math.max(2,F-4)),s.fillStyle=v?"#FF5247":"#F2F6FF",s.fillRect(I+R+1,A+F*.26,2,F*.48),s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(240, 245, 255, 0.88)",s.font=`600 ${Math.max(8,Math.round(e*.072))}px Inter, -apple-system, sans-serif`,s.fillText("FRI  DEC 18",e*.5,p+y*.145),s.fillStyle="#FFFFFF",s.font=`800 ${Math.max(18,Math.round(e*.255))}px Inter, -apple-system, sans-serif`,s.fillText("02:52",e*.5,p+y*.255),v){const ut=m+M*.08,Mt=p+y*.355,q=M*.84,et=y*.12;Ee(s,ut,Mt,q,et,10),s.fillStyle="rgba(224, 46, 36, 0.92)",s.fill(),s.strokeStyle="rgba(255, 214, 130, 0.9)",s.lineWidth=1.5,s.stroke(),s.fillStyle="#FFF9E8",s.font=`800 ${Math.max(8,Math.round(e*.075))}px Inter, sans-serif`,s.fillText("⚠ TEMP HIGH",e*.5,Mt+et*.42),s.fillStyle="#FFE4A8",s.font=`600 ${Math.max(6,Math.round(e*.056))}px Inter, sans-serif`,s.fillText("机身过热 · 195°C",e*.5,Mt+et*.76)}const z=v?.515:.465;[{accent:"#F29F38",title:"Sizzle",sub:"油温已就绪 · 翻面提醒"},{accent:"#48C774",title:"Battery",sub:v?"温度过高暂停充电":"98% · 正在待机"}].forEach((ut,Mt)=>{const q=p+y*(z+Mt*.155),et=m+M*.07,ft=M*.86,it=y*.13;Ee(s,et,q,ft,it,10),s.fillStyle="rgba(255, 255, 255, 0.22)",s.fill(),s.strokeStyle="rgba(255, 255, 255, 0.28)",s.lineWidth=1,s.stroke();const dt=it*.56;Ee(s,et+8,q+(it-dt)*.5,dt,dt,4),s.fillStyle=ut.accent,s.fill(),s.textAlign="left",s.fillStyle="#FFFFFF",s.font=`700 ${Math.max(7,Math.round(e*.064))}px Inter, sans-serif`,s.fillText(ut.title,et+dt+14,q+it*.36),s.fillStyle="rgba(245, 248, 255, 0.84)",s.font=`500 ${Math.max(6,Math.round(e*.05))}px Inter, sans-serif`,s.fillText(ut.sub,et+dt+14,q+it*.72)});const U=Math.max(5,M*.072),K=p+y*.885;for(const ut of[m+M*.18,m+M*.82])s.beginPath(),s.arc(ut,K,U,0,Math.PI*2),s.fillStyle="rgba(15, 20, 32, 0.52)",s.fill(),s.strokeStyle="rgba(255, 255, 255, 0.28)",s.lineWidth=1,s.stroke(),s.beginPath(),s.arc(ut,K,U*.34,0,Math.PI*2),s.fillStyle="rgba(255, 255, 255, 0.82)",s.fill();const Z=M*.36,at=Math.max(2.5,y*.014);Ee(s,(e-Z)*.5,p+y*.955,Z,at,at*.5),s.fillStyle="rgba(255, 255, 255, 0.9)",s.fill(),s.restore()};o(!1);const l=new Uint8ClampedArray(s.getImageData(0,0,e,n).data);o(!0);const c=new Uint8ClampedArray(s.getImageData(0,0,e,n).data),h=document.createElement("canvas");h.width=e,h.height=n;const u=h.getContext("2d");u.fillStyle="#000000",u.fillRect(0,0,e,n);const d=[{cx:e*.42,cy:n*.38,rays:11,maxR:e*.65},{cx:e*.66,cy:n*.68,rays:9,maxR:e*.52}];u.strokeStyle="#FFFFFF";for(const v of d){for(let m=0;m<v.rays;m+=1){const p=m/v.rays*Math.PI*2+.21;u.lineWidth=m%3===0?1.8:1.1,u.beginPath(),u.moveTo(v.cx,v.cy);let M=v.cx,y=v.cy;for(let x=1;x<=6;x+=1){const L=(ti(m*13+x,v.rays,91)-.5)*.36,T=v.maxR/6*(.75+ti(x,m,44)*.5);M+=Math.cos(p+L)*T,y+=Math.sin(p+L)*T,u.lineTo(M,y)}u.stroke()}u.lineWidth=.95;for(const m of[v.maxR*.18,v.maxR*.36,v.maxR*.56]){u.beginPath();for(let p=0;p<=v.rays;p+=1){const M=p/v.rays*Math.PI*2+.21,y=.86+ti(p,Math.round(m),77)*.28,x=v.cx+Math.cos(M)*m*y,L=v.cy+Math.sin(M)*m*y;p===0?u.moveTo(x,L):u.lineTo(x,L)}u.stroke()}}const f=u.getImageData(0,0,e,n).data,g=new Float32Array(e*n);for(let v=0;v<e*n;v+=1){g[v]=f[v*4]/255;const m=v%e,p=Math.floor(v/e);m>e*.05&&m<e*.95&&p>n*.035&&p<n*.965&&(a[v]=1)}return{baseCool:l,baseHot:c,crackMap:g,screenRegion:a}}if(i==="phone"&&t==="B"){const o=s.createLinearGradient(0,0,e,n);o.addColorStop(0,"#A9B5AE"),o.addColorStop(.5,"#9BA8A0"),o.addColorStop(1,"#8A9890"),s.fillStyle=o,s.fillRect(0,0,e,n),s.strokeStyle="rgba(54, 62, 58, 0.45)",s.lineWidth=Math.max(3,e*.025),Ee(s,4,4,e-8,n-8,e*.14),s.stroke();const l=e*.095,c=n*.055,h=e*.44,u=e*.46;Ee(s,l,c,h,u,e*.08),s.fillStyle="#87948C",s.fill(),s.strokeStyle="#55605A",s.lineWidth=2,s.stroke();const d=[[l+h*.29,c+u*.28],[l+h*.29,c+u*.72],[l+h*.72,c+u*.5]],f=h*.21;for(const[v,m]of d)s.beginPath(),s.arc(v,m,f+2.5,0,Math.PI*2),s.fillStyle="#626C66",s.fill(),s.beginPath(),s.arc(v,m,f,0,Math.PI*2),s.fillStyle="#141922",s.fill(),s.beginPath(),s.arc(v,m,f*.52,0,Math.PI*2),s.fillStyle="#203252",s.fill(),s.beginPath(),s.arc(v-f*.28,m-f*.28,f*.22,0,Math.PI*2),s.fillStyle="rgba(210, 232, 255, 0.78)",s.fill();return s.beginPath(),s.arc(l+h*.72,c+u*.22,f*.36,0,Math.PI*2),s.fillStyle="#F7E9C8",s.fill(),s.beginPath(),s.arc(l+h*.72,c+u*.78,f*.32,0,Math.PI*2),s.fillStyle="#20242A",s.fill(),s.strokeStyle="rgba(244, 248, 244, 0.36)",s.lineWidth=Math.max(3,e*.025),s.beginPath(),s.arc(e*.5,n*.52,e*.23,0,Math.PI*2),s.stroke(),s.beginPath(),s.moveTo(e*.5,n*.52+e*.29),s.lineTo(e*.5,n*.52+e*.42),s.stroke(),s.beginPath(),s.arc(e*.5,n*.52,e*.085,0,Math.PI*2),s.fillStyle="rgba(72, 82, 78, 0.45)",s.fill(),{baseCool:new Uint8ClampedArray(s.getImageData(0,0,e,n).data)}}if(i==="tv"&&t==="A"){s.fillStyle="#D4C3A3",s.fillRect(0,0,e,n),s.strokeStyle="#6B5C49",s.lineWidth=Math.max(3,e*.024),Ee(s,5,5,e-10,n-10,14),s.stroke();const o=Math.round(e*.085),l=Math.round(n*.11),c=Math.round(e*.635),h=Math.round(n*.78);Ee(s,o-5,l-5,c+10,h+10,16),s.fillStyle="#25262B",s.fill(),s.save(),Ee(s,o,l,c,h,13),s.clip();const u=["#EBEBEB","#F2DC38","#36DCE4","#40D450","#DE44D4","#E03B34","#2C52E2"],d=c/u.length,f=h*.72;u.forEach((_,R)=>{s.fillStyle=_,s.fillRect(o+R*d,l,Math.ceil(d)+1,f)});const g=["#2C52E2","#1D1E22","#DE44D4","#1D1E22","#36DCE4","#1D1E22","#EBEBEB"],v=h*.1;g.forEach((_,R)=>{s.fillStyle=_,s.fillRect(o+R*d,l+f,Math.ceil(d)+1,v)});const m=l+f+v,p=h-f-v,M=["#1A3868","#FFFFFF","#46267C","#1D1E22","#2E3036","#16171A"],y=c/M.length;M.forEach((_,R)=>{s.fillStyle=_,s.fillRect(o+R*y,m,Math.ceil(y)+1,p+1)}),s.fillStyle="rgba(0, 0, 0, 0.16)";for(let _=l;_<l+h;_+=3)s.fillRect(o,_,c,1);const x=s.createRadialGradient(o+c*.45,l+h*.45,c*.18,o+c*.5,l+h*.5,c*.68);x.addColorStop(0,"rgba(255, 255, 255, 0.10)"),x.addColorStop(.7,"rgba(0, 0, 0, 0.06)"),x.addColorStop(1,"rgba(10, 12, 16, 0.52)"),s.fillStyle=x,s.fillRect(o,l,c,h),s.fillStyle="rgba(255, 255, 255, 0.24)",s.beginPath(),s.ellipse(o+c*.25,l+h*.22,c*.18,h*.08,-.35,0,Math.PI*2),s.fill(),s.restore();const L=Math.round(e*.765),T=l-2,w=Math.round(e*.165),D=h+4;Ee(s,L,T,w,D,7),s.fillStyle="#3B3936",s.fill(),s.strokeStyle="#1E1D1B",s.lineWidth=1.5,s.stroke();for(const _ of[T+D*.2,T+D*.44]){const R=L+w*.5,F=w*.34;s.beginPath(),s.arc(R,_,F+2.5,0,Math.PI*2),s.fillStyle="#C9BFA8",s.fill(),s.beginPath(),s.arc(R,_,F,0,Math.PI*2),s.fillStyle="#262523",s.fill(),s.strokeStyle="#F2EAD8",s.lineWidth=2,s.beginPath(),s.moveTo(R,_),s.lineTo(R+F*.68,_-F*.5),s.stroke()}s.beginPath(),s.arc(L+w*.5,T+D*.6,Math.max(2.5,w*.12),0,Math.PI*2),s.fillStyle="#FF4B3A",s.fill(),s.fillStyle="#181716";for(let _=0;_<6;_+=1){const R=T+D*.68+_*(D*.045);s.fillRect(L+w*.16,R,w*.68,Math.max(2,D*.022))}for(let _=l;_<l+h;_+=1)for(let R=o;R<o+c;R+=1)a[_*e+R]=1;return{baseCool:new Uint8ClampedArray(s.getImageData(0,0,e,n).data),screenRegion:a}}if(i==="tv"&&t==="B"){s.fillStyle="#B8AA92",s.fillRect(0,0,e,n),s.strokeStyle="#6D6150",s.lineWidth=Math.max(3,e*.022),Ee(s,6,6,e-12,n-12,12),s.stroke();const o=(c,h)=>{for(let u=0;u<h;u+=1){const d=c+u*Math.round(n*.055);for(const f of[.12,.53])Ee(s,e*f,d,e*.35,Math.max(3,n*.026),2),s.fillStyle="#36312C",s.fill()}};return o(n*.13,4),o(n*.68,4),Ee(s,e*.24,n*.39,e*.52,n*.23,8),s.fillStyle="#423E39",s.fill(),s.strokeStyle="#E8D9BA",s.lineWidth=1.5,s.stroke(),s.beginPath(),s.moveTo(e*.34,n*.44),s.lineTo(e*.39,n*.56),s.lineTo(e*.29,n*.56),s.closePath(),s.fillStyle="#F2C13A",s.fill(),s.fillStyle="#F2EAD8",s.font=`700 ${Math.max(8,Math.round(e*.058))}px Inter, monospace`,s.textAlign="left",s.textBaseline="middle",s.fillText("CRT-TV",e*.43,n*.48),s.font=`600 ${Math.max(7,Math.round(e*.044))}px Inter, monospace`,s.fillStyle="#D6C6A8",s.fillText("220V · SIZZLE",e*.43,n*.56),{baseCool:new Uint8ClampedArray(s.getImageData(0,0,e,n).data)}}if(i==="mini-pan"&&t==="A"){const o=e*.5,l=n*.5,c=Math.min(e,n)*.48;s.fillStyle="#23272D",s.fillRect(0,0,e,n);const h=s.createRadialGradient(o,l,c*.08,o,l,c);h.addColorStop(0,"#323740"),h.addColorStop(.68,"#23272E"),h.addColorStop(.88,"#171A1F"),h.addColorStop(1,"#3D434D"),s.fillStyle=h,s.beginPath(),s.arc(o,l,c,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(255, 255, 255, 0.05)",s.lineWidth=1;for(let f=c*.16;f<c*.84;f+=c*.11)s.beginPath(),s.arc(o,l,f,0,Math.PI*2),s.stroke();s.strokeStyle="rgba(242, 184, 75, 0.72)",s.lineWidth=Math.max(3,c*.08),s.beginPath(),s.arc(o-c*.04,l+c*.03,c*.44,0,Math.PI*2),s.stroke();const u=s.createRadialGradient(o-c*.05,l,2,o,l,c*.48);return u.addColorStop(0,"rgba(242, 184, 75, 0.42)"),u.addColorStop(.75,"rgba(224, 148, 42, 0.24)"),u.addColorStop(1,"rgba(242, 184, 75, 0)"),s.fillStyle=u,s.beginPath(),s.arc(o,l,c*.5,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(130, 140, 154, 0.55)",s.lineWidth=Math.max(2,c*.06),s.beginPath(),s.arc(o,l,c*.9,0,Math.PI*2),s.stroke(),{baseCool:new Uint8ClampedArray(s.getImageData(0,0,e,n).data)}}if(i==="mini-pan"&&t==="B"){const o=e*.5,l=n*.5,c=Math.min(e,n)*.48;s.fillStyle="#262A30",s.fillRect(0,0,e,n);const h=s.createRadialGradient(o,l,c*.1,o,l,c);h.addColorStop(0,"#363C45"),h.addColorStop(.72,"#282C33"),h.addColorStop(1,"#1D2026"),s.fillStyle=h,s.beginPath(),s.arc(o,l,c,0,Math.PI*2),s.fill();for(const d of[.84,.64,.42])s.strokeStyle="#15181C",s.lineWidth=Math.max(3,c*.06),s.beginPath(),s.arc(o,l,c*d,0,Math.PI*2),s.stroke(),s.strokeStyle="#525A66",s.lineWidth=Math.max(1.5,c*.028),s.beginPath(),s.arc(o,l,c*d-1.5,0,Math.PI*2),s.stroke();return s.textAlign="center",s.textBaseline="middle",s.fillStyle="#737D8B",s.font=`800 ${Math.max(12,Math.round(e*.15))}px Georgia, serif`,s.fillText("NO.3",o,l-c*.06),s.font=`700 ${Math.max(7,Math.round(e*.068))}px Inter, sans-serif`,s.fillStyle="#606976",s.fillText("CAST IRON",o,l+c*.18),{baseCool:new Uint8ClampedArray(s.getImageData(0,0,e,n).data)}}return null}function hx(i,t,e=128,n=84,r="A"){const s=document.createElement("canvas");s.width=e,s.height=n;const a=s.getContext("2d"),o=a.createImageData(e,n),l=document.createElement("canvas");l.width=e,l.height=n;const c=l.getContext("2d"),h=c.createImageData(e,n),u=document.createElement("canvas");u.width=e,u.height=n;const d=u.getContext("2d"),f=d.createImageData(e,n),g=nu(i,r,e,n),v=e*n,m=new Float32Array(v),p=new Float32Array(v),M=new Float32Array(v),y=new Float32Array(v),x=new Float32Array(v),L=new Float32Array(v);for(let T=0;T<n;T+=1){const w=T/Math.max(1,n-1);for(let D=0;D<e;D+=1){const S=D/Math.max(1,e-1),_=T*e+D,R=Lr(S*5,w*5,t),F=Lr(S*13.5,w*13.5,t+51.2),I=yi(S*30,w*30,t+113.7);if(m[_]=R*.62+F*.38-.5,p[_]=I-.5,i==="steak"){const W=Lr(S*4.4,w*4.4,t+12)*1.45,U=Math.abs(Math.sin((S*8.4+w*4.8+W*3.1)*Math.PI)),K=Math.abs(Math.sin((S*4.5-w*6.8+W*2.2)*Math.PI)),Z=(U<.13?(.13-U)/.13:0)*.8+(K<.08?(.08-K)/.08:0)*.5,at=w<.16?yt((.16-w)/.16,0,1)*.9:0,ut=Math.sin((S*26+w*9+W*4)*Math.PI)*.5+.5;M[_]=yt(Z*.78+at,0,1),y[_]=U<.045?(.045-U)/.045:0,x[_]=yt(.45+ut*.25+M[_]*.15+p[_]*.25,0,1)}else if(i==="gyoza")if(r==="A"){const W=yi(S*22,w*18,t+29),U=Math.hypot((S-.5)*1.85,(w-.52)*1.95),K=yt((U-.55)*2.4,0,1)*(W>.44?1:.35),Z=yi(S*14,w*12,t+88);M[_]=yt(K*.72+Z*.28,0,1),y[_]=yt(K*(W<.42?.55:0),0,1),x[_]=yt(.48+Z*.3+K*.18+p[_]*.2,0,1)}else{const W=.2+Math.pow((S-.5)*2,2)*.34,U=w-W,K=yt(1-Math.abs(U-.08)/.36,0,1)*(S>.1&&S<.9?1:.35),Z=(S-.5)*7.2*Math.PI+U*3.2,at=Math.sin(Z)*.5+.5,ut=Math.pow(Math.max(0,-Math.sin(Z)),4.5)*K,Mt=yt(1-Math.hypot((S-.5)*1.9,(w-.64)*2.3),0,1);M[_]=yt(at*K*.65+Mt*.24,0,1),y[_]=yt(ut*.96,0,1),x[_]=yt(.42+at*K*.42-ut*.32+Mt*.18,0,1)}else if(i==="phone")M[_]=0,y[_]=g?.crackMap?g.crackMap[_]:0,x[_]=r==="A"?.52+p[_]*.04:.5+p[_]*.1;else if(i==="tv"){const W=g?.screenRegion?g.screenRegion[_]===1:!1;M[_]=W?1:0,y[_]=0,x[_]=W?.38:.58+p[_]*.12}else{const W=Math.hypot((S-.5)*2,(w-.5)*2),U=Math.sin(W*28)*.5+.5;M[_]=yt(U*.4,0,1),y[_]=0,x[_]=yt(.48+p[_]*.32+U*.18,0,1)}const A=(S-.5)*2,N=(w-.5)*2,z=Math.hypot(A,N);L[_]=yt(1-(z-.86)/.16,0,1)}}return{width:e,height:n,face:r,mottle:m,fineGrain:p,detail:M,crease:y,relief:x,mask:L,baseCool:g?.baseCool??null,baseHot:g?.baseHot??null,crackMap:g?.crackMap??null,screenRegion:g?.screenRegion??null,canvas:s,ctx:a,imageData:o,bumpCanvas:l,bumpCtx:c,bumpImageData:h,roughCanvas:u,roughCtx:d,roughImageData:f}}function Uc(i,t,e=128,n=84,r="A"){const s=document.createElement("canvas");s.width=e,s.height=n;const a=s.getContext("2d"),o=a.createImageData(e,n),l=o.data,c=nu(i,r,e,n),h=new Uint8Array(e*n*4),u={r:190,g:64,b:58},d={r:246,g:232,b:216};for(let f=0;f<n;f+=1){const g=f/Math.max(1,n-1),v=n-1-f;for(let m=0;m<e;m+=1){const p=m/Math.max(1,e-1),M=f*e+m,y=(v*e+m)*4,x=yi(p*30,g*30,t+113.7)-.5;let L=0,T=0,w=.5;if(i==="steak"){const S=Lr(p*4.4,g*4.4,t+12)*1.45,_=Math.abs(Math.sin((p*8.4+g*4.8+S*3.1)*Math.PI)),R=Math.abs(Math.sin((p*4.5-g*6.8+S*2.2)*Math.PI)),F=(_<.13?(.13-_)/.13:0)*.8+(R<.08?(.08-R)/.08:0)*.5,I=g<.16?yt((.16-g)/.16,0,1)*.9:0,A=Math.sin((p*26+g*9+S*4)*Math.PI)*.5+.5;L=yt(F*.78+I,0,1),T=_<.045?(.045-_)/.045:0,w=yt(.45+A*.25+L*.15+x*.25,0,1);const N=ue(u,d,L*.84),z=M*4;l[z]=yt(Math.round(N.r+(A-.5)*12),0,255),l[z+1]=yt(Math.round(N.g+(A-.5)*8),0,255),l[z+2]=yt(Math.round(N.b+(A-.5)*8),0,255),l[z+3]=255}else if(i==="gyoza")if(r==="A"){const S=yi(p*22,g*18,t+29),_=Math.hypot((p-.5)*1.85,(g-.52)*1.95),R=yt((_-.55)*2.4,0,1)*(S>.44?1:.35),F=yi(p*14,g*12,t+88);L=yt(R*.72+F*.28,0,1),T=yt(R*(S<.42?.55:0),0,1),w=yt(.48+F*.3+R*.18+x*.2,0,1)}else{const S=.2+Math.pow((p-.5)*2,2)*.34,_=g-S,R=yt(1-Math.abs(_-.08)/.36,0,1)*(p>.1&&p<.9?1:.35),F=(p-.5)*7.2*Math.PI+_*3.2,I=Math.sin(F)*.5+.5,A=Math.pow(Math.max(0,-Math.sin(F)),4.5)*R,N=yt(1-Math.hypot((p-.5)*1.9,(g-.64)*2.3),0,1);L=yt(I*R*.65+N*.24,0,1),T=yt(A*.96,0,1),w=yt(.42+I*R*.42-A*.32+N*.18,0,1)}else if(i==="phone")L=0,T=0,w=r==="A"?.52+x*.04:.5+x*.1;else if(i==="tv"){const S=c?.screenRegion?c.screenRegion[M]===1:!1;L=S?1:0,T=0,w=S?.38:.58+x*.12}else{const S=Math.hypot((p-.5)*2,(g-.5)*2),_=Math.sin(S*28)*.5+.5;L=yt(_*.4,0,1),T=0,w=yt(.48+x*.32+_*.18,0,1)}if(c?.baseCool){const S=M*4;l[S]=c.baseCool[S],l[S+1]=c.baseCool[S+1],l[S+2]=c.baseCool[S+2],l[S+3]=255}const D=c?.screenRegion&&c.screenRegion[M]===1?255:0;h[y]=Math.round(yt(L,0,1)*255),h[y+1]=Math.round(yt(T,0,1)*255),h[y+2]=D,h[y+3]=Math.round(yt(w,0,1)*255)}}return a.putImageData(o,0,0),{width:e,height:n,baseCanvas:s,auxData:h}}function ux(i,t,e,n,r,s=.5,a=!1,o="pbr",l=0){const{width:c,height:h,face:u,mottle:d,fineGrain:f,detail:g,crease:v,relief:m,mask:p,baseCool:M,baseHot:y,crackMap:x,screenRegion:L,imageData:T,ctx:w,bumpImageData:D,bumpCtx:S,roughImageData:_,roughCtx:R}=i,F=T.data,I=D.data,A=_.data,N=o==="pbr"&&!a,z=o==="pixel"?3:1;let W=0;for(let Z=0;Z<e.length;Z+=1)e[Z]>W&&(W=e[Z]);const K=t==="phone"&&u==="A"&&Math.max(W,l)>.24&&y?y:M;for(let Z=0;Z<h;Z+=1){const at=z>1?Math.floor(Z/z)*z:Z,ut=at/Math.max(1,h-1),Mt=z>1?Math.floor(Z/z):Z;for(let q=0;q<c;q+=1){const et=z>1?Math.floor(q/z)*z:q,ft=et/Math.max(1,c-1),it=z>1?Math.floor(q/z):q,dt=Z*c+q,Dt=at*c+et,Tt=cx(e,n,r,ft,ut),Ht=yt((Tt-.18)/.54,0,1),X=yt(Tt+d[Dt]*(.11+Ht*.26)+f[Dt]*Ht*.08,0,1.5);let G;const P=g[Dt],bt=v[Dt];if(K){const ht=Dt*4,ot={r:K[ht],g:K[ht+1],b:K[ht+2]},It=o==="cel"?Fc(t,X):o==="pixel"?zc(t,X,it,Mt):kc(t,X),pt=L!==null&&L[Dt]===1;if(t==="phone"&&u==="A"){const C=yt((X-.22)/.78,0,.76),b=o==="cel"?X<.72?{r:238,g:184,b:84}:X<1.08?{r:214,g:132,b:36}:{r:34,g:24,b:22}:ue({r:224,g:158,b:56},{r:148,g:76,b:20},yt((X-.45)/.62,0,1));if(G=ue(ot,b,C),X>1.02){const V=yt((X-1.02)/.24,0,1),j=yt(V*1.18+d[Dt]*.5,0,1);j>.28&&(G=ue(G,{r:16,g:14,b:16},yt((j-.28)*1.45,0,.96))),pt&&j>.22&&j<.44&&Math.abs(f[Dt])>.32&&(G=f[Dt]>0?{r:64,g:255,b:142}:{r:255,g:64,b:168});const st=x?x[Dt]:0;st>.16&&V>.08&&(G=ue(G,{r:242,g:246,b:255},yt(st*(.65+V*.55),0,.94)))}}else if(t==="tv"&&u==="A")if(pt){const C=ti(it+Math.round(Tt*7),Mt,303),b=yt((X-.24)/.52,0,.72),V=C>.5?235:46,j=ue(ot,{r:V,g:V*.96,b:V*.88},b*.55),st=yt((X-.34)/.68,0,.78);if(G=ue(j,It,st),X>1.06){const Q=yt((X-1.06)/.24,0,1);G=ue(G,{r:20,g:18,b:18},Q*.92)}}else{const C=yt((X-.16)/.74,0,.88);G=ue(ot,It,C)}else if(t==="mini-pan"){const C=yt((X-.18)/.66,0,.82);G=ue(ot,It,C),X>.65&&X<1.12&&(G=ue(G,{r:224,g:146,b:44},P*.28))}else if(t==="gyoza"){const C=yt((X-.14)/.72,0,.88);if(G=ue(ot,It,C),bt>.22){const b=X>.72?{r:102,g:48,b:14}:{r:162,g:128,b:82};G=ue(G,b,yt((bt-.22)*.65,0,.5))}}else{const C=yt((X-.16)/.72,0,.84);G=ue(ot,It,C)}if(o==="cel"&&s>.1&&X<1.08)Math.exp(-Math.pow((ft-.28)*9.5,2)-Math.pow((ut-.24)*11.5,2))+Math.exp(-Math.pow((ft-.42)*15,2)-Math.pow((ut-.18)*15,2))*.65>.48&&(G=ue(G,{r:255,g:252,b:240},.52));else if(o==="pixel")G={r:Math.round(G.r/24)*24,g:Math.round(G.g/24)*24,b:Math.round(G.b/24)*24};else if(o==="pbr"){const C=f[Dt]*Ht*18;if(G.r=yt(G.r+C,0,255),G.g=yt(G.g+C*.84,0,255),G.b=yt(G.b+C*.62,0,255),s>.05&&X<1.14){const b=Math.max(0,d[Dt]+.14)*s*(1-yt((X-.9)/.28,0,1));G.r=Math.min(255,G.r+b*36),G.g=Math.min(255,G.g+b*26),G.b=Math.min(255,G.b+b*12)}}}else if(o==="cel"){if(G=Fc(t,X),t==="steak"&&P>.25){const ht=X<.7?{r:252,g:236,b:214}:X<1.15?{r:236,g:176,b:86}:{r:108,g:58,b:28};G=ue(G,ht,P>.48?.85:.45)}else if(t==="gyoza"&&P>.2){const ht=u==="A"?X>.56?{r:216,g:126,b:32}:{r:255,g:244,b:212}:X>.68?{r:204,g:112,b:28}:{r:255,g:250,b:236};G=ue(G,ht,.42)}bt>.3&&(G=ue(G,t==="gyoza"?{r:96,g:64,b:38}:{r:58,g:38,b:26},yt((bt-.3)*1.45,0,.76))),s>.1&&X<1.08&&Math.exp(-Math.pow((ft-.32)*8.5,2)-Math.pow((ut-.32)*11,2))+Math.exp(-Math.pow((ft-.46)*15,2)-Math.pow((ut-.26)*15,2))*.7>.42&&(G=ue(G,{r:255,g:252,b:238},.75))}else if(o==="pixel")G=zc(t,X,it,Mt),t==="steak"&&P>.38?G=X<.72?{r:244,g:226,b:204}:{r:218,g:158,b:74}:t==="gyoza"&&bt>.42&&(G=X>.7?{r:126,g:64,b:20}:{r:194,g:176,b:142}),s>.15&&X<1.12&&d[Dt]>.25&&(it+Mt&3)===0&&(G={r:Math.min(255,G.r+42),g:Math.min(255,G.g+34),b:Math.min(255,G.b+16)});else{if(G=kc(t,X),t==="steak"&&P>.01){const ot=X<.72?ue({r:246,g:232,b:216},{r:222,g:164,b:84},X/.72):ue({r:222,g:164,b:84},{r:86,g:42,b:16},(X-.72)/.6);G=ue(G,ot,P*(X>1.2?.32:.82))}else if(t==="gyoza"&&P>.01){const ot=u==="A"?X>.5?{r:194,g:108,b:26}:{r:252,g:242,b:216}:X>.65?{r:184,g:98,b:24}:{r:255,g:249,b:236};if(G=ue(G,ot,P*.48),bt>.05){const It=X>.75?{r:106,g:50,b:16}:{r:178,g:158,b:126};G=ue(G,It,bt*.64)}}const ht=f[Dt]*Ht*26;if(G.r=yt(G.r+ht,0,255),G.g=yt(G.g+ht*.82,0,255),G.b=yt(G.b+ht*.58,0,255),s>.05&&X<1.16){const ot=Math.max(0,d[Dt]+.16)*s*(1-yt((X-.92)/.28,0,1));G.r=Math.min(255,G.r+ot*44),G.g=Math.min(255,G.g+ot*32),G.b=Math.min(255,G.b+ot*14)}}const tt=dt*4;if(F[tt]=G.r,F[tt+1]=G.g,F[tt+2]=G.b,F[tt+3]=a?Math.round(p[dt]*255):255,N){const ht=Ht*(.35+f[dt]*.55+Math.abs(d[dt])*.45),ot=X>1.12?yt((X-1.12)/.25,0,1)*(.28-f[dt]*.4):0,It=x&&X>1.04?x[dt]*.4:0,pt=yt(m[dt]*.62+ht*.46-ot*.35-It,0,1),C=Math.round(pt*255);I[tt]=C,I[tt+1]=C,I[tt+2]=C,I[tt+3]=255;let b;t==="phone"&&u==="A"&&X<.4?b=nn(.1,.26,X/.4):X<.45?b=nn(.24,.34,X/.45):X<1.05?b=nn(.34,.52,(X-.45)/.6):b=nn(.52,.94,yt((X-1.05)/.26,0,1)),t==="steak"?b=yt(b-P*.12+f[dt]*.08,.16,.96):t==="mini-pan"?b=yt(b+.16+f[dt]*.1-s*.08,.28,.96):b=yt(b+f[dt]*.08-s*.06,.08,.96);const V=Math.round(b*255);A[tt]=V,A[tt+1]=V,A[tt+2]=V,A[tt+3]=255}}}w.putImageData(T,0,0),N&&(S.putImageData(D,0,0),R.putImageData(_,0,0))}function Ho(i,t,e,n="pbr"){const r=i.width,s=i.height,a=t.kind==="phone"?Math.max(r,120):Math.max(r,128),o=t.kind==="phone"?Math.max(s,210):Math.max(s,96),l=hx(t.kind,t.seed+(e==="B"?77:0),a,o,e),c=e==="A"?t.faceA:t.faceB,h=e==="A"?t.faceB:t.faceA;let u=0;for(let v=0;v<h.length;v+=1)h[v]>u&&(u=h[v]);ux(l,t.kind,c,t.cols,t.rows,.38,!1,n,u);const d=i.getContext("2d");if(!d)return;d.clearRect(0,0,r,s),d.imageSmoothingEnabled=n!=="pixel",d.save();const f=n==="cel"?"#1C1917":"rgba(28, 23, 21, 0.34)",g=n==="cel"?2.4:1.8;if(t.kind==="steak")d.beginPath(),d.moveTo(r*.12,s*.42),d.bezierCurveTo(r*.08,s*.14,r*.36,s*.05,r*.62,s*.12),d.bezierCurveTo(r*.88,s*.18,r*.96,s*.46,r*.88,s*.68),d.bezierCurveTo(r*.78,s*.92,r*.5,s*.88,r*.36,s*.82),d.bezierCurveTo(r*.18,s*.88,r*.06,s*.68,r*.12,s*.42),d.closePath(),d.clip(),d.drawImage(l.canvas,0,0,r,s),d.strokeStyle=f,d.lineWidth=g,d.stroke();else if(t.kind==="gyoza")d.beginPath(),d.moveTo(r*.04,s*.74),d.bezierCurveTo(r*.12,s*.18,r*.36,s*.06,r*.5,s*.08),d.bezierCurveTo(r*.64,s*.06,r*.88,s*.18,r*.96,s*.74),d.bezierCurveTo(r*.82,s*.88,r*.66,s*.64,r*.5,s*.64),d.bezierCurveTo(r*.34,s*.64,r*.18,s*.88,r*.04,s*.74),d.closePath(),d.clip(),d.drawImage(l.canvas,0,0,r,s),d.strokeStyle=f,d.lineWidth=g,d.stroke();else if(t.kind==="phone"){const v=Math.min(r*.58,s*.56),m=s*.92,p=(r-v)*.5,M=(s-m)*.5;Ee(d,p,M,v,m,v*.18),d.clip(),d.drawImage(l.canvas,p,M,v,m),d.strokeStyle=f,d.lineWidth=g,d.stroke()}else if(t.kind==="tv"){d.strokeStyle="#383532",d.lineWidth=2,d.beginPath(),d.moveTo(r*.5,s*.22),d.lineTo(r*.34,s*.05),d.moveTo(r*.5,s*.22),d.lineTo(r*.66,s*.05),d.stroke(),d.fillStyle="#383532",d.beginPath(),d.arc(r*.34,s*.05,2.2,0,Math.PI*2),d.arc(r*.66,s*.05,2.2,0,Math.PI*2),d.fill();const v=r*.14,m=s*.2,p=r*.72,M=s*.72;Ee(d,v,m,p,M,10),d.clip(),d.drawImage(l.canvas,v,m,p,M),d.strokeStyle=f,d.lineWidth=g,d.stroke()}else{const v=Math.min(r*.34,s*.42),m=r*.4,p=s*.5;Ee(d,m+v*.76,p-v*.18,v*.92,v*.36,v*.16),d.fillStyle="#2B3037",d.fill(),d.strokeStyle=f,d.lineWidth=1.4,d.stroke(),d.beginPath(),d.ellipse(m+v*1.46,p,v*.11,v*.06,0,0,Math.PI*2),d.fillStyle="#ECE6DA",d.fill(),d.beginPath(),d.arc(m,p,v,0,Math.PI*2),d.clip(),d.drawImage(l.canvas,m-v,p-v,v*2,v*2),d.strokeStyle=f,d.lineWidth=g,d.stroke()}d.restore()}function dx(i){switch(i){case"steak":return 0;case"gyoza":return 1;case"phone":return 2;case"tv":return 3;case"mini-pan":return 4}}function Nc(i,t){const e=new Uint8Array(i*t*4);for(let r=0;r<i*t;r+=1)e[r*4+3]=255;const n=new Ur(e,i,t,Xe,sn);return n.minFilter=Ae,n.magFilter=Ae,n.wrapS=Nn,n.wrapT=Nn,n.generateMipmaps=!1,n.flipY=!1,n.colorSpace=cn,n.needsUpdate=!0,{texture:n,data:e}}function _r(i,t){const{data:e,texture:n}=i,r=t.length;let s=0,a=0,o=!1;for(let l=0;l<r;l+=1){const c=t[l];a+=c,c>s&&(s=c);const h=c<=0?0:c>=1.5?1:c/1.5,u=Math.round(h*255),d=l*4;e[d]!==u&&(e[d]=u,e[d+1]=u,e[d+2]=u,o=!0)}return o&&(n.needsUpdate=!0),{maxCook:s,avgCook:r>0?a/r:0,changed:o}}const fx=`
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
`;function px(i){const t=i==="pbr"?0:i==="cel"?1:2;return`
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
`}function Fa(i,t,e){const n=`sizzle-maillard-${t}-v1`;i.customProgramCacheKey=()=>n,i.onBeforeCompile=r=>{r.uniforms.uThermalMap=e.uThermalMap,r.uniforms.uAuxMap=e.uAuxMap,r.uniforms.uGridSize=e.uGridSize,r.uniforms.uFoodKind=e.uFoodKind,r.uniforms.uFaceIndex=e.uFaceIndex,r.uniforms.uSeed=e.uSeed,r.uniforms.uTime=e.uTime,r.uniforms.uOilSheen=e.uOilSheen,r.uniforms.uAmbientHeat=e.uAmbientHeat,r.uniforms.uMaxCook=e.uMaxCook,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vMaillardUv;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMaillardUv = uv;`);let s=r.fragmentShader.replace("#include <common>",`#include <common>
${fx}`).replace("#include <map_fragment>",px(t)).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += szEmissive;`);t==="pbr"&&(s=s.replace("#include <roughnessmap_fragment>","float roughnessFactor = szRoughness;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = szPerturbNormal(-vViewPosition, normal, szBumpHeight, faceDirection);`)),r.fragmentShader=s}}function Bc(i){const t={uThermalMap:{value:i.thermalTex},uAuxMap:{value:i.auxTex},uGridSize:{value:new nt(i.cols,i.rows)},uFoodKind:{value:dx(i.kind)},uFaceIndex:{value:i.face==="A"?0:1},uSeed:{value:i.seed},uTime:{value:0},uOilSheen:{value:.54},uAmbientHeat:{value:0},uMaxCook:{value:0}},e=new $h({map:i.baseTex,roughness:.42,metalness:i.kind==="mini-pan"?i.face==="A"?.36:.42:i.kind==="phone"?i.face==="A"?.14:.26:.02,clearcoat:i.kind==="phone"&&i.face==="A"?.65:.18,clearcoatRoughness:.24,envMapIntensity:i.kind==="phone"?1.2:.9});Fa(e,"pbr",t);const n=new Te({map:i.baseTex,gradientMap:i.celGradientMap});Fa(n,"cel",t);const r=new Te({map:i.baseTex,gradientMap:i.pixelGradientMap});return Fa(r,"pixel",t),{pbr:e,cel:n,pixel:r,uniforms:t}}const za=`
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
  wallMask = 1.0 - smoothstep(${(We*.89).toFixed(3)}, ${(We*.945).toFixed(3)}, panR);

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
`;function mx(){const i={uTime:{value:0},uOilCenter:{value:new nt(0,0)},uOilRadius:{value:.48},uOilFlow:{value:new nt(0,0)},uSizzleHeat:{value:.5},uOpacity:{value:1},uFoodContacts:{value:[new te,new te,new te,new te]},uContactCount:{value:0}},t=new $h({color:16763992,roughness:.04,metalness:.06,clearcoat:1,clearcoatRoughness:.02,ior:1.47,reflectivity:1,envMapIntensity:2.5,transparent:!0,opacity:.92,depthWrite:!1});t.customProgramCacheKey=()=>"sizzle-oil-pbr-v1",t.onBeforeCompile=r=>{r.uniforms.uTime=i.uTime,r.uniforms.uOilCenter=i.uOilCenter,r.uniforms.uOilRadius=i.uOilRadius,r.uniforms.uOilFlow=i.uOilFlow,r.uniforms.uSizzleHeat=i.uSizzleHeat,r.uniforms.uOpacity=i.uOpacity,r.uniforms.uFoodContacts=i.uFoodContacts,r.uniforms.uContactCount=i.uContactCount,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPanXZ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPanXZ = vec2(position.x, -position.y);`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
${za}`).replace("#include <map_fragment>",`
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
totalEmissiveRadiance += szOilEmissive;`)};const e=new yn({uniforms:{uTime:i.uTime,uOilCenter:i.uOilCenter,uOilRadius:i.uOilRadius,uOilFlow:i.uOilFlow,uSizzleHeat:i.uSizzleHeat,uOpacity:i.uOpacity,uFoodContacts:i.uFoodContacts,uContactCount:i.uContactCount},vertexShader:`
      varying vec2 vPanXZ;
      void main() {
        vPanXZ = vec2(position.x, -position.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${za}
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
    `,transparent:!0,depthWrite:!1,toneMapped:!1}),n=new yn({uniforms:{uTime:i.uTime,uOilCenter:i.uOilCenter,uOilRadius:i.uOilRadius,uOilFlow:i.uOilFlow,uSizzleHeat:i.uSizzleHeat,uOpacity:i.uOpacity,uFoodContacts:i.uFoodContacts,uContactCount:i.uContactCount},vertexShader:`
      varying vec2 vPanXZ;
      void main() {
        vPanXZ = vec2(position.x, -position.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${za}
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
    `,transparent:!0,depthWrite:!1,toneMapped:!1});return{pbr:t,cel:e,pixel:n,uniforms:i}}function Fn(i,t,e){return i<t?t:i>e?e:i}function Oc(i){const t=i.length,e=new Uint8Array(t*4);for(let r=0;r<t;r+=1){const s=Fn(Math.round(i[r]),0,255);e[r*4]=s,e[r*4+1]=s,e[r*4+2]=s,e[r*4+3]=255}const n=new Ur(e,t,1,Xe);return n.minFilter=ee,n.magFilter=ee,n.generateMipmaps=!1,n.colorSpace=cn,n.needsUpdate=!0,n}function Ua(i,t){const e=i.getAttribute("position"),n=i.getAttribute("normal");let r=null,s=n;s||(r=i.clone(),r.computeVertexNormals(),s=r.getAttribute("normal"));const a=new Map,o=e.count,l=new Array(o);for(let u=0;u<o;u+=1){const d=e.getX(u),f=e.getY(u),g=e.getZ(u),v=`${Math.round(d*2e3)},${Math.round(f*2e3)},${Math.round(g*2e3)}`;l[u]=v;const m=s.getX(u),p=s.getY(u),M=s.getZ(u),y=a.get(v);y?(y[0]+=m,y[1]+=p,y[2]+=M):a.set(v,[m,p,M])}const c=new Float32Array(o*3);for(let u=0;u<o;u+=1){const d=a.get(l[u]),f=Math.hypot(d[0],d[1],d[2])||1;c[u*3]=e.getX(u)+d[0]/f*t,c[u*3+1]=e.getY(u)+d[1]/f*t,c[u*3+2]=e.getZ(u)+d[2]/f*t}const h=new Ye;return h.setAttribute("position",new qe(c,3)),i.index&&h.setIndex(i.index.clone()),r&&r.dispose(),h}function gx(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=256,n.height=256;const r=n.getContext("2d");e.fillStyle="#ECE6DA",e.fillRect(0,0,256,256),r.fillStyle="#808080",r.fillRect(0,0,256,256);for(let l=0;l<256;l+=3){const c=l%6===0;e.fillStyle=c?"rgba(126, 110, 90, 0.07)":"rgba(255, 252, 245, 0.2)",e.fillRect(0,l,256,1),r.fillStyle=c?"#6e6e6e":"#969696",r.fillRect(0,l,256,1)}for(let l=0;l<256;l+=3){const c=l%6===0;e.fillStyle=c?"rgba(122, 106, 86, 0.06)":"rgba(255, 250, 240, 0.16)",e.fillRect(l,0,1,256),r.fillStyle=c?"#707070":"#909090",r.fillRect(l,0,1,256)}let s=4219;for(let l=0;l<820;l+=1){s=s*16807%2147483647;const c=s%256;s=s*16807%2147483647;const h=s%256;e.fillStyle=l%2===0?"rgba(105, 90, 72, 0.08)":"rgba(255, 255, 255, 0.12)",e.fillRect(c,h,2,1)}const a=new Le(t);a.wrapS=Fe,a.wrapT=Fe,a.repeat.set(9,9),a.colorSpace=he;const o=new Le(n);return o.wrapS=Fe,o.wrapT=Fe,o.repeat.set(9,9),{map:a,bumpMap:o}}function vx(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#F6F0E1",e.fillRect(0,0,256,256),e.fillStyle="rgba(218, 194, 158, 0.34)",e.fillRect(0,0,256,64),e.fillRect(0,128,256,64),e.fillRect(0,0,64,256),e.fillRect(128,0,64,256),e.strokeStyle="rgba(92, 74, 58, 0.24)",e.lineWidth=1.6;for(const s of[0,64,128,192]){e.beginPath();for(let a=0;a<=256;a+=16){const o=Math.sin(a*.08+s)*1.1;a===0?e.moveTo(a,s+o):e.lineTo(a,s+o)}e.stroke(),e.beginPath();for(let a=0;a<=256;a+=16){const o=Math.cos(a*.08+s)*1.1;a===0?e.moveTo(s+o,a):e.lineTo(s+o,a)}e.stroke()}let n=31337;e.fillStyle="rgba(84, 68, 52, 0.08)";for(let s=0;s<420;s+=1){n=n*16807%2147483647;const a=n%256;n=n*16807%2147483647;const o=n%256;e.fillRect(a,o,2,2)}const r=new Le(t);return r.wrapS=Fe,r.wrapT=Fe,r.repeat.set(8,8),r.colorSpace=he,r}function xx(){const t=document.createElement("canvas");t.width=32,t.height=32;const e=t.getContext("2d"),n=16;for(let s=0;s<2;s+=1)for(let a=0;a<2;a+=1){const o=(a+s)%2===0;e.fillStyle=o?"#EFE4CF":"#DFCFAF",e.fillRect(a*n,s*n,n,n),e.fillStyle=o?"#F8F0DF":"#E9DCBE",e.fillRect(a*n,s*n,n,1),e.fillRect(a*n,s*n,1,n),e.fillStyle=o?"#D6C6A6":"#C8B592",e.fillRect(a*n,s*n+n-1,n,1),e.fillRect(a*n+n-1,s*n,1,n)}const r=new Le(t);return r.wrapS=Fe,r.wrapT=Fe,r.repeat.set(14,14),r.minFilter=ee,r.magFilter=ee,r.generateMipmaps=!1,r.colorSpace=he,r}function _x(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=e.createImageData(256,256),r=document.createElement("canvas");r.width=256,r.height=256;const s=r.getContext("2d"),a=s.createImageData(256,256);let o=9001;for(let D=0;D<256;D+=1)for(let S=0;S<256;S+=1){o=o*16807%2147483647;const _=o%255/255,R=Math.sin(S*.22+Math.cos(D*.17)*2.1)*.5+Math.cos(D*.24-Math.sin(S*.19)*1.9)*.5,F=_<.08?-.35:0,I=Fn(Math.round((.52+(_-.5)*.62+R*.14+F)*255),10,250),A=Fn(Math.round((.54+(1-_)*.24-R*.06)*255),85,225),N=(D*256+S)*4;n.data[N]=I,n.data[N+1]=I,n.data[N+2]=I,n.data[N+3]=255,a.data[N]=A,a.data[N+1]=A,a.data[N+2]=A,a.data[N+3]=255}e.putImageData(n,0,0),s.putImageData(a,0,0);const l=new Le(t);l.wrapS=Fe,l.wrapT=Fe,l.repeat.set(7,7);const c=new Le(r);c.wrapS=Fe,c.wrapT=Fe,c.repeat.set(7,7);const h=256,u=document.createElement("canvas");u.width=h,u.height=h;const d=u.getContext("2d"),f=d.createImageData(h,h),g=document.createElement("canvas");g.width=h,g.height=h;const v=g.getContext("2d"),m=v.createImageData(h,h),p=document.createElement("canvas");p.width=h,p.height=h;const M=p.getContext("2d"),y=M.createImageData(h,h);let x=17731;for(let D=0;D<h;D+=1){const S=D/(h-1)*2-1;for(let _=0;_<h;_+=1){const R=_/(h-1)*2-1,F=Math.hypot(R,S),I=Math.atan2(S,R);x=x*16807%2147483647;const A=x%255/255,N=Math.sin(F*110)*.5+.5,z=Math.sin(R*5.2+Math.cos(S*4.4))*.5+.5,W=Fn(1-F*.88,0,1),U=18+A*9+N*3+(1-W)*8,K=3,Z=(D*h+_)*4;f.data[Z]=Fn(Math.round(U+W*2),14,46),f.data[Z+1]=Fn(Math.round(U+1),15,48),f.data[Z+2]=Fn(Math.round(U+K),18,54),f.data[Z+3]=255;const at=Fn(.26+(1-W)*.3+(A-.5)*.16-z*.06,.18,.8),ut=Math.round(at*255);m.data[Z]=ut,m.data[Z+1]=ut,m.data[Z+2]=ut,m.data[Z+3]=255;const Mt=Fn(.5+(A-.5)*.44+(N-.5)*.14+Math.sin(I*14+F*18)*.04,.08,.92),q=Math.round(Mt*255);y.data[Z]=q,y.data[Z+1]=q,y.data[Z+2]=q,y.data[Z+3]=255}}d.putImageData(f,0,0),v.putImageData(m,0,0),M.putImageData(y,0,0);const L=new Le(u);L.colorSpace=he;const T=new Le(g),w=new Le(p);return{bumpMap:l,roughnessMap:c,floorMap:L,floorRoughnessMap:T,floorBumpMap:w}}function yx(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=e.createImageData(64,64);let r=6021;for(let a=0;a<4096;a+=1){r=r*16807%2147483647;const o=r%100,l=o<18?30:o>84?58:42,c=a*4;n.data[c]=l,n.data[c+1]=l+2,n.data[c+2]=l+7,n.data[c+3]=255}e.putImageData(n,0,0);const s=new Le(t);return s.wrapS=Fe,s.wrapT=Fe,s.repeat.set(3,3),s.minFilter=ee,s.magFilter=ee,s.generateMipmaps=!1,s.colorSpace=he,s}function Xi(i,t,e){const r=document.createElement("canvas");r.width=128,r.height=128;const s=r.getContext("2d"),a=s.createRadialGradient(128/2,128/2,2,128/2,128/2,128/2);a.addColorStop(0,i),a.addColorStop(.5,t),a.addColorStop(1,e),s.fillStyle=a,s.fillRect(0,0,128,128);const o=new Le(r);return o.colorSpace=he,o}function Mx(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=64/2,r=e.createRadialGradient(n-4,n-4,2,n,n,n-4);r.addColorStop(0,"rgba(255, 252, 232, 0.92)"),r.addColorStop(.45,"rgba(255, 224, 134, 0.52)"),r.addColorStop(.82,"rgba(242, 184, 75, 0.85)"),r.addColorStop(1,"rgba(242, 184, 75, 0.0)"),e.fillStyle=r,e.beginPath(),e.arc(n,n,n-3,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255, 255, 255, 0.96)",e.beginPath(),e.arc(n-7,n-7,5,0,Math.PI*2),e.fill();const s=new Le(t);return s.colorSpace=he,s}function Gc(i,t,e){const r=document.createElement("canvas");r.width=128,r.height=128;const s=r.getContext("2d"),a=[[64,58,30],[42,68,22],[86,68,22],[54,78,22],[76,78,20]];s.fillStyle=e;for(const[l,c,h]of a)s.beginPath(),s.arc(l,c,h+5,0,Math.PI*2),s.fill();s.fillStyle=i;for(const[l,c,h]of a)s.beginPath(),s.arc(l,c,h,0,Math.PI*2),s.fill();s.fillStyle=t,s.beginPath(),s.arc(64,80,26,.1*Math.PI,.9*Math.PI),s.fill();const o=new Le(r);return o.colorSpace=he,o}function Sx(){const t=document.createElement("canvas");t.width=96,t.height=96;const e=t.getContext("2d"),n=96/2,r=(a,o)=>{e.beginPath();for(let l=0;l<8;l+=1){const c=l/8*Math.PI*2-Math.PI/2,h=l%2===0?a:o,u=n+Math.cos(c)*h,d=n+Math.sin(c)*h;l===0?e.moveTo(u,d):e.lineTo(u,d)}e.closePath()};r(42,16),e.fillStyle="#1C1917",e.fill(),r(34,12),e.fillStyle="#FFCE47",e.fill(),r(19,7),e.fillStyle="#FFFDF2",e.fill();const s=new Le(t);return s.colorSpace=he,s}function yr(i,t,e){const r=document.createElement("canvas");r.width=8,r.height=8;const s=r.getContext("2d");e==="square"?(s.fillStyle=t,s.fillRect(1,1,6,6),s.fillStyle=i,s.fillRect(2,2,4,4)):(s.fillStyle=t,s.fillRect(2,1,4,6),s.fillRect(1,2,6,4),s.fillStyle=i,s.fillRect(2,2,4,4));const a=new Le(r);return a.minFilter=ee,a.magFilter=ee,a.generateMipmaps=!1,a.colorSpace=he,a}function bx(i,t,e){return new yn({uniforms:{tDiffuse:{value:i},uResolution:{value:new nt(t,e)},uColorSteps:{value:22},uDitherStrength:{value:.62}},vertexShader:`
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
    `,depthTest:!1,depthWrite:!1,toneMapped:!1})}function re(i,t,e){return i<t?t:i>e?e:i}function Hc(i,t){if(!i)return t;const e=Number.parseFloat(i.trim());return Number.isFinite(e)&&e>=0?e:t}function Vo(i,t,e){const n=Math.min(e,i*.9,t*.9),r=new rs;return r.moveTo(-i+n,-t),r.lineTo(i-n,-t),r.quadraticCurveTo(i,-t,i,-t+n),r.lineTo(i,t-n),r.quadraticCurveTo(i,t,i-n,t),r.lineTo(-i+n,t),r.quadraticCurveTo(-i,t,-i,t-n),r.lineTo(-i,-t+n),r.quadraticCurveTo(-i,-t,-i+n,-t),r}function Tx(i,t,e){if(i==="phone")return Vo(t,e,t*.28);if(i==="tv")return Vo(t,e,Math.min(t,e)*.22);if(i==="mini-pan"){const r=new rs;return r.absarc(0,0,t,0,Math.PI*2,!1),r}const n=new rs;return i==="steak"?(n.moveTo(-t*.84,-e*.14),n.bezierCurveTo(-t*.96,e*.56,-t*.42,e*.98,t*.16,e*.86),n.bezierCurveTo(t*.78,e*.74,t*1.02,e*.22,t*.84,-e*.34),n.bezierCurveTo(t*.66,-e*.86,t*.08,-e*.78,-t*.22,-e*.68),n.bezierCurveTo(-t*.58,-e*.82,-t*.92,-e*.54,-t*.84,-e*.14)):(n.moveTo(-t*1.04,-e*.42),n.bezierCurveTo(-t*.9,e*.68,-t*.36,e*1.16,0,e*1.12),n.bezierCurveTo(t*.36,e*1.16,t*.9,e*.68,t*1.04,-e*.42),n.bezierCurveTo(t*.78,-e*.88,t*.38,-e*.48,0,-e*.44),n.bezierCurveTo(-t*.38,-e*.48,-t*.78,-e*.88,-t*1.04,-e*.42)),n}function Ex(i){const t=Tx(i.kind,i.halfW,i.halfH),e=i.kind==="phone"?.0085:i.kind==="tv"?.02:i.kind==="mini-pan"?.012:Math.min(i.thickness*.3,.024),n=Math.max(.008,i.thickness-e*2),r=new Ji(t,{depth:n,bevelEnabled:!0,bevelThickness:e,bevelSize:e*(i.kind==="phone"?.65:.95),bevelSegments:i.kind==="phone"?2:3,curveSegments:i.kind==="gyoza"?32:i.kind==="mini-pan"?40:24});r.translate(0,0,-n*.5),r.rotateX(-Math.PI/2);const s=r.index!==null,a=s?r.toNonIndexed():r;if(s&&r.dispose(),i.kind==="gyoza"){const M=a.getAttribute("position");a.computeBoundingBox();const y=a.boundingBox,x=Math.max(.001,y.max.x-y.min.x),L=Math.max(.001,y.max.z-y.min.z),T=y.min.y,w=y.max.y,D=Math.max(.001,w-T);for(let S=0;S<M.count;S+=1){const _=M.getX(S),R=M.getY(S),F=M.getZ(S),I=re((R-T)/D,0,1);if(I>.28){const A=re((_-y.min.x)/x,0,1),N=re((F-y.min.z)/L,0,1),z=Math.sin(A*Math.PI),W=Math.sin(re(N,0,1)*Math.PI)*z,U=re(1-Math.abs(N-.24)/.28,0,1)*z,K=Math.sin((A-.5)*7*Math.PI),Z=(.018+K*.0085)*U,at=re((I-.28)/.72,0,1),ut=R+(W*.038+Z)*at;M.setY(S,ut),U>.1&&M.setZ(S,F+K*.0045*U*at)}}M.needsUpdate=!0}a.computeVertexNormals();const o=a.getAttribute("position"),l=a.getAttribute("normal"),c=o.count/3;a.computeBoundingBox();const h=a.boundingBox,u=Math.max(.001,h.max.x-h.min.x),d=Math.max(.001,h.max.z-h.min.z),f=[[],[],[]];for(let M=0;M<c;M+=1){const y=M*3,x=(l.getY(y)+l.getY(y+1)+l.getY(y+2))/3;x<-.52?f[0].push(M):x>.42?f[1].push(M):f[2].push(M)}const g=new Float32Array(o.count*3),v=new Float32Array(o.count*3),m=new Float32Array(o.count*2);let p=0;a.clearGroups();for(let M=0;M<3;M+=1){const y=f[M],x=p;for(let L=0;L<y.length;L+=1){const T=y[L];for(let w=0;w<3;w+=1){const D=T*3+w,S=o.getX(D),_=o.getY(D),R=o.getZ(D);g[p*3]=S,g[p*3+1]=_,g[p*3+2]=R,v[p*3]=l.getX(D),v[p*3+1]=l.getY(D),v[p*3+2]=l.getZ(D);const F=(S-h.min.x)/u,I=(R-h.min.z)/d,A=M===0?1-F:F,N=1-I;m[p*2]=re(A,0,1),m[p*2+1]=re(N,0,1),p+=1}}y.length>0&&a.addGroup(x,y.length*3,M)}return a.setAttribute("position",new qe(g,3)),a.setAttribute("normal",new qe(v,3)),a.setAttribute("uv",new qe(m,2)),a}function Mr(i,t){const e=t==="cel"?1.1:1,n=i==="steak"?new Pt(12078148):i==="gyoza"?new Pt(15919314):i==="phone"?new Pt(10266272):i==="tv"?new Pt(12956562):new Pt(2632755);return e!==1&&n.multiplyScalar(e),n}function wx(i,t){if(t==="cel")switch(i){case"steak":return new Pt(10112286);case"gyoza":return new Pt(14192180);case"phone":return new Pt(12877872);case"tv":return new Pt(13139500);case"mini-pan":return new Pt(12086820)}switch(i){case"steak":return new Pt(7223834);case"gyoza":return new Pt(12944696);case"phone":return new Pt(10906152);case"tv":return new Pt(10905636);case"mini-pan":return new Pt(10246687)}}function Ax(i){switch(i){case"phone":return[160,288];case"tv":return[192,160];case"mini-pan":return[160,160];case"gyoza":return[160,108];default:return[128,84]}}function Cx(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=128*.5,r=128*.52;e.fillStyle="#FFFFFF",e.beginPath();for(let o=0;o<=48;o+=1){const l=o/48*Math.PI*2,c=.92+.08*Math.sin(l*7)+.05*Math.cos(l*11),h=128*.45*c,u=128*.36*c,d=n+Math.cos(l)*h,f=r+Math.sin(l)*u;o===0?e.moveTo(d,f):e.lineTo(d,f)}e.closePath(),e.fill(),e.globalCompositeOperation="destination-out";let s=8841;for(let o=0;o<42;o+=1){s=s*16807%2147483647;const l=s%1e3/1e3*Math.PI*2;s=s*16807%2147483647;const c=.56+s%1e3/1e3*.34;s=s*16807%2147483647;const h=2.2+s%100/100*4.5,u=n+Math.cos(l)*128*.42*c,d=r+Math.sin(l)*128*.33*c;e.beginPath(),e.arc(u,d,h,0,Math.PI*2),e.fill()}e.globalCompositeOperation="source-over";const a=new Le(t);return a.colorSpace=he,a}function Rx(i,t){const e=new Gn(i*2.42,t*2.34);return e.rotateX(-Math.PI/2),e}class Px{container;renderer;scene;camera;envTex;hemiLight;sunKey;rimWarm;oilSpecLight;celGradientMap;pixelGradientMap;celOutlineMat;celFoodOutlineMat;panGroup;handleGroup;panFloorGlowMat;burnerGlowMat;oilMesh;oilStyleMats;plateGroup;resizeObserver=null;styledBindings=[];celOutlines=[];ownedTextures=[];ownedMaterials=[];ownedGeometries=[];foodGroup;foodVisuals=new Map;currentPresetKey="";particles=[];particleCursor=0;particleEmitAccum=0;bubbleEmitAccum=0;particleTexByStyle;foodShadowTex;gyozaSkirtTex;pixelTarget;pixelBlitScene;pixelBlitCamera;pixelBlitMat;pixelBufW=320;pixelBufH=240;artStyle;plateBlend=0;particleSeed=777;baseCamPos=new k;baseCamLookAt=new k;lastImpulseTick=-1;hitstopRemain=0;hitstopSquashBoost=0;camRecoilY=0;camRecoilVy=0;camRecoilX=0;camRecoilVx=0;panLaunchBoost=0;tmpWorldPos=new k;tmpCharColor=new Pt(2300953);tmpVecA=new k;tmpVecB=new k;tmpVecC=new k;tmpPanCenter=new k;constructor(t,e="pbr"){this.container=t,this.artStyle=e,this.renderer=new ix({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=mh,this.renderer.toneMapping=so,this.renderer.toneMappingExposure=1.08,this.renderer.outputColorSpace=he,this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.renderer.domElement.style.touchAction="none",this.container.appendChild(this.renderer.domElement),this.scene=new zo,this.scene.background=new Pt("#ECE6DA");const n=new Oo(this.renderer);this.envTex=n.fromScene(new sx,.04).texture,this.scene.environment=this.envTex,this.scene.environmentIntensity=.65,n.dispose(),this.camera=new tn(34,1,.1,30),this.celGradientMap=this.trackTex(Oc([84,186,255])),this.pixelGradientMap=this.trackTex(Oc([72,138,204,255])),this.celOutlineMat=this.trackMat(new Qn({color:1841431,side:ze})),this.celFoodOutlineMat=this.trackMat(new Qn({color:1841431,side:ze})),this.hemiLight=new vp(16775920,10192752,.92),this.scene.add(this.hemiLight),this.sunKey=new cc(16774110,2.05),this.sunKey.position.set(2.8,5.8,2.4),this.sunKey.castShadow=!0,this.sunKey.shadow.mapSize.set(1024,1024),this.sunKey.shadow.camera.near=1,this.sunKey.shadow.camera.far=14,this.sunKey.shadow.camera.left=-3,this.sunKey.shadow.camera.right=3,this.sunKey.shadow.camera.top=3,this.sunKey.shadow.camera.bottom=-3,this.sunKey.shadow.bias=-8e-4,this.scene.add(this.sunKey),this.rimWarm=new cc(16763798,.72),this.rimWarm.position.set(-2.6,2.6,-2),this.scene.add(this.rimWarm),this.oilSpecLight=new Kh(16774364,1.55,8),this.oilSpecLight.position.set(1.15,2.6,1.05),this.scene.add(this.oilSpecLight);const r=gx();this.trackTex(r.map),this.trackTex(r.bumpMap);const s=this.trackTex(vx()),a=this.trackTex(xx()),o=this.trackGeo(new Gn(20,20)),l={pbr:this.trackMat(new ln({map:r.map,bumpMap:r.bumpMap,bumpScale:.008,roughness:.9,metalness:0})),cel:this.trackMat(new Te({map:s,gradientMap:this.celGradientMap})),pixel:this.trackMat(new Te({map:a,gradientMap:this.pixelGradientMap}))},c=new Gt(o,l[this.artStyle]);c.rotation.x=-Math.PI/2,c.position.y=-.46,c.receiveShadow=!0,this.scene.add(c),this.styledBindings.push({mesh:c,materials:l});const h=new Mn;h.position.y=-.446;const u={pbr:this.trackMat(new ln({color:2369324,roughness:.78,metalness:.38})),cel:this.trackMat(new Te({color:3488066,gradientMap:this.celGradientMap})),pixel:this.trackMat(new Te({color:3290688,gradientMap:this.pixelGradientMap}))},d=this.trackGeo(new Un(.86,.022,10,48)),f=new Gt(d,u[this.artStyle]);f.rotation.x=Math.PI/2,h.add(f),this.styledBindings.push({mesh:f,materials:u});const g=this.trackGeo(new Un(.46,.018,10,36)),v=new Gt(g,u[this.artStyle]);v.rotation.x=Math.PI/2,h.add(v),this.styledBindings.push({mesh:v,materials:u});const m=this.trackGeo(new Vn(.026,.02,.88));for(let it=0;it<6;it+=1){const dt=new Gt(m,u[this.artStyle]);dt.rotation.y=it/6*Math.PI,h.add(dt),this.styledBindings.push({mesh:dt,materials:u})}const p=this.trackTex(Xi("rgba(232, 83, 42, 0.76)","rgba(232, 118, 42, 0.30)","rgba(232, 83, 42, 0.0)"));this.burnerGlowMat=this.trackMat(new Qn({map:p,transparent:!0,depthWrite:!1,blending:Dr,opacity:.6}));const M=new Gt(this.trackGeo(new Gn(2.15,2.15)),this.burnerGlowMat);M.rotation.x=-Math.PI/2,M.position.y=.005,h.add(M),this.scene.add(h),this.panGroup=new Mn,this.scene.add(this.panGroup);const y=_x();this.trackTex(y.bumpMap),this.trackTex(y.roughnessMap),this.trackTex(y.floorMap),this.trackTex(y.floorRoughnessMap),this.trackTex(y.floorBumpMap);const x=this.trackTex(yx()),L={pbr:this.trackMat(new ln({color:2106152,roughness:.88,roughnessMap:y.roughnessMap,metalness:.44,bumpMap:y.bumpMap,bumpScale:.022,envMapIntensity:.85})),cel:this.trackMat(new Te({color:3488322,gradientMap:this.celGradientMap})),pixel:this.trackMat(new Te({map:x,color:12765394,gradientMap:this.pixelGradientMap}))},T={pbr:this.trackMat(new ln({color:3093563,roughness:.68,roughnessMap:y.roughnessMap,metalness:.56,bumpMap:y.bumpMap,bumpScale:.015,envMapIntensity:1.05})),cel:this.trackMat(new Te({color:4936028,gradientMap:this.celGradientMap})),pixel:this.trackMat(new Te({map:x,color:14476012,gradientMap:this.pixelGradientMap}))},w={pbr:this.trackMat(new ln({map:y.floorMap,roughness:.92,roughnessMap:y.floorRoughnessMap,metalness:.36,bumpMap:y.floorBumpMap,bumpScale:.018,envMapIntensity:1.15})),cel:this.trackMat(new Te({color:2961720,gradientMap:this.celGradientMap})),pixel:this.trackMat(new Te({map:x,color:11449534,gradientMap:this.pixelGradientMap}))},D=[new nt(0,-.055),new nt(.94,-.055),new nt(1.06,.02),new nt(1.13,gn+.015),new nt(1.095,gn+.03),new nt(1.045,gn+.015),new nt(1.005,.06),new nt(.955,0),new nt(0,0)],S=this.trackGeo(new Rs(D,72)),_=new Gt(S,L[this.artStyle]);_.castShadow=!0,_.receiveShadow=!0,this.panGroup.add(_),this.styledBindings.push({mesh:_,materials:L}),this.addCelOutline(_,S,.022);const R=this.trackGeo(new Ps(.955,64)),F=new Gt(R,w[this.artStyle]);F.rotation.x=-Math.PI/2,F.position.y=.002,F.receiveShadow=!0,this.panGroup.add(F),this.styledBindings.push({mesh:F,materials:w});const I=this.trackGeo(new Un(1.09,.022,12,72)),A=new Gt(I,T[this.artStyle]);A.rotation.x=Math.PI/2,A.position.y=gn+.014,this.panGroup.add(A),this.styledBindings.push({mesh:A,materials:T}),this.addCelOutline(A,I,.016),this.handleGroup=new Mn;const N=this.handleGroup;N.rotation.y=-Math.PI*.27;const z=new rs;z.moveTo(0,-.075),z.lineTo(.84,-.058),z.quadraticCurveTo(.98,0,.84,.058),z.lineTo(0,.075),z.closePath();const W=new Nr;W.absellipse(.76,0,.075,.028,0,Math.PI*2,!1,0),z.holes.push(W);const U=this.trackGeo(new Ji(z,{depth:.036,bevelEnabled:!0,bevelThickness:.012,bevelSize:.01,bevelSegments:2}));U.rotateX(-Math.PI/2);const K=new Gt(U,T[this.artStyle]);K.position.set(1.05,gn-.01,0),K.rotation.z=.14,K.castShadow=!0,N.add(K),this.styledBindings.push({mesh:K,materials:T}),this.addCelOutline(K,U,.018);const Z=this.trackGeo(new Un(.11,.024,10,24,Math.PI)),at=new Gt(Z,T[this.artStyle]);at.rotation.x=Math.PI/2,at.rotation.z=Math.PI/2,at.position.set(-1.07,gn-.01,0),at.castShadow=!0,N.add(at),this.styledBindings.push({mesh:at,materials:T}),this.addCelOutline(at,Z,.016),this.panGroup.add(N);const ut=this.trackTex(Xi("rgba(232, 83, 42, 0.30)","rgba(210, 96, 36, 0.10)","rgba(232, 83, 42, 0.0)"));this.panFloorGlowMat=this.trackMat(new Qn({map:ut,transparent:!0,depthWrite:!1,blending:Dr,opacity:.45}));const Mt=new Gt(this.trackGeo(new Ps(We*.92,48)),this.panFloorGlowMat);Mt.rotation.x=-Math.PI/2,Mt.position.y=.004,this.panGroup.add(Mt),this.oilStyleMats=mx(),this.trackMat(this.oilStyleMats.pbr),this.trackMat(this.oilStyleMats.cel),this.trackMat(this.oilStyleMats.pixel);const q={pbr:this.oilStyleMats.pbr,cel:this.oilStyleMats.cel,pixel:this.oilStyleMats.pixel};this.oilMesh=new Gt(this.trackGeo(new Ps(We*.945,72)),q[this.artStyle]),this.oilMesh.rotation.x=-Math.PI/2,this.oilMesh.position.y=.008,this.panGroup.add(this.oilMesh),this.styledBindings.push({mesh:this.oilMesh,materials:q}),this.foodGroup=new Mn,this.panGroup.add(this.foodGroup),this.plateGroup=this.createCeramicPlate(),this.plateGroup.position.set(0,-.445,0),this.plateGroup.visible=!1,this.scene.add(this.plateGroup);const et=this.trackTex(Mx());this.particleTexByStyle={pbr:{steam:this.trackTex(Xi("rgba(255, 251, 244, 0.56)","rgba(248, 242, 232, 0.22)","rgba(248, 242, 232, 0.0)")),smoke:this.trackTex(Xi("rgba(34, 28, 25, 0.78)","rgba(48, 40, 36, 0.36)","rgba(34, 28, 25, 0.0)")),spark:this.trackTex(Xi("rgba(255, 232, 148, 0.98)","rgba(244, 184, 72, 0.62)","rgba(242, 184, 75, 0.0)")),bubble:et},cel:{steam:this.trackTex(Gc("#FFFDF8","#E9E1D2","#1C1917")),smoke:this.trackTex(Gc("#48403D","#292321","#141110")),spark:this.trackTex(Sx()),bubble:et},pixel:{steam:this.trackTex(yr("#FFFDF6","#DED5C6","puff")),smoke:this.trackTex(yr("#3E3634","#1E1A18","puff")),spark:this.trackTex(yr("#FFF2A6","#F29F28","square")),bubble:this.trackTex(yr("#FFF8CC","#F2B84B","square"))}},this.foodShadowTex=this.trackTex(Xi("rgba(14, 12, 10, 0.62)","rgba(14, 12, 10, 0.28)","rgba(14, 12, 10, 0.0)")),this.gyozaSkirtTex=this.trackTex(Cx());for(let it=0;it<84;it+=1){const dt=this.trackMat(new Nh({map:this.particleTexByStyle[this.artStyle].steam,transparent:!0,opacity:0,depthWrite:!1})),Dt=new kf(dt);Dt.visible=!1,this.scene.add(Dt),this.particles.push({active:!1,kind:"steam",x:0,y:0,z:0,vx:0,vy:0,vz:0,age:0,life:1,scale0:.1,scale1:.4,sprite:Dt,mat:dt})}this.pixelTarget=this.createPixelRenderTarget(this.pixelBufW,this.pixelBufH),this.pixelBlitScene=new zo,this.pixelBlitCamera=new ol(-1,1,1,-1,0,1),this.pixelBlitMat=this.trackMat(bx(this.pixelTarget.texture,this.pixelBufW,this.pixelBufH));const ft=new Gt(this.trackGeo(new Gn(2,2)),this.pixelBlitMat);this.pixelBlitScene.add(ft),this.applyArtStyle(this.artStyle),this.resize(),window.addEventListener("resize",this.resize),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>{this.resize()}),this.resizeObserver.observe(this.container))}getDomElement(){return this.renderer.domElement}getArtStyle(){return this.artStyle}setArtStyle(t){this.artStyle!==t&&(this.artStyle=t,this.applyArtStyle(t))}applyArtStyle(t){t==="pbr"?(this.scene.background=new Pt("#ECE6DA"),this.scene.environment=this.envTex,this.scene.environmentIntensity=.65,this.renderer.toneMapping=so,this.renderer.toneMappingExposure=1.08,this.hemiLight.intensity=.92,this.sunKey.intensity=2.05,this.rimWarm.intensity=.72,this.oilSpecLight.intensity=1.55,this.renderer.domElement.style.imageRendering="auto"):t==="cel"?(this.scene.background=new Pt("#F5EFE0"),this.scene.environment=null,this.scene.environmentIntensity=0,this.renderer.toneMapping=Tn,this.renderer.toneMappingExposure=1,this.hemiLight.intensity=.85,this.sunKey.intensity=1.85,this.rimWarm.intensity=.22,this.oilSpecLight.intensity=0,this.renderer.domElement.style.imageRendering="auto"):(this.scene.background=new Pt("#E8DEC8"),this.scene.environment=null,this.scene.environmentIntensity=0,this.renderer.toneMapping=Tn,this.renderer.toneMappingExposure=1,this.hemiLight.intensity=.82,this.sunKey.intensity=1.9,this.rimWarm.intensity=.35,this.oilSpecLight.intensity=0,this.renderer.domElement.style.imageRendering="pixelated");for(const s of this.styledBindings)s.mesh.material=s.materials[t];const e=t==="cel";for(const s of this.celOutlines)s.visible=e;const n=t==="pixel";for(const s of this.foodVisuals.values()){const a=s.styles[t];s.mesh.material=[a.matA,a.matB,a.matSide],s.outlineMesh.visible=e;for(const o of s.extraMeshes)o.mesh.material=o.mats[t],o.outline&&(o.outline.visible=e);s.gyozaSkirt&&(s.gyozaSkirt.mesh.material=s.gyozaSkirt.mats[t]),s.baseTexA.minFilter=n?ee:xn,s.baseTexA.magFilter=n?ee:Ae,s.baseTexA.generateMipmaps=!n,s.baseTexA.needsUpdate=!0,s.baseTexB.minFilter=n?ee:xn,s.baseTexB.magFilter=n?ee:Ae,s.baseTexB.generateMipmaps=!n,s.baseTexB.needsUpdate=!0}const r=this.particleTexByStyle[t];for(const s of this.particles)if(s.active){if(s.kind==="bubble"&&t==="cel"){s.active=!1,s.sprite.visible=!1;continue}s.mat.map=r[s.kind],s.mat.needsUpdate=!0}}resize=()=>{const t=Math.max(1,this.container.clientWidth),e=Math.max(1,this.container.clientHeight),n=t/e;this.renderer.setSize(t,e,!1),this.camera.aspect=n;const r=e>t?272:244,s=Math.max(180,Math.min(280,r)),a=Math.max(120,Math.round(s*n));if(a!==this.pixelBufW||s!==this.pixelBufH){this.pixelBufW=a,this.pixelBufH=s;const U=this.pixelTarget;this.pixelTarget=this.createPixelRenderTarget(a,s),this.pixelBlitMat.uniforms.tDiffuse.value=this.pixelTarget.texture,this.pixelBlitMat.uniforms.uResolution.value.set(a,s),U.dispose()}const o=typeof window<"u"?window.getComputedStyle(this.container):null,l=Hc(o?.getPropertyValue("--hud-top-h"),t<=780?96:68),c=Hc(o?.getPropertyValue("--hud-bottom-h"),t<=560?116:92),h=Math.max(e*.42,e-l-c),u=re(h/e,.42,.96),d=re((c-l)/e,-.35,.35),f=re((1.45-n)/(1.45-.58),0,1),g=f*f*(3-2*f),v=ds.lerp(-Math.PI*.18,-Math.PI*.35,g);this.handleGroup.rotation.y=v;const m=ds.lerp(33,35.5,g),p=ds.degToRad(ds.lerp(58.5,62.5,g)),M=this.tmpVecA.set(0,Math.sin(p),Math.cos(p)).normalize(),y=this.tmpVecB.set(1,0,0),x=this.tmpVecC.crossVectors(M,y).normalize(),L=Math.tan(ds.degToRad(m)*.5),T=L*u*.94,w=L*n*.94,D=this.tmpPanCenter.set(.06*(1-g),.1,.08),S=Math.cos(v),_=-Math.sin(v);let R=3.8;const F=(U,K,Z)=>{const at=U-D.x,ut=K-D.y,Mt=Z-D.z,q=at*y.x+ut*y.y+Mt*y.z,et=at*x.x+ut*x.y+Mt*x.z,ft=at*M.x+ut*M.y+Mt*M.z,it=ft+Math.abs(q)/Math.max(.05,w),dt=ft+Math.abs(et)/Math.max(.05,T);it>R&&(R=it),dt>R&&(R=dt)},I=1.2;for(let U=0;U<16;U+=1){const K=U/16*Math.PI*2,Z=Math.cos(K)*I,at=Math.sin(K)*I;F(Z,.06,at),F(Z,.44,at)}for(const U of[1.45,2.04]){const K=S*U,Z=_*U;F(K-_*.08,.48,Z+S*.08),F(K+_*.08,.48,Z-S*.08)}F(-S*1.24,.42,-_*1.24),F(0,.92,0);const A=d*R*L,N=D.x-x.x*A,z=D.y-x.y*A,W=D.z-x.z*A;this.camera.fov=m,this.baseCamPos.set(N+M.x*R,z+M.y*R,W+M.z*R),this.baseCamLookAt.set(N,z,W),this.camera.position.copy(this.baseCamPos),this.camera.lookAt(this.baseCamLookAt),this.camera.updateProjectionMatrix()};syncAndRender(t,e){const n=`${t.presetId}:${t.bodies.map(T=>T.id).join(",")}`;n!==this.currentPresetKey&&(this.rebuildFoodVisuals(t),this.currentPresetKey=n);const r=t.phase==="plated"?1:0;this.plateBlend+=(r-this.plateBlend)*Math.min(1,e*6.5);const s=this.plateBlend>.01;if(this.plateGroup.visible=s,t.tick!==this.lastImpulseTick&&(this.lastImpulseTick=t.tick,t.phase==="cooking")){if(t.events.flipLaunched>0&&(this.panLaunchBoost=Math.max(this.panLaunchBoost,.035),this.camRecoilVy+=.14),t.events.landedImpact>.6){const T=re((t.events.landedImpact-.5)/2.6,.25,1);this.hitstopRemain=Math.max(this.hitstopRemain,.033),this.hitstopSquashBoost=Math.max(this.hitstopSquashBoost,.22*T),this.camRecoilVy-=.42*T}if(t.events.rimImpact>.25){const T=re(t.events.rimImpact,.25,1),w=Math.abs(t.events.sizzlePanX)>.08?Math.sign(t.events.sizzlePanX):Math.abs(t.tiltX)>.02?Math.sign(t.tiltX):1;this.camRecoilVx+=w*.26*T,this.camRecoilVy-=.1*T}}const a=Math.min(e,.05);this.hitstopRemain>0?this.hitstopRemain=Math.max(0,this.hitstopRemain-a):(this.hitstopSquashBoost*=Math.exp(-18*a),this.hitstopSquashBoost<.002&&(this.hitstopSquashBoost=0)),this.panLaunchBoost*=Math.exp(-16*a),this.panLaunchBoost<4e-4&&(this.panLaunchBoost=0);const o=28;this.camRecoilVy+=(-420*this.camRecoilY-o*this.camRecoilVy)*a,this.camRecoilY=re(this.camRecoilY+this.camRecoilVy*a,-.022,.016),this.camRecoilVx+=(-420*this.camRecoilX-o*this.camRecoilVx)*a,this.camRecoilX=re(this.camRecoilX+this.camRecoilVx*a,-.016,.016),Math.abs(this.camRecoilY)<1e-4&&Math.abs(this.camRecoilVy)<.001&&(this.camRecoilY=0,this.camRecoilVy=0),Math.abs(this.camRecoilX)<1e-4&&Math.abs(this.camRecoilVx)<.001&&(this.camRecoilX=0,this.camRecoilVx=0),this.camera.position.set(this.baseCamPos.x+this.camRecoilX,this.baseCamPos.y+this.camRecoilY,this.baseCamPos.z),this.camera.lookAt(this.baseCamLookAt.x+this.camRecoilX*.45,this.baseCamLookAt.y+this.camRecoilY*.45,this.baseCamLookAt.z);const l=.14,c=-this.plateBlend*3.1;this.panGroup.position.set(c+this.camRecoilX*.4,l+t.panKickZ*.28+this.panLaunchBoost,0),this.panGroup.rotation.set(t.tiltY*(1-this.plateBlend),0,-t.tiltX*(1-this.plateBlend)),s&&(this.plateGroup.position.set((1-this.plateBlend)*2.6,-.445,0),this.plateGroup.scale.setScalar(.96+.12*this.plateBlend));const h=.92+Math.sin(t.time*9)*.08,u=re((t.panHeat-.35)/1.05,0,1);this.burnerGlowMat.opacity=(.22+u*.62)*h*(1-this.plateBlend),this.panFloorGlowMat.opacity=(.14+u*.42)*h*(1-this.plateBlend);const d=t.oil.radius*1.08,f=Math.max(.05,We-d*.9),g=Math.hypot(t.oil.x,t.oil.y),v=g>f?t.oil.x/g*f:t.oil.x,m=g>f?t.oil.y/g*f:t.oil.y,p=this.oilStyleMats.uniforms;p.uTime.value=t.time,p.uOilCenter.value.set(v,m),p.uOilRadius.value=d,p.uOilFlow.value.set(t.oil.vx,t.oil.vy),p.uSizzleHeat.value=re(t.events.sizzleIntensity+u*.38,0,1.5),p.uOpacity.value=1-this.plateBlend;const M=p.uFoodContacts.value;let y=0;for(let T=0;T<t.bodies.length&&y<4;T+=1){const w=t.bodies[T];if(w.escaped)continue;const D=re(1-w.z/.06,0,1);D<=.01||(M[y].set(w.x,w.y,w.radius,D),y+=1)}p.uContactCount.value=y;const x=this.artStyle,L=t.phase==="plated"?.36:.54;for(const T of t.bodies){const w=this.foodVisuals.get(T.id);if(!w)continue;const D=_r(w.thermalA,T.faceA),S=_r(w.thermalB,T.faceB),_=w.faceMatsA.uniforms;_.uTime.value=t.time,_.uOilSheen.value=L,_.uAmbientHeat.value=S.maxCook,_.uMaxCook.value=D.maxCook;const R=w.faceMatsB.uniforms;if(R.uTime.value=t.time,R.uOilSheen.value=L,R.uAmbientHeat.value=D.maxCook,R.uMaxCook.value=S.maxCook,D.changed||S.changed||t.tick<=2||t.phase==="plated"){const Ht=D.avgCook,X=re((D.avgCook+S.avgCook)*.5,0,1.3),G=w.styles[x].matSide,P=Mr(T.kind,x),bt=wx(T.kind,x);G.color.copy(P).lerp(bt,re(X/.95,0,1)),X>1.05&&G.color.lerp(this.tmpCharColor,re((X-1.05)/.35,0,.85));for(const tt of w.extraMeshes){if(!tt.toastable)continue;const ht=tt.mats[x],ot=x==="cel"?tt.baseCelColor:x==="pixel"?tt.basePixelColor:tt.basePbrColor;ot&&(ht.color.copy(ot).lerp(bt,re((X-.15)/.85,0,.78)),X>1.05&&ht.color.lerp(this.tmpCharColor,re((X-1.05)/.3,0,.85)))}if(w.gyozaSkirt){const tt=w.gyozaSkirt.mats[x],ht=new Pt(16182486),ot=new Pt(14454058);tt.color.copy(ht).lerp(ot,re(Ht/.78,0,1)),Ht>1.04&&tt.color.lerp(this.tmpCharColor,re((Ht-1.04)/.28,0,.9)),tt.opacity=re(.32+Ht*.62,.32,.88)}}const F=T.thickness*.5,I=.562,A=T.kind==="mini-pan"?Math.max(0,Math.cos(T.flipAngle))*.048:0,N=T.escaped?0:re(T.rimClimb,0,1),z=Math.hypot(T.x,T.y),W=z>1e-4?T.x/z:0,U=z>1e-4?T.y/z:0,K=N*.14,Z=N*gn*.68,at=T.escaped?T.x:(T.x+W*K)*(1-this.plateBlend*.22)-c*this.plateBlend,ut=T.escaped?T.y:(T.y+U*K)*(1-this.plateBlend*.22),Mt=T.escaped?T.z+F:T.z+F+.013+A+Z-this.plateBlend*I;w.root.visible=!(T.escaped&&T.z<=-1.9),w.root.position.set(at,Mt,ut),w.root.rotation.order="YXZ",w.root.rotation.set(U*N*.48,-T.yaw,T.flipAngle-W*N*.48);const q=!T.escaped&&T.z<=.02&&this.hitstopSquashBoost>.002,et=re(T.squash+(q?this.hitstopSquashBoost:0),0,1.05),ft=1+et*.135,it=Math.max(.72,1-et*.22);w.mesh.scale.set(ft,it,ft);const dt=Math.max(0,T.z);w.shadowMesh.visible=!T.escaped,w.shadowMesh.position.set(at,.011-this.plateBlend*I,ut),w.shadowMesh.rotation.z=T.yaw;const Dt=1+dt*.55;w.shadowMesh.scale.set(T.halfW*2.15*Dt,T.halfH*2.15*Dt,1);const Tt=x==="cel"?.52:.48;w.shadowMesh.material.opacity=re(Tt-dt*.45,.08,Tt)}this.panGroup.updateMatrixWorld(!0),this.updateParticles(t,e),this.artStyle==="pixel"?(this.renderer.setRenderTarget(this.pixelTarget),this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),this.renderer.render(this.pixelBlitScene,this.pixelBlitCamera)):(this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera))}dispose(){window.removeEventListener("resize",this.resize),this.resizeObserver?.disconnect(),this.clearFoodVisuals(),this.pixelTarget.dispose(),this.envTex.dispose();for(const t of this.ownedGeometries)t.dispose();for(const t of this.ownedMaterials)t.dispose();for(const t of this.ownedTextures)t.dispose();this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.removeChild(this.renderer.domElement)}trackTex(t){return this.ownedTextures.push(t),t}trackMat(t){return this.ownedMaterials.push(t),t}trackGeo(t){return this.ownedGeometries.push(t),t}addCelOutline(t,e,n){const r=this.trackGeo(Ua(e,n)),s=new Gt(r,this.celOutlineMat);s.visible=this.artStyle==="cel",t.add(s),this.celOutlines.push(s)}createPixelRenderTarget(t,e){return new ni(t,e,{minFilter:ee,magFilter:ee,generateMipmaps:!1,samples:0,type:sn})}createCeramicPlate(){const t=new Mn,e={pbr:this.trackMat(new ln({color:16249834,roughness:.24,metalness:.02})),cel:this.trackMat(new Te({color:16644334,gradientMap:this.celGradientMap})),pixel:this.trackMat(new Te({color:16117728,gradientMap:this.pixelGradientMap}))},n={pbr:this.trackMat(new ln({color:14273461,roughness:.45,metalness:.02})),cel:this.trackMat(new Te({color:13215868,gradientMap:this.celGradientMap})),pixel:this.trackMat(new Te({color:13218962,gradientMap:this.pixelGradientMap}))},r=[new nt(0,0),new nt(.78,0),new nt(.95,.03),new nt(1.16,.115),new nt(1.14,.132),new nt(.92,.055),new nt(.72,.026),new nt(0,.022)],s=this.trackGeo(new Rs(r,64)),a=new Gt(s,e[this.artStyle]);a.castShadow=!0,a.receiveShadow=!0,t.add(a),this.styledBindings.push({mesh:a,materials:e}),this.addCelOutline(a,s,.02);const o=this.trackGeo(new Un(1.145,.008,8,64)),l=new Gt(o,n[this.artStyle]);return l.rotation.x=Math.PI/2,l.position.y=.128,t.add(l),this.styledBindings.push({mesh:l,materials:n}),t}clearFoodVisuals(){for(const t of this.foodVisuals.values()){this.foodGroup.remove(t.root),this.foodGroup.remove(t.shadowMesh),t.mesh.geometry.dispose(),t.outlineMesh.geometry.dispose();for(const e of t.extraMeshes)e.mesh.geometry.dispose(),e.outline&&e.outline.geometry.dispose(),e.mats.pbr.dispose(),e.mats.cel.dispose(),e.mats.pixel.dispose();t.gyozaSkirt&&(t.gyozaSkirt.mesh.geometry.dispose(),t.gyozaSkirt.mats.pbr.dispose(),t.gyozaSkirt.mats.cel.dispose(),t.gyozaSkirt.mats.pixel.dispose());for(const e of["pbr","cel","pixel"])t.styles[e].matA.dispose(),t.styles[e].matB.dispose(),t.styles[e].matSide.dispose();t.baseTexA.dispose(),t.baseTexB.dispose(),t.auxTexA.dispose(),t.auxTexB.dispose(),t.thermalA.texture.dispose(),t.thermalB.texture.dispose(),t.shadowMesh.geometry.dispose(),t.shadowMesh.material.dispose()}this.foodVisuals.clear()}createStyledExtraPart(t,e,n){const r=n.celHex??n.pbrHex,s=n.pixelHex??r,a=n.doubleSide?bn:Wn,o={color:n.pbrHex,roughness:n.roughness??.45,metalness:n.metalness??.25,transparent:n.transparent??!1,opacity:n.opacity??1,alphaTest:n.alphaTest??0,side:a,envMapIntensity:1},l={color:r,gradientMap:this.celGradientMap,transparent:n.transparent??!1,opacity:n.opacity??1,alphaTest:n.alphaTest??0,side:a},c={color:s,gradientMap:this.pixelGradientMap,transparent:n.transparent??!1,opacity:n.opacity??1,alphaTest:n.alphaTest??0,side:a};n.map&&(o.map=n.map,l.map=n.map,c.map=n.map);const h={pbr:new ln(o),cel:new Te(l),pixel:new Te(c)},u=new Gt(e,h[this.artStyle]);u.castShadow=!n.transparent,u.receiveShadow=!0,t.add(u);let d;if(n.outlineOffset&&n.outlineOffset>0){const f=Ua(e,n.outlineOffset);d=new Gt(f,this.celFoodOutlineMat),d.visible=this.artStyle==="cel",u.add(d)}return{mesh:u,mats:h,outline:d,toastable:n.toastable,basePbrColor:new Pt(n.pbrHex),baseCelColor:new Pt(r),basePixelColor:new Pt(s)}}buildBodyAttachments(t,e){const n=[];let r=null;const s=t.thickness*.5;if(t.kind==="gyoza"){const a=Rx(t.halfW,t.halfH);r=this.createStyledExtraPart(e,a,{pbrHex:16049343,celHex:16443838,pixelHex:15916974,map:this.gyozaSkirtTex,roughness:.62,metalness:0,transparent:!0,opacity:.34,alphaTest:.12,doubleSide:!0}),r.mesh.position.set(0,-s+.005,-t.halfH*.08);const o=7;for(let l=0;l<o;l+=1){const c=l/(o-1)*2-1,h=c*t.halfW*.72,u=-t.halfH*(.94-c*c*.68),d=(1-Math.abs(c)*.38)*.024,f=new Br(.024,10,8);f.scale(1.15,d/.024,1.45);const g=this.createStyledExtraPart(e,f,{pbrHex:15984588,celHex:16642774,pixelHex:16115912,roughness:.56,metalness:0,outlineOffset:.0045,toastable:!0});g.mesh.position.set(h,s+.012*(1-Math.abs(c)*.4),u),g.mesh.rotation.y=-c*.55,n.push(g)}}else if(t.kind==="phone"){const a=new Vn(.012,.014,.095),o=this.createStyledExtraPart(e,a,{pbrHex:11976890,celHex:13423822,roughness:.28,metalness:.8,toastable:!0});o.mesh.position.set(-t.halfW-.004,0,-t.halfH*.24),n.push(o);for(const m of[-t.halfH*.36,-t.halfH*.14]){const p=new Vn(.012,.014,.068),M=this.createStyledExtraPart(e,p,{pbrHex:11976890,celHex:13423822,roughness:.28,metalness:.8,toastable:!0});M.mesh.position.set(t.halfW+.004,0,m),n.push(M)}const l=t.halfW*.43,c=t.halfW*.45,h=Vo(l,c,.028),u=new Ji(h,{depth:.014,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2});u.rotateX(-Math.PI/2);const d=-t.halfW*.38,f=-t.halfH*.58,g=this.createStyledExtraPart(e,u,{pbrHex:8885388,celHex:10070175,roughness:.36,metalness:.45,outlineOffset:.008,toastable:!0});g.mesh.position.set(d,s-.001,f),n.push(g);const v=[[-l*.42,-c*.42],[-l*.42,c*.42],[l*.44,0]];for(const[m,p]of v){const M=new zn(.033,.035,.016,20),y=this.createStyledExtraPart(e,M,{pbrHex:6055008,celHex:7305844,roughness:.24,metalness:.85,outlineOffset:.0045});y.mesh.position.set(d+m,s+.016,f+p),n.push(y);const x=new zn(.024,.024,.005,18),L=this.createStyledExtraPart(e,x,{pbrHex:1054758,celHex:1911620,roughness:.08,metalness:.4});L.mesh.position.set(d+m,s+.024,f+p),n.push(L)}}else if(t.kind==="tv"){const a=new zn(.042,.052,.036,16);a.rotateX(Math.PI/2);const o=this.createStyledExtraPart(e,a,{pbrHex:3881013,celHex:4933443,roughness:.55,metalness:.3,outlineOffset:.008});o.mesh.position.set(0,0,-t.halfH-.014),n.push(o);for(const l of[-1,1]){const h=new zn(.007,.009,.22,10);h.translate(0,.22*.5,0),h.rotateX(-Math.PI/2);const u=this.createStyledExtraPart(e,h,{pbrHex:13160406,celHex:14213352,roughness:.22,metalness:.88,outlineOffset:.005});u.mesh.position.set(l*.016,-.01,-t.halfH-.022),u.mesh.rotation.y=l*.56,u.mesh.rotation.x=.16,n.push(u);const d=new Br(.019,12,10),f=this.createStyledExtraPart(u.mesh,d,{pbrHex:14476008,celHex:16054266,roughness:.2,metalness:.9,outlineOffset:.0055});f.mesh.position.set(0,0,-.22),n.push(f)}for(const l of[-.46,-.06]){const c=new zn(.032,.036,.024,16),h=this.createStyledExtraPart(e,c,{pbrHex:2894376,celHex:3881013,roughness:.42,metalness:.35,outlineOffset:.006});h.mesh.position.set(-t.halfW*.695,-s-.011,t.halfH*l),n.push(h);const u=new zn(.02,.02,.006,14),d=this.createStyledExtraPart(e,u,{pbrHex:13944491,celHex:15458504,roughness:.32,metalness:.5});d.mesh.position.set(-t.halfW*.695,-s-.024,t.halfH*l),n.push(d)}for(const l of[-.62,.62])for(const c of[-.42,.42]){const h=new zn(.022,.028,.03,12);h.rotateX(Math.PI/2);const u=this.createStyledExtraPart(e,h,{pbrHex:2893860,celHex:3946032,roughness:.72,metalness:.1,outlineOffset:.005});u.mesh.position.set(t.halfW*l,s*c,t.halfH+.014),n.push(u)}}else if(t.kind==="mini-pan"){const a=t.halfW*1.03,o=t.halfW*.89,l=.058,c=[new nt(o,0),new nt(o*.96,-l),new nt(o*1.02,-l-.008),new nt(a*1.06,-l),new nt(a,0),new nt(o,0)],h=new Rs(c,44),u=this.createStyledExtraPart(e,h,{pbrHex:2369583,celHex:3817546,pixelHex:3817546,roughness:.64,metalness:.56,outlineOffset:.0075,toastable:!0});u.mesh.position.set(0,-s+.014,0),n.push(u);const d=new Un(a*1.01,.013,10,44);d.rotateX(Math.PI/2);const f=this.createStyledExtraPart(e,d,{pbrHex:3685960,celHex:5528682,pixelHex:5397096,roughness:.48,metalness:.68,toastable:!0});f.mesh.position.set(0,-s-l+.006,0),n.push(f);const g=new rs;g.moveTo(0,-.042),g.lineTo(.32,-.032),g.quadraticCurveTo(.38,0,.32,.032),g.lineTo(0,.042),g.closePath();const v=new Nr;v.absellipse(.285,0,.034,.014,0,Math.PI*2,!1,0),g.holes.push(v);const m=new Ji(g,{depth:.018,bevelEnabled:!0,bevelThickness:.006,bevelSize:.005,bevelSegments:2});m.rotateX(-Math.PI/2),m.rotateY(Math.PI);const p=this.createStyledExtraPart(e,m,{pbrHex:3093821,celHex:5002080,pixelHex:4870494,roughness:.56,metalness:.62,outlineOffset:.01,toastable:!0});p.mesh.position.set(-a*.96,-s-l*.62,0),p.mesh.rotation.z=.14,n.push(p);const M=new Un(.048,.011,8,20,Math.PI);M.rotateX(Math.PI/2),M.rotateZ(-Math.PI/2);const y=this.createStyledExtraPart(e,M,{pbrHex:3093821,celHex:5002080,pixelHex:4870494,roughness:.56,metalness:.62,outlineOffset:.008,toastable:!0});y.mesh.position.set(a*.99,-s-l*.65,0),n.push(y)}return{extraMeshes:n,gyozaSkirt:r}}rebuildFoodVisuals(t){this.clearFoodVisuals();const e=this.artStyle==="pixel";for(const n of t.bodies){const[r,s]=Ax(n.kind),a=Uc(n.kind,n.seed,r,s,"A"),o=Uc(n.kind,n.seed+77,r,s,"B"),l=new Le(a.baseCanvas);l.colorSpace=he,l.anisotropy=4,l.minFilter=e?ee:xn,l.magFilter=e?ee:Ae,l.generateMipmaps=!e;const c=new Le(o.baseCanvas);c.colorSpace=he,c.anisotropy=4,c.minFilter=e?ee:xn,c.magFilter=e?ee:Ae,c.generateMipmaps=!e;const h=new Ur(a.auxData,a.width,a.height,Xe,sn);h.minFilter=Ae,h.magFilter=Ae,h.generateMipmaps=!1,h.flipY=!1,h.colorSpace=cn,h.needsUpdate=!0;const u=new Ur(o.auxData,o.width,o.height,Xe,sn);u.minFilter=Ae,u.magFilter=Ae,u.generateMipmaps=!1,u.flipY=!1,u.colorSpace=cn,u.needsUpdate=!0;const d=Nc(n.cols,n.rows),f=Nc(n.cols,n.rows);_r(d,n.faceA),_r(f,n.faceB);const g=Bc({kind:n.kind,face:"A",seed:n.seed,cols:n.cols,rows:n.rows,baseTex:l,auxTex:h,thermalTex:d.texture,celGradientMap:this.celGradientMap,pixelGradientMap:this.pixelGradientMap}),v=Bc({kind:n.kind,face:"B",seed:n.seed+77,cols:n.cols,rows:n.rows,baseTex:c,auxTex:u,thermalTex:f.texture,celGradientMap:this.celGradientMap,pixelGradientMap:this.pixelGradientMap}),m=n.kind==="phone"?.72:n.kind==="mini-pan"?.52:.04,p=n.kind==="phone"?.28:n.kind==="mini-pan"?.62:.46,M={pbr:{matA:g.pbr,matB:v.pbr,matSide:new ln({color:Mr(n.kind,"pbr"),roughness:p,metalness:m,envMapIntensity:n.kind==="phone"?1.3:.75})},cel:{matA:g.cel,matB:v.cel,matSide:new Te({color:Mr(n.kind,"cel"),gradientMap:this.celGradientMap})},pixel:{matA:g.pixel,matB:v.pixel,matSide:new Te({color:Mr(n.kind,"pixel"),gradientMap:this.pixelGradientMap})}},y=Ex(n),x=M[this.artStyle],L=new Gt(y,[x.matA,x.matB,x.matSide]);L.castShadow=!0,L.receiveShadow=!0;const T=n.kind==="phone"?.011:n.kind==="gyoza"?.013:.015,w=Ua(y,T),D=new Gt(w,this.celFoodOutlineMat);D.visible=this.artStyle==="cel",L.add(D);const{extraMeshes:S,gyozaSkirt:_}=this.buildBodyAttachments(n,L),R=new Mn;R.add(L),this.foodGroup.add(R);const F=new Qn({map:this.foodShadowTex,transparent:!0,depthWrite:!1,opacity:.46}),I=new Gt(new Gn(1,1),F);I.rotation.x=-Math.PI/2,this.foodGroup.add(I),this.foodVisuals.set(n.id,{id:n.id,kind:n.kind,root:R,mesh:L,outlineMesh:D,extraMeshes:S,gyozaSkirt:_,shadowMesh:I,baseTexA:l,baseTexB:c,auxTexA:h,auxTexB:u,thermalA:d,thermalB:f,faceMatsA:g,faceMatsB:v,styles:M})}}nextRand(){return this.particleSeed=this.particleSeed*16807%2147483647,this.particleSeed/2147483647}spawnPanParticle(t,e,n,r,s,a,o,l,c,h){this.tmpWorldPos.set(e,n,r),this.panGroup.localToWorld(this.tmpWorldPos);const u=this.particles[this.particleCursor];this.particleCursor=(this.particleCursor+1)%this.particles.length,u.active=!0,u.kind=t,u.x=this.tmpWorldPos.x,u.y=this.tmpWorldPos.y,u.z=this.tmpWorldPos.z,u.vx=s,u.vy=a,u.vz=o,u.age=0,u.life=l,u.scale0=c,u.scale1=h,u.mat.map=this.particleTexByStyle[this.artStyle][t],u.sprite.visible=!0,u.sprite.position.set(u.x,u.y,u.z),u.sprite.scale.setScalar(c)}updateParticles(t,e){if(t.phase==="cooking"){if(t.events.landedImpact>.4){for(const n of t.bodies)if(!(n.escaped||n.z>.05))for(let r=0;r<5;r+=1){const s=this.nextRand()*Math.PI*2,a=.35+this.nextRand()*.55,o=r>=3;this.spawnPanParticle(o?"spark":"steam",n.x+Math.cos(s)*n.radius*.72,.08,n.y+Math.sin(s)*n.radius*.72,Math.cos(s)*a,.55+this.nextRand()*.5,Math.sin(s)*a,o?.34:.68,o?this.artStyle==="cel"?.13:.065:.17,o?.025:.52)}}if(this.bubbleEmitAccum+=e,this.artStyle!=="cel"&&t.events.sizzleIntensity>.1&&this.bubbleEmitAccum>=.032){this.bubbleEmitAccum=0;for(const n of t.bodies){if(n.escaped||n.z>.02)continue;const r=n.kind==="steak"?4:2;for(let s=0;s<r;s+=1){if(this.nextRand()>.72)continue;const a=this.nextRand()*Math.PI*2,o=n.x+Math.cos(a)*(n.halfW*1.05+.025),l=n.y+Math.sin(a)*(n.halfH*1.05+.025);Math.hypot(o,l)>We*.92||this.spawnPanParticle("bubble",o,.024,l,Math.cos(a)*.08,.045+this.nextRand()*.055,Math.sin(a)*.08,.28+this.nextRand()*.2,this.artStyle==="pixel"?.045:.026,this.artStyle==="pixel"?.072:.062)}}}if(this.particleEmitAccum+=e,this.particleEmitAccum>=.075){this.particleEmitAccum=0;const n=1/Math.sqrt(Math.max(1,t.bodies.length)),r=(this.artStyle==="pbr"?.54:.36)*n;for(const s of t.bodies){if(s.escaped||s.z>.02)continue;const a=Math.cos(s.flipAngle)>=0?s.faceA:s.faceB;let o=0,l=-1;for(let c=0;c<a.length;c+=1)a[c]>o&&(o=a[c],a[c]>Ya&&(l=c));if(l>=0&&this.nextRand()<.75*n){const c=l%s.cols,h=Math.floor(l/s.cols),u=s.cols>1?c/(s.cols-1)*2-1:0,d=s.rows>1?h/(s.rows-1)*2-1:0,f=s.x+u*s.halfW*.75,g=s.y+d*s.halfH*.75;this.spawnPanParticle("smoke",f,.09,g,(this.nextRand()-.5)*.14,.68+this.nextRand()*.35,(this.nextRand()-.5)*.14,1.05,this.artStyle==="cel"?.13:.12,this.artStyle==="cel"?.36:.48)}if(t.events.sizzleIntensity>.15&&this.nextRand()<r){const c=(this.nextRand()-.5)*s.halfW*1.45,h=(this.nextRand()-.5)*s.halfH*1.45;this.spawnPanParticle("steam",s.x+c,.09,s.y+h,(this.nextRand()-.5)*.14,.48+this.nextRand()*.32,(this.nextRand()-.5)*.14,this.artStyle==="cel"?.72:.85,this.artStyle==="cel"?.11:this.artStyle==="pixel"?.1:.14,this.artStyle==="cel"?.27:this.artStyle==="pixel"?.24:.42)}if(this.artStyle==="cel"&&t.events.sizzleIntensity>.22&&this.nextRand()<.24*n){const c=this.nextRand()*Math.PI*2;this.spawnPanParticle("spark",s.x+Math.cos(c)*s.halfW*1.05,.07,s.y+Math.sin(c)*s.halfH*1.05,Math.cos(c)*.28,.52+this.nextRand()*.35,Math.sin(c)*.28,.38,.12,.045)}}}}for(let n=0;n<this.particles.length;n+=1){const r=this.particles[n];if(!r.active)continue;if(r.age+=e,r.age>=r.life){r.active=!1,r.sprite.visible=!1;continue}const s=r.age/r.life;r.kind==="spark"&&(r.vy-=2.4*e),r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e;const a=r.scale0+(r.scale1-r.scale0)*s;r.sprite.position.set(r.x,r.y,r.z),r.sprite.scale.setScalar(a);const o=Math.min(1,s*5),l=1-s*s;let c;r.kind==="bubble"?c=.92:r.kind==="smoke"?c=this.artStyle==="cel"?.78:.68:r.kind==="spark"?c=.96:c=this.artStyle==="cel"?.66:this.artStyle==="pixel"?.58:.4,r.mat.opacity=o*l*c}}}const Vc=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M11 5.4L6.4 9H3.5A1.5 1.5 0 0 0 2 10.5v3A1.5 1.5 0 0 0 3.5 15h2.9l4.6 3.6a.8.8 0 0 0 1.3-.6V6a.8.8 0 0 0-1.3-.6Z" fill="currentColor" fill-opacity="0.18"/>
  <path d="M16 9a4.3 4.3 0 0 1 0 6"/>
  <path d="M18.9 6.3a8.2 8.2 0 0 1 0 11.4"/>
</svg>`,Lx=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M11 5.4L6.4 9H3.5A1.5 1.5 0 0 0 2 10.5v3A1.5 1.5 0 0 0 3.5 15h2.9l4.6 3.6a.8.8 0 0 0 1.3-.6V6a.8.8 0 0 0-1.3-.6Z" fill="currentColor" fill-opacity="0.14"/>
  <path d="M16.5 9.5l5 5"/>
  <path d="M21.5 9.5l-5 5"/>
</svg>`,Dx=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="7.5" y="4.2" width="9" height="15.6" rx="2.4" transform="rotate(-14 12 12)" fill="currentColor" fill-opacity="0.15"/>
  <line x1="11.2" y1="16.4" x2="13.4" y2="15.9" stroke-width="2.2"/>
  <path d="M3.4 9.5a8.5 8.5 0 0 1 2.2-4.2"/>
  <path d="M20.6 14.5a8.5 8.5 0 0 1-2.2 4.2"/>
</svg>`,Ix=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="12" cy="12" r="6.2" fill="currentColor" fill-opacity="0.12"/>
  <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/>
  <line x1="12" y1="2.5" x2="12" y2="5.6"/>
  <line x1="12" y1="18.4" x2="12" y2="21.5"/>
  <line x1="2.5" y1="12" x2="5.6" y2="12"/>
  <line x1="18.4" y1="12" x2="21.5" y2="12"/>
</svg>`,kx=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="12" cy="12" r="8.4" fill="currentColor" fill-opacity="0.16"/>
  <path d="M16.8 6.8a7.8 7.8 0 0 1-9.6 10.6 8.3 8.3 0 0 0 9.6-10.6Z" fill="currentColor" fill-opacity="0.28" stroke="none"/>
  <path d="M8.2 9.4a4.4 4.4 0 0 1 3.6-2.9" stroke-width="2.3"/>
  <circle cx="7.4" cy="12.2" r="0.9" fill="currentColor" stroke="none"/>
</svg>`,Fx=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M12.2 3.2l2.1 5.6 5.6 2.1-5.6 2.1-2.1 5.6-2.1-5.6-5.6-2.1 5.6-2.1 2.1-5.6Z" fill="currentColor" fill-opacity="0.2"/>
  <path d="M18.8 16.2l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" fill="currentColor" stroke="none"/>
</svg>`,zx=`<svg class="ui-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <rect x="3.5" y="3.5" width="4.6" height="4.6" rx="0.9"/>
  <rect x="9.7" y="3.5" width="4.6" height="4.6" rx="0.9" opacity="0.55"/>
  <rect x="15.9" y="3.5" width="4.6" height="4.6" rx="0.9"/>
  <rect x="3.5" y="9.7" width="4.6" height="4.6" rx="0.9" opacity="0.55"/>
  <rect x="9.7" y="9.7" width="4.6" height="4.6" rx="0.9"/>
  <rect x="15.9" y="9.7" width="4.6" height="4.6" rx="0.9" opacity="0.55"/>
  <rect x="3.5" y="15.9" width="4.6" height="4.6" rx="0.9"/>
  <rect x="9.7" y="15.9" width="4.6" height="4.6" rx="0.9" opacity="0.55"/>
  <rect x="15.9" y="15.9" width="4.6" height="4.6" rx="0.9"/>
</svg>`;function Ux(i){switch(i){case"pbr":return kx;case"cel":return Fx;case"pixel":return zx}}const Nx=`<svg class="ui-ico-sm" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M5.5 7.75L10 12.25l4.5-4.5"/>
</svg>`,Bx=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <line x1="6.5" y1="6.5" x2="17.5" y2="17.5"/>
  <line x1="17.5" y1="6.5" x2="6.5" y2="17.5"/>
</svg>`,Ox=`<svg class="spilled-ico" viewBox="0 0 64 42" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <g transform="rotate(24 24 27)">
    <path d="M8 25h24l2.4 4.2a2 2 0 0 1-1.7 3H12.2a4.2 4.2 0 0 1-3.6-2.1L8 25Z" fill="currentColor" fill-opacity="0.16"/>
    <line x1="33" y1="26.5" x2="46" y2="23.5" stroke-width="3"/>
  </g>
  <path d="M35 16c6-6 14-4 18 4" stroke-dasharray="3.5 3.5" stroke-width="2.1"/>
  <path d="M50 18l3.5 2.6.9-4.2" stroke-width="2.1"/>
  <ellipse cx="53.5" cy="30" rx="5.2" ry="2.8" transform="rotate(28 53.5 30)" fill="#E8532A" fill-opacity="0.28" stroke="#E8532A"/>
</svg>`,Gx=`<svg class="ui-ico-lg" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M7.2 12.2c0-4.4 3.4-7.6 7.8-7.6 2.8 0 5.2 1.4 6.5 3.6"/>
  <path d="M18.6 7.4l3.2 1.4.7-3.4"/>
  <path d="M3.5 16.2h12.2l1.6 2.6a1.4 1.4 0 0 1-1.2 2.1H6.6a2.8 2.8 0 0 1-2.5-1.5L3.5 16.2Z" fill="currentColor" fill-opacity="0.28"/>
  <line x1="16.2" y1="16.8" x2="24.2" y2="14.2" stroke-width="2.6"/>
  <ellipse cx="10.4" cy="10.8" rx="3.4" ry="1.6" transform="rotate(-18 10.4 10.8)" fill="currentColor" fill-opacity="0.35"/>
</svg>`,Hx=`<svg class="ui-ico-lg" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="14" cy="5.6" r="1.7" fill="currentColor"/>
  <path d="M5.2 16.6a8.8 8.8 0 0 1 17.6 0Z" fill="currentColor" fill-opacity="0.24"/>
  <line x1="2.8" y1="16.8" x2="25.2" y2="16.8" stroke-width="2.4"/>
  <path d="M6.4 19.8h15.2" stroke-width="2"/>
  <path d="M9.6 11.4a5.2 5.2 0 0 1 3.4-2.2" stroke-width="1.9"/>
</svg>`,Wc=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M4.6 10.4A7.8 7.8 0 1 1 6.4 17"/>
  <path d="M4.4 5.5v5.1h5.1"/>
</svg>`,Xc={steak:`<svg class="item-art" viewBox="0 0 48 48" fill="none" aria-hidden="true">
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
  </svg>`};function Na(i){return Xc[i]??Xc["mini-pan"]}const iu="sizzle:lang";function Ba(i){if(!i)return null;const t=i.trim().toLowerCase();return t==="zh"||t.startsWith("zh-")?"zh":t==="en"||t.startsWith("en-")?"en":null}function Vx(){try{const i=new URLSearchParams(window.location.search),t=Ba(i.get("lang"));if(t)return t}catch{}try{const i=Ba(window.localStorage.getItem(iu));if(i)return i}catch{}try{const i=Ba(navigator.language);if(i)return i}catch{}return"zh"}function qc(i){try{window.localStorage.setItem(iu,i)}catch{}try{document.documentElement.lang=i==="zh"?"zh-CN":"en",document.title=cl[i].pageTitle}catch{}}const su={steak:{shortEn:"Steak",faceAEn:"Side A · Base",faceBEn:"Side B · Flip"},gyoza:{shortEn:"Gyoza",faceAEn:"Side A · Crust",faceBEn:"Side B · Pleats"},phone:{shortEn:"Phone",faceAEn:"Side A · Screen",faceBEn:"Side B · Cameras"},tv:{shortEn:"CRT TV",faceAEn:"Side A · Tube",faceBEn:"Side B · Back"},"mini-pan":{shortEn:"Mini Pan",faceAEn:"Side A · Inside",faceBEn:"Side B · Base"}};function Wx(i,t){return t==="zh"?i.shortZh:su[i.id]?.shortEn??i.labelEn}function Oa(i,t){return t==="zh"?i.labelZh:i.labelEn}function Yc(i,t,e){if(e==="zh")return t==="A"?i.faceALabelZh:i.faceBLabelZh;const n=su[i.id];return n?t==="A"?n.faceAEn:n.faceBEn:t==="A"?"Side A":"Side B"}const cl={zh:{pageTitle:"滋滋锅",stageAria:"铸铁煎锅互动区",menuTriggerTitle:"换锅里煎什么",menuDrawerTitle:"下锅菜单",menuCloseAria:"关闭菜单",artStyleGroupAria:"画风切换",artLabels:{pbr:"写实质感",cel:"手绘漫画",pixel:"立体像素"},gyroEnable:"开启手机体感颠锅",gyroDisable:"关闭体感，切回触控拖拽",recenterGyro:"回正零点（校准当前持机角）",soundMute:"静音",soundUnmute:"开启滋滋音效",langToggleTitle:"切换为英文",langBadge:"中",flameGroupAria:"燃气灶火力旋钮",flameKnobHint:"拖动旋转或点按调火",flameLabels:{low:"小火",medium:"中火",high:"猛火"},flipTitle:"颠勺翻面",plateTitle:"出盘评分",resetTitle:"重新下锅",recalibratedToast:"已重新校平零点",golden:"金黄",raw:"夹生",burnt:"焦糊",maillardDistributionAria:"美拉德熟度分布",cookAgain:"再来一锅",escapedNote:(i,t)=>`飞出锅外 ${i} / ${t} 块`,spilledSummary:"全部飞出锅外！",faceGolden:i=>`金黄 ${i}%`,gradeLabels:{"S+":"S+",S:"S",A:"A",B:"B",C:"C",CHARCOAL:"焦炭",SPILLED:"颠飞"}},en:{pageTitle:"Sizzle",stageAria:"Sizzle 3D cast-iron skillet interactive canvas",menuTriggerTitle:"Choose what to fry",menuDrawerTitle:"Fry Menu",menuCloseAria:"Close menu",artStyleGroupAria:"Art style",artLabels:{pbr:"Realistic PBR",cel:"Storybook Cel",pixel:"3D Pixel"},gyroEnable:"Enable phone tilt & gyro flip",gyroDisable:"Disable gyro (back to drag)",recenterGyro:"Recenter tilt zero-point",soundMute:"Mute sound",soundUnmute:"Unmute sizzle sound",langToggleTitle:"Switch to Chinese",langBadge:"EN",flameGroupAria:"Gas stove heat knob",flameKnobHint:"Twist or tap to adjust heat",flameLabels:{low:"Low heat",medium:"Medium heat",high:"High heat"},flipTitle:"Flip / Toss (Space)",plateTitle:"Plate & Score (Enter)",resetTitle:"Reset Pan (R)",recalibratedToast:"Tilt zero-point recentered",golden:"Golden",raw:"Raw",burnt:"Burnt",maillardDistributionAria:"Maillard doneness distribution",cookAgain:"Cook Again",escapedNote:(i,t)=>`${i} of ${t} flipped out of the pan`,spilledSummary:"Everything flew out of the pan!",faceGolden:i=>`Golden ${i}%`,gradeLabels:{"S+":"S+",S:"S",A:"A",B:"B",C:"C",CHARCOAL:"CHARCOAL",SPILLED:"SPILLED"}}};function Ms(i){return cl[i]}const Xx=[["当前设备不支持陀螺仪","Gyro unavailable — staying in drag mode"],["未授予陀螺仪权限","Motion orientation permission denied"],["未授予体感加速度权限","Motion sensor permission denied"],["体感权限请求失败","Sensor permission requires HTTPS"],["体感已开启","Gyro active · level zeroed"]];function $c(i,t){if(i==="__recalibrated__")return cl[t].recalibratedToast;if(t==="zh")return i;for(const[e,n]of Xx)if(i.includes(e))return n;return i}const $r={ink:"#2E231D",fill:"#FFFDF8",coral:"#EF6B51",gold:"#F5C453"};function Or(i,t){return typeof i=="number"&&Number.isFinite(i)&&i>0?i:t}function ru(i,t=0){return typeof i=="number"&&Number.isFinite(i)&&i>0?Math.floor(i):t}function qx(i){const t=Or(i.width,1),e=Or(i.height,1),n=Math.min(t,e),r=Math.max(t,e),s=i.pointer??"fine",a=ru(i.touchPoints,0),o=i.mobileHint,l=n>=600&&r>=900;return o===!0||s==="coarse"?l?"tablet":"phone":(a>0&&o!==!1,"desktop")}function Zc(i={}){const t=Or(i.width,1),e=Or(i.height,1),n=i.pointer??"fine",r=ru(i.touchPoints,0),s=qx({width:t,height:e,pointer:n,touchPoints:r,mobileHint:i.mobileHint}),a=i.gyroSupported===!0,o=a?i.gyroPermission??"prompt":"unsupported",l=i.gyroEnabled===!0&&a;return{width:t,height:e,pointer:n,touchPoints:r,formFactor:s,gyroSupported:a,gyroPermission:o,gyroEnabled:l}}function Ga(i){return i.gyroEnabled&&i.gyroSupported&&i.gyroPermission!=="denied"&&i.gyroPermission!=="unsupported"?"gyro":i.pointer==="coarse"||i.formFactor!=="desktop"?"touch":i.pointer==="fine"&&i.formFactor==="desktop"?"pointer":i.touchPoints>0?"touch":"pointer"}function Yx(i){let t=i;if(t===void 0){if(typeof window>"u")return null;try{t=window.location.search}catch{return null}}try{const e=new URLSearchParams(t).get("hint")?.trim().toLowerCase();if(e==="drag"||e==="flip")return e}catch{}return null}const $t=$r.ink,Ut=$r.fill,_n=$r.coral,hl=$r.gold;function $x(){return`<svg class="gesture-svg gesture-drag-pointer" data-scene="drag-pointer" viewBox="0 0 220 120" fill="none" aria-hidden="true">
    <!-- Curved double-headed dashed track with crisp white sticker halo -->
    <g class="gesture-track">
      <path d="M 34 38 Q 110 80 186 38" stroke="${Ut}" stroke-width="12" stroke-linecap="round"/>
      <path d="M 48 24 L 31 37 L 45 53" stroke="${Ut}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 172 24 L 189 37 L 175 53" stroke="${Ut}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>

      <path d="M 38 40 Q 110 80 182 40" stroke="${$t}" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="2 10.5"/>
      <path d="M 48 24 L 31 37 L 45 53" stroke="${$t}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 172 24 L 189 37 L 175 53" stroke="${$t}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Gliding hand-drawn mouse (left button tinted coral) -->
    <g class="gesture-actor-drag">
      <g transform="translate(88 22)">
        <rect x="0" y="0" width="44" height="64" rx="22" fill="${Ut}" stroke="${Ut}" stroke-width="7"/>
        <path d="M 22 1.5 C 10.5 1.5 1.5 10.5 1.5 22 L 1.5 27 L 22 27 Z" fill="${_n}"/>
        <path d="M 22 1.5 C 33.5 1.5 42.5 10.5 42.5 22 L 42.5 27 L 22 27 Z" fill="${Ut}"/>
        <rect x="1.5" y="1.5" width="41" height="61" rx="20.5" stroke="${$t}" stroke-width="3.4"/>
        <line x1="1.5" y1="27" x2="42.5" y2="27" stroke="${$t}" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="22" y1="1.5" x2="22" y2="27" stroke="${$t}" stroke-width="3.2" stroke-linecap="round"/>
      </g>
    </g>
  </svg>`}function Zx(){return`<svg class="gesture-svg gesture-drag-touch" data-scene="drag-touch" viewBox="0 0 220 124" fill="none" aria-hidden="true">
    <g class="gesture-track">
      <path d="M 34 38 Q 110 80 186 38" stroke="${Ut}" stroke-width="12" stroke-linecap="round"/>
      <path d="M 48 24 L 31 37 L 45 53" stroke="${Ut}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 172 24 L 189 37 L 175 53" stroke="${Ut}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>

      <path d="M 38 40 Q 110 80 182 40" stroke="${$t}" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="2 10.5"/>
      <path d="M 48 24 L 31 37 L 45 53" stroke="${$t}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 172 24 L 189 37 L 175 53" stroke="${$t}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Stylized pointing hand gliding left-right -->
    <g class="gesture-actor-drag">
      <g transform="translate(86 24)">
        <circle cx="19" cy="10" r="11" fill="${_n}" fill-opacity="0.32" class="gesture-touch-pulse"/>
        <path d="M 13.5 34 L 13.5 11.5 C 13.5 7.4 16.5 4.8 19.5 4.8 C 22.5 4.8 25.2 7.4 25.2 11.5 L 25.2 26.5 C 27.6 25.5 31.2 26.6 32.3 29.5 C 34.8 28.8 38.2 30.2 39 33.4 C 41.3 33.4 43.8 35.6 43.8 39.2 L 43.8 49.5 C 43.8 59.8 36.2 66.5 26 66.5 C 16.6 66.5 11 60.8 7.5 52.8 L 3.4 43.4 C 1.9 40 3.4 36.3 6.5 35.2 C 9.3 34.2 11.8 35.7 13.5 38.4 Z" fill="${Ut}" stroke="${Ut}" stroke-width="7" stroke-linejoin="round"/>
        <path d="M 13.5 34 L 13.5 11.5 C 13.5 7.4 16.5 4.8 19.5 4.8 C 22.5 4.8 25.2 7.4 25.2 11.5 L 25.2 26.5 C 27.6 25.5 31.2 26.6 32.3 29.5 C 34.8 28.8 38.2 30.2 39 33.4 C 41.3 33.4 43.8 35.6 43.8 39.2 L 43.8 49.5 C 43.8 59.8 36.2 66.5 26 66.5 C 16.6 66.5 11 60.8 7.5 52.8 L 3.4 43.4 C 1.9 40 3.4 36.3 6.5 35.2 C 9.3 34.2 11.8 35.7 13.5 38.4 Z" fill="${Ut}" stroke="${$t}" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 16.2 12 C 16.2 9.4 17.6 7.8 19.4 7.8 C 21.2 7.8 22.5 9.4 22.5 12 L 22.5 15.6 L 16.2 15.6 Z" fill="${_n}"/>
        <line x1="25.2" y1="26.5" x2="25.2" y2="36.5" stroke="${$t}" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="32.3" y1="29.5" x2="32.3" y2="38.5" stroke="${$t}" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="39" y1="33.4" x2="39" y2="41.2" stroke="${$t}" stroke-width="2.6" stroke-linecap="round"/>
      </g>
    </g>
  </svg>`}function Kx(){return`<svg class="gesture-svg gesture-drag-gyro" data-scene="drag-gyro" viewBox="0 0 220 132" fill="none" aria-hidden="true">
    <!-- Left rocking arc: white sticker halo + ink dashed arc + arrow caps -->
    <g class="gesture-gyro-arc gesture-gyro-arc-left">
      <path d="M 60 42 Q 34 66 60 90" stroke="${Ut}" stroke-width="11.5" stroke-linecap="round"/>
      <path d="M 52 50 L 61 40 L 70 50" stroke="${Ut}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 52 82 L 61 92 L 70 82" stroke="${Ut}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 58 44 Q 38 66 58 88" stroke="${$t}" stroke-width="3.3" stroke-linecap="round" stroke-dasharray="2 8.5"/>
      <path d="M 52 50 L 61 40 L 70 50" stroke="${$t}" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 52 82 L 61 92 L 70 82" stroke="${$t}" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Right rocking arc -->
    <g class="gesture-gyro-arc gesture-gyro-arc-right">
      <path d="M 160 42 Q 186 66 160 90" stroke="${Ut}" stroke-width="11.5" stroke-linecap="round"/>
      <path d="M 150 50 L 159 40 L 168 50" stroke="${Ut}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 150 82 L 159 92 L 168 82" stroke="${Ut}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 162 44 Q 182 66 162 88" stroke="${$t}" stroke-width="3.3" stroke-linecap="round" stroke-dasharray="2 8.5"/>
      <path d="M 150 50 L 159 40 L 168 50" stroke="${$t}" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 150 82 L 159 92 L 168 82" stroke="${$t}" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Coral/gold rocking energy ticks above & below the phone -->
    <g class="gesture-gyro-ticks">
      <path d="M 99 16 L 93 8" stroke="${Ut}" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M 121 16 L 127 8" stroke="${Ut}" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M 99 16 L 93 8" stroke="${_n}" stroke-width="3" stroke-linecap="round"/>
      <path d="M 121 16 L 127 8" stroke="${hl}" stroke-width="3" stroke-linecap="round"/>
    </g>

    <!-- Hand-held phone rocking around its lower pivot -->
    <g class="gesture-actor-rock">
      <g transform="translate(82 26)">
        <rect x="0" y="0" width="56" height="82" rx="13" fill="${Ut}" stroke="${Ut}" stroke-width="7"/>
        <rect x="1.5" y="1.5" width="53" height="79" rx="11.5" fill="${Ut}" stroke="${$t}" stroke-width="3.4"/>
        <rect x="7" y="11" width="42" height="55" rx="5.5" fill="${_n}" stroke="${$t}" stroke-width="2.6"/>
        <path d="M 13 25 L 25 15" stroke="${Ut}" stroke-width="2.8" stroke-linecap="round" opacity="0.9"/>
        <line x1="22" y1="74" x2="34" y2="74" stroke="${$t}" stroke-width="3.1" stroke-linecap="round"/>
      </g>
    </g>
  </svg>`}function Jx(i){const t=i?`<g transform="translate(82 48)">
        <path d="M 13.5 34 L 13.5 11.5 C 13.5 7.4 16.5 4.8 19.5 4.8 C 22.5 4.8 25.2 7.4 25.2 11.5 L 25.2 26.5 C 27.6 25.5 31.2 26.6 32.3 29.5 C 34.8 28.8 38.2 30.2 39 33.4 C 41.3 33.4 43.8 35.6 43.8 39.2 L 43.8 49.5 C 43.8 59.8 36.2 66.5 26 66.5 C 16.6 66.5 11 60.8 7.5 52.8 L 3.4 43.4 C 1.9 40 3.4 36.3 6.5 35.2 C 9.3 34.2 11.8 35.7 13.5 38.4 Z" fill="${Ut}" stroke="${Ut}" stroke-width="7" stroke-linejoin="round"/>
        <path d="M 13.5 34 L 13.5 11.5 C 13.5 7.4 16.5 4.8 19.5 4.8 C 22.5 4.8 25.2 7.4 25.2 11.5 L 25.2 26.5 C 27.6 25.5 31.2 26.6 32.3 29.5 C 34.8 28.8 38.2 30.2 39 33.4 C 41.3 33.4 43.8 35.6 43.8 39.2 L 43.8 49.5 C 43.8 59.8 36.2 66.5 26 66.5 C 16.6 66.5 11 60.8 7.5 52.8 L 3.4 43.4 C 1.9 40 3.4 36.3 6.5 35.2 C 9.3 34.2 11.8 35.7 13.5 38.4 Z" fill="${Ut}" stroke="${$t}" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 16.2 12 C 16.2 9.4 17.6 7.8 19.4 7.8 C 21.2 7.8 22.5 9.4 22.5 12 L 22.5 15.6 L 16.2 15.6 Z" fill="${_n}"/>
        <line x1="25.2" y1="26.5" x2="25.2" y2="36.5" stroke="${$t}" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="32.3" y1="29.5" x2="32.3" y2="38.5" stroke="${$t}" stroke-width="2.6" stroke-linecap="round"/>
      </g>`:`<g transform="translate(86 52)">
        <rect x="0" y="0" width="42" height="60" rx="21" fill="${Ut}" stroke="${Ut}" stroke-width="7"/>
        <path d="M 21 1.5 C 10.2 1.5 1.5 10.2 1.5 21 L 1.5 25.5 L 21 25.5 Z" fill="${_n}"/>
        <path d="M 21 1.5 C 31.8 1.5 40.5 10.2 40.5 21 L 40.5 25.5 L 21 25.5 Z" fill="${Ut}"/>
        <rect x="1.5" y="1.5" width="39" height="57" rx="19.5" stroke="${$t}" stroke-width="3.4"/>
        <line x1="1.5" y1="25.5" x2="40.5" y2="25.5" stroke="${$t}" stroke-width="3.1" stroke-linecap="round"/>
        <line x1="21" y1="1.5" x2="21" y2="25.5" stroke="${$t}" stroke-width="3.1" stroke-linecap="round"/>
      </g>`;return`<svg class="gesture-svg ${i?"gesture-flip-touch":"gesture-flip-pointer"}" data-scene="${i?"flip-touch":"flip-pointer"}" viewBox="0 0 200 152" fill="none" aria-hidden="true">
    <!-- Upward curved dashed toss arrow with white sticker halo -->
    <g class="gesture-track">
      <path d="M 96 120 Q 74 74 106 28" stroke="${Ut}" stroke-width="12" stroke-linecap="round"/>
      <path d="M 88 35 L 107 24 L 116 44" stroke="${Ut}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>

      <path d="M 95 117 Q 74 74 105 30" stroke="${$t}" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="2 10"/>
      <path d="M 88 35 L 107 24 L 116 44" stroke="${$t}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Playful coral & gold motion spark burst at the arrow tip -->
    <g class="gesture-spark">
      <path d="M 118 14 L 122 6" stroke="${Ut}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 129 22 L 138 17" stroke="${Ut}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 130 34 L 139 35" stroke="${Ut}" stroke-width="7" stroke-linecap="round"/>

      <path d="M 118 14 L 122 6" stroke="${_n}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M 129 22 L 138 17" stroke="${hl}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M 130 34 L 139 35" stroke="${_n}" stroke-width="3.4" stroke-linecap="round"/>
    </g>

    <!-- Upward flick actor -->
    <g class="gesture-actor-flick">
      ${t}
    </g>
  </svg>`}function jx(){return`<svg class="gesture-svg gesture-flip-gyro" data-scene="flip-gyro" viewBox="0 0 220 156" fill="none" aria-hidden="true">
    <!-- Upward curved flick arc with sticker halo -->
    <g class="gesture-track">
      <path d="M 132 122 Q 148 76 122 30" stroke="${Ut}" stroke-width="12" stroke-linecap="round"/>
      <path d="M 106 46 L 119 26 L 138 37" stroke="${Ut}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>

      <path d="M 132 120 Q 148 76 123 32" stroke="${$t}" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="2 10"/>
      <path d="M 106 46 L 119 26 L 138 37" stroke="${$t}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Wrist-flick energy bursts -->
    <g class="gesture-spark">
      <path d="M 98 18 L 91 9" stroke="${Ut}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 86 28 L 75 22" stroke="${Ut}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 98 18 L 91 9" stroke="${_n}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M 86 28 L 75 22" stroke="${hl}" stroke-width="3.4" stroke-linecap="round"/>
    </g>

    <!-- Shake/wobble ticks flanking the flicking phone -->
    <g class="gesture-gyro-shake">
      <path d="M 66 104 L 54 110" stroke="${Ut}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 68 122 L 56 130" stroke="${Ut}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 164 100 L 176 106" stroke="${Ut}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 162 118 L 174 126" stroke="${Ut}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 66 104 L 54 110" stroke="${$t}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M 68 122 L 56 130" stroke="${$t}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M 164 100 L 176 106" stroke="${$t}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M 162 118 L 174 126" stroke="${$t}" stroke-width="3.2" stroke-linecap="round"/>
    </g>

    <!-- Upward wrist-flick phone (portrait device, no hand/mouse track) -->
    <g class="gesture-actor-phone-flick">
      <g transform="translate(84 60)">
        <rect x="0" y="0" width="52" height="78" rx="12" fill="${Ut}" stroke="${Ut}" stroke-width="7"/>
        <rect x="1.5" y="1.5" width="49" height="75" rx="10.5" fill="${Ut}" stroke="${$t}" stroke-width="3.4"/>
        <rect x="6.5" y="10.5" width="39" height="52" rx="5" fill="${_n}" stroke="${$t}" stroke-width="2.5"/>
        <path d="M 12 24 L 23 14" stroke="${Ut}" stroke-width="2.7" stroke-linecap="round" opacity="0.9"/>
        <line x1="20" y1="70" x2="32" y2="70" stroke="${$t}" stroke-width="3.1" stroke-linecap="round"/>
      </g>
    </g>
  </svg>`}function Qx(i,t){let e;return i==="drag"?t==="gyro"?e=Kx():t==="touch"?e=Zx():e=$x():t==="gyro"?e=jx():e=Jx(t==="touch"),{key:`${i}:${t}`,stage:i,modality:t,svg:e}}function t1(i){try{if(i.matchMedia?.("(pointer: coarse)").matches||"ontouchstart"in i&&navigator.maxTouchPoints>0)return!0}catch{}return!1}function e1(){try{const i=navigator.userAgentData;if(i&&typeof i.mobile=="boolean")return i.mobile;const t=navigator.userAgent||"";return/Mobi|Android|iPhone|iPad|iPod|HarmonyOS|MicroMessenger/i.test(t)}catch{return!1}}function n1(i){try{const t=i.wx;return!!t&&typeof t.startAccelerometer=="function"&&typeof t.onAccelerometerChange=="function"}catch{return!1}}function i1(i){try{const t=i.DeviceOrientationEvent,e=i.DeviceMotionEvent;return typeof t?.requestPermission=="function"||typeof e?.requestPermission=="function"}catch{return!1}}function Kc(i){return`${i.width}x${i.height}|${i.pointer}|${i.touchPoints}|${i.formFactor}|${i.gyroSupported}|${i.gyroPermission}|${i.gyroEnabled}`}class s1{snapshot;listeners=new Set;cleanups=[];pointerOverride=null;gyroEnabled=!1;gyroSupportedOverride=null;gyroPermissionOverride=null;permissionProbe=null;permissionStatuses=[];disposed=!1;constructor(){this.snapshot=this.read(),this.bind(),this.probePermissions()}getSnapshot(){return this.snapshot}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}setGyroEnabled(t){t?(this.gyroEnabled=!0,this.gyroSupportedOverride=!0,this.gyroPermissionOverride="granted"):this.gyroEnabled=!1,this.refresh()}setGyroPermission(t){this.gyroPermissionOverride===t&&this.permissionProbe===null||(this.gyroPermissionOverride=t,this.refresh())}refresh(){if(this.disposed)return;const t=this.read();if(Kc(t)!==Kc(this.snapshot)){this.snapshot=t;for(const e of this.listeners)e(t)}}dispose(){this.disposed=!0;for(const t of this.cleanups)t();this.cleanups.length=0;for(const t of this.permissionStatuses)try{t.onchange=null}catch{}this.permissionStatuses=[],this.listeners.clear()}read(){if(typeof window>"u")return Zc({width:1,height:1,pointer:"fine",gyroSupported:!1,gyroEnabled:!1});const t=window;let e=1,n=1;try{const m=t.visualViewport;e=Math.round(m?.width||t.innerWidth||1),n=Math.round(m?.height||t.innerHeight||1)}catch{}const r=t1(t),s=this.pointerOverride??(r?"coarse":"fine");let a=0;try{a=navigator.maxTouchPoints||0}catch{a=0}const o=e1(),l=(()=>{try{return"DeviceOrientationEvent"in t||"DeviceMotionEvent"in t}catch{return!1}})(),c=n1(t),h=o||s==="coarse"||a>0||c,u=l&&h||c,d=this.gyroSupportedOverride??u,f=i1(t),g=d?f?"prompt":"granted":"unsupported",v=d?this.gyroPermissionOverride??this.permissionProbe??g:"unsupported";return Zc({width:e,height:n,pointer:s,touchPoints:a,mobileHint:o,gyroSupported:d,gyroPermission:v,gyroEnabled:this.gyroEnabled&&d})}bind(){if(typeof window>"u")return;const t=window,e=()=>this.refresh();t.addEventListener("resize",e,{passive:!0}),this.cleanups.push(()=>t.removeEventListener("resize",e));try{t.visualViewport?.addEventListener("resize",e,{passive:!0});const s=t.visualViewport;this.cleanups.push(()=>s?.removeEventListener("resize",e))}catch{}t.addEventListener("orientationchange",e,{passive:!0}),this.cleanups.push(()=>t.removeEventListener("orientationchange",e));try{const s=t.screen?.orientation;s?.addEventListener&&(s.addEventListener("change",e),this.cleanups.push(()=>s.removeEventListener("change",e)))}catch{}const n=s=>{const a=s.pointerType==="mouse"?"fine":"coarse";this.pointerOverride!==a&&(this.pointerOverride=a,this.refresh())};t.addEventListener("pointerdown",n,{capture:!0,passive:!0}),this.cleanups.push(()=>t.removeEventListener("pointerdown",n,{capture:!0}));const r=()=>{this.pointerOverride!=="coarse"&&(this.pointerOverride="coarse",this.refresh())};t.addEventListener("touchstart",r,{capture:!0,passive:!0}),this.cleanups.push(()=>t.removeEventListener("touchstart",r,{capture:!0}));try{const s=t.matchMedia?.("(pointer: coarse)");if(s?.addEventListener){const a=()=>{this.pointerOverride=null,this.refresh()};s.addEventListener("change",a),this.cleanups.push(()=>s.removeEventListener("change",a))}}catch{}}async probePermissions(){if(typeof navigator>"u"||!navigator.permissions?.query)return;const t=[];for(const e of["accelerometer","gyroscope"])try{const n=await navigator.permissions.query({name:e});if(this.disposed)return;t.push(n.state),this.permissionStatuses.push(n);try{n.addEventListener("change",this.onPermissionStatusChange)}catch{n.onchange=this.onPermissionStatusChange}}catch{}this.disposed||t.length===0||(t.includes("denied")?this.permissionProbe="denied":t.every(e=>e==="granted")?this.permissionProbe="granted":this.permissionProbe="prompt",this.refresh())}onPermissionStatusChange=()=>{if(this.disposed||this.permissionStatuses.length===0)return;const t=this.permissionStatuses.map(e=>e.state);t.includes("denied")?this.permissionProbe="denied":t.every(e=>e==="granted")?this.permissionProbe="granted":this.permissionProbe="prompt",this.refresh()}}const r1=1400,a1=4500,o1=12e3,l1=24e3,c1=5600;class h1{el;monitor;unsubscribe;options;suppressed=!1;visible=!1;currentStage=null;renderedKey="";hasTilted=!1;hasFlipped=!1;lastActivityMs=0;lastShownMs=0;bootTimer=null;flipFollowupTimer=null;hideTimer=null;idleInterval=null;forcedStage;constructor(t,e={}){if(this.options={respectUrlHint:e.respectUrlHint??!0,bootDelayMs:e.bootDelayMs??r1,flipFollowupDelayMs:e.flipFollowupDelayMs??a1,idleThresholdMs:e.idleThresholdMs??o1,idleNudgeIntervalMs:e.idleNudgeIntervalMs??l1,loopShowDurationMs:e.loopShowDurationMs??c1},this.forcedStage=e.forcedStage!==void 0?e.forcedStage:this.options.respectUrlHint?Yx():null,this.el=document.createElement("div"),this.el.className="gesture-hint",this.el.setAttribute("aria-hidden","true"),t.appendChild(this.el),this.monitor=new s1,this.unsubscribe=this.monitor.subscribe(n=>this.handleEnvironmentChange(n)),this.syncEnvironmentAttributes(this.monitor.getSnapshot()),this.lastActivityMs=performance.now(),this.lastShownMs=0,this.forcedStage){this.show(this.forcedStage,!1);return}this.bootTimer=window.setTimeout(()=>{this.bootTimer=null,!this.hasTilted&&!this.suppressed&&this.show("drag",!1)},this.options.bootDelayMs),this.idleInterval=window.setInterval(()=>{if(this.suppressed||this.visible)return;const n=performance.now(),r=n-this.lastActivityMs,s=n-this.lastShownMs;if(r>=this.options.idleThresholdMs&&s>=this.options.idleNudgeIntervalMs){const a=this.hasTilted?"flip":"drag";this.show(a,!0)}},2e3)}getEnvironment(){return this.monitor.getSnapshot()}getModality(){return Ga(this.monitor.getSnapshot())}setInputMode(t){const e=t==="GYRO"||t==="gyro";this.monitor.setGyroEnabled(e),this.visible&&this.currentStage&&this.renderSvg(this.currentStage)}setGyroEnabled(t){this.monitor.setGyroEnabled(t),this.visible&&this.currentStage&&this.renderSvg(this.currentStage)}setGyroPermission(t){this.monitor.setGyroPermission(t),this.visible&&this.currentStage&&this.renderSvg(this.currentStage)}setSuppressed(t){this.suppressed=t,t?this.hide():this.lastActivityMs=performance.now()}notifyTiltOrDrag(){this.forcedStage||(this.lastActivityMs=performance.now(),this.visible&&this.hide(),this.hasTilted||(this.hasTilted=!0,this.clearBootTimer(),!this.hasFlipped&&this.flipFollowupTimer===null&&(this.flipFollowupTimer=window.setTimeout(()=>{this.flipFollowupTimer=null,!this.hasFlipped&&!this.suppressed&&this.show("flip",!0)},this.options.flipFollowupDelayMs))))}notifyFlip(){this.forcedStage||(this.lastActivityMs=performance.now(),this.hasTilted=!0,this.hasFlipped=!0,this.clearBootTimer(),this.clearFlipFollowupTimer(),this.visible&&this.hide())}notifyInteraction(){this.forcedStage||(this.lastActivityMs=performance.now(),this.visible&&this.hide())}show(t,e=!0){this.suppressed&&!this.forcedStage||(this.currentStage=t,this.renderSvg(t),this.visible=!0,this.lastShownMs=performance.now(),this.el.dataset.stage=t,this.el.classList.add("is-visible"),this.clearHideTimer(),e&&(this.hideTimer=window.setTimeout(()=>{this.hideTimer=null,this.hide()},this.options.loopShowDurationMs)))}hide(){this.clearHideTimer(),this.visible=!1,this.el.classList.remove("is-visible")}dispose(){this.unsubscribe(),this.monitor.dispose(),this.clearBootTimer(),this.clearFlipFollowupTimer(),this.clearHideTimer(),this.idleInterval!==null&&(window.clearInterval(this.idleInterval),this.idleInterval=null),this.el.remove()}handleEnvironmentChange(t){this.syncEnvironmentAttributes(t),this.visible&&this.currentStage&&this.renderSvg(this.currentStage)}syncEnvironmentAttributes(t){this.el.dataset.device=t.formFactor,this.el.dataset.pointer=t.pointer,this.el.dataset.gyroSupported=t.gyroSupported?"1":"0",this.el.dataset.gyroPermission=t.gyroPermission,this.el.dataset.gyroEnabled=t.gyroEnabled?"1":"0",this.el.dataset.modality=Ga(t)}renderSvg(t){const e=this.monitor.getSnapshot(),n=Ga(e),r=Qx(t,n),s=`${r.key}:${e.formFactor}`;this.renderedKey!==s&&(this.renderedKey=s,this.el.dataset.modality=n,this.el.dataset.scene=r.key,this.el.innerHTML=r.svg)}clearBootTimer(){this.bootTimer!==null&&(window.clearTimeout(this.bootTimer),this.bootTimer=null)}clearFlipFollowupTimer(){this.flipFollowupTimer!==null&&(window.clearTimeout(this.flipFollowupTimer),this.flipFollowupTimer=null)}clearHideTimer(){this.hideTimer!==null&&(window.clearTimeout(this.hideTimer),this.hideTimer=null)}}const gi=["low","medium","high"],Ss={low:-60,medium:0,high:60},u1=24,Jc=120/360*2*Math.PI*u1;function Ha(i,t,e){return i<t?t:i>e?e:i}function bs(i){return gi.indexOf(i)}function jc(i){return i<-30?"low":i>30?"high":"medium"}class d1{element;arcFillPath;rotorEl;detentButtons=new Map;onSelectFlame;onInteract;flame;labels={groupAria:"Gas stove heat knob",hint:"Twist or tap to adjust heat",flameLabels:{low:"Low",medium:"Medium",high:"High"}};activePointerId=null;dragStartX=0;dragStartY=0;dragStartAngle=0;currentAngle=0;isDragging=!1;suppressNextClick=!1;constructor(t){this.flame=t.initialFlame??"medium",this.currentAngle=Ss[this.flame],this.onSelectFlame=t.onSelectFlame,this.onInteract=t.onInteract;const e=document.createElement("div");e.className="stove-knob",e.dataset.stoveKnob="",e.dataset.flameLevel=this.flame,e.tabIndex=0,e.setAttribute("role","slider"),e.setAttribute("aria-valuemin","0"),e.setAttribute("aria-valuemax","2"),e.innerHTML=`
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
    `,this.element=e,this.arcFillPath=e.querySelector(".stove-arc-fill"),this.rotorEl=e.querySelector(".stove-knob-rotor");for(const n of gi){const r=e.querySelector(`[data-flame="${n}"]`);r.addEventListener("click",s=>{if(s.stopPropagation(),this.suppressNextClick){this.suppressNextClick=!1;return}this.onInteract?.(),this.selectFlame(n)}),this.detentButtons.set(n,r)}e.addEventListener("pointerdown",this.handlePointerDown),window.addEventListener("pointermove",this.handlePointerMove),window.addEventListener("pointerup",this.handlePointerUp),window.addEventListener("pointercancel",this.handlePointerUp),e.addEventListener("click",this.handleRootClick),e.addEventListener("keydown",this.handleKeyDown),this.syncVisuals(this.currentAngle)}setFlame(t){this.flame=t,this.isDragging||(this.currentAngle=Ss[t]),this.syncVisuals(this.isDragging?this.currentAngle:Ss[t])}setLabels(t){this.labels=t,this.syncAria()}dispose(){this.element.removeEventListener("pointerdown",this.handlePointerDown),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),window.removeEventListener("pointercancel",this.handlePointerUp),this.element.removeEventListener("click",this.handleRootClick),this.element.removeEventListener("keydown",this.handleKeyDown)}selectFlame(t){const e=t!==this.flame;this.flame=t,this.currentAngle=Ss[t],this.syncVisuals(this.currentAngle),e&&this.onSelectFlame(t)}cycleFlame(){const t=bs(this.flame),e=gi[(t+1)%gi.length];this.selectFlame(e)}syncVisuals(t){this.element.dataset.flameLevel=this.flame,this.rotorEl.style.transform=`rotate(${t.toFixed(1)}deg)`;const e=Ha((t+60)/120,0,1),n=Math.max(4,e*Jc);this.arcFillPath.style.strokeDasharray=`${n.toFixed(2)} ${(Jc+8).toFixed(2)}`;for(const[r,s]of this.detentButtons){const a=r===this.flame,o=bs(r)<=bs(this.flame);s.classList.toggle("is-active",a),s.classList.toggle("is-lit",o),s.setAttribute("aria-pressed",a?"true":"false")}this.syncAria()}syncAria(){const t=bs(this.flame),e=this.labels.flameLabels[this.flame];this.element.setAttribute("aria-valuenow",String(t)),this.element.setAttribute("aria-valuetext",e),this.element.setAttribute("aria-label",`${this.labels.groupAria}: ${e}`),this.element.title=`${this.labels.groupAria} · ${e} (${this.labels.hint})`;for(const[n,r]of this.detentButtons){const s=this.labels.flameLabels[n];r.title=s,r.setAttribute("aria-label",s)}}handlePointerDown=t=>{t.button!==0&&t.pointerType==="mouse"||(t.stopPropagation(),this.activePointerId=t.pointerId,this.dragStartX=t.clientX,this.dragStartY=t.clientY,this.dragStartAngle=Ss[this.flame],this.currentAngle=this.dragStartAngle,this.isDragging=!1)};handlePointerMove=t=>{if(this.activePointerId!==t.pointerId)return;const e=t.clientX-this.dragStartX,n=t.clientY-this.dragStartY,r=Math.hypot(e,n);if(!this.isDragging&&r>=7){this.isDragging=!0,this.element.classList.add("is-dragging"),this.onInteract?.();try{this.element.setPointerCapture(t.pointerId)}catch{}}if(!this.isDragging)return;const s=this.element.getBoundingClientRect(),a=s.left+s.width*.5,o=s.top+s.height*.5,l=Math.hypot(t.clientX-a,t.clientY-o);let c;if(l>s.width*.55){const u=Math.atan2(t.clientX-a,-(t.clientY-o));c=Ha(u*180/Math.PI,-66,66)}else c=Ha(this.dragStartAngle+e*2.25,-66,66);this.currentAngle=c;const h=jc(c);h!==this.flame&&(this.flame=h,this.onSelectFlame(h)),this.syncVisuals(c)};handlePointerUp=t=>{if(this.activePointerId!==t.pointerId)return;try{this.element.hasPointerCapture?.(t.pointerId)&&this.element.releasePointerCapture(t.pointerId)}catch{}const e=this.isDragging;if(this.activePointerId=null,this.isDragging=!1,this.element.classList.remove("is-dragging"),e){this.suppressNextClick=!0;const n=jc(this.currentAngle);this.selectFlame(n),window.setTimeout(()=>{this.suppressNextClick=!1},60)}};handleRootClick=t=>{if(this.suppressNextClick){this.suppressNextClick=!1;return}t.target?.closest?.("[data-flame]")||(this.onInteract?.(),this.cycleFlame())};handleKeyDown=t=>{const e=bs(this.flame);t.code==="ArrowRight"||t.code==="ArrowUp"?(t.preventDefault(),t.stopPropagation(),this.onInteract?.(),this.selectFlame(gi[Math.min(gi.length-1,e+1)])):t.code==="ArrowLeft"||t.code==="ArrowDown"?(t.preventDefault(),t.stopPropagation(),this.onInteract?.(),this.selectFlame(gi[Math.max(0,e-1)])):t.code==="Home"?(t.preventDefault(),t.stopPropagation(),this.onInteract?.(),this.selectFlame("low")):t.code==="End"?(t.preventDefault(),t.stopPropagation(),this.onInteract?.(),this.selectFlame("high")):(t.code==="Enter"||t.code==="Space")&&(t.preventDefault(),t.stopPropagation(),this.onInteract?.(),this.cycleFlame())}}class f1{mountEl;stageEl;root;topBar;bottomBar;dockEl;menuTriggerBtn;menuTriggerIcon;menuBackdrop;menuDrawer;menuTitleEl;menuCloseBtn;presetButtons=new Map;presetLabels=new Map;artGroup;artButtons=new Map;gyroBtn;recalBtn;muteBtn;langBtn;stoveKnob;flipBtn;plateBtn;resetBtn;toastEl;scorecardWrap;scorecardBody;gestureHint;resizeObserver;onHudMetricsChange;haptics;hapticCleanups=[];scorecardHapticCleanup=null;lastTopPx=-1;lastBottomPx=-1;lang;activePreset="steak";activeArtStyle="pbr";inputMode="TOUCH";muted=!1;menuOpen=!1;scorecardOpen=!1;activeScorecard=null;toastTimer=null;lastToastRaw=null;constructor(t,e){this.mountEl=t,this.stageEl=document.getElementById("stage"),this.onHudMetricsChange=e.onHudMetricsChange,this.haptics=e.haptics,this.lang=Vx(),qc(this.lang),this.root=document.createElement("div"),this.root.className="hud-layer",this.topBar=document.createElement("div"),this.topBar.className="hud-top";const n=document.createElement("div");n.className="pill-group menu-group",this.menuTriggerBtn=document.createElement("button"),this.menuTriggerBtn.type="button",this.menuTriggerBtn.className="pill-btn menu-trigger-btn",this.menuTriggerBtn.dataset.action="menu-toggle",this.menuTriggerBtn.setAttribute("aria-haspopup","dialog"),this.menuTriggerBtn.setAttribute("aria-expanded","false"),this.menuTriggerIcon=document.createElement("span"),this.menuTriggerIcon.className="menu-trigger-art",this.menuTriggerIcon.innerHTML=Na(this.activePreset);const r=document.createElement("span");r.className="menu-trigger-chevron",r.innerHTML=Nx,this.menuTriggerBtn.append(this.menuTriggerIcon,r),this.menuTriggerBtn.addEventListener("click",()=>{this.toggleMenu()}),n.appendChild(this.menuTriggerBtn);const s=document.createElement("div");s.className="hud-top-right",this.artGroup=document.createElement("div"),this.artGroup.className="pill-group art-group",this.artGroup.setAttribute("role","tablist");for(const d of Rl){const f=document.createElement("button");f.type="button",f.className="pill-btn icon-btn art-btn",f.dataset.art=d.id,f.innerHTML=Ux(d.id),f.addEventListener("click",()=>{this.gestureHint.notifyInteraction(),e.onSelectArtStyle(d.id)}),this.artGroup.appendChild(f),this.artButtons.set(d.id,f)}const a=document.createElement("div");a.className="pill-group right-group",this.gyroBtn=document.createElement("button"),this.gyroBtn.type="button",this.gyroBtn.className="pill-btn icon-btn gyro-btn",this.gyroBtn.dataset.action="gyro",this.gyroBtn.innerHTML=`${Dx}<span class="gyro-dot" aria-hidden="true"></span>`,this.gyroBtn.addEventListener("click",()=>{this.gestureHint.notifyInteraction(),e.onToggleGyro()}),this.recalBtn=document.createElement("button"),this.recalBtn.type="button",this.recalBtn.className="pill-btn icon-btn recal-btn",this.recalBtn.dataset.action="recenter",this.recalBtn.innerHTML=Ix,this.recalBtn.style.display="none",this.recalBtn.addEventListener("click",()=>{this.gestureHint.notifyInteraction(),e.onRecalibrateGyro()}),this.muteBtn=document.createElement("button"),this.muteBtn.type="button",this.muteBtn.className="pill-btn icon-btn",this.muteBtn.dataset.action="mute",this.muteBtn.innerHTML=Vc,this.muteBtn.addEventListener("click",()=>{this.gestureHint.notifyInteraction(),e.onToggleMute()}),this.langBtn=document.createElement("button"),this.langBtn.type="button",this.langBtn.className="pill-btn lang-btn",this.langBtn.dataset.action="lang",this.langBtn.addEventListener("click",()=>{this.gestureHint.notifyInteraction(),this.toggleLang()}),a.append(this.gyroBtn,this.recalBtn,this.muteBtn,this.langBtn),s.append(this.artGroup,a),this.topBar.append(n,s),this.menuBackdrop=document.createElement("div"),this.menuBackdrop.className="menu-drawer-backdrop",this.menuBackdrop.addEventListener("click",d=>{d.target===this.menuBackdrop&&this.closeMenu()}),this.menuDrawer=document.createElement("div"),this.menuDrawer.className="menu-drawer",this.menuDrawer.setAttribute("role","dialog"),this.menuDrawer.setAttribute("aria-modal","false");const o=document.createElement("div");o.className="menu-drawer-head",this.menuTitleEl=document.createElement("div"),this.menuTitleEl.className="menu-drawer-title",this.menuCloseBtn=document.createElement("button"),this.menuCloseBtn.type="button",this.menuCloseBtn.className="pill-btn icon-btn menu-close-btn",this.menuCloseBtn.innerHTML=Bx,this.menuCloseBtn.addEventListener("click",()=>this.closeMenu()),o.append(this.menuTitleEl,this.menuCloseBtn);const l=document.createElement("div");l.className="menu-grid",l.setAttribute("role","listbox");for(const d of Ds){const f=document.createElement("button");f.type="button",f.className="menu-card",f.dataset.preset=d.id,f.setAttribute("role","option");const g=document.createElement("span");g.className="menu-card-art",g.innerHTML=Na(d.id);const v=document.createElement("span");v.className="menu-card-caption",f.append(g,v),f.addEventListener("click",()=>{this.closeMenu(),this.gestureHint.notifyInteraction(),e.onSelectPreset(d.id)}),l.appendChild(f),this.presetButtons.set(d.id,f),this.presetLabels.set(d.id,v)}this.menuDrawer.append(o,l),this.menuBackdrop.appendChild(this.menuDrawer),this.bottomBar=document.createElement("div"),this.bottomBar.className="hud-bottom",this.dockEl=document.createElement("div"),this.dockEl.className="dock",this.stoveKnob=new d1({initialFlame:"medium",onInteract:()=>{this.gestureHint.notifyInteraction()},onSelectFlame:d=>{this.gestureHint.notifyInteraction(),e.onSelectFlame(d)}});const c=document.createElement("div");c.className="dock-divider";const h=document.createElement("div");h.className="dock-group dock-process";const u=document.createElement("div");u.className="dock-group dock-finish",this.flipBtn=document.createElement("button"),this.flipBtn.type="button",this.flipBtn.className="action-btn is-flip",this.flipBtn.dataset.action="flip",this.flipBtn.innerHTML=Gx,this.flipBtn.addEventListener("click",()=>{this.gestureHint.notifyFlip(),e.onFlip()}),this.plateBtn=document.createElement("button"),this.plateBtn.type="button",this.plateBtn.className="action-btn is-plate",this.plateBtn.dataset.action="plate",this.plateBtn.innerHTML=Hx,this.plateBtn.addEventListener("click",()=>{this.closeMenu(),this.gestureHint.notifyInteraction(),e.onPlate()}),this.resetBtn=document.createElement("button"),this.resetBtn.type="button",this.resetBtn.className="action-btn is-reset",this.resetBtn.dataset.action="reset",this.resetBtn.innerHTML=Wc,this.resetBtn.addEventListener("click",()=>{this.closeMenu(),this.gestureHint.notifyInteraction(),e.onReset()}),h.append(this.stoveKnob.element,this.flipBtn),u.append(this.plateBtn,this.resetBtn),this.dockEl.append(h,c,u),this.bottomBar.appendChild(this.dockEl),this.root.append(this.topBar,this.bottomBar),t.appendChild(this.root),this.gestureHint=new h1(t),t.appendChild(this.menuBackdrop),this.toastEl=document.createElement("div"),this.toastEl.className="toast-banner",t.appendChild(this.toastEl),this.scorecardWrap=document.createElement("div"),this.scorecardWrap.className="scorecard-wrap",this.scorecardBody=document.createElement("div"),this.scorecardBody.className="scorecard",this.scorecardWrap.appendChild(this.scorecardBody),t.appendChild(this.scorecardWrap),window.addEventListener("keydown",this.handleWindowKeyDown),this.resizeObserver=typeof ResizeObserver<"u"?new ResizeObserver(()=>this.syncHudMetrics()):null,this.resizeObserver?.observe(this.topBar),this.resizeObserver?.observe(this.bottomBar),window.addEventListener("resize",this.syncHudMetrics),window.visualViewport?.addEventListener("resize",this.syncHudMetrics),this.applyLanguage(),this.attachHudHaptics(),window.requestAnimationFrame(()=>this.syncHudMetrics())}getLang(){return this.lang}setLang(t){this.lang!==t&&(this.lang=t,qc(t),this.applyLanguage(),this.scorecardOpen&&this.activeScorecard&&this.renderScorecardContents(this.activeScorecard),this.syncHudMetrics())}toggleLang(){this.setLang(this.lang==="zh"?"en":"zh")}isMenuOpen(){return this.menuOpen}openMenu(){this.menuOpen||(this.menuOpen=!0,this.menuBackdrop.classList.add("is-open"),this.menuTriggerBtn.classList.add("is-menu-open"),this.menuTriggerBtn.setAttribute("aria-expanded","true"),this.updateHintSuppression())}closeMenu(){this.menuOpen&&(this.menuOpen=!1,this.menuBackdrop.classList.remove("is-open"),this.menuTriggerBtn.classList.remove("is-menu-open"),this.menuTriggerBtn.setAttribute("aria-expanded","false"),this.updateHintSuppression())}toggleMenu(){this.menuOpen?this.closeMenu():this.openMenu()}setActivePreset(t){this.activePreset=t,this.menuTriggerIcon.innerHTML=Na(t);const e=Jr(t),n=Ms(this.lang),r=Oa(e,this.lang),s=`${n.menuTriggerTitle} · ${r}`;this.menuTriggerBtn.title=s,this.menuTriggerBtn.setAttribute("aria-label",s);for(const[a,o]of this.presetButtons){const l=a===t;o.classList.toggle("is-active",l),o.setAttribute("aria-selected",l?"true":"false")}}setActiveArtStyle(t){this.activeArtStyle=t,this.mountEl.dataset.artStyle=t;for(const[e,n]of this.artButtons){const r=e===t;n.classList.toggle("is-art-active",r),n.setAttribute("aria-selected",r?"true":"false")}this.syncHudMetrics()}setActiveFlame(t){this.stoveKnob.setFlame(t)}setInputMode(t,e){this.inputMode=t;const n=t==="GYRO";this.gyroBtn.classList.toggle("is-gyro-active",n),this.gyroBtn.setAttribute("aria-pressed",n?"true":"false"),this.recalBtn.style.display=n?"inline-flex":"none",e&&this.gestureHint.setGyroPermission(e),this.gestureHint.setInputMode(t),this.updateGyroLabels(),this.syncHudMetrics()}setMuted(t){this.muted=t,this.muteBtn.innerHTML=t?Lx:Vc,this.muteBtn.setAttribute("aria-pressed",t?"true":"false"),this.updateMuteLabels()}showToast(t){this.lastToastRaw=t,this.toastEl.textContent=$c(t,this.lang),this.toastEl.classList.add("is-visible"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.remove("is-visible"),this.toastTimer=null,this.lastToastRaw=null},2400)}showRecalibratedToast(){this.showToast("__recalibrated__")}showScorecard(t,e,n){this.closeMenu(),this.scorecardOpen=!0,this.activeScorecard={state:t,verdict:e,onCookAgain:n},this.dockEl.classList.add("is-hidden"),this.updateHintSuppression(),this.renderScorecardContents(this.activeScorecard),this.scorecardWrap.classList.add("is-open"),this.syncHudMetrics()}hideScorecard(){this.scorecardOpen=!1,this.activeScorecard=null,this.scorecardWrap.classList.remove("is-open"),this.dockEl.classList.remove("is-hidden"),this.updateHintSuppression(),this.syncHudMetrics()}dispose(){window.removeEventListener("keydown",this.handleWindowKeyDown),window.removeEventListener("resize",this.syncHudMetrics),window.visualViewport?.removeEventListener("resize",this.syncHudMetrics),this.resizeObserver?.disconnect(),this.scorecardHapticCleanup?.(),this.scorecardHapticCleanup=null;for(const t of this.hapticCleanups)t();this.hapticCleanups.length=0,this.stoveKnob.dispose(),this.gestureHint.dispose()}attachHapticButton(t,e){this.haptics&&this.hapticCleanups.push(this.haptics.attachButton(t,e))}attachHudHaptics(){if(this.haptics){this.attachHapticButton(this.menuTriggerBtn,"ui-tap"),this.attachHapticButton(this.menuCloseBtn,"ui-tap"),this.attachHapticButton(this.gyroBtn,"ui-tap"),this.attachHapticButton(this.recalBtn,"ui-tap"),this.attachHapticButton(this.flipBtn,"flip-launch"),this.attachHapticButton(this.plateBtn,"plate-clink"),this.attachHapticButton(this.resetBtn,"ui-tap");for(const t of this.presetButtons.values())this.attachHapticButton(t,"ui-tap");for(const t of this.artButtons.values())this.attachHapticButton(t,"ui-tap")}}handleWindowKeyDown=t=>{t.key==="Escape"&&this.menuOpen&&(t.preventDefault(),this.closeMenu())};updateHintSuppression(){this.gestureHint.setSuppressed(this.menuOpen||this.scorecardOpen)}applyLanguage(){const t=Ms(this.lang);this.mountEl.dataset.lang=this.lang,this.stageEl&&this.stageEl.setAttribute("aria-label",t.stageAria);const e=Jr(this.activePreset),n=`${t.menuTriggerTitle} · ${Oa(e,this.lang)}`;this.menuTriggerBtn.title=n,this.menuTriggerBtn.setAttribute("aria-label",n),this.menuTitleEl.textContent=t.menuDrawerTitle,this.menuCloseBtn.title=t.menuCloseAria,this.menuCloseBtn.setAttribute("aria-label",t.menuCloseAria);for(const r of Ds){const s=this.presetButtons.get(r.id),a=this.presetLabels.get(r.id),o=Oa(r,this.lang),l=Wx(r,this.lang);s&&(s.title=o,s.setAttribute("aria-label",o)),a&&(a.textContent=l)}this.artGroup.setAttribute("aria-label",t.artStyleGroupAria);for(const r of Rl){const s=this.artButtons.get(r.id);if(s){const a=t.artLabels[r.id];s.title=a,s.setAttribute("aria-label",a)}}this.updateGyroLabels(),this.recalBtn.title=t.recenterGyro,this.recalBtn.setAttribute("aria-label",t.recenterGyro),this.updateMuteLabels(),this.langBtn.textContent=t.langBadge,this.langBtn.title=t.langToggleTitle,this.langBtn.setAttribute("aria-label",t.langToggleTitle),this.stoveKnob.setLabels({groupAria:t.flameGroupAria,hint:t.flameKnobHint,flameLabels:t.flameLabels}),this.flipBtn.title=t.flipTitle,this.flipBtn.setAttribute("aria-label",t.flipTitle),this.plateBtn.title=t.plateTitle,this.plateBtn.setAttribute("aria-label",t.plateTitle),this.resetBtn.title=t.resetTitle,this.resetBtn.setAttribute("aria-label",t.resetTitle),this.lastToastRaw!==null&&this.toastTimer!==null&&(this.toastEl.textContent=$c(this.lastToastRaw,this.lang))}updateGyroLabels(){const t=Ms(this.lang),e=this.inputMode==="GYRO"?t.gyroDisable:t.gyroEnable;this.gyroBtn.title=e,this.gyroBtn.setAttribute("aria-label",e)}updateMuteLabels(){const t=Ms(this.lang),e=this.muted?t.soundUnmute:t.soundMute;this.muteBtn.title=e,this.muteBtn.setAttribute("aria-label",e)}renderScorecardContents(t){const{state:e,verdict:n,onCookAgain:r}=t,s=Ms(this.lang),a=Jr(e.presetId),o=n.grade==="SPILLED",l=n.grade==="S+"?"grade-sp":n.grade==="S"?"grade-s":n.grade==="A"?"grade-a":n.grade==="CHARCOAL"?"grade-charcoal":o?"grade-spilled":"",c=s.gradeLabels[n.grade],h=this.lang==="zh"?n.chefLineZh:n.chefLineEn,u=o?`
        <div class="spilled-banner" role="status">
          ${Ox}
          <span class="spilled-summary">${s.spilledSummary}</span>
        </div>
      `:`
        <div class="faces-grid">
          <div class="face-card">
            <div class="face-card-label">
              <span>${Yc(a,"A",this.lang)}</span>
              <span>${s.faceGolden(n.faceAGoldenPct)}</span>
            </div>
            <div class="face-canvas-strip" data-face-strip="A"></div>
          </div>
          <div class="face-card">
            <div class="face-card-label">
              <span>${Yc(a,"B",this.lang)}</span>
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
        <button type="button" class="action-btn btn-again" data-action="cook-again">${Wc}<span>${s.cookAgain}</span></button>
      </div>
    `,!o){const f=this.scorecardBody.querySelector('[data-face-strip="A"]'),g=this.scorecardBody.querySelector('[data-face-strip="B"]');if(f&&g){const v=e.bodies.filter(M=>!M.escaped),m=v.length>0?v.slice(0,6):e.bodies.slice(0,4),p=m.length===1;for(const M of m){const y=p?M.kind==="phone"?100:120:m.length<=4?54:40,x=p?M.kind==="phone"?106:M.kind==="tv"||M.kind==="mini-pan"?86:76:m.length<=4?36:30,L=document.createElement("canvas");L.className="face-preview-canvas",L.width=y,L.height=x,Ho(L,M,"A",this.activeArtStyle),f.appendChild(L);const T=document.createElement("canvas");T.className="face-preview-canvas",T.width=y,T.height=x,Ho(T,M,"B",this.activeArtStyle),g.appendChild(T)}}}const d=this.scorecardBody.querySelector('[data-action="cook-again"]');d.addEventListener("click",r),this.scorecardHapticCleanup?.(),this.scorecardHapticCleanup=this.haptics?this.haptics.attachButton(d,"ui-tap"):null}syncHudMetrics=()=>{const t=window.visualViewport?.height??window.innerHeight,e=this.topBar.getBoundingClientRect(),n=this.bottomBar.getBoundingClientRect(),r=Math.max(0,Math.round(e.bottom)),s=n.height>0?Math.max(0,Math.round(t-n.top)):0;if(r===this.lastTopPx&&s===this.lastBottomPx)return;this.lastTopPx=r,this.lastBottomPx=s;const a=`${r}px`,o=`${s}px`;this.mountEl.style.setProperty("--hud-top-h",a),this.mountEl.style.setProperty("--hud-bottom-h",o),this.stageEl&&(this.stageEl.style.setProperty("--hud-top-h",a),this.stageEl.style.setProperty("--hud-bottom-h",o)),this.onHudMetricsChange?.({topPx:r,bottomPx:s})}}const Sr=Math.PI*2,Va=9,Qc=13,Wa=3,th=4;function p1(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function eh(i){return i<0?0:i>1?1:i}function Xa(i){return i.x>=0&&i.x<=1&&i.y>=0&&i.y<=1}function br(i){return{x:eh(i.x),y:eh(i.y)}}function m1(i={}){const t=(i.seed??5370531)>>>0,e=i.impact?br(i.impact):{x:.5,y:.5},n=Math.max(.2,i.aspect??1),r=Math.max(.08,Math.min(.75,i.maxRadius??.46)),s=p1(t),a=Math.max(Va,Math.min(Qc,i.rayCount??Va+Math.floor(s()*(Qc-Va+1)))),o=Math.max(Wa,Math.min(th,i.ringCount??Wa+Math.floor(s()*(th-Wa+1)))),l=(f,g)=>({x:e.x+Math.cos(f)*g/n,y:e.y+Math.sin(f)*g}),c=r*(.07+s()*.03),h=[],u=[];for(let f=0;f<a;f+=1){const g=(s()-.5)*(Sr/a)*.55,v=f/a*Sr+g,m=r*(.5+s()*.5),p=3+Math.floor(s()*2),M=[l(v,c*.75)];let y=v;for(let x=1;x<=p;x+=1){const L=x/p,T=c+(m-c)*L;y+=(s()-.5)*.12;const w=l(y,T);if(!Xa(w)){M.push(br(w));break}M.push(w)}if(h.push({points:M,width:.0026*(.7+s()*.6)}),f%2===0||s()>.55){const x=.32+s()*.3,L=c+(m-c)*x,T=l(y,L);if(Xa(T)){const w=y+(s()>.5?1:-1)*(.28+s()*.4),D=r*(.14+s()*.22),S=[T];let _=L;for(let R=1;R<=2;R+=1){_+=D/2;const F=l(w+(s()-.5)*.14,_);if(!Xa(F)){S.push(br(F));break}S.push(F)}S.length>1&&u.push({points:S,width:.0013*(.7+s()*.5)})}}}const d=[];for(let f=0;f<o;f+=1){const g=r*(.22+f*(.62/Math.max(1,o-1))),v=.012+s()*.02,m=.25+s()*.55,p=s()*Sr,M=Sr-m,y=14+Math.floor(s()*5),x=[];for(let L=0;L<=y;L+=1){const T=L/y,w=p+M*T,D=g*(1+Math.sin(w*5+f)*v+(s()-.5)*.006);x.push(br(l(w,D)))}d.push({radius:g,points:x,width:.0018*(.8+s()*.4)})}return{seed:t,impact:e,impactRadius:c,rays:h,branches:u,rings:d}}const nh=1200,g1=3400,v1=.045;function Gr(i){return Number.isFinite(i)?i<0?0:i>1?1:i:0}function x1(i,t){const e=Gr(i),n=Gr(t),r=nh+(g1-nh)*Math.pow(e,.72);return{freq:r,endFreq:r*(1.12+.34*e),q:6+12*n,gain:(.018+.15*e)*(.3+.7*n),duration:.055+.085*e}}function _1(){if(typeof window>"u")return null;const i=window;return i.AudioContext??i.webkitAudioContext??null}class y1{isMuted;contextFactory;ctx=null;master=null;noiseBuffer=null;lastSqueakAt=-1;disposed=!1;constructor(t){this.isMuted=t.isMuted,this.contextFactory=t.getContext??null}unlock(){if(this.disposed)return null;if(!this.ctx){const t=this.contextFactory,e=_1(),n=t?t():e?new e:null;if(!n)return null;this.ctx=n,this.master=n.createGain(),this.master.gain.value=.55,this.master.connect(n.destination),this.noiseBuffer=this.createNoiseBuffer(n)}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}isReady(){return this.ctx!==null&&this.ctx.state==="running"&&!this.isMuted()}playWetSlap(t=.8){const e=this.ready();if(!e||!this.master)return;const n=.22+.6*Gr(t),r=e.currentTime,s=e.createOscillator(),a=e.createGain();s.type="sine",s.frequency.setValueAtTime(132,r),s.frequency.exponentialRampToValueAtTime(46,r+.13),a.gain.setValueAtTime(1e-4,r),a.gain.exponentialRampToValueAtTime(.5*n,r+.008),a.gain.exponentialRampToValueAtTime(1e-4,r+.2),s.connect(a).connect(this.master),s.start(r),s.stop(r+.22);const o=e.createBufferSource();o.buffer=this.noiseBuffer;const l=e.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(980,r),l.frequency.exponentialRampToValueAtTime(420,r+.16),l.Q.value=.9;const c=e.createGain();c.gain.setValueAtTime(1e-4,r),c.gain.exponentialRampToValueAtTime(.34*n,r+.006),c.gain.exponentialRampToValueAtTime(1e-4,r+.17),o.connect(l).connect(c).connect(this.master),o.start(r),o.stop(r+.2)}playGlassCrack(t=1){const e=this.ready();if(!e||!this.master)return;const n=.3+.7*Gr(t),r=e.currentTime,s=e.createBufferSource();s.buffer=this.noiseBuffer;const a=e.createBiquadFilter();a.type="highpass",a.frequency.setValueAtTime(2400,r),a.Q.value=.7;const o=e.createGain();o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(.42*n,r+.004),o.gain.exponentialRampToValueAtTime(1e-4,r+.075),s.connect(a).connect(o).connect(this.master),s.start(r),s.stop(r+.1);const l=[2680,3420,1980,2950],c=[.012,.031,.058,.083];for(let h=0;h<l.length;h+=1){const u=r+c[h],d=e.createOscillator(),f=e.createGain();d.type="square",d.frequency.setValueAtTime(l[h],u),d.frequency.exponentialRampToValueAtTime(l[h]*.72,u+.026),f.gain.setValueAtTime(1e-4,u),f.gain.exponentialRampToValueAtTime(.055*n,u+.003),f.gain.exponentialRampToValueAtTime(1e-4,u+.03),d.connect(f).connect(this.master),d.start(u),d.stop(u+.035)}}playSqueak(t,e){const n=this.ready();if(!n||!this.master||n.currentTime-this.lastSqueakAt<v1)return;const r=x1(t,e);if(r.gain<.006)return;this.lastSqueakAt=n.currentTime;const s=n.currentTime,a=n.createOscillator(),o=n.createBiquadFilter(),l=n.createGain();a.type="sawtooth",a.frequency.setValueAtTime(r.freq,s),a.frequency.exponentialRampToValueAtTime(r.endFreq,s+r.duration),o.type="bandpass",o.frequency.setValueAtTime(r.freq*1.02,s),o.frequency.exponentialRampToValueAtTime(r.endFreq,s+r.duration),o.Q.value=r.q,l.gain.setValueAtTime(1e-4,s),l.gain.exponentialRampToValueAtTime(r.gain,s+.008),l.gain.exponentialRampToValueAtTime(1e-4,s+r.duration),a.connect(o).connect(l).connect(this.master),a.start(s),a.stop(s+r.duration+.02)}dispose(){this.disposed=!0;const t=this.ctx;this.ctx=null,this.master=null,this.noiseBuffer=null,t&&t.state!=="closed"&&t.close()}ready(){if(this.disposed||this.isMuted())return null;const t=this.ctx;return!t||t.state!=="running"?null:t}createNoiseBuffer(t){const n=Math.max(1,Math.floor(t.sampleRate*.5)),r=t.createBuffer(1,n,t.sampleRate),s=r.getChannelData(0);let a=521288629;for(let o=0;o<n;o+=1)a=Math.imul(a,1664525)+1013904223>>>0,s[o]=a/4294967296*2-1;return r}}const Hr=72,_i=192,Tr=4,M1=9,S1=.085,b1=.008;function T1(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Me(i){return Number.isFinite(i)?i<0?0:i>1?1:i:0}function ih(i,t,e,n,r,s){const a=r-e,o=s-n,l=a*a+o*o;if(l<1e-12)return Math.hypot(i-e,t-n);let c=((i-e)*a+(t-n)*o)/l;return c=c<0?0:c>1?1:c,Math.hypot(i-(e+a*c),t-(n+o*c))}class E1{drops=[];wipeMask=new Uint8Array(_i*_i);maskDirty=!1;rand;trailAccum=0;constructor(t=3108378){this.rand=T1(t)}coverage(){let t=0;for(const e of this.drops)e.alive&&(t+=e.alpha*Math.PI*e.r*e.r);return t}activeCount(){let t=0;for(const e of this.drops)e.alive&&(t+=1);return t}beadCount(){let t=0;for(const e of this.drops)e.alive&&e.bead&&(t+=1);return t}greaseNear(t,e,n){let r=0;for(const s of this.drops){if(!s.alive)continue;const a=Math.hypot(s.x-t,s.y-e);a<n+s.r&&(r+=s.alpha*Me((n+s.r-a)/(n+s.r)))}return r}spawnSlap(t,e,n={}){const r=Me(n.strength??1),s=n.hard??!1,a=n.spread??.15,o=n.count??(s?9:14),l=Math.max(1,Math.round(o*(.65+.35*r))),c=Me(t),h=Me(e);this.clearMaskAt(c,h,.14),this.pushDrop({x:c,y:h,r:.014+.012*r,alpha:.7+.3*r,vx:0,vy:0,bead:!1,hold:Tr+this.rand()*1.5});for(let u=0;u<l;u+=1){const d=this.rand()*Math.PI*2,f=a*(.2+.85*Math.sqrt(this.rand())),g=Me(c+Math.cos(d)*f*.62),v=Me(h+Math.sin(d)*f);this.clearMaskAt(g,v,.04),this.pushDrop({x:g,y:v,r:.004+this.rand()*.012,alpha:.4+this.rand()*.5,vx:Math.cos(d)*.02*this.rand(),vy:Math.sin(d)*.01*this.rand(),bead:!1,hold:Tr+this.rand()*2.2})}return this.trim(),this.coverage()}spawnTrail(t,e,n,r=1){for(this.trailAccum+=n*(14+22*Me(r));this.trailAccum>=1;)this.trailAccum-=1,this.pushDrop({x:Me(t+(this.rand()-.5)*.03),y:Me(e+(this.rand()-.5)*.02),r:.0035+this.rand()*.008,alpha:.22+this.rand()*.35,vx:(this.rand()-.5)*.01,vy:.004+this.rand()*.01,bead:!1,hold:Tr+this.rand()*2});this.trim()}update(t){const e=Math.max(0,Math.min(.1,t));if(e===0)return;let n=0;for(let r=0;r<this.drops.length;r+=1){const s=this.drops[r];if(!s.alive)continue;s.hold>0?s.hold-=e:s.alpha*=Math.exp(-e/M1);const a=s.bead?S1:b1;s.vy+=a*e,s.vx*=Math.exp(-2.4*e),s.x+=s.vx*e,s.y+=s.vy*e,s.alpha<.015||s.y-s.r>1.08?s.alive=!1:(this.drops[n]=s,n+=1)}this.drops.length=n}wipeStroke(t,e,n,r,s=.055){const a=Me(t),o=Me(e),l=Me(n),c=Me(r),h=Math.hypot(l-a,c-o);this.rasterizeMask(a,o,l,c,s);let u=0,d=0;const f=l-a,g=c-o,v=Math.max(1e-5,h),m=-g/v,p=f/v;for(const x of this.drops){if(!x.alive)continue;const L=ih(x.x,x.y,a,o,l,c),T=s+x.r*.65;if(L>=T)continue;const w=Me((T-L)/T),D=x.alpha*w*.92;if(D<=0)continue;u+=D*Math.PI*x.r*x.r,d+=D,x.alpha-=D;const S=Math.sign((x.x-a)*m+(x.y-o)*p)||1,_=.012+w*.022;x.x=Me(x.x+m*S*_),x.y=Me(x.y+p*S*_),x.alpha<.02&&(x.alive=!1)}const M=Math.max(2,Math.min(10,Math.round(h/.05)));let y=0;if(d>.02){const x=Math.min(.6,d/(M*2)*.8);for(let L=0;L<=M;L+=1){const T=L/M,w=a+f*T,D=o+g*T;for(const S of[-1,1]){if(this.rand()>.9)continue;const _=Me(w+m*S*s*(.82+this.rand()*.3)),R=Me(D+p*S*s*(.82+this.rand()*.3));R>.99||(this.pushDrop({x:_,y:R,r:.004+this.rand()*.005,alpha:x*(.7+this.rand()*.6),vx:m*S*.02,vy:.01+this.rand()*.02,bead:!0,hold:Tr+this.rand()*2}),y+=1)}}}return this.trim(),{removed:u,beadsAdded:y,strokeLength:h,wetness:Me(d*6)}}clear(){this.drops.length=0,this.wipeMask.fill(0),this.maskDirty=!0,this.trailAccum=0}pushDrop(t){this.drops.push({...t,seed:this.rand(),alive:!0})}trim(){for(;this.drops.length>Hr;){let t=-1;for(let e=0;e<this.drops.length;e+=1){const n=this.drops[e];n.bead||(t<0||n.alpha<this.drops[t].alpha)&&(t=e)}if(t<0){t=0;for(let e=1;e<this.drops.length;e+=1)this.drops[e].alpha<this.drops[t].alpha&&(t=e)}this.drops.splice(t,1)}}clearMaskAt(t,e,n){const r=_i,s=Math.max(0,Math.floor((t-n)*r)),a=Math.min(r-1,Math.ceil((t+n)*r)),o=Math.max(0,Math.floor((e-n)*r)),l=Math.min(r-1,Math.ceil((e+n)*r));if(s>a||o>l)return;let c=!1;for(let h=o;h<=l;h+=1){const u=(h+.5)/r;for(let d=s;d<=a;d+=1){const f=(d+.5)/r;if(Math.hypot(f-t,u-e)>n)continue;const g=h*r+d;this.wipeMask[g]!==0&&(this.wipeMask[g]=0,c=!0)}}c&&(this.maskDirty=!0)}rasterizeMask(t,e,n,r,s){const a=_i,o=Math.max(0,Math.floor((Math.min(t,n)-s)*a)),l=Math.min(a-1,Math.ceil((Math.max(t,n)+s)*a)),c=Math.max(0,Math.floor((Math.min(e,r)-s)*a)),h=Math.min(a-1,Math.ceil((Math.max(e,r)+s)*a));for(let u=c;u<=h;u+=1){const d=(u+.5)/a;for(let f=o;f<=l;f+=1){const g=(f+.5)/a,v=ih(g,d,t,e,n,r);if(v>s)continue;const m=Me(1-v/s),p=Math.round(Math.min(255,Math.pow(m,.7)*255)),M=u*a+f;p>this.wipeMask[M]&&(this.wipeMask[M]=p)}}this.maskDirty=!0}}const w1=`#version 300 es
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,A1=`#version 300 es
precision highp float;

#define MAX_DROPS ${Hr}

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
}`;function sh(i,t,e){const n=i.createShader(t);return n?(i.shaderSource(n,e),i.compileShader(n),i.getShaderParameter(n,i.COMPILE_STATUS)?n:(i.deleteShader(n),null)):null}class C1{field;canvas;gl;ctx2d;program=null;vao=null;uniforms={};sceneTex=null;wipeTex=null;crackTex=null;foodTex=null;scratch;scratchCtx;crackCanvas;dropData=new Float32Array(Hr*4);dropCount=0;cssW=1;cssH=1;dpr=1;crackAlpha=0;crackFadeRate=1/12;crackDirty=!1;impactPulse=0;impactU=.5;impactV=.5;food=null;foodTexDirty=!1;foodCanvasRef=null;maskImage=null;maskCanvas=null;constructor(t){this.field=new E1(t.seed);const e=document.createElement("canvas");e.className="lens-fx-layer",e.setAttribute("aria-hidden","true"),t.stage.appendChild(e),this.canvas=e,this.scratch=document.createElement("canvas"),this.scratchCtx=this.scratch.getContext("2d"),this.crackCanvas=document.createElement("canvas");const n=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"});this.ctx2d=n?null:e.getContext("2d"),this.gl=n,n&&this.initGl(n),this.resize()}get mode(){return this.gl?"webgl2":"canvas2d"}getAspect(){return this.cssW/Math.max(1,this.cssH)}resize(){const t=this.canvas.parentElement?.getBoundingClientRect(),e=Math.max(1,Math.round(t?.width??window.innerWidth)),n=Math.max(1,Math.round(t?.height??window.innerHeight));this.cssW=e,this.cssH=n,this.dpr=Math.min(2,Math.max(1,window.devicePixelRatio||1));const r=Math.max(1,Math.round(e*this.dpr)),s=Math.max(1,Math.round(n*this.dpr));(this.canvas.width!==r||this.canvas.height!==s)&&(this.canvas.width=r,this.canvas.height=s,this.crackDirty=this.crackAlpha>.01);const a=this.gl;a&&a.viewport(0,0,r,s);const o=Math.min(560,Math.max(160,Math.round(e*.55))),l=Math.max(120,Math.round(o*n/e));(this.scratch.width!==o||this.scratch.height!==l)&&(this.scratch.width=o,this.scratch.height=l);const c=Math.min(1024,Math.max(320,Math.round(e*.9))),h=Math.max(160,Math.round(c*n/e));(this.crackCanvas.width!==c||this.crackCanvas.height!==h)&&(this.crackCanvas.width=c,this.crackCanvas.height=h)}setFood(t){if(this.food=t,!t){this.foodCanvasRef=null;return}this.foodCanvasRef!==t.canvas&&(this.foodCanvasRef=t.canvas,this.foodTexDirty=!0)}setCrack(t,e=12){this.rasterizeCrack(t),this.crackAlpha=1,this.crackFadeRate=1/Math.max(.5,e),this.crackDirty=!0}healCrack(t=2.5){this.crackAlpha<=.001||(this.crackFadeRate=1/Math.max(.4,t))}punchImpact(t,e,n=1){this.impactU=t,this.impactV=e,this.impactPulse=Math.max(this.impactPulse,Me(n))}getCrackAlpha(){return this.crackAlpha}hasContent(){return this.field.coverage()>35e-5||this.crackAlpha>.01||this.impactPulse>.01||this.food!==null&&this.food.alpha>.01}update(t,e){const n=Math.max(0,Math.min(.1,t));this.field.update(n),this.crackAlpha>0&&(this.crackAlpha=Math.max(0,this.crackAlpha-this.crackFadeRate*n)),this.impactPulse=Math.max(0,this.impactPulse-n*4.5);const r=this.hasContent();this.canvas.style.display=r?"block":"none",r&&(this.gl?this.renderGl(e):this.render2d())}clear(){this.field.clear(),this.crackAlpha=0,this.impactPulse=0,this.food=null,this.foodCanvasRef=null,this.canvas.style.display="none"}initGl(t){const e=sh(t,t.VERTEX_SHADER,w1),n=sh(t,t.FRAGMENT_SHADER,A1);if(!e||!n)return;const r=t.createProgram();if(!r)return;if(t.attachShader(r,e),t.attachShader(r,n),t.linkProgram(r),t.deleteShader(e),t.deleteShader(n),!t.getProgramParameter(r,t.LINK_STATUS)){t.deleteProgram(r);return}this.program=r;const s=t.createVertexArray();t.bindVertexArray(s);const a=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,a),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.bindVertexArray(null),this.vao=s;const o=["uScene","uWipe","uCrack","uFood","uAspect","uTexel","uDrops","uDropCount","uFoodRect","uFoodRot","uFoodAlpha","uCrackAlpha","uImpact","uImpactPos"],l={};for(const c of o)l[c]=t.getUniformLocation(r,c);this.uniforms=l,this.sceneTex=this.createTexture(t),this.wipeTex=this.createTexture(t),this.crackTex=this.createTexture(t),this.foodTex=this.createTexture(t),t.useProgram(r),t.uniform1i(l.uScene,0),t.uniform1i(l.uWipe,1),t.uniform1i(l.uCrack,2),t.uniform1i(l.uFood,3)}createTexture(t){const e=t.createTexture();return e?(t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([0,0,0,0])),e):null}renderGl(t){const e=this.gl,n=this.program;if(!e||!n){this.render2d();return}if(e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.disable(e.DEPTH_TEST),e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),t&&this.scratchCtx&&this.sceneTex){const{width:s,height:a}=this.scratch;s>0&&a>0&&(this.scratchCtx.clearRect(0,0,s,a),this.scratchCtx.drawImage(t,0,0,s,a),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.sceneTex),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,this.scratch))}this.wipeTex&&(e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,this.wipeTex),this.field.maskDirty&&(e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.texImage2D(e.TEXTURE_2D,0,e.R8,_i,_i,0,e.RED,e.UNSIGNED_BYTE,this.field.wipeMask),this.field.maskDirty=!1)),this.crackTex&&this.crackDirty&&(e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,this.crackTex),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,this.crackCanvas),this.crackDirty=!1),this.foodTex&&this.foodTexDirty&&this.food&&(e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,this.foodTex),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,this.food.canvas),this.foodTexDirty=!1),e.useProgram(n),e.bindVertexArray(this.vao),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.sceneTex),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,this.wipeTex),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,this.crackTex),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,this.foodTex),this.uploadDrops(e);const r=this.uniforms;if(e.uniform1f(r.uAspect,this.cssW/this.cssH),e.uniform2f(r.uTexel,1.6/Math.max(1,this.scratch.width),1.6/Math.max(1,this.scratch.height)),e.uniform1i(r.uDropCount,this.dropCount),e.uniform1f(r.uCrackAlpha,this.crackAlpha),e.uniform1f(r.uImpact,this.impactPulse),e.uniform2f(r.uImpactPos,this.impactU,this.impactV),this.food&&this.food.alpha>.002){const s=this.food,a=s.scale*this.cssW/2,o=a*s.canvas.height/Math.max(1,s.canvas.width);e.uniform4f(r.uFoodRect,s.u,s.v,a/this.cssW,o/this.cssH),e.uniform1f(r.uFoodRot,s.rot),e.uniform1f(r.uFoodAlpha,s.alpha)}else e.uniform4f(r.uFoodRect,.5,.5,1e-4,1e-4),e.uniform1f(r.uFoodAlpha,0);e.drawArrays(e.TRIANGLES,0,3),e.bindVertexArray(null)}uploadDrops(t){const e=this.dropData;let n=0;for(const r of this.field.drops){if(!r.alive||n>=Hr)continue;const s=n*4;e[s]=r.x,e[s+1]=r.y,e[s+2]=r.r,e[s+3]=r.alpha,n+=1}this.dropCount=n,t.uniform4fv(this.uniforms.uDrops,e)}render2d(){const t=this.ctx2d;if(!t)return;const e=this.canvas.width,n=this.canvas.height;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,e,n),t.save();const r=this.food;if(r&&r.alpha>.01){const s=r.scale*e/2,a=s*r.canvas.height/Math.max(1,r.canvas.width);t.save(),t.globalAlpha=r.alpha,t.translate(r.u*e,r.v*n),t.rotate(r.rot),t.drawImage(r.canvas,-s,-a,s*2,a*2),t.restore()}for(const s of this.field.drops){if(!s.alive)continue;const a=s.x*e,o=s.y*n,l=Math.max(1,s.r*n),c=t.createRadialGradient(a-l*.25,o-l*.3,l*.1,a,o,l);c.addColorStop(0,`rgba(255, 236, 190, ${.32*s.alpha})`),c.addColorStop(.55,`rgba(226, 176, 74, ${.28*s.alpha})`),c.addColorStop(1,`rgba(140, 96, 22, ${.2*s.alpha})`),t.fillStyle=c,t.beginPath(),t.arc(a,o,l,0,Math.PI*2),t.fill(),s.bead&&(t.strokeStyle=`rgba(180, 120, 24, ${.35*s.alpha})`,t.lineWidth=Math.max(1,l*.4),t.beginPath(),t.moveTo(a,o),t.lineTo(a,o+l*2.4),t.stroke())}if(this.crackAlpha>.01&&this.crackCanvas.width>0&&(t.globalAlpha=this.crackAlpha,t.drawImage(this.crackCanvas,0,0,e,n),t.globalAlpha=1),this.impactPulse>.01){const s=this.impactU*e,a=this.impactV*n,o=t.createRadialGradient(s,a,1,s,a,Math.min(e,n)*.22);o.addColorStop(0,`rgba(255, 246, 226, ${.6*this.impactPulse})`),o.addColorStop(1,"rgba(255, 246, 226, 0)"),t.fillStyle=o,t.fillRect(0,0,e,n)}t.restore(),(this.field.maskDirty||!this.maskCanvas)&&this.rebuildMaskCanvas(),this.maskCanvas&&(t.globalCompositeOperation="destination-out",t.drawImage(this.maskCanvas,0,0,e,n),t.globalCompositeOperation="source-over")}rebuildMaskCanvas(){const t=_i;this.maskCanvas||(this.maskCanvas=document.createElement("canvas"),this.maskCanvas.width=t,this.maskCanvas.height=t);const e=this.maskCanvas.getContext("2d");if(!e)return;this.maskImage||(this.maskImage=e.createImageData(t,t));const n=this.maskImage.data;for(let r=0;r<this.field.wipeMask.length;r+=1){const s=this.field.wipeMask[r],a=r*4;n[a]=0,n[a+1]=0,n[a+2]=0,n[a+3]=s}e.putImageData(this.maskImage,0,0),this.field.maskDirty=!1}rasterizeCrack(t){const e=this.crackCanvas,n=e.width,r=e.height;if(n<2||r<2)return;const s=e.getContext("2d");if(!s)return;s.clearRect(0,0,n,r),s.lineCap="round",s.lineJoin="round";const a="rgba(30, 24, 18, 0.4)",o="rgba(255, 253, 248, 0.95)",l="rgba(255, 255, 255, 0.85)",c=[...t.rays,...t.branches,...t.rings];for(const v of c)this.strokePolyline(s,v.points,v.width*r,a,0,0);s.save();const h=Math.max(.8,r*.0012);s.translate(h,-h);for(const v of c)this.strokePolyline(s,v.points,v.width*r*.62,o,0,0);for(const v of t.rays)this.strokePolyline(s,v.points,v.width*r*.3,l,0,0);s.restore();const u=t.impact.x*n,d=t.impact.y*r,f=Math.max(2,t.impactRadius*r),g=s.createRadialGradient(u,d,0,u,d,f);g.addColorStop(0,"rgba(255, 252, 244, 0.6)"),g.addColorStop(.45,"rgba(236, 226, 208, 0.3)"),g.addColorStop(1,"rgba(120, 104, 84, 0.0)"),s.fillStyle=g,s.beginPath(),s.arc(u,d,f,0,Math.PI*2),s.fill()}strokePolyline(t,e,n,r,s,a){if(!(e.length<2)){t.strokeStyle=r,t.lineWidth=Math.max(.7,n),t.beginPath(),t.moveTo(e[0].x*this.crackCanvas.width+s,e[0].y*this.crackCanvas.height+a);for(let o=1;o<e.length;o+=1)t.lineTo(e[o].x*this.crackCanvas.width+s,e[o].y*this.crackCanvas.height+a);t.stroke()}}}const R1=3.5,P1=.16,L1=.18,D1=.45,I1=["phone","tv","mini-pan"];function Wo(i){return I1.includes(i)}const k1={healCrackSeconds:2.5};const rh={slap:!1,reason:null,kind:null,bodyIndex:-1,isHard:!1,strength:0,u:.5,v:.5};function Ze(i,t,e){return i<t?t:i>e?e:i}function ah(i,t){const e=(i.seed*37+t*13)%17/17-.5,n=(i.seed*53+t*7)%19/19-.5,r=i.escaped?.2:.24;return{u:Ze(.5+Ze(i.x,-1.4,1.4)*r+e*.05,.16,.84),v:Ze(.5-Ze(i.y,-1.4,1.4)*r*.78+n*.05,.2,.72)}}function F1(i,t){if(t>0||i.phase!=="cooking"||i.bodies.length===0)return rh;const e=i.tiltY>=P1;let n=rh,r=0;for(let s=0;s<i.bodies.length;s+=1){const a=i.bodies[s];if(e&&i.events.flipLaunched>0){const c=a.z>.02||a.vz>.4,h=a.vy>=L1;if(c&&h){const u=Ze(.55+a.vz*.1+a.vy*.2,0,1),d=u+a.vy*.4;if(d>r){r=d;const f=ah(a,i.tick);n={slap:!0,reason:"toss",kind:a.kind,bodyIndex:s,isHard:Wo(a.kind),strength:u,u:f.u,v:f.v}}}}const o=a.escaped&&a.escapedTime<.12,l=a.escaped&&a.y>.12&&(a.vy>0||a.y>.32);if(i.events.escapedNow>0&&o&&l||a.escaped&&a.y>.4){const c=Ze(.6+Math.abs(a.vy)*.25+Math.max(0,a.z)*.2,0,1),h=c+a.y*.3;if(h>r){r=h;const u=ah(a,i.tick);n={slap:!0,reason:"escape",kind:a.kind,bodyIndex:s,isHard:Wo(a.kind),strength:c,u:u.u,v:u.v}}}}return n}const z1={steak:[320,210],gyoza:[320,216],phone:[200,340],tv:[300,250],"mini-pan":[300,250]},U1={steak:.6,gyoza:.62,phone:.4,tv:.46,"mini-pan":.44};function N1(i,t){const[e,n]=z1[i.kind],r=document.createElement("canvas");r.width=e,r.height=n;const s=Math.cos(i.flipAngle)>=0?"B":"A";return Ho(r,i,s,t),r}function B1(i){const e=Xo(i,"medium").bodies[0];for(let n=0;n<e.faceA.length;n+=1){const r=Math.sin(n*1.7)*.12;e.faceA[n]=Ze(.94+r,0,1.4),e.faceB[n]=Ze(.88+r*.8,0,1.4)}return e}class O1{stage;sceneCanvas;isMuted;getArtStyle;overlay;audio;lastState=null;cooldown=0;slap=null;shakeRemain=0;pointerActive=!1;lastPointer=null;pointerHandlers=[];onResize=()=>{this.overlay.resize()};onGestureUnlock=()=>{this.audio.unlock()};constructor(t){this.stage=t.stage,this.sceneCanvas=t.canvas,this.isMuted=t.isMuted,this.getArtStyle=t.getArtStyle,this.overlay=new C1({stage:t.stage}),this.audio=new y1({isMuted:t.isMuted}),window.addEventListener("resize",this.onResize),window.addEventListener("pointerdown",this.onGestureUnlock,{passive:!0}),this.attachWipeListeners(),this.installDebugHook()}notifySim(t){this.lastState=t;const e=F1(t,this.cooldown);if(!e.slap)return;const n=t.bodies[e.bodyIndex]??null;n&&this.fireSlap(n,e.kind??n.kind,e.isHard,e.u,e.v,e.strength)}update(t){const e=Math.max(0,Math.min(.1,t));this.cooldown>0&&(this.cooldown=Math.max(0,this.cooldown-e)),this.shakeRemain>0&&(this.shakeRemain=Math.max(0,this.shakeRemain-e),this.shakeRemain===0&&this.overlay.canvas.classList.remove("is-impact")),this.updateSlap(e),this.overlay.update(e,this.sceneCanvas)}onPanReset(){this.slap=null,this.overlay.setFood(null),this.overlay.field,this.overlay.healCrack(k1.healCrackSeconds)}setArtStyle(t){}triggerSlap(t={}){const e=t.kind??this.lastState?.bodies[0]?.kind??"steak",r=this.lastState?.bodies.find(o=>o.kind===e)??null??B1(e),s=t.u??.5+r.x%.2,a=t.v??.46;return this.fireSlap(r,e,Wo(e),Ze(s,.12,.88),Ze(a,.14,.8),.9),!0}wipeLine(t,e,n,r,s=8){let a=0;const o=Math.max(1,Math.round(s));for(let l=0;l<o;l+=1){const c=l/o,h=(l+1)/o,u=this.overlay.field.wipeStroke(t+(n-t)*c,e+(r-e)*c,t+(n-t)*h,e+(r-e)*h);a+=u.removed,u.removed>0&&this.audio.playSqueak(Ze(u.strokeLength/.12,0,1),u.wetness)}return a}getDebugState(){const t=this.overlay.field;return{mode:this.overlay.mode,coverage:t.coverage(),droplets:t.activeCount(),beads:t.beadCount(),crackAlpha:this.overlay.getCrackAlpha(),cooldown:this.cooldown,slap:this.slap?{kind:this.slap.kind,phase:this.slap.phase,u:this.slap.u,v:this.slap.v,age:this.slap.age}:null,muted:this.isMuted(),artStyle:this.getArtStyle()}}dispose(){window.removeEventListener("resize",this.onResize),window.removeEventListener("pointerdown",this.onGestureUnlock);for(const{type:t,handler:e}of this.pointerHandlers)this.stage.removeEventListener(t,e);this.pointerHandlers.length=0,this.audio.dispose(),this.overlay.clear(),this.overlay.canvas.parentElement===this.stage&&this.stage.removeChild(this.overlay.canvas),window.__sizzleLensFx&&delete window.__sizzleLensFx}fireSlap(t,e,n,r,s,a){const o=N1(t,this.getArtStyle());if(this.slap={kind:e,isHard:n,u:r,v:s,rot:0,age:0,phase:"stick",slideV:0,slideDist:0,strength:a,canvas:o},this.cooldown=R1,this.audio.unlock(),this.audio.playWetSlap(a),n){this.audio.playGlassCrack(a);const l=this.overlay.getAspect(),c=m1({seed:Math.round(t.seed*1e3+(this.lastState?.tick??0)),impact:{x:r,y:s},aspect:l,maxRadius:.19});this.overlay.setCrack(c,12)}this.overlay.punchImpact(r,s,a),this.overlay.field.spawnSlap(r,s,{strength:a,hard:n,count:n?9:15,spread:n?.2:.15}),this.overlay.canvas.classList.add("is-impact"),this.shakeRemain=.26}updateSlap(t){const e=this.slap;if(!e){this.overlay.setFood(null);return}e.age+=t,e.phase==="stick"&&e.age>=D1&&(e.phase="slide",e.slideV=.05);let n=1;if(e.phase==="slide"){e.slideV=Math.min(.5,e.slideV+.7*t);const s=e.slideV*t;e.v+=s,e.slideDist+=s,e.u+=Math.sin(e.age*3.1)*.01*t,e.rot=Math.sin(e.age*2.4)*.06,this.overlay.field.spawnTrail(e.u,e.v-.06,t,e.strength);const a=.13+.05*e.strength;if(n=Ze((a-e.slideDist)/.05,0,1),e.slideDist>=a){this.overlay.field.spawnSlap(e.u,Ze(e.v,0,1),{strength:.3,count:3,spread:.06}),this.slap=null,this.overlay.setFood(null);return}}const r={canvas:e.canvas,u:e.u,v:e.v,scale:U1[e.kind]*(e.phase==="stick"?1+.06*Math.sin(e.age*22):1),rot:e.rot,alpha:n};this.overlay.setFood(r)}attachWipeListeners(){const t=(r,s)=>{this.stage.addEventListener(r,s,{passive:!0}),this.pointerHandlers.push({type:r,handler:s})},e=r=>{const s=this.stage.getBoundingClientRect();return{x:(r.clientX-s.left)/Math.max(1,s.width),y:(r.clientY-s.top)/Math.max(1,s.height)}};t("pointerdown",r=>{this.pointerActive=!0,this.lastPointer=e(r),this.audio.unlock()}),t("pointermove",r=>{if(!this.pointerActive)return;const s=e(r),a=this.lastPointer;if(this.lastPointer=s,!a)return;const o=s.x-a.x,l=s.y-a.y,c=Math.hypot(o,l);if(c<.004)return;const h=(s.x+a.x)/2,u=(s.y+a.y)/2;if(this.overlay.field.coverage()<.004||this.overlay.field.greaseNear(h,u,.06)<.05)return;const d=this.overlay.field.wipeStroke(a.x,a.y,s.x,s.y);d.removed>0&&this.audio.playSqueak(Ze(c/.12,0,1),d.wetness)});const n=()=>{this.pointerActive=!1,this.lastPointer=null};t("pointerup",n),t("pointercancel",n),t("pointerleave",n)}installDebugHook(){typeof location<"u"&&location.search.includes("lensfx=1")&&(window.__sizzleLensFx={triggerSlap:e=>this.triggerSlap(e??{}),getState:()=>this.getDebugState(),wipeLine:(e,n,r,s,a)=>this.wipeLine(e,n,r,s,a),clear:()=>{this.overlay.clear(),this.slap=null}})}}const au=document.getElementById("app"),ul=document.getElementById("stage");if(!au||!ul)throw new Error("Missing #app or #stage mount element");function G1(){try{const i=new URLSearchParams(window.location.search).get("preset")?.trim().toLowerCase(),t=Ds.find(e=>e.id===i);if(t)return t.id}catch{}return"steak"}let ge=Xo(G1(),"medium");const ou=td(),me=new Qu,bi=new Px(ul,ou),Vr=new O1({stage:ul,canvas:bi.getDomElement(),isMuted:()=>me.isMuted(),getArtStyle:()=>bi.getArtStyle()}),H1=.7;let jn=null;const Wr=(i=ge.presetId,t=en.getFlame())=>{jn=null,ge=Xo(i,t),xe.hideScorecard(),xe.setActivePreset(i),xe.setActiveFlame(t),Vr.onPanReset()},dl=()=>{if(ge.phase!=="cooking")return;jn=null,me.unlock();const i=Tu(ge);me.playPlateClink(i.grade),xe.showScorecard(ge,i,()=>{me.unlock(),Wr(ge.presetId,en.getFlame()),me.playDropIn(ge.presetId)})},en=new ku(bi.getDomElement(),{onFirstGesture:()=>{me.unlock()},onFlameChange:i=>{me.unlock(),me.playFlameClick(i),xe.setActiveFlame(i),xe.gestureHint.notifyInteraction()},onModeChange:(i,t)=>{xe.setInputMode(i,en.getGyroPermission()),t&&xe.showToast(t)},onQuickPlate:()=>{dl()},onQuickReset:()=>{me.unlock(),Wr(ge.presetId,en.getFlame()),me.playDropIn(ge.presetId)}}),xe=new f1(au,{haptics:me.getHaptics(),onSelectPreset:i=>{me.unlock(),Wr(i,en.getFlame()),me.playDropIn(i)},onSelectArtStyle:i=>{me.unlock(),bi.setArtStyle(i),Vr.setArtStyle(i),xe.setActiveArtStyle(i),ed(i)},onSelectFlame:i=>{me.unlock(),en.setFlame(i)},onFlip:()=>{me.unlock(),en.triggerFlip(.92),xe.gestureHint.notifyFlip()},onPlate:()=>{dl()},onReset:()=>{me.unlock(),Wr(ge.presetId,en.getFlame()),me.playDropIn(ge.presetId)},onToggleGyro:()=>{me.unlock(),en.toggleGyro()},onRecalibrateGyro:()=>{en.recalibrateGyro(),xe.showRecalibratedToast()},onToggleMute:()=>{me.unlock();const i=me.toggleMute();xe.setMuted(i)},onHudMetricsChange:()=>{bi.resize()}});xe.setActivePreset(ge.presetId);xe.setActiveArtStyle(ou);xe.setActiveFlame(ge.flame);xe.setInputMode(en.getMode(),en.getGyroPermission());xe.setMuted(me.isMuted());const V1=bi.getDomElement();V1.addEventListener("pointerdown",()=>{xe.gestureHint.notifyTiltOrDrag()});window.addEventListener("keydown",i=>{i.code==="Space"?xe.gestureHint.notifyFlip():i.code==="ArrowLeft"||i.code==="ArrowRight"||i.code==="ArrowUp"||i.code==="ArrowDown"||i.code==="KeyW"||i.code==="KeyA"||i.code==="KeyS"||i.code==="KeyD"?xe.gestureHint.notifyTiltOrDrag():i.key!=="Escape"&&xe.gestureHint.notifyInteraction()});let oh=performance.now(),qa=0;function lu(i){const t=Math.min(.1,Math.max(0,(i-oh)/1e3));for(oh=i,qa+=t;qa>=ui;){const e=en.sample(ui),n=ge.flipCount;bu(ge,e,ui),me.update(ge.events,ui,ge.presetId),Vr.notifySim(ge),ge.flipCount>n?xe.gestureHint.notifyFlip():Math.hypot(e.tiltX,e.tiltY)>.045&&xe.gestureHint.notifyTiltOrDrag(),ge.phase==="cooking"&&ge.bodies.length>0&&ge.bodies.every(r=>r.escaped)?jn===null?jn=H1:(jn-=ui,jn<=0&&(jn=null,dl())):jn=null,qa-=ui}bi.syncAndRender(ge,t),Vr.update(t),window.requestAnimationFrame(lu)}window.requestAnimationFrame(lu);
