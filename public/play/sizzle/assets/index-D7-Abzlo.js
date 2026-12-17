(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const bs=[{id:"steak",labelZh:"厚切牛排",labelEn:"Ribeye Steak",shortZh:"牛排",hintZh:"走油匀火，两面金黄焦壳",faceALabelZh:"A面 · 底面",faceBLabelZh:"B面 · 翻面"},{id:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",shortZh:"煎饺",hintZh:"四颗齐煎，冰花脆底金黄起酥",faceALabelZh:"A面 · 脆底",faceBLabelZh:"B面 · 褶皱面"},{id:"phone",labelZh:"煎手机",labelEn:"Smartphone",shortZh:"手机",hintZh:"油煎钢化屏，焦香脆壳（保修失效）",faceALabelZh:"A面 · 锁屏玻璃",faceBLabelZh:"B面 · 三摄背壳"},{id:"tv",labelZh:"复古小电视",labelEn:"Retro CRT TV",shortZh:"小电视",hintZh:"彩条变雪花，显像管焦脆出锅",faceALabelZh:"A面 · 显像管屏",faceBLabelZh:"B面 · 散热背壳"},{id:"mini-pan",labelZh:"锅中锅",labelEn:"Pan-in-a-Pan",shortZh:"锅中锅",hintZh:"以锅煎锅，双倍铸铁锅气套娃",faceALabelZh:"A面 · 小锅内胆",faceBLabelZh:"B面 · 小锅锅底"}];function Fr(i){return bs.find(e=>e.id===i)??bs[0]}function Wn(i){const e=i.cols*i.rows;return{id:i.id,kind:i.kind,labelZh:i.labelZh,labelEn:i.labelEn,x:i.x,y:i.y,z:0,vx:0,vy:0,vz:0,halfW:i.halfW,halfH:i.halfH,thickness:i.thickness,radius:i.radius,yaw:i.yaw,yawVel:0,flipAngle:i.initialFlipAngle??0,flipVel:0,airTime:0,squash:0,heatCapacity:i.heatCapacity,cols:i.cols,rows:i.rows,faceA:new Float32Array(e),faceB:new Float32Array(e),seed:i.seed,escaped:!1,escapedTime:0}}function Fh(i){switch(i){case"steak":return[Wn({id:"steak-0",kind:"steak",labelZh:"厚切肉眼",labelEn:"Ribeye Steak",x:.02,y:-.02,halfW:.42,halfH:.27,thickness:.095,radius:.35,yaw:-.14,cols:8,rows:5,heatCapacity:1,seed:101})];case"gyoza":return[Wn({id:"gyoza-0",kind:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",x:-.25,y:-.2,halfW:.215,halfH:.125,thickness:.096,radius:.175,yaw:.38,cols:5,rows:3,heatCapacity:.86,seed:201}),Wn({id:"gyoza-1",kind:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",x:.25,y:-.18,halfW:.215,halfH:.125,thickness:.096,radius:.175,yaw:-.44,cols:5,rows:3,heatCapacity:.86,seed:202}),Wn({id:"gyoza-2",kind:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",x:-.23,y:.21,halfW:.215,halfH:.125,thickness:.096,radius:.175,yaw:-.26,cols:5,rows:3,heatCapacity:.86,seed:203}),Wn({id:"gyoza-3",kind:"gyoza",labelZh:"脆皮煎饺",labelEn:"Crispy Gyoza",x:.25,y:.2,halfW:.215,halfH:.125,thickness:.096,radius:.175,yaw:.52,cols:5,rows:3,heatCapacity:.86,seed:204})];case"phone":return[Wn({id:"phone-0",kind:"phone",labelZh:"煎手机",labelEn:"Smartphone",x:0,y:.01,halfW:.235,halfH:.435,thickness:.048,radius:.34,yaw:-.16,initialFlipAngle:Math.PI,cols:6,rows:9,heatCapacity:.92,seed:501})];case"tv":return[Wn({id:"tv-0",kind:"tv",labelZh:"复古小电视",labelEn:"Retro CRT TV",x:0,y:.03,halfW:.365,halfH:.315,thickness:.135,radius:.36,yaw:.09,initialFlipAngle:Math.PI,cols:6,rows:6,heatCapacity:1.02,seed:601})];case"mini-pan":return[Wn({id:"mini-pan-0",kind:"mini-pan",labelZh:"锅中锅",labelEn:"Mini Skillet",x:-.05,y:.01,halfW:.315,halfH:.315,thickness:.088,radius:.36,yaw:-.22,initialFlipAngle:Math.PI,cols:6,rows:6,heatCapacity:1.08,seed:701})]}}const Gi=1/60,pn=1,Un=.24,ot=.42,ci=.72,zs=1.08,Ta=1.18,Zo=1.5,zr=9.4,$o=4.9,Ko=6.2,Jo=.01,zh=.106,Ec={low:.54,medium:1,high:1.32};function sn(i,e,t){return i<e?e:i>t?t:i}function Uh(i,e){const t=Math.sin(i*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)}function wc(i="steak",e="medium"){return{presetId:i,tick:0,time:0,phase:"cooking",flame:e,panHeat:Ec[e],tiltX:0,tiltY:0,panKickZ:0,panKickVz:0,oil:{x:.08,y:.06,vx:0,vy:0,radius:.54,volume:.85},bodies:Fh(i),flipCount:0,events:{flipLaunched:0,landedImpact:0,escapedNow:0,sizzleIntensity:0,burnIntensity:0,airborneRatio:0,activeOilCoverage:.75}}}function Ac(i,e,t){const n=e-i.x,s=t-i.y,r=Math.hypot(n,s),a=i.radius;if(r<=a*.62)return sn(i.volume,0,1);if(r>=a*1.18)return .06*i.volume;const o=(r-a*.62)/(a*.56),l=1-o*o*(3-2*o);return sn((.06+.94*l)*i.volume,0,1)}function Nh(i,e,t){const n=i*i+e*e;return(.28+.72*Math.exp(-n/.34))*t}function kh(i){return Math.cos(i.flipAngle)>=0?i.faceA:i.faceB}function Oh(i,e,t,n){const s=Ko*Math.sin(e),r=Ko*Math.sin(t);i.vx=(i.vx+s*n)*Math.exp(-2.8*n),i.vy=(i.vy+r*n)*Math.exp(-2.8*n),i.x+=i.vx*n,i.y+=i.vy*n;const a=Math.max(.05,pn-i.radius*.74),o=Math.hypot(i.x,i.y);if(o>a){const l=i.x/o,c=i.y/o;i.x=l*a,i.y=c*a;const h=i.vx*l+i.vy*c;h>0&&(i.vx-=h*l*1.15,i.vy-=h*c*1.15)}}function Bh(i){for(let e=0;e<i.length;e+=1){const t=i[e];if(!t.escaped)for(let n=e+1;n<i.length;n+=1){const s=i[n];if(s.escaped||Math.abs(t.z-s.z)>.14)continue;const r=s.x-t.x,a=s.y-t.y,o=Math.hypot(r,a),l=(t.radius+s.radius)*.92;if(o>0&&o<l){const c=r/o,h=a/o,u=(l-o)*.5;t.x-=c*u,t.y-=h*u,s.x+=c*u,s.y+=h*u;const d=s.vx-t.vx,f=s.vy-t.vy,g=d*c+f*h;if(g<0){const v=-g*.62;t.vx-=c*v,t.vy-=h*v,s.vx+=c*v,s.vy+=h*v}}else o===0&&(t.x-=.01,s.x+=.01)}}}function Gh(i,e,t,n){const s=kh(i),r=Math.cos(i.yaw),a=Math.sin(i.yaw),o=i.cols,l=i.rows,c=o*l;let h=0,u=0,d=0;const f=Math.hypot(e.vx,e.vy),g=Math.hypot(i.vx,i.vy),v=sn(g*.75+f*.55,0,1),m=.58*v;for(let y=0;y<l;y+=1){const C=(l>1?y/(l-1)*2-1:0)*i.halfH*.88;for(let A=0;A<o;A+=1){const x=-((o>1?A/(o-1)*2-1:0)*i.halfW*.88),M=i.x+x*r-C*a,w=i.y+x*a+C*r,I=y*o+A,D=s[I],z=Ac(e,M,w),B=Nh(M,w,t),N=z*m,W=B*(1-N)+t*.82*N;let k;D<ci?k=.86+.28*z:k=1.44-(.48+.14*v)*z;const K=zh*W*k,J=n*K/i.heatCapacity,re=Math.min(Zo,D+J);s[I]=re,h+=W*(.55+.45*z),d+=z,re>Ta&&(u+=Math.min(1,(re-Ta)/.22))}}const p=c>0?d/c:0,S=n*(.03+p*v*.95);if(S>0&&c>1){const y=s.slice();for(let _=0;_<l;_+=1)for(let C=0;C<o;C+=1){const A=_*o+C;let R=0,L=0;if(C>0&&(R+=y[A-1],L+=1),C+1<o&&(R+=y[A+1],L+=1),_>0&&(R+=y[A-o],L+=1),_+1<l&&(R+=y[A+o],L+=1),L>0){const x=R/L;s[A]=sn(y[A]+(x-y[A])*Math.min(.28,S),0,Zo)}}}return{sizzleSum:c>0?h/c:0,burnSum:c>0?u/c:0,oilSum:p}}function Hh(i,e,t=Gi){if(i.phase!=="cooking"){i.events={flipLaunched:0,landedImpact:0,escapedNow:0,sizzleIntensity:0,burnIntensity:0,airborneRatio:0,activeOilCoverage:0};return}i.tick+=1,i.time+=t,i.flame=e.flame;const n=Ec[e.flame];i.panHeat+=(n-i.panHeat)*Math.min(1,t*3.8);const s=sn(e.tiltX,-ot,ot),r=sn(e.tiltY,-ot,ot),a=Math.min(1,t*16);i.tiltX+=(s-i.tiltX)*a,i.tiltY+=(r-i.tiltY)*a,Oh(i.oil,i.tiltX,i.tiltY,t);const o=sn(e.flipImpulse,0,1);let l=0,c=0,h=0;if(o>.05&&(i.panKickVz=Math.max(i.panKickVz,1.9+o*1.25)),i.panKickVz+=(-72*i.panKickZ-14*i.panKickVz)*t,i.panKickZ+=i.panKickVz*t,Math.abs(i.panKickZ)<5e-4&&Math.abs(i.panKickVz)<.005&&(i.panKickZ=0,i.panKickVz=0),o>.05){const L=Math.hypot(i.tiltX,i.tiltY);for(let x=0;x<i.bodies.length;x+=1){const M=i.bodies[x];if(M.escaped||M.z>Jo)continue;const w=Uh(M.seed,i.tick),I=(2.65+o*.72)*(.95+w*.1),D=2*I/zr;M.vz=I,M.z=.015,M.airTime=0,M.squash=0;const z=Math.PI*(.98+w*.08)/D;M.flipVel=z,M.yawVel+=(w-.5)*1.4;const B=1.95+(L>.24?(L-.24)*5.8:0);M.vx+=Math.sin(i.tiltX)*B*(.85+o*.45),M.vy+=Math.sin(i.tiltY)*B*(.85+o*.45),l+=1}l>0&&(i.flipCount+=1)}const u=$o*Math.sin(i.tiltX),d=$o*Math.sin(i.tiltY);let f=0,g=0,v=0,m=0,p=0,S=0;for(let L=0;L<i.bodies.length;L+=1){const x=i.bodies[L];if(x.escaped){x.escapedTime+=t,x.vz-=zr*t,x.x+=x.vx*t,x.y+=x.vy*t,x.z=Math.max(-.55,x.z+x.vz*t),x.flipAngle+=x.flipVel*t;continue}if(f+=1,x.squash=Math.max(0,x.squash-t*4.2),x.z>Jo||x.vz>0){g+=1,x.airTime+=t,x.vz-=zr*t,x.x+=x.vx*t,x.y+=x.vy*t,x.z+=x.vz*t,x.flipAngle+=x.flipVel*t,x.yaw+=x.yawVel*t,x.yawVel*=Math.exp(-1.5*t);const w=Math.hypot(x.x,x.y);if(x.z>Un*.68&&w>pn+x.radius*.15){x.escaped=!0,x.escapedTime=0,h+=1;continue}if(x.z<=Un*.72){const I=Math.max(.05,pn-x.radius);if(w>I){const D=x.x/w,z=x.y/w;x.x=D*I,x.y=z*I;const B=x.vx*D+x.vy*z;B>0&&(x.vx-=B*D*1.45,x.vy-=B*z*1.45)}}if(x.z<=0){const I=Math.abs(x.vz);c=Math.max(c,I),x.z=0,x.vz=0,x.airTime=0,x.squash=sn(I/3.8,.25,.85);const D=Math.round(x.flipAngle/Math.PI)*Math.PI;x.flipAngle=D,x.flipVel=0,x.vx*=.68,x.vy*=.68}}else{const I=2.95-Ac(i.oil,x.x,x.y)*1.35;x.vx=(x.vx+u*t)*Math.exp(-I*t),x.vy=(x.vy+d*t)*Math.exp(-I*t),Math.hypot(i.tiltX,i.tiltY)<.015&&Math.hypot(x.vx,x.vy)<.012&&(x.vx=0,x.vy=0),x.x+=x.vx*t,x.y+=x.vy*t,x.yaw+=x.yawVel*t,x.yawVel*=Math.exp(-6.5*t);const D=Math.max(.05,pn-x.radius),z=Math.hypot(x.x,x.y);if(z>D){const W=x.x/z,k=x.y/z;x.x=W*D,x.y=k*D;const K=x.vx*W+x.vy*k;K>0&&(x.vx-=K*W*1.32,x.vy-=K*k*1.32)}const B=Gh(x,i.oil,i.panHeat,t),N=x.halfW*x.halfH;v+=B.sizzleSum*N,m+=B.burnSum*N,p+=B.oilSum*N,S+=N}}Bh(i.bodies);for(let L=0;L<i.bodies.length;L+=1){const x=i.bodies[L];if(x.escaped||x.z>Un*.72)continue;const M=Math.max(.05,pn-x.radius),w=Math.hypot(x.x,x.y);if(w>M){const I=x.x/w,D=x.y/w;x.x=I*M,x.y=D*M}}const y=i.bodies.reduce((L,x)=>x.escaped?L:L+x.halfW*x.halfH,0),_=y>0?S/y:0,C=S>0?v/S:0,A=S>0?m/S:0,R=S>0?p/S:0;i.events={flipLaunched:l,landedImpact:c,escapedNow:h,sizzleIntensity:sn(C*_*.95,0,1),burnIntensity:sn(A*1.6,0,1),airborneRatio:f>0?g/f:0,activeOilCoverage:sn(R,0,1)}}function Vh(i){return i.phase="plated",Wh(i)}function jo(i,e,t){if(t.allEscaped)switch(i){case"phone":return{zh:"手机直接甩飞了！还好贴了钢化膜。",en:"Phone launched out of the pan! Hope you had a case."};case"tv":return{zh:"小电视飞出锅外，天线直接摔断信号！",en:"CRT flew out of the skillet — total signal loss."};case"mini-pan":return{zh:"把锅甩出了锅外！物理引擎直呼内行。",en:"You tossed a pan out of your pan. Impressive."};case"gyoza":return{zh:"四颗煎饺全飞了！收点腕力再来一锅。",en:"All four gyoza went airborne! Ease up on the flick."};default:return{zh:"全颠出锅外了！收点力气再来。",en:"Everything flew out of the pan! Ease up on the toss."}}if(i==="phone")switch(e){case"CHARCOAL":return{zh:"电池鼓包，彻底变砖。",en:"Bricked & barbecued."};case"S+":return{zh:"外酥里嫩，果香四溢，但保修已失效。",en:"Golden crispy glass. Warranty voided."};case"S":return{zh:"屏香四溢！焦糖镀膜比原厂钢化膜还匀。",en:"Factory-fresh caramel screen. AppleCare denied."};case"A":return{zh:"触控微焦，勉强还能开机点个外卖。",en:"Toasty glass — still boots, barely."};case"B":return t.sideDiff>=35?{zh:"一面烫手一面冰凉，散热全靠颠勺翻面！",en:"Thermal throttling on one side — flip sooner!"}:{zh:"机身微微发烫，再走点油就出果香脆壳。",en:"Running warm — swirl oil for full golden glass."};case"C":return t.rawPct>=75?{zh:"电量还剩 98%，根本没煎透！",en:"Still at 98% battery. Let it sizzle!"}:{zh:"屏幕半生半糊，建议中火双面均匀油煎。",en:"Uneven thermal load — steady medium heat works best."}}if(i==="tv")switch(e){case"CHARCOAL":return{zh:"显像管炸糊，全频道永久黑屏。",en:"CRT melted into permanent off-air charcoal."};case"S+":return{zh:"滋滋雪花屏，复古焦香。",en:"Crispy static, prime-time crust."};case"S":return{zh:"黄金档火候！彩条烤得油亮酥脆。",en:"Prime-time Maillard. Color bars cooked to perfection."};case"A":return{zh:"信号略飘，但复古焦香已经锁定频道。",en:"Slight static, solid golden broadcast."};case"B":return t.sideDiff>=35?{zh:"背面散热孔还没上色，拍两下翻个面！",en:"Give the bunny ears a flip for two-sided reception."}:{zh:"雪花刚起，再多煎几秒就进黄金档。",en:"Tuning in — a few more seconds for crispy static."};case"C":return t.rawPct>=75?{zh:"还在播测试彩条，赶紧开火调台！",en:"Still on test pattern. Crank the heat!"}:{zh:"频道串台，火候生熟混杂。",en:"Patchy signal — keep it sizzling evenly in oil."}}if(i==="mini-pan")switch(e){case"CHARCOAL":return{zh:"两口铸铁锅彻底焊死在一起了。",en:"Fused both cast-iron skillets into pure slag."};case"S+":return{zh:"锅气套娃，双倍铸铁风味。",en:"Pan-seared pan. Peak iron."};case"S":return{zh:"以锅煎锅，开锅养油达到宗师境界！",en:"Double-seasoned cast-iron mastery."};case"A":return{zh:"小锅油润发亮，离铁锅套娃巅峰只差一甩。",en:"Glossy mini-skillet — one more toss for peak iron."};case"B":return t.sideDiff>=35?{zh:"小锅只养了一面油，赶紧翻面双修！",en:"Only seasoned one side of the pan — flip it!"}:{zh:"锅气初成，再晃几下让热油裹满小锅底。",en:"Building wok hei — swirl oil around the mini-skillet."};case"C":return t.rawPct>=75?{zh:"两口冷锅大眼瞪小眼，先听滋啦声！",en:"Two cold pans staring at each other. Heat it up!"}:{zh:"小锅受热不均，稳住中火继续养锅。",en:"Patchy seasoning — steady heat coats the iron evenly."}}if(i==="gyoza")switch(e){case"CHARCOAL":return{zh:"冰花脆底变炭底，只剩锅巴味了！",en:"Charred gyoza bottoms. Too much heat!"};case"S+":return{zh:"冰花脆底金黄起酥，一口爆汁！",en:"Lacy golden skirt, crisp & juicy gyoza perfection."};case"S":return{zh:"底脆皮弹，居酒屋大将都要点头！",en:"Izakaya-grade crispy sear on every crescent."};case"A":return t.escapedCount>0?{zh:"留在锅里的煎饺超香，就是飞出去了一颗。",en:"Crispy sear on the survivors — lost one over the rim!"}:{zh:"焦香酥脆，边角再走点油就出完美冰花。",en:"Crisp crust — swirl oil for full lacy golden crunch."};case"B":return t.sideDiff>=35?{zh:"脆底快好了，记得翻面把褶皱脊也煎香！",en:"Crisp bottoms ready — flip to toast the pleated tops!"}:{zh:"四颗熟度不一，多晃锅让油匀到每颗饺底。",en:"Uneven batch — tilt oil across all four gyoza."};case"C":return t.rawPct>=75?{zh:"面皮还白着呢，听完滋啦声再出锅！",en:"Pale dough! Wait for that crispy golden skirt."}:{zh:"有的焦了有的生，控住中火晃锅最稳。",en:"Mixed batch — medium flame and gentle swirls win."}}switch(e){case"CHARCOAL":return{zh:"黑暗料理：焦炭风味，快开抽油烟机！",en:"Pure charcoal. Turn on the range hood and try again."};case"S+":return{zh:"米其林级焦糖壳，两面无死角金黄！",en:"Michelin-grade Maillard crust on every square inch."};case"S":return{zh:"火候老道！色泽油亮，香气直接拉满。",en:"Locked-in heat control. Rich amber sear all around."};case"A":return t.escapedCount>0?{zh:"锅里这几块火候很棒，就是飞出去了一点。",en:"Great sear on what stayed in the pan!"}:{zh:"外焦里嫩，边角再走一遍油就封神。",en:"Tasty sear — tilt oil into the corners for S+."};case"B":return t.sideDiff>=35?{zh:"两面熟度不均，早一点颠勺翻面！",en:"Uneven sides — flip earlier for balanced crust."}:t.burntPct>t.rawPct?{zh:"火有点猛，局部过焦，多晃锅走油。",en:"A bit too hot — swirl oil to guard hot spots."}:{zh:"差一口火候，再多滋几秒就能出焦香。",en:"Almost there — give it a few more seconds of sizzle."};case"C":return t.rawPct>=75?{zh:"还是生的！回锅听完滋啦声再出盘。",en:"Still raw! Let it sizzle before plating."}:t.escapedCount>0?{zh:"颠得太猛飞出锅了，轻抖手腕就好。",en:"Wild toss! A gentler flick keeps dinner in the skillet."}:{zh:"生熟混杂，控住中火走油最稳。",en:"Patchy heat — tilt gently to coat every edge in oil."}}}function Wh(i){const e=i.bodies.length;let t=0,n=0,s=0,r=0,a=0,o=0,l=0,c=0,h=0,u=0,d=0;for(const B of i.bodies){if(B.escaped){t+=1;continue}for(let N=0;N<B.faceA.length;N+=1){const W=B.faceA[N];n+=1,o+=1,W<ci?(r+=1,u+=(ci-W)/ci):W<=zs?(s+=1,l+=1):(a+=1,d+=Math.min(1.5,(W-zs)/.25))}for(let N=0;N<B.faceB.length;N+=1){const W=B.faceB[N];n+=1,c+=1,W<ci?(r+=1,u+=(ci-W)/ci):W<=zs?(s+=1,h+=1):(a+=1,d+=Math.min(1.5,(W-zs)/.25))}}if(n===0){const B=jo(i.presetId,"C",{escapedCount:t,allEscaped:!0,rawPct:0,burntPct:0,sideDiff:0});return{goldenPct:0,rawPct:0,burntPct:0,escapedCount:t,totalCount:e,score:0,grade:"C",chefLineZh:B.zh,chefLineEn:B.en,faceAGoldenPct:0,faceBGoldenPct:0}}const f=s/n,g=r/n,v=a/n,m=o>0?l/o:0,p=c>0?h/c:0,S=Math.round(f*100),y=Math.round(g*100),_=Math.round(v*100),C=Math.round(m*100),A=Math.round(p*100),R=g*48+u/n*52,L=v*96+d/n*104,x=Math.abs(m-p)*14,M=e>0?t/e*38:0,w=100-R-L-x-M,I=Math.round(sn(w,0,100));let D;_>=32||_>=20&&I<25?D="CHARCOAL":I>=93&&_<=2&&t===0?D="S+":I>=84&&_<=7&&t===0?D="S":I>=70&&_<=15?D="A":I>=48?D="B":D="C";const z=jo(i.presetId,D,{escapedCount:t,allEscaped:!1,rawPct:y,burntPct:_,sideDiff:Math.abs(C-A)});return{goldenPct:S,rawPct:y,burntPct:_,escapedCount:t,totalCount:e,score:I,grade:D,chefLineZh:z.zh,chefLineEn:z.en,faceAGoldenPct:C,faceBGoldenPct:A}}const Us=Math.PI/180,Qo=180/Math.PI,Xh=15,Yh=1.1,Cc=520;function Dt(i,e,t){return i<e?e:i>t?t:i}function Ea(i){const e=Math.hypot(i.w,i.x,i.y,i.z);if(e<=1e-12)return{w:1,x:0,y:0,z:0};const t=1/e;return{w:i.w*t,x:i.x*t,y:i.y*t,z:i.z*t}}function qh(i){return{w:i.w,x:-i.x,y:-i.y,z:-i.z}}function Rc(i,e){return{w:i.w*e.w-i.x*e.x-i.y*e.y-i.z*e.z,x:i.w*e.x+i.x*e.w+i.y*e.z-i.z*e.y,y:i.w*e.y-i.x*e.z+i.y*e.w+i.z*e.x,z:i.w*e.z+i.x*e.y-i.y*e.x+i.z*e.w}}function Zh(i,e,t,n=0){const s=i*Us,r=e*Us,a=t*Us,o=Math.cos(s*.5),l=Math.sin(s*.5),c=Math.cos(r*.5),h=Math.sin(r*.5),u=Math.cos(a*.5),d=Math.sin(a*.5),f={w:o*c*u-l*h*d,x:o*h*u-l*c*d,y:o*c*d+l*h*u,z:l*c*u+o*h*d};if(n===0)return Ea(f);const g=-n*Us*.5,v={w:Math.cos(g),x:0,y:0,z:Math.sin(g)};return Ea(Rc(f,v))}function el(i,e,t){const n=Math.abs(i);if(n<=e)return 0;const s=Math.max(.5,t-e),r=Dt((n-e)/s,0,1);return i>=0?r:-r}function $h(i,e,t=Xh,n=Yh){const s=Ea(Rc(qh(i),e)),r=Dt(2*(s.x*s.z+s.w*s.y),-1,1),a=Dt(2*(s.y*s.z-s.w*s.x),-1,1),o=Math.asin(r)*Qo,l=Math.asin(-a)*Qo,c=el(o,n,t),h=el(l,n,t);return{normX:c,normY:h,tiltX:c*ot,tiltY:h*ot,rollDeg:o,pitchDeg:l}}function rs(){return{prevLinear:null,prevTotal:null,lastFlickAtMs:-1/0}}function tl(i){if(!i||i.x===null&&i.y===null&&i.z===null)return null;const e=i.x??0,t=i.y??0,n=i.z??0;return!Number.isFinite(e)||!Number.isFinite(t)||!Number.isFinite(n)?null:{x:e,y:t,z:n}}function Kh(i,e,t,n=Cc){const s=tl(e.acceleration),r=tl(e.accelerationIncludingGravity);let a=0;s&&(i.prevLinear&&(a=Math.hypot(s.x-i.prevLinear.x,s.y-i.prevLinear.y,s.z-i.prevLinear.z)),i.prevLinear=s);let o=0;r&&(i.prevTotal&&(o=Math.hypot(r.x-i.prevTotal.x,r.y-i.prevTotal.y,r.z-i.prevTotal.z)),i.prevTotal=r);const l=s?a:o,c=s?Math.hypot(s.x,s.y,s.z):0,h=e.rotationRate?.beta,u=typeof h=="number"&&Number.isFinite(h)?h:0,d=Math.max(0,u);if(t-i.lastFlickAtMs<n)return{triggered:!1,strength:0,jerkMag:l,upwardRotBeta:d};const f=l>=6.4,g=d>=185&&(l>=2.2||c>=3.2),v=d>=290;if(!f&&!g&&!v)return{triggered:!1,strength:0,jerkMag:l,upwardRotBeta:d};i.lastFlickAtMs=t;const m=Dt((l-5.2)/9,0,1),p=Dt((d-165)/220,0,1);return{triggered:!0,strength:Dt(.72+Math.max(m,p)*.28,.72,1),jerkMag:l,upwardRotBeta:d}}function Jh(i,e,t,n=Cc){const r={x:e.x*9.81,y:e.y*9.81,z:e.z*9.81};let a=0;if(i.prevTotal&&(a=Math.hypot(r.x-i.prevTotal.x,r.y-i.prevTotal.y,r.z-i.prevTotal.z)),i.prevTotal=r,t-i.lastFlickAtMs<n)return{triggered:!1,strength:0,jerkMag:a,upwardRotBeta:0};const o=Math.hypot(e.x,e.y,e.z),l=Math.abs(o-1);return a>=6.4||l>=.75&&a>=3?(i.lastFlickAtMs=t,{triggered:!0,strength:Dt(.72+Math.max((a-5.5)/9,(l-.65)*.6)*.28,.72,1),jerkMag:a,upwardRotBeta:0}):{triggered:!1,strength:0,jerkMag:a,upwardRotBeta:0}}function jh(){if(typeof window>"u")return 0;if(typeof window.screen?.orientation?.angle=="number")return window.screen.orientation.angle;const i=window.orientation;return typeof i=="number"?i:0}class Qh{targetEl;callbacks;mode="TOUCH";flame="medium";activePointerId=null;dragStartX=0;dragStartY=0;pointerTiltX=0;pointerTiltY=0;lastSamples=[];keysDown=new Set;keyTiltX=0;keyTiltY=0;gyroListening=!1;zeroQuat=null;latestOrientationQuat=null;gyroTiltX=0;gyroTiltY=0;flickState=rs();wxFlickState=rs();pendingFlipImpulse=0;hasTriggeredGesture=!1;wxApi=null;constructor(e,t={}){this.targetEl=e,this.callbacks=t,this.bindEvents()}getMode(){return this.mode}getFlame(){return this.flame}setFlame(e){this.flame=e,this.callbacks.onFlameChange?.(e)}triggerFlip(e=.92){this.notifyGesture(),this.pendingFlipImpulse=Math.max(this.pendingFlipImpulse,Dt(e,.25,1))}recalibrateGyro(){this.zeroQuat=this.latestOrientationQuat,this.gyroTiltX=0,this.gyroTiltY=0}async enableGyro(){if(this.notifyGesture(),typeof window>"u")return{ok:!1,reason:"No browser environment"};const e="DeviceOrientationEvent"in window,t="DeviceMotionEvent"in window;if(!e&&!t&&!this.wxApi)return this.callbacks.onModeChange?.("TOUCH","当前设备不支持陀螺仪，保持触控模式"),{ok:!1,reason:"Device sensors unavailable"};try{const n=window.DeviceOrientationEvent;if(n&&typeof n.requestPermission=="function"&&await n.requestPermission()!=="granted")return this.callbacks.onModeChange?.("TOUCH","未授予陀螺仪权限"),{ok:!1,reason:"Orientation permission denied"};const s=window.DeviceMotionEvent;if(s&&typeof s.requestPermission=="function"&&await s.requestPermission()!=="granted")return this.callbacks.onModeChange?.("TOUCH","未授予体感加速度权限"),{ok:!1,reason:"Motion permission denied"}}catch{return this.callbacks.onModeChange?.("TOUCH","体感权限请求失败（需 HTTPS）"),{ok:!1,reason:"Sensor permission request failed"}}return this.zeroQuat=null,this.latestOrientationQuat=null,this.flickState=rs(),this.wxFlickState=rs(),this.gyroTiltX=0,this.gyroTiltY=0,this.mode="GYRO",this.attachSensorListeners(),this.callbacks.onModeChange?.("GYRO","体感已开启 · 已自动校平"),{ok:!0}}disableGyro(){this.mode="TOUCH",this.detachSensorListeners(),this.zeroQuat=null,this.latestOrientationQuat=null,this.gyroTiltX=0,this.gyroTiltY=0,this.callbacks.onModeChange?.("TOUCH")}async toggleGyro(){return this.mode==="GYRO"?(this.disableGyro(),!1):(await this.enableGyro()).ok}attachWeChatAccelerometer(e){this.wxApi=e,this.wxFlickState=rs(),e.startAccelerometer({interval:"game"}),e.onAccelerometerChange(t=>{if(this.mode!=="GYRO")return;const n=ot/.28,s=Dt(t.x*n,-ot,ot),r=Dt(-t.y*n,-ot,ot);this.gyroTiltX+=(s-this.gyroTiltX)*.22,this.gyroTiltY+=(r-this.gyroTiltY)*.22;const a=typeof performance<"u"?performance.now():Date.now(),o=Jh(this.wxFlickState,t,a);o.triggered&&this.triggerFlip(o.strength)})}sample(e){const t=this.keysDown.has("ArrowLeft")||this.keysDown.has("KeyA"),n=this.keysDown.has("ArrowRight")||this.keysDown.has("KeyD"),s=this.keysDown.has("ArrowUp")||this.keysDown.has("KeyW"),r=this.keysDown.has("ArrowDown")||this.keysDown.has("KeyS"),a=(n?1:0)-(t?1:0),o=(r?1:0)-(s?1:0),l=Math.min(1,e*12);if(this.keyTiltX+=(a*ot-this.keyTiltX)*l,this.keyTiltY+=(o*ot-this.keyTiltY)*l,this.activePointerId===null){const d=Math.exp(-8.5*e);this.pointerTiltX*=d,this.pointerTiltY*=d,Math.abs(this.pointerTiltX)<.002&&(this.pointerTiltX=0),Math.abs(this.pointerTiltY)<.002&&(this.pointerTiltY=0)}let c,h;this.mode==="GYRO"?(c=Dt(this.gyroTiltX+this.keyTiltX,-ot,ot),h=Dt(this.gyroTiltY+this.keyTiltY,-ot,ot)):(c=Dt(this.pointerTiltX+this.keyTiltX,-ot,ot),h=Dt(this.pointerTiltY+this.keyTiltY,-ot,ot));const u=this.pendingFlipImpulse;return this.pendingFlipImpulse=0,{tiltX:c,tiltY:h,flame:this.flame,flipImpulse:u}}dispose(){this.detachSensorListeners(),this.targetEl.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp)}notifyGesture(){this.hasTriggeredGesture||(this.hasTriggeredGesture=!0,this.callbacks.onFirstGesture?.())}bindEvents(){this.targetEl.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp)}attachSensorListeners(){this.gyroListening||(this.gyroListening=!0,window.addEventListener("deviceorientation",this.onDeviceOrientation),window.addEventListener("devicemotion",this.onDeviceMotion))}detachSensorListeners(){this.gyroListening&&(this.gyroListening=!1,window.removeEventListener("deviceorientation",this.onDeviceOrientation),window.removeEventListener("devicemotion",this.onDeviceMotion))}onPointerDown=e=>{if(e.target===this.targetEl){this.notifyGesture(),this.activePointerId=e.pointerId,this.dragStartX=e.clientX,this.dragStartY=e.clientY,this.lastSamples=[{t:performance.now(),x:e.clientX,y:e.clientY}];try{this.targetEl.setPointerCapture(e.pointerId)}catch{}}};onPointerMove=e=>{if(this.activePointerId!==e.pointerId)return;const t=performance.now();for(this.lastSamples.push({t,x:e.clientX,y:e.clientY});this.lastSamples.length>8&&t-this.lastSamples[0].t>120;)this.lastSamples.shift();if(this.mode==="TOUCH"){const n=Math.min(window.innerWidth,window.innerHeight)*.24,s=Math.max(95,Math.min(185,n)),r=e.clientX-this.dragStartX,a=e.clientY-this.dragStartY;this.pointerTiltX=Dt(r/s*ot,-ot,ot),this.pointerTiltY=Dt(a/s*ot,-ot,ot)}};onPointerUp=e=>{if(this.activePointerId===e.pointerId){if(this.activePointerId=null,this.lastSamples.length>=2){const t=this.lastSamples[0],n=this.lastSamples[this.lastSamples.length-1],s=Math.max(.016,(n.t-t.t)/1e3),r=n.y-t.y,a=n.x-t.x,o=r/s;if(r<-44&&o<-520&&Math.abs(r)>Math.abs(a)*1.15){const l=Dt(Math.abs(o)/1450,.72,1);this.triggerFlip(l)}}this.lastSamples=[]}};onKeyDown=e=>{if(this.notifyGesture(),this.keysDown.add(e.code),e.code==="Space")e.preventDefault(),e.repeat||this.triggerFlip(.92);else if(e.code==="Digit1")this.setFlame("low");else if(e.code==="Digit2")this.setFlame("medium");else if(e.code==="Digit3")this.setFlame("high");else if(e.code==="KeyF"&&!e.repeat){const t=["low","medium","high"],n=t[(t.indexOf(this.flame)+1)%t.length];this.setFlame(n)}else e.code==="KeyR"&&!e.repeat?this.callbacks.onQuickReset?.():e.code==="Enter"&&!e.repeat&&this.callbacks.onQuickPlate?.()};onKeyUp=e=>{this.keysDown.delete(e.code)};onDeviceOrientation=e=>{if(this.mode!=="GYRO"||e.beta===null||e.gamma===null)return;const t=e.alpha??0,n=jh(),s=Zh(t,e.beta,e.gamma,n);this.latestOrientationQuat=s,this.zeroQuat||(this.zeroQuat=s);const{tiltX:r,tiltY:a}=$h(this.zeroQuat,s);this.gyroTiltX+=(r-this.gyroTiltX)*.24,this.gyroTiltY+=(a-this.gyroTiltY)*.24};onDeviceMotion=e=>{if(this.mode!=="GYRO")return;const t=typeof performance<"u"?performance.now():Date.now(),n=Kh(this.flickState,e,t);n.triggered&&this.triggerFlip(n.strength)}}const Ur=3,Mo=.15;function wn(i,e,t){return i<e?e:i>t?t:i}function nl(){try{if(typeof navigator>"u")return;const i=navigator;i.audioSession&&i.audioSession.type!=="playback"&&(i.audioSession.type="playback")}catch{}}function eu(i,e){if(e)return!1;try{return typeof navigator>"u"||typeof navigator.vibrate!="function"?!1:!!navigator.vibrate(i)}catch{return!1}}function ft(i){return i.seed=i.seed*16807%2147483647,(i.seed-1)/2147483646}function yo(i,e,t,n){i.set(e.subarray(0,t));for(let s=0;s<n;s+=1){const r=s/n,a=Math.sin(r*Math.PI*.5),o=Math.cos(r*Math.PI*.5);i[s]=e[s]*a+e[t+s]*o}}function So(i,e,t,n,s,r,a,o){const l=i.length,c=Math.min(l,Math.max(8,Math.ceil(s*5.2*r))),h=2*Math.PI*n/r,u=1/Math.max(1,s*r);for(let d=0;d<c;d+=1){const f=Math.exp(-d*u),g=Math.sin(d*h),v=(ft(o)*2-1)*a,m=t*f*(g*(1-a)+v),p=(e+d)%l;i[p]+=m}}function bo(i,e=.86){let t=0;for(const s of i)for(let r=0;r<s.length;r+=1){const a=Math.abs(s[r]);a>t&&(t=a)}if(t<=1e-6||t<=e)return;const n=e/t;for(const s of i)for(let r=0;r<s.length;r+=1)s[r]*=n}function tu(i,e,t){const n=i.length,s=Math.min(Math.floor(n*.25),Math.max(32,Math.round(t*Mo))),r=n+s,a=[1741,4919],o=[i,e];for(let l=0;l<2;l+=1){const c={seed:a[l]},h=new Float32Array(r);let u=0,d=0,f=0,g=0,v=0,m=0;for(let S=0;S<r;S+=1){const _=ft(c)<.38?(ft(c)*2-1)*1.45:(ft(c)*2-1)*.45;u=.99765*u+_*.099046,d=.963*d+_*.2965164,f=.57*f+_*1.0526913;const C=(u+d+f+_*.1848)*.18;v=.96*(v+C-m),m=C,g+=.24*(v-g);const A=S%n/n*Math.PI*2,R=.88+.08*Math.sin(A*2+l*.9)+.04*Math.cos(A*5-l*1.3);h[S]=g*R*.72}yo(o[l],h,n,s);let p=Math.floor(ft(c)*t*.04);for(;p<n;){const S=180+ft(c)*540,y=.008+ft(c)*.015,_=.12+ft(c)*.18;So(o[l],p,_,S,y,t,.22,c);const C=-Math.log(Math.max(1e-4,ft(c)))*.026;p+=Math.max(24,Math.round(C*t))}}bo([i,e],.82)}function nu(i,e,t){const n=i.length,s=Math.min(Math.floor(n*.25),Math.max(32,Math.round(t*Mo))),r=n+s,a=[8293,12917],o=[i,e];for(let l=0;l<2;l+=1){const c={seed:a[l]},h=new Float32Array(r);let u=0;for(let f=0;f<r;f+=1){const v=ft(c)<.22?(ft(c)*2-1)*.32:0,m=v-u*.65;u=v;const p=f%n/n*Math.PI*2,S=.85+.15*Math.sin(p*3+l*1.1);h[f]=m*S*.42}yo(o[l],h,n,s);let d=Math.floor(ft(c)*t*.015);for(;d<n;){const f=2500+ft(c)*6500,g=.002+ft(c)*.007,v=.14+ft(c)*.34;So(o[l],d,v,f,g,t,.48,c);const m=-Math.log(Math.max(1e-4,ft(c)))*.011;d+=Math.max(16,Math.round(m*t))}}bo([i,e],.86)}function iu(i,e,t){const n=i.length,s=Math.min(Math.floor(n*.25),Math.max(32,Math.round(t*Mo))),r=n+s,a=[23117,31469],o=[i,e];for(let l=0;l<2;l+=1){const c={seed:a[l]},h=new Float32Array(r);let u=0;for(let f=0;f<r;f+=1){const g=ft(c)<.12?(ft(c)*2-1)*.22:0,v=g-u*.82;u=g,h[f]=v*.38}yo(o[l],h,n,s);let d=Math.floor(ft(c)*t*.03);for(;d<n;){const f=3500+ft(c)*7e3,g=.0014+ft(c)*.0045,v=.22+ft(c)*.42;So(o[l],d,v,f,g,t,.62,c);const m=-Math.log(Math.max(1e-4,ft(c)))*.032;d+=Math.max(20,Math.round(m*t))}}bo([i,e],.88)}function su(i,e=1337){const t={seed:e};for(let n=0;n<i.length;n+=1)i[n]=ft(t)*2-1}class ru{ctx=null;noiseBuffer=null;masterGain=null;sizzlePanner=null;simmerSource=null;simmerFilter=null;simmerGain=null;crispSource=null;crispFilter=null;crispGain=null;drySource=null;dryFilter=null;dryGain=null;muted=!1;unlocked=!1;crackleCooldown=0;panPhase=0;lastHapticAtMs=-1/0;constructor(){nl()}unlock(){if(nl(),!(typeof window>"u")){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.setupGraph(this.ctx)}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.unlocked=!0}}isMuted(){return this.muted}setMuted(e){if(this.muted=e,this.ctx&&this.masterGain){const t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(e?0:.78,t,.025)}}toggleMute(){return this.setMuted(!this.muted),this.muted}update(e,t,n="steak"){if(!this.ctx||!this.unlocked||this.ctx.state!=="running")return;const s=this.ctx.currentTime,r=wn(e.sizzleIntensity,0,1.5),a=wn(e.activeOilCoverage,0,1),o=wn(e.burnIntensity,0,1.5),l=Math.max(0,1-e.airborneRatio*1.15),c=r*l,h=c<.02,u=h?.018:.045;if(this.simmerGain&&this.simmerFilter&&this.simmerSource){const m=c*(.16+a*.14),p=920+c*680+a*220,S=wn(.88+c*.22+(1-a)*.04,.88,1.18);this.simmerGain.gain.setTargetAtTime(m,s,u),this.simmerFilter.frequency.setTargetAtTime(p,s,.06),this.simmerSource.playbackRate.setTargetAtTime(S,s,.08)}if(this.crispGain&&this.crispFilter&&this.crispSource){const m=c*(.2+a*.16),p=4100+c*2300+a*900,S=wn(.9+c*.2+o*.05,.88,1.18);this.crispGain.gain.setTargetAtTime(m,s,u),this.crispFilter.frequency.setTargetAtTime(p,s,.06),this.crispSource.playbackRate.setTargetAtTime(S,s,.08)}const d=1-a,f=c>.35?wn((c-.35)*d*1.45,0,1):0,g=o>.1?wn((o-.08)*1.1,0,1):0,v=Math.max(g,f*.72)*l;if(this.dryGain&&this.dryFilter&&this.drySource){const m=v*.26,p=5200+g*2400+f*1100,S=wn(.92+c*.12+g*.14,.88,1.18);this.dryGain.gain.setTargetAtTime(m,s,h?.018:.04),this.dryFilter.frequency.setTargetAtTime(p,s,.05),this.drySource.playbackRate.setTargetAtTime(S,s,.08)}if(this.sizzlePanner){this.panPhase+=t*(1.2+c*1.6);const m=Math.sin(this.panPhase)*.14*wn(c,0,1);this.sizzlePanner.pan.setTargetAtTime(m,s,.09)}this.crackleCooldown-=t,(c>.32||v>.12)&&this.crackleCooldown<=0&&(this.playOilPop(c,o,v),this.crackleCooldown=.065+(1-Math.min(.85,Math.max(c,v)))*.13),e.flipLaunched>0&&(this.playFlipSwoosh(),this.fireHaptic(14)),e.landedImpact>.35&&(this.playLandingSearBurst(Math.min(1,e.landedImpact/3.4),a,n),this.fireHaptic(22))}playPlateClink(){if(this.fireHaptic([12,30,18]),!this.ctx||!this.masterGain||this.muted)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});const e=this.ctx.currentTime,t=[{freq:2140,gain:.18,decay:.24},{freq:3420,gain:.11,decay:.18},{freq:5280,gain:.06,decay:.11}];for(const n of t){const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(n.freq,e),s.frequency.exponentialRampToValueAtTime(n.freq*.985,e+n.decay),r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(n.gain,e+.004),r.gain.exponentialRampToValueAtTime(1e-4,e+n.decay),s.connect(r),r.connect(this.masterGain),s.start(e),s.stop(e+n.decay+.02)}}dispose(){const e=[this.simmerSource,this.crispSource,this.drySource];for(const t of e)try{t?.stop()}catch{}this.simmerSource=null,this.crispSource=null,this.drySource=null,this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null)}fireHaptic(e){const t=typeof performance<"u"?performance.now():Date.now();t-this.lastHapticAtMs<65||eu(e,this.muted)&&(this.lastHapticAtMs=t)}createStereoLoopBuffer(e,t,n){const s=Math.max(1024,Math.round(e.sampleRate*t)),r=e.createBuffer(2,s,e.sampleRate);return n(r.getChannelData(0),r.getChannelData(1),e.sampleRate),r}setupGraph(e){const t=Math.max(1024,e.sampleRate*2),n=e.createBuffer(1,t,e.sampleRate);su(n.getChannelData(0),1337),this.noiseBuffer=n;const s=e.createGain();s.gain.value=this.muted?0:.78,s.connect(e.destination),this.masterGain=s;let r=s;if(typeof e.createStereoPanner=="function"){const S=e.createStereoPanner();S.pan.value=0,S.connect(s),this.sizzlePanner=S,r=S}const a=this.createStereoLoopBuffer(e,Ur,tu),o=e.createBufferSource();o.buffer=a,o.loop=!0;const l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=1150,l.Q.value=.75;const c=e.createGain();c.gain.value=0,o.connect(l),l.connect(c),c.connect(r),o.start(0),this.simmerSource=o,this.simmerFilter=l,this.simmerGain=c;const h=this.createStereoLoopBuffer(e,Ur,nu),u=e.createBufferSource();u.buffer=h,u.loop=!0;const d=e.createBiquadFilter();d.type="bandpass",d.frequency.value=4800,d.Q.value=.8;const f=e.createGain();f.gain.value=0,u.connect(d),d.connect(f),f.connect(r),u.start(0,.37),this.crispSource=u,this.crispFilter=d,this.crispGain=f;const g=this.createStereoLoopBuffer(e,Ur,iu),v=e.createBufferSource();v.buffer=g,v.loop=!0;const m=e.createBiquadFilter();m.type="highpass",m.frequency.value=5400,m.Q.value=.7;const p=e.createGain();p.gain.value=0,v.connect(m),m.connect(p),p.connect(r),v.start(0,.83),this.drySource=v,this.dryFilter=m,this.dryGain=p}playFlipSwoosh(){if(!this.ctx||!this.noiseBuffer||!this.masterGain||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.Q.value=2.4,n.frequency.setValueAtTime(280,e),n.frequency.exponentialRampToValueAtTime(1180,e+.11),n.frequency.exponentialRampToValueAtTime(360,e+.24);const s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.linearRampToValueAtTime(.22,e+.06),s.gain.exponentialRampToValueAtTime(1e-4,e+.25),t.connect(n),n.connect(s),s.connect(this.masterGain),t.start(e),t.stop(e+.27)}playLandingSearBurst(e,t,n){if(!this.ctx||!this.noiseBuffer||!this.masterGain||this.muted)return;const s=this.ctx.currentTime,r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.Q.value=.7,a.frequency.setValueAtTime(1400,s),a.frequency.exponentialRampToValueAtTime(4800+t*1200,s+.045),a.frequency.exponentialRampToValueAtTime(2600,s+.34);const o=this.ctx.createGain(),l=(.28+e*.26)*(.7+t*.3);if(o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(l,s+.012),o.gain.exponentialRampToValueAtTime(1e-4,s+.36),r.connect(a),a.connect(o),o.connect(this.masterGain),r.start(s),r.stop(s+.38),n==="mini-pan"){const c=[{freq:860,gain:.14,decay:.22},{freq:1620,gain:.11,decay:.17},{freq:2790,gain:.08,decay:.12},{freq:4320,gain:.045,decay:.08}];for(const d of c){const f=this.ctx.createOscillator(),g=this.ctx.createGain();f.type="triangle",f.frequency.setValueAtTime(d.freq,s),f.frequency.exponentialRampToValueAtTime(d.freq*.97,s+d.decay),g.gain.setValueAtTime(1e-4,s),g.gain.linearRampToValueAtTime(d.gain*e,s+.003),g.gain.exponentialRampToValueAtTime(1e-4,s+d.decay),f.connect(g),g.connect(this.masterGain),f.start(s),f.stop(s+d.decay+.02)}const h=this.ctx.createOscillator(),u=this.ctx.createGain();h.type="sine",h.frequency.setValueAtTime(215,s),h.frequency.exponentialRampToValueAtTime(84,s+.09),u.gain.setValueAtTime(1e-4,s),u.gain.linearRampToValueAtTime(.22*e,s+.004),u.gain.exponentialRampToValueAtTime(1e-4,s+.1),h.connect(u),u.connect(this.masterGain),h.start(s),h.stop(s+.12)}else if(n==="phone"||n==="tv"){const c=n==="phone"?[{freq:1560,gain:.11,decay:.055},{freq:2840,gain:.09,decay:.042},{freq:4380,gain:.055,decay:.028}]:[{freq:980,gain:.11,decay:.065},{freq:1920,gain:.08,decay:.048},{freq:3340,gain:.05,decay:.032}];for(const d of c){const f=this.ctx.createOscillator(),g=this.ctx.createGain();f.type="sine",f.frequency.setValueAtTime(d.freq,s),f.frequency.exponentialRampToValueAtTime(d.freq*.94,s+d.decay),g.gain.setValueAtTime(1e-4,s),g.gain.linearRampToValueAtTime(d.gain*e,s+.002),g.gain.exponentialRampToValueAtTime(1e-4,s+d.decay),f.connect(g),g.connect(this.masterGain),f.start(s),f.stop(s+d.decay+.015)}const h=this.ctx.createOscillator(),u=this.ctx.createGain();h.type="triangle",h.frequency.setValueAtTime(n==="phone"?320:240,s),h.frequency.exponentialRampToValueAtTime(110,s+.045),u.gain.setValueAtTime(1e-4,s),u.gain.linearRampToValueAtTime(.18*e,s+.003),u.gain.exponentialRampToValueAtTime(1e-4,s+.055),h.connect(u),u.connect(this.masterGain),h.start(s),h.stop(s+.07)}else{const c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type="triangle",c.frequency.setValueAtTime(125,s),c.frequency.exponentialRampToValueAtTime(48,s+.085),h.gain.setValueAtTime(1e-4,s),h.gain.linearRampToValueAtTime(.18*e,s+.006),h.gain.exponentialRampToValueAtTime(1e-4,s+.095),c.connect(h),h.connect(this.masterGain),c.start(s),c.stop(s+.11)}}playOilPop(e,t,n){if(!this.ctx||!this.noiseBuffer||!this.masterGain||this.muted)return;const s=this.ctx.currentTime,r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=t>.15||n>.35?5800+s*1301%2600:3100+s*997%2400,a.Q.value=3.4;const o=this.ctx.createGain(),l=(.035+e*.075)*(t>.15?1.35:1);o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(l,s+.003),o.gain.exponentialRampToValueAtTime(1e-4,s+.032),r.connect(a),a.connect(o),o.connect(this.masterGain),r.start(s,s*.37%1.4,.04)}}const il=[{id:"pbr",labelZh:"写实",labelEn:"PBR",title:"写实 PBR · Tactile Photo"},{id:"cel",labelZh:"赛璐璐",labelEn:"Cel",title:"赛璐璐 · Storybook Toon"},{id:"pixel",labelZh:"3D像素",labelEn:"Pixel",title:"3D 像素 · Crisp Pixel 3D"}],Pc="sizzle:art-style";function sl(i){if(!i)return null;const e=i.trim().toLowerCase();return e==="pbr"||e==="cel"||e==="pixel"?e:null}function au(){try{const i=new URLSearchParams(window.location.search),e=sl(i.get("art"));if(e)return e}catch{}try{const i=sl(window.localStorage.getItem(Pc));if(i)return i}catch{}return"pbr"}function ou(i){try{window.localStorage.setItem(Pc,i)}catch{}try{const e=new URL(window.location.href);e.searchParams.set("art",i),window.history.replaceState(null,"",e.toString())}catch{}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const To="174",lu=0,rl=1,cu=2,Lc=1,Dc=2,Dn=3,Vn=0,Ft=1,_n=2,Qn=0,Wi=1,Mr=2,al=3,ol=4,hu=5,fi=100,uu=101,du=102,fu=103,pu=104,mu=200,gu=201,vu=202,xu=203,wa=204,Aa=205,_u=206,Mu=207,yu=208,Su=209,bu=210,Tu=211,Eu=212,wu=213,Au=214,Ca=0,Ra=1,Pa=2,Zi=3,La=4,Da=5,Ia=6,Fa=7,Ic=0,Cu=1,Ru=2,yn=0,Pu=1,Lu=2,Du=3,za=4,Iu=5,Fu=6,zu=7,Fc=300,$i=301,Ki=302,Ua=303,Na=304,Rr=306,It=1e3,Nn=1001,ka=1002,tt=1003,Uu=1004,Ns=1005,Tt=1006,Nr=1007,mn=1008,jt=1009,zc=1010,Uc=1011,Ts=1012,Eo=1013,gi=1014,kn=1015,Ps=1016,wo=1017,Ao=1018,Ji=1020,Nc=35902,kc=1021,Oc=1022,Vt=1023,Bc=1024,Gc=1025,Xi=1026,ji=1027,Hc=1028,Co=1029,Vc=1030,Ro=1031,Po=1033,fr=33776,pr=33777,mr=33778,gr=33779,Oa=35840,Ba=35841,Ga=35842,Ha=35843,Va=36196,Wa=37492,Xa=37496,Ya=37808,qa=37809,Za=37810,$a=37811,Ka=37812,Ja=37813,ja=37814,Qa=37815,eo=37816,to=37817,no=37818,io=37819,so=37820,ro=37821,vr=36492,ao=36494,oo=36495,Wc=36283,lo=36284,co=36285,ho=36286,Nu=3200,ku=3201,Lo=0,Ou=1,rn="",ct="srgb",Qi="srgb-linear",yr="linear",at="srgb",Mi=7680,ll=519,Bu=512,Gu=513,Hu=514,Xc=515,Vu=516,Wu=517,Xu=518,Yu=519,uo=35044,cl="300 es",On=2e3,Sr=2001;class ns{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hl=1234567;const gs=Math.PI/180,Es=180/Math.PI;function Sn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function Xe(i,e,t){return Math.max(e,Math.min(t,i))}function Do(i,e){return(i%e+e)%e}function qu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Zu(i,e,t){return i!==e?(t-i)/(e-i):0}function vs(i,e,t){return(1-t)*i+t*e}function $u(i,e,t,n){return vs(i,e,1-Math.exp(-t*n))}function Ku(i,e=1){return e-Math.abs(Do(i,e*2)-e)}function Ju(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ju(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Qu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ed(i,e){return i+Math.random()*(e-i)}function td(i){return i*(.5-Math.random())}function nd(i){i!==void 0&&(hl=i);let e=hl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function id(i){return i*gs}function sd(i){return i*Es}function rd(i){return(i&i-1)===0&&i!==0}function ad(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function od(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ld(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const as={DEG2RAD:gs,RAD2DEG:Es,generateUUID:Sn,clamp:Xe,euclideanModulo:Do,mapLinear:qu,inverseLerp:Zu,lerp:vs,damp:$u,pingpong:Ku,smoothstep:Ju,smootherstep:ju,randInt:Qu,randFloat:ed,randFloatSpread:td,seededRandom:nd,degToRad:id,radToDeg:sd,isPowerOfTwo:rd,ceilPowerOfTwo:ad,floorPowerOfTwo:od,setQuaternionFromProperEuler:ld,normalize:rt,denormalize:fn};class ee{constructor(e=0,t=0){ee.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class He{constructor(e,t,n,s,r,a,o,l,c){He.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],S=s[1],y=s[4],_=s[7],C=s[2],A=s[5],R=s[8];return r[0]=a*v+o*S+l*C,r[3]=a*m+o*y+l*A,r[6]=a*p+o*_+l*R,r[1]=c*v+h*S+u*C,r[4]=c*m+h*y+u*A,r[7]=c*p+h*_+u*R,r[2]=d*v+f*S+g*C,r[5]=d*m+f*y+g*A,r[8]=d*p+f*_+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(kr.makeScale(e,t)),this}rotate(e){return this.premultiply(kr.makeRotation(-e)),this}translate(e,t){return this.premultiply(kr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const kr=new He;function Yc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cd(){const i=br("canvas");return i.style.display="block",i}const ul={};function hi(i){i in ul||(ul[i]=!0,console.warn(i))}function hd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ud(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function dd(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const dl=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fl=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fd(){const i={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===at&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rn?yr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qi]:{primaries:e,whitePoint:n,transfer:yr,toXYZ:dl,fromXYZ:fl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ct},outputColorSpaceConfig:{drawingBufferColorSpace:ct}},[ct]:{primaries:e,whitePoint:n,transfer:at,toXYZ:dl,fromXYZ:fl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ct}}}),i}const je=fd();function Gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let yi;class pd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{yi===void 0&&(yi=br("canvas")),yi.width=e.width,yi.height=e.height;const n=yi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=yi}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=br("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gn(t[n]/255)*255):t[n]=Gn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let md=0;class Io{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Sn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Or(s[a].image)):r.push(Or(s[a]))}else r=Or(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Or(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gd=0;class kt extends ns{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,n=Nn,s=Nn,r=Tt,a=mn,o=Vt,l=jt,c=kt.DEFAULT_ANISOTROPY,h=rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Sn(),this.name="",this.source=new Io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case It:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case It:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=Fc;kt.DEFAULT_ANISOTROPY=1;class et{constructor(e=0,t=0,n=0,s=1){et.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,_=(f+1)/2,C=(p+1)/2,A=(h+d)/4,R=(u+v)/4,L=(g+m)/4;return y>_&&y>C?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=R/n):_>C?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=L/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=R/r,s=L/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-v)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vd extends ns{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new kt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Io(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ei extends vd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class qc extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tt,this.minFilter=tt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class xd extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tt,this.minFilter=tt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ls{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*v,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const C=Math.sqrt(y),A=Math.atan2(C,p*S);m=Math.sin(m*A)/C,o=Math.sin(o*A)/C}const _=o*S;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+v*_,m===1-o){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,n=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Br.copy(this).projectOnVector(e),this.sub(Br)}reflect(e){return this.sub(Br.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Br=new F,pl=new Ls;class Ds{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(e.matrixWorld),this.expandByPoint(cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ks.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ks.copy(n.boundingBox)),ks.applyMatrix4(e.matrixWorld),this.union(ks)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,cn),cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(os),Os.subVectors(this.max,os),Si.subVectors(e.a,os),bi.subVectors(e.b,os),Ti.subVectors(e.c,os),Xn.subVectors(bi,Si),Yn.subVectors(Ti,bi),ii.subVectors(Si,Ti);let t=[0,-Xn.z,Xn.y,0,-Yn.z,Yn.y,0,-ii.z,ii.y,Xn.z,0,-Xn.x,Yn.z,0,-Yn.x,ii.z,0,-ii.x,-Xn.y,Xn.x,0,-Yn.y,Yn.x,0,-ii.y,ii.x,0];return!Gr(t,Si,bi,Ti,Os)||(t=[1,0,0,0,1,0,0,0,1],!Gr(t,Si,bi,Ti,Os))?!1:(Bs.crossVectors(Xn,Yn),t=[Bs.x,Bs.y,Bs.z],Gr(t,Si,bi,Ti,Os))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(An),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const An=[new F,new F,new F,new F,new F,new F,new F,new F],cn=new F,ks=new Ds,Si=new F,bi=new F,Ti=new F,Xn=new F,Yn=new F,ii=new F,os=new F,Os=new F,Bs=new F,si=new F;function Gr(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){si.fromArray(i,r);const o=s.x*Math.abs(si.x)+s.y*Math.abs(si.y)+s.z*Math.abs(si.z),l=e.dot(si),c=t.dot(si),h=n.dot(si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const _d=new Ds,ls=new F,Hr=new F;class Fo{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):_d.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ls.subVectors(e,this.center);const t=ls.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ls,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ls.copy(e.center).add(Hr)),this.expandByPoint(ls.copy(e.center).sub(Hr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Cn=new F,Vr=new F,Gs=new F,qn=new F,Wr=new F,Hs=new F,Xr=new F;class Md{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cn.copy(this.origin).addScaledVector(this.direction,t),Cn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vr.copy(e).add(t).multiplyScalar(.5),Gs.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(Vr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Gs),o=qn.dot(this.direction),l=-qn.dot(Gs),c=qn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vr).addScaledVector(Gs,d),f}intersectSphere(e,t){Cn.subVectors(e.center,this.origin);const n=Cn.dot(this.direction),s=Cn.dot(Cn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Cn)!==null}intersectTriangle(e,t,n,s,r){Wr.subVectors(t,e),Hs.subVectors(n,e),Xr.crossVectors(Wr,Hs);let a=this.direction.dot(Xr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qn.subVectors(this.origin,e);const l=o*this.direction.dot(Hs.crossVectors(qn,Hs));if(l<0)return null;const c=o*this.direction.dot(Wr.cross(qn));if(c<0||l+c>a)return null;const h=-o*qn.dot(Xr);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ut{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,g,v,m){ut.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,v,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ut().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ei.setFromMatrixColumn(e,0).length(),r=1/Ei.setFromMatrixColumn(e,1).length(),a=1/Ei.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){const d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yd,e,Sd)}lookAt(e,t,n){const s=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),Zn.crossVectors(n,Zt),Zn.lengthSq()===0&&(Math.abs(n.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),Zn.crossVectors(n,Zt)),Zn.normalize(),Vs.crossVectors(Zt,Zn),s[0]=Zn.x,s[4]=Vs.x,s[8]=Zt.x,s[1]=Zn.y,s[5]=Vs.y,s[9]=Zt.y,s[2]=Zn.z,s[6]=Vs.z,s[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],S=n[3],y=n[7],_=n[11],C=n[15],A=s[0],R=s[4],L=s[8],x=s[12],M=s[1],w=s[5],I=s[9],D=s[13],z=s[2],B=s[6],N=s[10],W=s[14],k=s[3],K=s[7],J=s[11],re=s[15];return r[0]=a*A+o*M+l*z+c*k,r[4]=a*R+o*w+l*B+c*K,r[8]=a*L+o*I+l*N+c*J,r[12]=a*x+o*D+l*W+c*re,r[1]=h*A+u*M+d*z+f*k,r[5]=h*R+u*w+d*B+f*K,r[9]=h*L+u*I+d*N+f*J,r[13]=h*x+u*D+d*W+f*re,r[2]=g*A+v*M+m*z+p*k,r[6]=g*R+v*w+m*B+p*K,r[10]=g*L+v*I+m*N+p*J,r[14]=g*x+v*D+m*W+p*re,r[3]=S*A+y*M+_*z+C*k,r[7]=S*R+y*w+_*B+C*K,r[11]=S*L+y*I+_*N+C*J,r[15]=S*x+y*D+_*W+C*re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+v*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],S=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,y=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,_=h*v*c-g*u*c+g*o*f-a*v*f-h*o*p+a*u*p,C=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,A=t*S+n*y+s*_+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return e[0]=S*R,e[1]=(v*d*r-u*m*r-v*s*f+n*m*f+u*s*p-n*d*p)*R,e[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*p+n*l*p)*R,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*R,e[4]=y*R,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*R,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*R,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*f+t*l*f)*R,e[8]=_*R,e[9]=(g*u*r-h*v*r-g*n*f+t*v*f+h*n*p-t*u*p)*R,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*p+t*o*p)*R,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*R,e[12]=C*R,e[13]=(h*v*s-g*u*s+g*n*d-t*v*d-h*n*m+t*u*m)*R,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*m-t*o*m)*R,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*R,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,S=l*c,y=l*h,_=l*u,C=n.x,A=n.y,R=n.z;return s[0]=(1-(v+p))*C,s[1]=(f+_)*C,s[2]=(g-y)*C,s[3]=0,s[4]=(f-_)*A,s[5]=(1-(d+p))*A,s[6]=(m+S)*A,s[7]=0,s[8]=(g+y)*R,s[9]=(m-S)*R,s[10]=(1-(d+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ei.set(s[0],s[1],s[2]).length();const a=Ei.set(s[4],s[5],s[6]).length(),o=Ei.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],hn.copy(this);const c=1/r,h=1/a,u=1/o;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,t.setFromRotationMatrix(hn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=On){const l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s);let f,g;if(o===On)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Sr)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=On){const l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*c,f=(n+s)*h;let g,v;if(o===On)g=(a+r)*u,v=-2*u;else if(o===Sr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ei=new F,hn=new ut,yd=new F(0,0,0),Sd=new F(1,1,1),Zn=new F,Vs=new F,Zt=new F,ml=new ut,gl=new Ls;class bn{constructor(e=0,t=0,n=0,s=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ml.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ml,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gl.setFromEuler(this),this.setFromQuaternion(gl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class Zc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let bd=0;const vl=new F,wi=new Ls,Rn=new ut,Ws=new F,cs=new F,Td=new F,Ed=new Ls,xl=new F(1,0,0),_l=new F(0,1,0),Ml=new F(0,0,1),yl={type:"added"},wd={type:"removed"},Ai={type:"childadded",child:null},Yr={type:"childremoved",child:null};class Pt extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pt.DEFAULT_UP.clone();const e=new F,t=new bn,n=new Ls,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new He}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=Pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.multiply(wi),this}rotateOnWorldAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.premultiply(wi),this}rotateX(e){return this.rotateOnAxis(xl,e)}rotateY(e){return this.rotateOnAxis(_l,e)}rotateZ(e){return this.rotateOnAxis(Ml,e)}translateOnAxis(e,t){return vl.copy(e).applyQuaternion(this.quaternion),this.position.add(vl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xl,e)}translateY(e){return this.translateOnAxis(_l,e)}translateZ(e){return this.translateOnAxis(Ml,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ws.copy(e):Ws.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(cs,Ws,this.up):Rn.lookAt(Ws,cs,this.up),this.quaternion.setFromRotationMatrix(Rn),s&&(Rn.extractRotation(s.matrixWorld),wi.setFromRotationMatrix(Rn),this.quaternion.premultiply(wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yl),Ai.child=e,this.dispatchEvent(Ai),Ai.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wd),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yl),Ai.child=e,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,e,Td),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,Ed,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Pt.DEFAULT_UP=new F(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new F,Pn=new F,qr=new F,Ln=new F,Ci=new F,Ri=new F,Sl=new F,Zr=new F,$r=new F,Kr=new F,Jr=new et,jr=new et,Qr=new et;class an{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),un.subVectors(e,t),s.cross(un);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){un.subVectors(s,t),Pn.subVectors(n,t),qr.subVectors(e,t);const a=un.dot(un),o=un.dot(Pn),l=un.dot(qr),c=Pn.dot(Pn),h=Pn.dot(qr),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(a,Ln.y),l.addScaledVector(o,Ln.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Jr.setScalar(0),jr.setScalar(0),Qr.setScalar(0),Jr.fromBufferAttribute(e,t),jr.fromBufferAttribute(e,n),Qr.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Jr,r.x),a.addScaledVector(jr,r.y),a.addScaledVector(Qr,r.z),a}static isFrontFacing(e,t,n,s){return un.subVectors(n,t),Pn.subVectors(e,t),un.cross(Pn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),un.cross(Pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return an.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return an.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return an.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return an.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return an.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Ci.subVectors(s,n),Ri.subVectors(r,n),Zr.subVectors(e,n);const l=Ci.dot(Zr),c=Ri.dot(Zr);if(l<=0&&c<=0)return t.copy(n);$r.subVectors(e,s);const h=Ci.dot($r),u=Ri.dot($r);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ci,a);Kr.subVectors(e,r);const f=Ci.dot(Kr),g=Ri.dot(Kr);if(g>=0&&f<=g)return t.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ri,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Sl.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Sl,o);const p=1/(m+v+d);return a=v*p,o=d*p,t.copy(n).addScaledVector(Ci,a).addScaledVector(Ri,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const $c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function ea(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Re{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=Do(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ea(a,r,e+1/3),this.g=ea(a,r,e),this.b=ea(a,r,e-1/3)}return je.toWorkingColorSpace(this,s),this}setStyle(e,t=ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ct){const n=$c[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}copyLinearToSRGB(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ct){return je.fromWorkingColorSpace(Nt.copy(this),e),Math.round(Xe(Nt.r*255,0,255))*65536+Math.round(Xe(Nt.g*255,0,255))*256+Math.round(Xe(Nt.b*255,0,255))}getHexString(e=ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.fromWorkingColorSpace(Nt.copy(this),t);const n=Nt.r,s=Nt.g,r=Nt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.fromWorkingColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=ct){je.fromWorkingColorSpace(Nt.copy(this),e);const t=Nt.r,n=Nt.g,s=Nt.b;return e!==ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(Xs);const n=vs($n.h,Xs.h,t),s=vs($n.s,Xs.s,t),r=vs($n.l,Xs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nt=new Re;Re.NAMES=$c;let Ad=0;class xi extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Sn(),this.name="",this.type="Material",this.blending=Wi,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wa,this.blendDst=Aa,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Aa&&(n.blendDst=this.blendDst),this.blendEquation!==fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Jn extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yt=new F,Ys=new ee;let Cd=0;class Wt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=uo,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ys.fromBufferAttribute(this,t),Ys.applyMatrix3(e),this.setXY(t,Ys.x,Ys.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uo&&(e.usage=this.usage),e}}class Kc extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Jc extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class pt extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Rd=0;const tn=new ut,ta=new Pt,Pi=new F,$t=new Ds,hs=new Ds,At=new F;class Xt extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Sn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yc(e)?Jc:Kc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return ta.lookAt(e),ta.updateMatrix(),this.applyMatrix4(ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pi).negate(),this.translate(Pi.x,Pi.y,Pi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ds);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];$t.setFromBufferAttribute(r),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];hs.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors($t.min,hs.min),$t.expandByPoint(At),At.addVectors($t.max,hs.max),$t.expandByPoint(At)):($t.expandByPoint(hs.min),$t.expandByPoint(hs.max))}$t.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)At.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(At));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)At.fromBufferAttribute(o,c),l&&(Pi.fromBufferAttribute(e,c),At.add(Pi)),s=Math.max(s,n.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new F,l[L]=new F;const c=new F,h=new F,u=new F,d=new ee,f=new ee,g=new ee,v=new F,m=new F;function p(L,x,M){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,x),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const w=1/(f.x*g.y-g.x*f.y);isFinite(w)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(w),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(w),o[L].add(v),o[x].add(v),o[M].add(v),l[L].add(m),l[x].add(m),l[M].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let L=0,x=S.length;L<x;++L){const M=S[L],w=M.start,I=M.count;for(let D=w,z=w+I;D<z;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const y=new F,_=new F,C=new F,A=new F;function R(L){C.fromBufferAttribute(s,L),A.copy(C);const x=o[L];y.copy(x),y.sub(C.multiplyScalar(C.dot(x))).normalize(),_.crossVectors(A,x);const w=_.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,w)}for(let L=0,x=S.length;L<x;++L){const M=S[L],w=M.start,I=M.count;for(let D=w,z=w+I;D<z;D+=3)R(e.getX(D+0)),R(e.getX(D+1)),R(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Wt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Xt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bl=new ut,ri=new Md,qs=new Fo,Tl=new F,Zs=new F,$s=new F,Ks=new F,na=new F,Js=new F,El=new F,js=new F;class Be extends Pt{constructor(e=new Xt,t=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Js.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(na.fromBufferAttribute(u,e),a?Js.addScaledVector(na,h):Js.addScaledVector(na.sub(t),h))}t.add(Js)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qs.copy(n.boundingSphere),qs.applyMatrix4(r),ri.copy(e.ray).recast(e.near),!(qs.containsPoint(ri.origin)===!1&&(ri.intersectSphere(qs,Tl)===null||ri.origin.distanceToSquared(Tl)>(e.far-e.near)**2))&&(bl.copy(r).invert(),ri.copy(e.ray).applyMatrix4(bl),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ri)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,C=y;_<C;_+=3){const A=o.getX(_),R=o.getX(_+1),L=o.getX(_+2);s=Qs(this,p,e,n,c,h,u,A,R,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const S=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);s=Qs(this,a,e,n,c,h,u,S,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,C=y;_<C;_+=3){const A=_,R=_+1,L=_+2;s=Qs(this,p,e,n,c,h,u,A,R,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const S=m,y=m+1,_=m+2;s=Qs(this,a,e,n,c,h,u,S,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Pd(i,e,t,n,s,r,a,o){let l;if(e.side===Ft?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Vn,o),l===null)return null;js.copy(o),js.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(js);return c<t.near||c>t.far?null:{distance:c,point:js.clone(),object:i}}function Qs(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Zs),i.getVertexPosition(l,$s),i.getVertexPosition(c,Ks);const h=Pd(i,e,t,n,Zs,$s,Ks,El);if(h){const u=new F;an.getBarycoord(El,Zs,$s,Ks,u),s&&(h.uv=an.getInterpolatedAttribute(s,o,l,c,u,new ee)),r&&(h.uv1=an.getInterpolatedAttribute(r,o,l,c,u,new ee)),a&&(h.normal=an.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new F,materialIndex:0};an.getNormal(Zs,$s,Ks,d.normal),h.face=d,h.barycoord=u}return h}class Hn extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2));function g(v,m,p,S,y,_,C,A,R,L,x){const M=_/R,w=C/L,I=_/2,D=C/2,z=A/2,B=R+1,N=L+1;let W=0,k=0;const K=new F;for(let J=0;J<N;J++){const re=J*w-D;for(let ue=0;ue<B;ue++){const Ee=ue*M-I;K[v]=Ee*S,K[m]=re*y,K[p]=z,c.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[p]=A>0?1:-1,h.push(K.x,K.y,K.z),u.push(ue/R),u.push(1-J/L),W+=1}}for(let J=0;J<L;J++)for(let re=0;re<R;re++){const ue=d+re+B*J,Ee=d+re+B*(J+1),q=d+(re+1)+B*(J+1),ae=d+(re+1)+B*J;l.push(ue,Ee,ae),l.push(Ee,q,ae),k+=6}o.addGroup(f,k,x),f+=k,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function es(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Gt(i){const e={};for(let t=0;t<i.length;t++){const n=es(i[t]);for(const s in n)e[s]=n[s]}return e}function Ld(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}const Dd={clone:es,merge:Gt};var Id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gn extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Id,this.fragmentShader=Fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=Ld(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Qc extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=On}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Kn=new F,wl=new ee,Al=new ee;class Kt extends Qc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z)}getViewSize(e,t){return this.getViewBounds(e,wl,Al),t.subVectors(Al,wl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(gs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Li=-90,Di=1;class zd extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Kt(Li,Di,e,t);s.layers=this.layers,this.add(s);const r=new Kt(Li,Di,e,t);r.layers=this.layers,this.add(r);const a=new Kt(Li,Di,e,t);a.layers=this.layers,this.add(a);const o=new Kt(Li,Di,e,t);o.layers=this.layers,this.add(o);const l=new Kt(Li,Di,e,t);l.layers=this.layers,this.add(l);const c=new Kt(Li,Di,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class eh extends kt{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:$i,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ud extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new eh(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Tt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hn(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:Qn});r.uniforms.tEquirect.value=t;const a=new Be(s,r),o=t.minFilter;return t.minFilter===mn&&(t.minFilter=Tt),new zd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class vn extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Nd={type:"move"};class ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class fo extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class kd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=uo,this.updateRanges=[],this.version=0,this.uuid=Sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Bt=new F;class Tr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=fn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=fn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=fn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=fn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Tr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class th extends xi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ii;const us=new F,Fi=new F,zi=new F,Ui=new ee,ds=new ee,nh=new ut,er=new F,fs=new F,tr=new F,Cl=new ee,sa=new ee,Rl=new ee;class Od extends Pt{constructor(e=new th){if(super(),this.isSprite=!0,this.type="Sprite",Ii===void 0){Ii=new Xt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new kd(t,5);Ii.setIndex([0,1,2,0,2,3]),Ii.setAttribute("position",new Tr(n,3,0,!1)),Ii.setAttribute("uv",new Tr(n,2,3,!1))}this.geometry=Ii,this.material=e,this.center=new ee(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fi.setFromMatrixScale(this.matrixWorld),nh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fi.multiplyScalar(-zi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;nr(er.set(-.5,-.5,0),zi,a,Fi,s,r),nr(fs.set(.5,-.5,0),zi,a,Fi,s,r),nr(tr.set(.5,.5,0),zi,a,Fi,s,r),Cl.set(0,0),sa.set(1,0),Rl.set(1,1);let o=e.ray.intersectTriangle(er,fs,tr,!1,us);if(o===null&&(nr(fs.set(-.5,.5,0),zi,a,Fi,s,r),sa.set(0,1),o=e.ray.intersectTriangle(er,tr,fs,!1,us),o===null))return;const l=e.ray.origin.distanceTo(us);l<e.near||l>e.far||t.push({distance:l,point:us.clone(),uv:an.getInterpolation(us,er,fs,tr,Cl,sa,Rl,new ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function nr(i,e,t,n,s,r){Ui.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ds.x=r*Ui.x-s*Ui.y,ds.y=s*Ui.x+r*Ui.y):ds.copy(Ui),i.copy(e),i.x+=ds.x,i.y+=ds.y,i.applyMatrix4(nh)}class Er extends kt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=tt,h=tt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ra=new F,Bd=new F,Gd=new He;class ui{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ra.subVectors(n,t).cross(Bd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ra),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Gd.getNormalMatrix(e),s=this.coplanarPoint(ra).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ai=new Fo,ir=new F;class zo{constructor(e=new ui,t=new ui,n=new ui,s=new ui,r=new ui,a=new ui){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],S=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,m-f,_-p).normalize(),n[1].setComponents(l+r,d+c,m+f,_+p).normalize(),n[2].setComponents(l+a,d+h,m+g,_+S).normalize(),n[3].setComponents(l-a,d-h,m-g,_-S).normalize(),n[4].setComponents(l-o,d-u,m-v,_-y).normalize(),t===On)n[5].setComponents(l+o,d+u,m+v,_+y).normalize();else if(t===Sr)n[5].setComponents(o,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(e){return ai.center.set(0,0,0),ai.radius=.7071067811865476,ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ir.x=s.normal.x>0?e.max.x:e.min.x,ir.y=s.normal.y>0?e.max.y:e.min.y,ir.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ir)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Rt extends kt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ih extends kt{constructor(e,t,n,s,r,a,o,l,c,h=Xi){if(h!==Xi&&h!==ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Xi&&(n=gi),n===void 0&&h===ji&&(n=Ji),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:tt,this.minFilter=l!==void 0?l:tt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Tn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ee:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new F,s=[],r=[],a=[],o=new F,l=new ut;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Xe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Xe(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Uo extends Tn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ee){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Hd extends Uo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function No(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const sr=new F,aa=new No,oa=new No,la=new No;class Vd extends Tn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(sr.subVectors(s[0],s[1]).add(s[0]),c=sr);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(sr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=sr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),aa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),oa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),la.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(aa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),oa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),la.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(aa.calc(l),oa.calc(l),la.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Pl(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Wd(i,e){const t=1-i;return t*t*e}function Xd(i,e){return 2*(1-i)*i*e}function Yd(i,e){return i*i*e}function xs(i,e,t,n){return Wd(i,e)+Xd(i,t)+Yd(i,n)}function qd(i,e){const t=1-i;return t*t*t*e}function Zd(i,e){const t=1-i;return 3*t*t*i*e}function $d(i,e){return 3*(1-i)*i*i*e}function Kd(i,e){return i*i*i*e}function _s(i,e,t,n,s){return qd(i,e)+Zd(i,t)+$d(i,n)+Kd(i,s)}class sh extends Tn{constructor(e=new ee,t=new ee,n=new ee,s=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ee){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_s(e,s.x,r.x,a.x,o.x),_s(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Jd extends Tn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_s(e,s.x,r.x,a.x,o.x),_s(e,s.y,r.y,a.y,o.y),_s(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class rh extends Tn{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jd extends Tn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ah extends Tn{constructor(e=new ee,t=new ee,n=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ee){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(xs(e,s.x,r.x,a.x),xs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qd extends Tn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(xs(e,s.x,r.x,a.x),xs(e,s.y,r.y,a.y),xs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class oh extends Tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Pl(o,l.x,c.x,h.x,u.x),Pl(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ee().fromArray(s))}return this}}var po=Object.freeze({__proto__:null,ArcCurve:Hd,CatmullRomCurve3:Vd,CubicBezierCurve:sh,CubicBezierCurve3:Jd,EllipseCurve:Uo,LineCurve:rh,LineCurve3:jd,QuadraticBezierCurve:ah,QuadraticBezierCurve3:Qd,SplineCurve:oh});class ef extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new po[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new po[s.type]().fromJSON(s))}return this}}class wr extends ef{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new rh(this.currentPoint.clone(),new ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new ah(this.currentPoint.clone(),new ee(e,t),new ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new sh(this.currentPoint.clone(),new ee(e,t),new ee(n,s),new ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new oh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new Uo(e,t,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ms extends Xt{constructor(e=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Xe(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,u=new F,d=new ee,f=new F,g=new F,v=new F;let m=0,p=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let S=0;S<=t;S++){const y=n+S*h*s,_=Math.sin(y),C=Math.cos(y);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*_,u.y=e[A].y,u.z=e[A].x*C,a.push(u.x,u.y,u.z),d.x=S/t,d.y=A/(e.length-1),o.push(d.x,d.y);const R=l[3*A+0]*_,L=l[3*A+1],x=l[3*A+0]*C;c.push(R,L,x)}}for(let S=0;S<t;S++)for(let y=0;y<e.length-1;y++){const _=y+S*e.length,C=_,A=_+e.length,R=_+e.length+1,L=_+1;r.push(C,A,L),r.push(R,L,A)}this.setIndex(r),this.setAttribute("position",new pt(a,3)),this.setAttribute("uv",new pt(o,2)),this.setAttribute("normal",new pt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.points,e.segments,e.phiStart,e.phiLength)}}class ys extends Xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new F,h=new ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(o,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ys(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Fn extends Xt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;S(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(f,2));function S(){const _=new F,C=new F;let A=0;const R=(t-e)/n;for(let L=0;L<=r;L++){const x=[],M=L/r,w=M*(t-e)+e;for(let I=0;I<=s;I++){const D=I/s,z=D*l+o,B=Math.sin(z),N=Math.cos(z);C.x=w*B,C.y=-M*n+m,C.z=w*N,u.push(C.x,C.y,C.z),_.set(B,R,N).normalize(),d.push(_.x,_.y,_.z),f.push(D,1-M),x.push(g++)}v.push(x)}for(let L=0;L<s;L++)for(let x=0;x<r;x++){const M=v[x][L],w=v[x+1][L],I=v[x+1][L+1],D=v[x][L+1];(e>0||x!==0)&&(h.push(M,w,D),A+=3),(t>0||x!==r-1)&&(h.push(w,I,D),A+=3)}c.addGroup(p,A,0),p+=A}function y(_){const C=g,A=new ee,R=new F;let L=0;const x=_===!0?e:t,M=_===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const w=g;for(let I=0;I<=s;I++){const z=I/s*l+o,B=Math.cos(z),N=Math.sin(z);R.x=x*N,R.y=m*M,R.z=x*B,u.push(R.x,R.y,R.z),d.push(0,M,0),A.x=B*.5+.5,A.y=N*.5*M+.5,f.push(A.x,A.y),g++}for(let I=0;I<s;I++){const D=C+I,z=w+I;_===!0?h.push(z,z+1,D):h.push(z+1,z,D),L+=3}c.addGroup(p,L,_===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ts extends wr{constructor(e){super(e),this.uuid=Sn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new wr().fromJSON(s))}return this}}class tf{static triangulate(e,t,n=2){const s=t&&t.length,r=s?t[0]*n:e.length;let a=lh(e,0,r,n,!0);const o=[];if(!a||a.next===a.prev)return o;let l,c,h,u,d,f,g;if(s&&(a=of(e,t,a,n)),e.length>80*n){l=h=e[0],c=u=e[1];for(let v=n;v<r;v+=n)d=e[v],f=e[v+1],d<l&&(l=d),f<c&&(c=f),d>h&&(h=d),f>u&&(u=f);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return ws(a,o,n,l,c,g,0),o}}function lh(i,e,t,n,s){let r,a;if(s===xf(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Ll(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Ll(r,i[r],i[r+1],a);return a&&Pr(a,a.next)&&(Cs(a),a=a.next),a}function vi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Pr(t,t.next)||gt(t.prev,t,t.next)===0)){if(Cs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ws(i,e,t,n,s,r,a){if(!i)return;!a&&r&&df(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?sf(i,n,s,r):nf(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Cs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=rf(vi(i),e,t),ws(i,e,t,n,s,r,2)):a===2&&af(i,e,t,n,s,r):ws(vi(i),e,t,n,s,r,1);break}}}function nf(i){const e=i.prev,t=i,n=i.next;if(gt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Hi(s,o,r,l,a,c,g.x,g.y)&&gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function sf(i,e,t,n){const s=i.prev,r=i,a=i.next;if(gt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=mo(f,g,e,t,n),S=mo(v,m,e,t,n);let y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=S;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Hi(o,h,l,u,c,d,y.x,y.y)&&gt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Hi(o,h,l,u,c,d,_.x,_.y)&&gt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Hi(o,h,l,u,c,d,y.x,y.y)&&gt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=S;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Hi(o,h,l,u,c,d,_.x,_.y)&&gt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function rf(i,e,t){let n=i;do{const s=n.prev,r=n.next.next;!Pr(s,r)&&ch(s,n,n.next,r)&&As(s,r)&&As(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Cs(n),Cs(n.next),n=i=r),n=n.next}while(n!==i);return vi(n)}function af(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&mf(a,o)){let l=hh(a,o);a=vi(a,a.next),l=vi(l,l.next),ws(a,e,t,n,s,r,0),ws(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function of(i,e,t,n){const s=[];let r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=lh(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(pf(c));for(s.sort(lf),r=0;r<s.length;r++)t=cf(s[r],t);return t}function lf(i,e){return i.x-e.x}function cf(i,e){const t=hf(i,e);if(!t)return e;const n=hh(t,i);return vi(n,n.next),vi(t,t.next)}function hf(i,e){let t=e,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Hi(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),As(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&uf(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function uf(i,e){return gt(i.prev,i,e.prev)<0&&gt(e.next,i,i.next)<0}function df(i,e,t,n){let s=i;do s.z===0&&(s.z=mo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ff(s)}function ff(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function mo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function pf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Hi(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function mf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!gf(i,e)&&(As(i,e)&&As(e,i)&&vf(i,e)&&(gt(i.prev,i,e.prev)||gt(i,e.prev,e))||Pr(i,e)&&gt(i.prev,i,i.next)>0&&gt(e.prev,e,e.next)>0)}function gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Pr(i,e){return i.x===e.x&&i.y===e.y}function ch(i,e,t,n){const s=ar(gt(i,e,t)),r=ar(gt(i,e,n)),a=ar(gt(t,n,i)),o=ar(gt(t,n,e));return!!(s!==r&&a!==o||s===0&&rr(i,t,e)||r===0&&rr(i,n,e)||a===0&&rr(t,i,n)||o===0&&rr(t,e,n))}function rr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ar(i){return i>0?1:i<0?-1:0}function gf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ch(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function As(i,e){return gt(i.prev,i,i.next)<0?gt(i,e,i.next)>=0&&gt(i,i.prev,e)>=0:gt(i,e,i.prev)<0||gt(i,i.next,e)<0}function vf(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hh(i,e){const t=new go(i.i,i.x,i.y),n=new go(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ll(i,e,t,n){const s=new go(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Cs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function go(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function xf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Ss{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Ss.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Dl(e),Il(n,e);let a=e.length;t.forEach(Dl);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Il(n,t[l]);const o=tf.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Dl(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Il(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class qi extends Xt{constructor(e=new ts([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:_f;let y,_=!1,C,A,R,L;p&&(y=p.getSpacedPoints(h),_=!0,d=!1,C=p.computeFrenetFrames(h,!1),A=new F,R=new F,L=new F),d||(m=0,f=0,g=0,v=0);const x=o.extractPoints(c);let M=x.shape;const w=x.holes;if(!Ss.isClockWise(M)){M=M.reverse();for(let X=0,G=w.length;X<G;X++){const P=w[X];Ss.isClockWise(P)&&(w[X]=P.reverse())}}const D=Ss.triangulateShape(M,w),z=M;for(let X=0,G=w.length;X<G;X++){const P=w[X];M=M.concat(P)}function B(X,G,P){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(G,P)}const N=M.length,W=D.length;function k(X,G,P){let be,se,de;const oe=X.x-G.x,Ie=X.y-G.y,pe=P.x-X.x,E=P.y-X.y,b=oe*oe+Ie*Ie,V=oe*E-Ie*pe;if(Math.abs(V)>Number.EPSILON){const j=Math.sqrt(b),ne=Math.sqrt(pe*pe+E*E),Q=G.x-Ie/j,Le=G.y+oe/j,ge=P.x-E/ne,Se=P.y+pe/ne,Ze=((ge-Q)*E-(Se-Le)*pe)/(oe*E-Ie*pe);be=Q+oe*Ze-X.x,se=Le+Ie*Ze-X.y;const ce=be*be+se*se;if(ce<=2)return new ee(be,se);de=Math.sqrt(ce/2)}else{let j=!1;oe>Number.EPSILON?pe>Number.EPSILON&&(j=!0):oe<-Number.EPSILON?pe<-Number.EPSILON&&(j=!0):Math.sign(Ie)===Math.sign(E)&&(j=!0),j?(be=-Ie,se=oe,de=Math.sqrt(b)):(be=oe,se=Ie,de=Math.sqrt(b/2))}return new ee(be/de,se/de)}const K=[];for(let X=0,G=z.length,P=G-1,be=X+1;X<G;X++,P++,be++)P===G&&(P=0),be===G&&(be=0),K[X]=k(z[X],z[P],z[be]);const J=[];let re,ue=K.concat();for(let X=0,G=w.length;X<G;X++){const P=w[X];re=[];for(let be=0,se=P.length,de=se-1,oe=be+1;be<se;be++,de++,oe++)de===se&&(de=0),oe===se&&(oe=0),re[be]=k(P[be],P[de],P[oe]);J.push(re),ue=ue.concat(re)}for(let X=0;X<m;X++){const G=X/m,P=f*Math.cos(G*Math.PI/2),be=g*Math.sin(G*Math.PI/2)+v;for(let se=0,de=z.length;se<de;se++){const oe=B(z[se],K[se],be);te(oe.x,oe.y,-P)}for(let se=0,de=w.length;se<de;se++){const oe=w[se];re=J[se];for(let Ie=0,pe=oe.length;Ie<pe;Ie++){const E=B(oe[Ie],re[Ie],be);te(E.x,E.y,-P)}}}const Ee=g+v;for(let X=0;X<N;X++){const G=d?B(M[X],ue[X],Ee):M[X];_?(R.copy(C.normals[0]).multiplyScalar(G.x),A.copy(C.binormals[0]).multiplyScalar(G.y),L.copy(y[0]).add(R).add(A),te(L.x,L.y,L.z)):te(G.x,G.y,0)}for(let X=1;X<=h;X++)for(let G=0;G<N;G++){const P=d?B(M[G],ue[G],Ee):M[G];_?(R.copy(C.normals[X]).multiplyScalar(P.x),A.copy(C.binormals[X]).multiplyScalar(P.y),L.copy(y[X]).add(R).add(A),te(L.x,L.y,L.z)):te(P.x,P.y,u/h*X)}for(let X=m-1;X>=0;X--){const G=X/m,P=f*Math.cos(G*Math.PI/2),be=g*Math.sin(G*Math.PI/2)+v;for(let se=0,de=z.length;se<de;se++){const oe=B(z[se],K[se],be);te(oe.x,oe.y,u+P)}for(let se=0,de=w.length;se<de;se++){const oe=w[se];re=J[se];for(let Ie=0,pe=oe.length;Ie<pe;Ie++){const E=B(oe[Ie],re[Ie],be);_?te(E.x,E.y+y[h-1].y,y[h-1].x+P):te(E.x,E.y,u+P)}}}q(),ae();function q(){const X=s.length/3;if(d){let G=0,P=N*G;for(let be=0;be<W;be++){const se=D[be];he(se[2]+P,se[1]+P,se[0]+P)}G=h+m*2,P=N*G;for(let be=0;be<W;be++){const se=D[be];he(se[0]+P,se[1]+P,se[2]+P)}}else{for(let G=0;G<W;G++){const P=D[G];he(P[2],P[1],P[0])}for(let G=0;G<W;G++){const P=D[G];he(P[0]+N*h,P[1]+N*h,P[2]+N*h)}}n.addGroup(X,s.length/3-X,0)}function ae(){const X=s.length/3;let G=0;fe(z,G),G+=z.length;for(let P=0,be=w.length;P<be;P++){const se=w[P];fe(se,G),G+=se.length}n.addGroup(X,s.length/3-X,1)}function fe(X,G){let P=X.length;for(;--P>=0;){const be=P;let se=P-1;se<0&&(se=X.length-1);for(let de=0,oe=h+m*2;de<oe;de++){const Ie=N*de,pe=N*(de+1),E=G+be+Ie,b=G+se+Ie,V=G+se+pe,j=G+be+pe;De(E,b,V,j)}}}function te(X,G,P){l.push(X),l.push(G),l.push(P)}function he(X,G,P){Pe(X),Pe(G),Pe(P);const be=s.length/3,se=S.generateTopUV(n,s,be-3,be-2,be-1);qe(se[0]),qe(se[1]),qe(se[2])}function De(X,G,P,be){Pe(X),Pe(G),Pe(be),Pe(G),Pe(P),Pe(be);const se=s.length/3,de=S.generateSideWallUV(n,s,se-6,se-3,se-2,se-1);qe(de[0]),qe(de[1]),qe(de[3]),qe(de[1]),qe(de[2]),qe(de[3])}function Pe(X){s.push(l[X*3+0]),s.push(l[X*3+1]),s.push(l[X*3+2])}function qe(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Mf(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new po[s.type]().fromJSON(s)),new qi(n,e.options)}}const _f={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ee(r,a),new ee(o,l),new ee(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ee(a,1-l),new ee(c,1-u),new ee(d,1-g),new ee(v,1-p)]:[new ee(o,1-l),new ee(h,1-u),new ee(f,1-g),new ee(m,1-p)]}};function Mf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Bn extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const S=p*d-a;for(let y=0;y<c;y++){const _=y*u-r;g.push(_,-S,0),v.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){const y=S+c*p,_=S+c*(p+1),C=S+1+c*(p+1),A=S+1+c*p;f.push(y,_,A),f.push(_,C,A)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ar extends Xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new F,d=new F,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const S=[],y=p/n;let _=0;p===0&&a===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let C=0;C<=t;C++){const A=C/t;u.x=-e*Math.cos(s+A*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+A*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(A+_,1-y),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){const y=h[p][S+1],_=h[p][S],C=h[p+1][S],A=h[p+1][S+1];(p!==0||a>0)&&f.push(y,_,A),(p!==n-1||l<Math.PI)&&f.push(_,C,A)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ar(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class zn extends Xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new F,u=new F,d=new F;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,S=(s+1)*f+g;a.push(v,m,S),a.push(m,p,S)}this.setIndex(a),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class nn extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class uh extends nn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class St extends xi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Re(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class yf extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Sf extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ko extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class bf extends ko{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ca=new ut,Fl=new F,zl=new F;class dh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zo,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Fl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fl),zl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zl),t.updateMatrixWorld(),ca.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ca),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ca)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ul=new ut,ps=new F,ha=new F;class Tf extends dh{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ee(4,2),this._viewportCount=6,this._viewports=[new et(2,1,1,1),new et(0,1,1,1),new et(3,1,1,1),new et(1,1,1,1),new et(3,0,1,1),new et(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ps.setFromMatrixPosition(e.matrixWorld),n.position.copy(ps),ha.copy(n.position),ha.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ha),n.updateMatrixWorld(),s.makeTranslation(-ps.x,-ps.y,-ps.z),Ul.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ul)}}class fh extends ko{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Tf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Oo extends Qc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ef extends dh{constructor(){super(new Oo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nl extends ko{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new Ef}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class wf extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}function kl(i,e,t,n){const s=Af(n);switch(t){case kc:return i*e;case Bc:return i*e;case Gc:return i*e*2;case Hc:return i*e/s.components*s.byteLength;case Co:return i*e/s.components*s.byteLength;case Vc:return i*e*2/s.components*s.byteLength;case Ro:return i*e*2/s.components*s.byteLength;case Oc:return i*e*3/s.components*s.byteLength;case Vt:return i*e*4/s.components*s.byteLength;case Po:return i*e*4/s.components*s.byteLength;case fr:case pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ba:case Ha:return Math.max(i,16)*Math.max(e,8)/4;case Oa:case Ga:return Math.max(i,8)*Math.max(e,8)/2;case Va:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case eo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case to:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case no:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case io:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case so:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ro:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vr:case ao:case oo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Wc:case lo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case co:case ho:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Af(i){switch(i){case jt:case zc:return{byteLength:1,components:1};case Ts:case Uc:case Ps:return{byteLength:2,components:1};case wo:case Ao:return{byteLength:2,components:4};case gi:case Eo:case kn:return{byteLength:4,components:1};case Nc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:To}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=To);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ph(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Cf(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Rf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pf=`#ifdef USE_ALPHAHASH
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
#endif`,Lf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Df=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,If=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zf=`#ifdef USE_AOMAP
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
#endif`,Uf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nf=`#ifdef USE_BATCHING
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
#endif`,kf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Of=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hf=`#ifdef USE_IRIDESCENCE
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
#endif`,Vf=`#ifdef USE_BUMPMAP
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
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jf=`#define PI 3.141592653589793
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
} // validated`,Qf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ep=`vec3 transformedNormal = objectNormal;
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
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,op=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gp=`#ifdef USE_GRADIENTMAP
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
}`,vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mp=`uniform bool receiveShadow;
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
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wp=`PhysicalMaterial material;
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
#endif`,Ap=`struct PhysicalMaterial {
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
}`,Cp=`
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
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ip=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kp=`#if defined( USE_POINTS_UV )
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
#endif`,Op=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jp=`#ifdef USE_NORMALMAP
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
#endif`,jp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f0=`float getShadowMask() {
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
}`,p0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,x0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const C0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R0=`uniform sampler2D t2D;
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`#include <common>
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
}`,z0=`#if DEPTH_PACKING == 3200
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
}`,U0=`#define DISTANCE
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
}`,N0=`#define DISTANCE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`uniform float scale;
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
}`,G0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,V0=`uniform vec3 diffuse;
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
}`,W0=`#define LAMBERT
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
}`,X0=`#define LAMBERT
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
}`,Y0=`#define MATCAP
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
}`,q0=`#define MATCAP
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
}`,Z0=`#define NORMAL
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
}`,$0=`#define NORMAL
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
}`,K0=`#define PHONG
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
}`,J0=`#define PHONG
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
}`,j0=`#define STANDARD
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
}`,Q0=`#define STANDARD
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
}`,em=`#define TOON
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
}`,tm=`#define TOON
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
}`,nm=`uniform float size;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,rm=`uniform vec3 color;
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
}`,am=`uniform float rotation;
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
}`,om=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Rf,alphahash_pars_fragment:Pf,alphamap_fragment:Lf,alphamap_pars_fragment:Df,alphatest_fragment:If,alphatest_pars_fragment:Ff,aomap_fragment:zf,aomap_pars_fragment:Uf,batching_pars_vertex:Nf,batching_vertex:kf,begin_vertex:Of,beginnormal_vertex:Bf,bsdfs:Gf,iridescence_fragment:Hf,bumpmap_pars_fragment:Vf,clipping_planes_fragment:Wf,clipping_planes_pars_fragment:Xf,clipping_planes_pars_vertex:Yf,clipping_planes_vertex:qf,color_fragment:Zf,color_pars_fragment:$f,color_pars_vertex:Kf,color_vertex:Jf,common:jf,cube_uv_reflection_fragment:Qf,defaultnormal_vertex:ep,displacementmap_pars_vertex:tp,displacementmap_vertex:np,emissivemap_fragment:ip,emissivemap_pars_fragment:sp,colorspace_fragment:rp,colorspace_pars_fragment:ap,envmap_fragment:op,envmap_common_pars_fragment:lp,envmap_pars_fragment:cp,envmap_pars_vertex:hp,envmap_physical_pars_fragment:yp,envmap_vertex:up,fog_vertex:dp,fog_pars_vertex:fp,fog_fragment:pp,fog_pars_fragment:mp,gradientmap_pars_fragment:gp,lightmap_pars_fragment:vp,lights_lambert_fragment:xp,lights_lambert_pars_fragment:_p,lights_pars_begin:Mp,lights_toon_fragment:Sp,lights_toon_pars_fragment:bp,lights_phong_fragment:Tp,lights_phong_pars_fragment:Ep,lights_physical_fragment:wp,lights_physical_pars_fragment:Ap,lights_fragment_begin:Cp,lights_fragment_maps:Rp,lights_fragment_end:Pp,logdepthbuf_fragment:Lp,logdepthbuf_pars_fragment:Dp,logdepthbuf_pars_vertex:Ip,logdepthbuf_vertex:Fp,map_fragment:zp,map_pars_fragment:Up,map_particle_fragment:Np,map_particle_pars_fragment:kp,metalnessmap_fragment:Op,metalnessmap_pars_fragment:Bp,morphinstance_vertex:Gp,morphcolor_vertex:Hp,morphnormal_vertex:Vp,morphtarget_pars_vertex:Wp,morphtarget_vertex:Xp,normal_fragment_begin:Yp,normal_fragment_maps:qp,normal_pars_fragment:Zp,normal_pars_vertex:$p,normal_vertex:Kp,normalmap_pars_fragment:Jp,clearcoat_normal_fragment_begin:jp,clearcoat_normal_fragment_maps:Qp,clearcoat_pars_fragment:e0,iridescence_pars_fragment:t0,opaque_fragment:n0,packing:i0,premultiplied_alpha_fragment:s0,project_vertex:r0,dithering_fragment:a0,dithering_pars_fragment:o0,roughnessmap_fragment:l0,roughnessmap_pars_fragment:c0,shadowmap_pars_fragment:h0,shadowmap_pars_vertex:u0,shadowmap_vertex:d0,shadowmask_pars_fragment:f0,skinbase_vertex:p0,skinning_pars_vertex:m0,skinning_vertex:g0,skinnormal_vertex:v0,specularmap_fragment:x0,specularmap_pars_fragment:_0,tonemapping_fragment:M0,tonemapping_pars_fragment:y0,transmission_fragment:S0,transmission_pars_fragment:b0,uv_pars_fragment:T0,uv_pars_vertex:E0,uv_vertex:w0,worldpos_vertex:A0,background_vert:C0,background_frag:R0,backgroundCube_vert:P0,backgroundCube_frag:L0,cube_vert:D0,cube_frag:I0,depth_vert:F0,depth_frag:z0,distanceRGBA_vert:U0,distanceRGBA_frag:N0,equirect_vert:k0,equirect_frag:O0,linedashed_vert:B0,linedashed_frag:G0,meshbasic_vert:H0,meshbasic_frag:V0,meshlambert_vert:W0,meshlambert_frag:X0,meshmatcap_vert:Y0,meshmatcap_frag:q0,meshnormal_vert:Z0,meshnormal_frag:$0,meshphong_vert:K0,meshphong_frag:J0,meshphysical_vert:j0,meshphysical_frag:Q0,meshtoon_vert:em,meshtoon_frag:tm,points_vert:nm,points_frag:im,shadow_vert:sm,shadow_frag:rm,sprite_vert:am,sprite_frag:om},me={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},xn={basic:{uniforms:Gt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Gt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Re(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Gt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Gt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Gt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Re(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Gt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Gt([me.points,me.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Gt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Gt([me.common,me.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Gt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Gt([me.sprite,me.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Gt([me.common,me.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Gt([me.lights,me.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};xn.physical={uniforms:Gt([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const or={r:0,b:0,g:0},oi=new bn,lm=new ut;function cm(i,e,t,n,s,r,a){const o=new Re(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function v(y){let _=!1;const C=g(y);C===null?p(o,l):C&&C.isColor&&(p(C,1),_=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){const C=g(_);C&&(C.isCubeTexture||C.mapping===Rr)?(h===void 0&&(h=new Be(new Hn(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:es(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),oi.copy(_.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(lm.makeRotationFromEuler(oi)),h.material.toneMapped=je.getTransfer(C.colorSpace)!==at,(u!==C||d!==C.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Be(new Bn(2,2),new gn({name:"BackgroundMaterial",uniforms:es(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=je.getTransfer(C.colorSpace)!==at,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=C,d=C.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(or,jc(i)),n.buffers.color.setClear(or.r,or.g,or.b,_,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:v,addToRenderList:m,dispose:S}}function hm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(M,w,I,D,z){let B=!1;const N=u(D,I,w);r!==N&&(r=N,c(r.object)),B=f(M,D,I,z),B&&g(M,D,I,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,_(M,w,I,D),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,w,I){const D=I.wireframe===!0;let z=n[M.id];z===void 0&&(z={},n[M.id]=z);let B=z[w.id];B===void 0&&(B={},z[w.id]=B);let N=B[D];return N===void 0&&(N=d(l()),B[D]=N),N}function d(M){const w=[],I=[],D=[];for(let z=0;z<t;z++)w[z]=0,I[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:I,attributeDivisors:D,object:M,attributes:{},index:null}}function f(M,w,I,D){const z=r.attributes,B=w.attributes;let N=0;const W=I.getAttributes();for(const k in W)if(W[k].location>=0){const J=z[k];let re=B[k];if(re===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(re=M.instanceColor)),J===void 0||J.attribute!==re||re&&J.data!==re.data)return!0;N++}return r.attributesNum!==N||r.index!==D}function g(M,w,I,D){const z={},B=w.attributes;let N=0;const W=I.getAttributes();for(const k in W)if(W[k].location>=0){let J=B[k];J===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(J=M.instanceColor));const re={};re.attribute=J,J&&J.data&&(re.data=J.data),z[k]=re,N++}r.attributes=z,r.attributesNum=N,r.index=D}function v(){const M=r.newAttributes;for(let w=0,I=M.length;w<I;w++)M[w]=0}function m(M){p(M,0)}function p(M,w){const I=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;I[M]=1,D[M]===0&&(i.enableVertexAttribArray(M),D[M]=1),z[M]!==w&&(i.vertexAttribDivisor(M,w),z[M]=w)}function S(){const M=r.newAttributes,w=r.enabledAttributes;for(let I=0,D=w.length;I<D;I++)w[I]!==M[I]&&(i.disableVertexAttribArray(I),w[I]=0)}function y(M,w,I,D,z,B,N){N===!0?i.vertexAttribIPointer(M,w,I,z,B):i.vertexAttribPointer(M,w,I,D,z,B)}function _(M,w,I,D){v();const z=D.attributes,B=I.getAttributes(),N=w.defaultAttributeValues;for(const W in B){const k=B[W];if(k.location>=0){let K=z[W];if(K===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),K!==void 0){const J=K.normalized,re=K.itemSize,ue=e.get(K);if(ue===void 0)continue;const Ee=ue.buffer,q=ue.type,ae=ue.bytesPerElement,fe=q===i.INT||q===i.UNSIGNED_INT||K.gpuType===Eo;if(K.isInterleavedBufferAttribute){const te=K.data,he=te.stride,De=K.offset;if(te.isInstancedInterleavedBuffer){for(let Pe=0;Pe<k.locationSize;Pe++)p(k.location+Pe,te.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Pe=0;Pe<k.locationSize;Pe++)m(k.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let Pe=0;Pe<k.locationSize;Pe++)y(k.location+Pe,re/k.locationSize,q,J,he*ae,(De+re/k.locationSize*Pe)*ae,fe)}else{if(K.isInstancedBufferAttribute){for(let te=0;te<k.locationSize;te++)p(k.location+te,K.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let te=0;te<k.locationSize;te++)m(k.location+te);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let te=0;te<k.locationSize;te++)y(k.location+te,re/k.locationSize,q,J,re*ae,re/k.locationSize*te*ae,fe)}}else if(N!==void 0){const J=N[W];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(k.location,J);break;case 3:i.vertexAttrib3fv(k.location,J);break;case 4:i.vertexAttrib4fv(k.location,J);break;default:i.vertexAttrib1fv(k.location,J)}}}}S()}function C(){L();for(const M in n){const w=n[M];for(const I in w){const D=w[I];for(const z in D)h(D[z].object),delete D[z];delete w[I]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const w=n[M.id];for(const I in w){const D=w[I];for(const z in D)h(D[z].object),delete D[z];delete w[I]}delete n[M.id]}function R(M){for(const w in n){const I=n[w];if(I[M.id]===void 0)continue;const D=I[M.id];for(const z in D)h(D[z].object),delete D[z];delete I[M.id]}}function L(){x(),a=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:x,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function um(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function dm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Vt&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const L=R===Ps&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==jt&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==kn&&!L)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:C,maxSamples:A}}function fm(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new ui,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const S=r?0:n,y=S*4;let _=p.clippingState||null;l.value=_,_=h(g,d,y,f);for(let C=0;C!==y;++C)_[C]=t[C];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=f;y!==v;++y,_+=4)a.copy(u[y]).applyMatrix4(S,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function pm(i){let e=new WeakMap;function t(a,o){return o===Ua?a.mapping=$i:o===Na&&(a.mapping=Ki),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ua||o===Na)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Ud(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Vi=4,Ol=[.125,.215,.35,.446,.526,.582],pi=20,ua=new Oo,Bl=new Re;let da=null,fa=0,pa=0,ma=!1;const di=(1+Math.sqrt(5))/2,Ni=1/di,Gl=[new F(-di,Ni,0),new F(di,Ni,0),new F(-Ni,0,di),new F(Ni,0,di),new F(0,di,-Ni),new F(0,di,Ni),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],mm=new F;class vo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=mm}=r;da=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(da,fa,pa),this._renderer.xr.enabled=ma,e.scissorTest=!1,lr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$i||e.mapping===Ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),da=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:Ps,format:Vt,colorSpace:Qi,depthBuffer:!1},s=Hl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gm(r)),this._blurMaterial=vm(r,e,t)}return s}_compileMaterial(e){const t=new Be(this._lodPlanes[0],e);this._renderer.compile(t,ua)}_sceneToCubeUV(e,t,n,s,r){const l=new Kt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Bl),u.toneMapping=yn,u.autoClear=!1;const g=new Jn({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),v=new Be(new Hn,g);let m=!1;const p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(Bl),m=!0);for(let S=0;S<6;S++){const y=S%3;y===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):y===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));const _=this._cubeSize;lr(s,y*_,S>2?_:0,_,_),u.setRenderTarget(s),m&&u.render(v,l),u.render(e,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===$i||e.mapping===Ki;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Be(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;lr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ua)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Gl[(s-r-1)%Gl.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Be(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*pi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):pi;m>pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pi}`);const p=[];let S=0;for(let R=0;R<pi;++R){const L=R/v,x=Math.exp(-L*L/2);p.push(x),R===0?S+=x:R<m&&(S+=2*x)}for(let R=0;R<p.length;R++)p[R]=p[R]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const _=this._sizeLods[s],C=3*_*(s>y-Vi?s-y+Vi:0),A=4*(this._cubeSize-_);lr(t,C,A,3*_,2*_),l.setRenderTarget(t),l.render(u,ua)}}function gm(i){const e=[],t=[],n=[];let s=i;const r=i-Vi+1+Ol.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Vi?l=Ol[a-i+Vi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,S=new Float32Array(v*g*f),y=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let A=0;A<f;A++){const R=A%3*2/3-1,L=A>2?0:-1,x=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];S.set(x,v*g*A),y.set(d,m*g*A);const M=[A,A,A,A,A,A];_.set(M,p*g*A)}const C=new Xt;C.setAttribute("position",new Wt(S,v)),C.setAttribute("uv",new Wt(y,m)),C.setAttribute("faceIndex",new Wt(_,p)),e.push(C),s>Vi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Hl(i,e,t){const n=new ei(i,e,t);return n.texture.mapping=Rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function vm(i,e,t){const n=new Float32Array(pi),s=new F(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:pi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bo(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Vl(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bo(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Wl(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Bo(){return`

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
	`}function xm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ua||l===Na,h=l===$i||l===Ki;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new vo(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new vo(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function _m(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&hi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Mm(i,e,t,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const S=f.array;v=f.version;for(let y=0,_=S.length;y<_;y+=3){const C=S[y+0],A=S[y+1],R=S[y+2];d.push(C,A,A,R,R,C)}}else if(g!==void 0){const S=g.array;v=g.version;for(let y=0,_=S.length/3-1;y<_;y+=3){const C=y+0,A=y+1,R=y+2;d.push(C,A,A,R,R,C)}}else return;const m=new(Yc(d)?Jc:Kc)(d,1);m.version=v;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function ym(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*v[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Sm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function bm(i,e,t){const n=new WeakMap,s=new et;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let M=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let C=o.attributes.position.count*_,A=1;C>e.maxTextureSize&&(A=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const R=new Float32Array(C*A*4*u),L=new qc(R,C,A,u);L.type=kn,L.needsUpdate=!0;const x=_*4;for(let w=0;w<u;w++){const I=p[w],D=S[w],z=y[w],B=C*A*4*w;for(let N=0;N<I.count;N++){const W=N*x;g===!0&&(s.fromBufferAttribute(I,N),R[B+W+0]=s.x,R[B+W+1]=s.y,R[B+W+2]=s.z,R[B+W+3]=0),v===!0&&(s.fromBufferAttribute(D,N),R[B+W+4]=s.x,R[B+W+5]=s.y,R[B+W+6]=s.z,R[B+W+7]=0),m===!0&&(s.fromBufferAttribute(z,N),R[B+W+8]=s.x,R[B+W+9]=s.y,R[B+W+10]=s.z,R[B+W+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:L,size:new ee(C,A)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Tm(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const mh=new kt,Xl=new ih(1,1),gh=new qc,vh=new xd,xh=new eh,Yl=[],ql=[],Zl=new Float32Array(16),$l=new Float32Array(9),Kl=new Float32Array(4);function is(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Yl[s];if(r===void 0&&(r=new Float32Array(s),Yl[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Et(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Lr(i,e){let t=ql[e];t===void 0&&(t=new Int32Array(e),ql[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Em(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),wt(t,e)}}function Am(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),wt(t,e)}}function Cm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(this.addr,e),wt(t,e)}}function Rm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;Kl.set(n),i.uniformMatrix2fv(this.addr,!1,Kl),wt(t,n)}}function Pm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;$l.set(n),i.uniformMatrix3fv(this.addr,!1,$l),wt(t,n)}}function Lm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;Zl.set(n),i.uniformMatrix4fv(this.addr,!1,Zl),wt(t,n)}}function Dm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Im(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),wt(t,e)}}function Fm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(this.addr,e),wt(t,e)}}function zm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),wt(t,e)}}function Um(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Nm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),wt(t,e)}}function km(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),wt(t,e)}}function Om(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4uiv(this.addr,e),wt(t,e)}}function Bm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Xl.compareFunction=Xc,r=Xl):r=mh,t.setTexture2D(e||r,s)}function Gm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vh,s)}function Hm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||xh,s)}function Vm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gh,s)}function Wm(i){switch(i){case 5126:return Em;case 35664:return wm;case 35665:return Am;case 35666:return Cm;case 35674:return Rm;case 35675:return Pm;case 35676:return Lm;case 5124:case 35670:return Dm;case 35667:case 35671:return Im;case 35668:case 35672:return Fm;case 35669:case 35673:return zm;case 5125:return Um;case 36294:return Nm;case 36295:return km;case 36296:return Om;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return Gm;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Vm}}function Xm(i,e){i.uniform1fv(this.addr,e)}function Ym(i,e){const t=is(e,this.size,2);i.uniform2fv(this.addr,t)}function qm(i,e){const t=is(e,this.size,3);i.uniform3fv(this.addr,t)}function Zm(i,e){const t=is(e,this.size,4);i.uniform4fv(this.addr,t)}function $m(i,e){const t=is(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Km(i,e){const t=is(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jm(i,e){const t=is(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jm(i,e){i.uniform1iv(this.addr,e)}function Qm(i,e){i.uniform2iv(this.addr,e)}function eg(i,e){i.uniform3iv(this.addr,e)}function tg(i,e){i.uniform4iv(this.addr,e)}function ng(i,e){i.uniform1uiv(this.addr,e)}function ig(i,e){i.uniform2uiv(this.addr,e)}function sg(i,e){i.uniform3uiv(this.addr,e)}function rg(i,e){i.uniform4uiv(this.addr,e)}function ag(i,e,t){const n=this.cache,s=e.length,r=Lr(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||mh,r[a])}function og(i,e,t){const n=this.cache,s=e.length,r=Lr(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||vh,r[a])}function lg(i,e,t){const n=this.cache,s=e.length,r=Lr(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||xh,r[a])}function cg(i,e,t){const n=this.cache,s=e.length,r=Lr(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||gh,r[a])}function hg(i){switch(i){case 5126:return Xm;case 35664:return Ym;case 35665:return qm;case 35666:return Zm;case 35674:return $m;case 35675:return Km;case 35676:return Jm;case 5124:case 35670:return jm;case 35667:case 35671:return Qm;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}class ug{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wm(t.type)}}class dg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hg(t.type)}}class fg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const ga=/(\w+)(\])?(\[|\.)?/g;function Jl(i,e){i.seq.push(e),i.map[e.id]=e}function pg(i,e,t){const n=i.name,s=n.length;for(ga.lastIndex=0;;){const r=ga.exec(n),a=ga.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Jl(t,c===void 0?new ug(o,i,e):new dg(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new fg(o),Jl(t,u)),t=u}}}class xr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);pg(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function jl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const mg=37297;let gg=0;function vg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Ql=new He;function xg(i){je._getMatrix(Ql,je.workingColorSpace,i);const e=`mat3( ${Ql.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case yr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ec(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+vg(i.getShaderSource(e),a)}else return s}function _g(i,e){const t=xg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Mg(i,e){let t;switch(e){case Pu:t="Linear";break;case Lu:t="Reinhard";break;case Du:t="Cineon";break;case za:t="ACESFilmic";break;case Fu:t="AgX";break;case zu:t="Neutral";break;case Iu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const cr=new F;function yg(){je.getLuminanceCoefficients(cr);const i=cr.x.toFixed(4),e=cr.y.toFixed(4),t=cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ms).join(`
`)}function bg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ms(i){return i!==""}function tc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Eg=/^[ \t]*#include +<([\w\d./]+)>/gm;function xo(i){return i.replace(Eg,Ag)}const wg=new Map;function Ag(i,e){let t=We[e];if(t===void 0){const n=wg.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xo(t)}const Cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ic(i){return i.replace(Cg,Rg)}function Rg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Pg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Lc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Dc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Dn&&(e="SHADOWMAP_TYPE_VSM"),e}function Lg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $i:case Ki:e="ENVMAP_TYPE_CUBE";break;case Rr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ki:e="ENVMAP_MODE_REFRACTION";break}return e}function Ig(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ic:e="ENVMAP_BLENDING_MULTIPLY";break;case Cu:e="ENVMAP_BLENDING_MIX";break;case Ru:e="ENVMAP_BLENDING_ADD";break}return e}function Fg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function zg(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Pg(t),c=Lg(t),h=Dg(t),u=Ig(t),d=Fg(t),f=Sg(t),g=bg(r),v=s.createProgram();let m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ms).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ms).join(`
`),p.length>0&&(p+=`
`)):(m=[sc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ms).join(`
`),p=[sc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yn?"#define TONE_MAPPING":"",t.toneMapping!==yn?We.tonemapping_pars_fragment:"",t.toneMapping!==yn?Mg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,_g("linearToOutputTexel",t.outputColorSpace),yg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ms).join(`
`)),a=xo(a),a=tc(a,t),a=nc(a,t),o=xo(o),o=tc(o,t),o=nc(o,t),a=ic(a),o=ic(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=S+m+a,_=S+p+o,C=jl(s,s.VERTEX_SHADER,y),A=jl(s,s.FRAGMENT_SHADER,_);s.attachShader(v,C),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(w){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(v).trim(),D=s.getShaderInfoLog(C).trim(),z=s.getShaderInfoLog(A).trim();let B=!0,N=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,C,A);else{const W=ec(s,C,"vertex"),k=ec(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+W+`
`+k)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(D===""||z==="")&&(N=!1);N&&(w.diagnostics={runnable:B,programLog:I,vertexShader:{log:D,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(C),s.deleteShader(A),L=new xr(s,v),x=Tg(s,v)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let x;this.getAttributes=function(){return x===void 0&&R(this),x};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,mg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=A,this}let Ug=0;class Ng{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new kg(e),t.set(e,n)),n}}class kg{constructor(e){this.id=Ug++,this.code=e,this.usedTimes=0}}function Og(i,e,t,n,s,r,a){const o=new Zc,l=new Ng,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,M,w,I,D){const z=I.fog,B=D.geometry,N=x.isMeshStandardMaterial?I.environment:null,W=(x.isMeshStandardMaterial?t:e).get(x.envMap||N),k=W&&W.mapping===Rr?W.image.height:null,K=g[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));const J=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,re=J!==void 0?J.length:0;let ue=0;B.morphAttributes.position!==void 0&&(ue=1),B.morphAttributes.normal!==void 0&&(ue=2),B.morphAttributes.color!==void 0&&(ue=3);let Ee,q,ae,fe;if(K){const st=xn[K];Ee=st.vertexShader,q=st.fragmentShader}else Ee=x.vertexShader,q=x.fragmentShader,l.update(x),ae=l.getVertexShaderID(x),fe=l.getFragmentShaderID(x);const te=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),De=D.isInstancedMesh===!0,Pe=D.isBatchedMesh===!0,qe=!!x.map,X=!!x.matcap,G=!!W,P=!!x.aoMap,be=!!x.lightMap,se=!!x.bumpMap,de=!!x.normalMap,oe=!!x.displacementMap,Ie=!!x.emissiveMap,pe=!!x.metalnessMap,E=!!x.roughnessMap,b=x.anisotropy>0,V=x.clearcoat>0,j=x.dispersion>0,ne=x.iridescence>0,Q=x.sheen>0,Le=x.transmission>0,ge=b&&!!x.anisotropyMap,Se=V&&!!x.clearcoatMap,Ze=V&&!!x.clearcoatNormalMap,ce=V&&!!x.clearcoatRoughnessMap,we=ne&&!!x.iridescenceMap,Ue=ne&&!!x.iridescenceThicknessMap,Ne=Q&&!!x.sheenColorMap,Ae=Q&&!!x.sheenRoughnessMap,$e=!!x.specularMap,Ve=!!x.specularColorMap,lt=!!x.specularIntensityMap,U=Le&&!!x.transmissionMap,ve=Le&&!!x.thicknessMap,$=!!x.gradientMap,ie=!!x.alphaMap,ye=x.alphaTest>0,_e=!!x.alphaHash,Ge=!!x.extensions;let xt=yn;x.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(xt=i.toneMapping);const zt={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Ee,fragmentShader:q,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:fe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:Pe,batchingColor:Pe&&D._colorsTexture!==null,instancing:De,instancingColor:De&&D.instanceColor!==null,instancingMorph:De&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Qi,alphaToCoverage:!!x.alphaToCoverage,map:qe,matcap:X,envMap:G,envMapMode:G&&W.mapping,envMapCubeUVHeight:k,aoMap:P,lightMap:be,bumpMap:se,normalMap:de,displacementMap:d&&oe,emissiveMap:Ie,normalMapObjectSpace:de&&x.normalMapType===Ou,normalMapTangentSpace:de&&x.normalMapType===Lo,metalnessMap:pe,roughnessMap:E,anisotropy:b,anisotropyMap:ge,clearcoat:V,clearcoatMap:Se,clearcoatNormalMap:Ze,clearcoatRoughnessMap:ce,dispersion:j,iridescence:ne,iridescenceMap:we,iridescenceThicknessMap:Ue,sheen:Q,sheenColorMap:Ne,sheenRoughnessMap:Ae,specularMap:$e,specularColorMap:Ve,specularIntensityMap:lt,transmission:Le,transmissionMap:U,thicknessMap:ve,gradientMap:$,opaque:x.transparent===!1&&x.blending===Wi&&x.alphaToCoverage===!1,alphaMap:ie,alphaTest:ye,alphaHash:_e,combine:x.combine,mapUv:qe&&v(x.map.channel),aoMapUv:P&&v(x.aoMap.channel),lightMapUv:be&&v(x.lightMap.channel),bumpMapUv:se&&v(x.bumpMap.channel),normalMapUv:de&&v(x.normalMap.channel),displacementMapUv:oe&&v(x.displacementMap.channel),emissiveMapUv:Ie&&v(x.emissiveMap.channel),metalnessMapUv:pe&&v(x.metalnessMap.channel),roughnessMapUv:E&&v(x.roughnessMap.channel),anisotropyMapUv:ge&&v(x.anisotropyMap.channel),clearcoatMapUv:Se&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:Ze&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&v(x.sheenRoughnessMap.channel),specularMapUv:$e&&v(x.specularMap.channel),specularColorMapUv:Ve&&v(x.specularColorMap.channel),specularIntensityMapUv:lt&&v(x.specularIntensityMap.channel),transmissionMapUv:U&&v(x.transmissionMap.channel),thicknessMapUv:ve&&v(x.thicknessMap.channel),alphaMapUv:ie&&v(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(de||b),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(qe||ie),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:he,skinning:D.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ue,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:qe&&x.map.isVideoTexture===!0&&je.getTransfer(x.map.colorSpace)===at,decodeVideoTextureEmissive:Ie&&x.emissiveMap.isVideoTexture===!0&&je.getTransfer(x.emissiveMap.colorSpace)===at,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_n,flipSided:x.side===Ft,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ge&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&x.extensions.multiDraw===!0||Pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return zt.vertexUv1s=c.has(1),zt.vertexUv2s=c.has(2),zt.vertexUv3s=c.has(3),c.clear(),zt}function p(x){const M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(const w in x.defines)M.push(w),M.push(x.defines[w]);return x.isRawShaderMaterial===!1&&(S(M,x),y(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function S(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapCubeUVHeight),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.morphAttributeCount),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function y(x,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),x.push(o.mask)}function _(x){const M=g[x.type];let w;if(M){const I=xn[M];w=Dd.clone(I.uniforms)}else w=x.uniforms;return w}function C(x,M){let w;for(let I=0,D=h.length;I<D;I++){const z=h[I];if(z.cacheKey===M){w=z,++w.usedTimes;break}}return w===void 0&&(w=new zg(i,M,x,r),h.push(w)),w}function A(x){if(--x.usedTimes===0){const M=h.indexOf(x);h[M]=h[h.length-1],h.pop(),x.destroy()}}function R(x){l.remove(x)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:C,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:L}}function Bg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Gg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function rc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ac(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,g,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Gg),n.length>1&&n.sort(d||rc),s.length>1&&s.sort(d||rc)}function h(){for(let u=e,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Hg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new ac,i.set(n,[a])):s>=r.length?(a=new ac,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Vg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Re};break;case"SpotLight":t={position:new F,direction:new F,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Wg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Xg=0;function Yg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qg(i){const e=new Vg,t=Wg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const s=new F,r=new ut,a=new ut;function o(c){let h=0,u=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,S=0,y=0,_=0,C=0,A=0,R=0;c.sort(Yg);for(let x=0,M=c.length;x<M;x++){const w=c[x],I=w.color,D=w.intensity,z=w.distance,B=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=I.r*D,u+=I.g*D,d+=I.b*D;else if(w.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(w.sh.coefficients[N],D);R++}else if(w.isDirectionalLight){const N=e.get(w);if(N.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const W=w.shadow,k=t.get(w);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=w.shadow.matrix,S++}n.directional[f]=N,f++}else if(w.isSpotLight){const N=e.get(w);N.position.setFromMatrixPosition(w.matrixWorld),N.color.copy(I).multiplyScalar(D),N.distance=z,N.coneCos=Math.cos(w.angle),N.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),N.decay=w.decay,n.spot[v]=N;const W=w.shadow;if(w.map&&(n.spotLightMap[C]=w.map,C++,W.updateMatrices(w),w.castShadow&&A++),n.spotLightMatrix[v]=W.matrix,w.castShadow){const k=t.get(w);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=B,_++}v++}else if(w.isRectAreaLight){const N=e.get(w);N.color.copy(I).multiplyScalar(D),N.halfWidth.set(w.width*.5,0,0),N.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=N,m++}else if(w.isPointLight){const N=e.get(w);if(N.color.copy(w.color).multiplyScalar(w.intensity),N.distance=w.distance,N.decay=w.decay,w.castShadow){const W=w.shadow,k=t.get(w);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,k.shadowCameraNear=W.camera.near,k.shadowCameraFar=W.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=w.shadow.matrix,y++}n.point[g]=N,g++}else if(w.isHemisphereLight){const N=e.get(w);N.skyColor.copy(w.color).multiplyScalar(D),N.groundColor.copy(w.groundColor).multiplyScalar(D),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==S||L.numPointShadows!==y||L.numSpotShadows!==_||L.numSpotMaps!==C||L.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,L.directionalLength=f,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=S,L.numPointShadows=y,L.numSpotShadows=_,L.numSpotMaps=C,L.numLightProbes=R,n.version=Xg++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const y=c[p];if(y.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function oc(i){const e=new qg(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Zg(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new oc(i),e.set(s,[o])):r>=a.length?(o=new oc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const $g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kg=`uniform sampler2D shadow_pass;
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
}`;function Jg(i,e,t){let n=new zo;const s=new ee,r=new ee,a=new et,o=new yf({depthPacking:ku}),l=new Sf,c={},h=t.maxTextureSize,u={[Vn]:Ft,[Ft]:Vn,[_n]:_n},d=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:$g,fragmentShader:Kg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Xt;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Be(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lc;let p=this.type;this.render=function(A,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const x=i.getRenderTarget(),M=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Qn),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const D=p!==Dn&&this.type===Dn,z=p===Dn&&this.type!==Dn;for(let B=0,N=A.length;B<N;B++){const W=A[B],k=W.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const K=k.getFrameExtents();if(s.multiply(K),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,k.mapSize.y=r.y)),k.map===null||D===!0||z===!0){const re=this.type!==Dn?{minFilter:tt,magFilter:tt}:{};k.map!==null&&k.map.dispose(),k.map=new ei(s.x,s.y,re),k.map.texture.name=W.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const J=k.getViewportCount();for(let re=0;re<J;re++){const ue=k.getViewport(re);a.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),I.viewport(a),k.updateMatrices(W,re),n=k.getFrustum(),_(R,L,k.camera,W,this.type)}k.isPointLightShadow!==!0&&this.type===Dn&&S(k,L),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(x,M,w)};function S(A,R){const L=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ei(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,L,d,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,L,f,v,null)}function y(A,R,L,x){let M=null;const w=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)M=w;else if(M=L.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const I=M.uuid,D=R.uuid;let z=c[I];z===void 0&&(z={},c[I]=z);let B=z[D];B===void 0&&(B=M.clone(),z[D]=B,R.addEventListener("dispose",C)),M=B}if(M.visible=R.visible,M.wireframe=R.wireframe,x===Dn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const I=i.properties.get(M);I.light=L}return M}function _(A,R,L,x,M){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Dn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const D=e.update(A),z=A.material;if(Array.isArray(z)){const B=D.groups;for(let N=0,W=B.length;N<W;N++){const k=B[N],K=z[k.materialIndex];if(K&&K.visible){const J=y(A,K,x,M);A.onBeforeShadow(i,A,R,L,D,J,k),i.renderBufferDirect(L,null,D,J,A,k),A.onAfterShadow(i,A,R,L,D,J,k)}}}else if(z.visible){const B=y(A,z,x,M);A.onBeforeShadow(i,A,R,L,D,B,null),i.renderBufferDirect(L,null,D,B,A,null),A.onAfterShadow(i,A,R,L,D,B,null)}}const I=A.children;for(let D=0,z=I.length;D<z;D++)_(I[D],R,L,x,M)}function C(A){A.target.removeEventListener("dispose",C);for(const L in c){const x=c[L],M=A.target.uuid;M in x&&(x[M].dispose(),delete x[M])}}}const jg={[Ca]:Ra,[Pa]:Ia,[La]:Fa,[Zi]:Da,[Ra]:Ca,[Ia]:Pa,[Fa]:La,[Da]:Zi};function Qg(i,e){function t(){let U=!1;const ve=new et;let $=null;const ie=new et(0,0,0,0);return{setMask:function(ye){$!==ye&&!U&&(i.colorMask(ye,ye,ye,ye),$=ye)},setLocked:function(ye){U=ye},setClear:function(ye,_e,Ge,xt,zt){zt===!0&&(ye*=xt,_e*=xt,Ge*=xt),ve.set(ye,_e,Ge,xt),ie.equals(ve)===!1&&(i.clearColor(ye,_e,Ge,xt),ie.copy(ve))},reset:function(){U=!1,$=null,ie.set(-1,0,0,0)}}}function n(){let U=!1,ve=!1,$=null,ie=null,ye=null;return{setReversed:function(_e){if(ve!==_e){const Ge=e.get("EXT_clip_control");ve?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);const xt=ye;ye=null,this.setClear(xt)}ve=_e},getReversed:function(){return ve},setTest:function(_e){_e?te(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(_e){$!==_e&&!U&&(i.depthMask(_e),$=_e)},setFunc:function(_e){if(ve&&(_e=jg[_e]),ie!==_e){switch(_e){case Ca:i.depthFunc(i.NEVER);break;case Ra:i.depthFunc(i.ALWAYS);break;case Pa:i.depthFunc(i.LESS);break;case Zi:i.depthFunc(i.LEQUAL);break;case La:i.depthFunc(i.EQUAL);break;case Da:i.depthFunc(i.GEQUAL);break;case Ia:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=_e}},setLocked:function(_e){U=_e},setClear:function(_e){ye!==_e&&(ve&&(_e=1-_e),i.clearDepth(_e),ye=_e)},reset:function(){U=!1,$=null,ie=null,ye=null,ve=!1}}}function s(){let U=!1,ve=null,$=null,ie=null,ye=null,_e=null,Ge=null,xt=null,zt=null;return{setTest:function(st){U||(st?te(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(st){ve!==st&&!U&&(i.stencilMask(st),ve=st)},setFunc:function(st,on,En){($!==st||ie!==on||ye!==En)&&(i.stencilFunc(st,on,En),$=st,ie=on,ye=En)},setOp:function(st,on,En){(_e!==st||Ge!==on||xt!==En)&&(i.stencilOp(st,on,En),_e=st,Ge=on,xt=En)},setLocked:function(st){U=st},setClear:function(st){zt!==st&&(i.clearStencil(st),zt=st)},reset:function(){U=!1,ve=null,$=null,ie=null,ye=null,_e=null,Ge=null,xt=null,zt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,S=null,y=null,_=null,C=null,A=null,R=new Re(0,0,0),L=0,x=!1,M=null,w=null,I=null,D=null,z=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,W=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),N=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),N=W>=2);let K=null,J={};const re=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),Ee=new et().fromArray(re),q=new et().fromArray(ue);function ae(U,ve,$,ie){const ye=new Uint8Array(4),_e=i.createTexture();i.bindTexture(U,_e),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<$;Ge++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(ve+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return _e}const fe={};fe[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(i.DEPTH_TEST),a.setFunc(Zi),se(!1),de(rl),te(i.CULL_FACE),P(Qn);function te(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function he(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function De(U,ve){return u[U]!==ve?(i.bindFramebuffer(U,ve),u[U]=ve,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ve),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function Pe(U,ve){let $=f,ie=!1;if(U){$=d.get(ve),$===void 0&&($=[],d.set(ve,$));const ye=U.textures;if($.length!==ye.length||$[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Ge=ye.length;_e<Ge;_e++)$[_e]=i.COLOR_ATTACHMENT0+_e;$.length=ye.length,ie=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,ie=!0);ie&&i.drawBuffers($)}function qe(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const X={[fi]:i.FUNC_ADD,[uu]:i.FUNC_SUBTRACT,[du]:i.FUNC_REVERSE_SUBTRACT};X[fu]=i.MIN,X[pu]=i.MAX;const G={[mu]:i.ZERO,[gu]:i.ONE,[vu]:i.SRC_COLOR,[wa]:i.SRC_ALPHA,[bu]:i.SRC_ALPHA_SATURATE,[yu]:i.DST_COLOR,[_u]:i.DST_ALPHA,[xu]:i.ONE_MINUS_SRC_COLOR,[Aa]:i.ONE_MINUS_SRC_ALPHA,[Su]:i.ONE_MINUS_DST_COLOR,[Mu]:i.ONE_MINUS_DST_ALPHA,[Tu]:i.CONSTANT_COLOR,[Eu]:i.ONE_MINUS_CONSTANT_COLOR,[wu]:i.CONSTANT_ALPHA,[Au]:i.ONE_MINUS_CONSTANT_ALPHA};function P(U,ve,$,ie,ye,_e,Ge,xt,zt,st){if(U===Qn){v===!0&&(he(i.BLEND),v=!1);return}if(v===!1&&(te(i.BLEND),v=!0),U!==hu){if(U!==m||st!==x){if((p!==fi||_!==fi)&&(i.blendEquation(i.FUNC_ADD),p=fi,_=fi),st)switch(U){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mr:i.blendFunc(i.ONE,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ol:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,y=null,C=null,A=null,R.set(0,0,0),L=0,m=U,x=st}return}ye=ye||ve,_e=_e||$,Ge=Ge||ie,(ve!==p||ye!==_)&&(i.blendEquationSeparate(X[ve],X[ye]),p=ve,_=ye),($!==S||ie!==y||_e!==C||Ge!==A)&&(i.blendFuncSeparate(G[$],G[ie],G[_e],G[Ge]),S=$,y=ie,C=_e,A=Ge),(xt.equals(R)===!1||zt!==L)&&(i.blendColor(xt.r,xt.g,xt.b,zt),R.copy(xt),L=zt),m=U,x=!1}function be(U,ve){U.side===_n?he(i.CULL_FACE):te(i.CULL_FACE);let $=U.side===Ft;ve&&($=!$),se($),U.blending===Wi&&U.transparent===!1?P(Qn):P(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const ie=U.stencilWrite;o.setTest(ie),ie&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ie(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function de(U){U!==lu?(te(i.CULL_FACE),U!==w&&(U===rl?i.cullFace(i.BACK):U===cu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),w=U}function oe(U){U!==I&&(N&&i.lineWidth(U),I=U)}function Ie(U,ve,$){U?(te(i.POLYGON_OFFSET_FILL),(D!==ve||z!==$)&&(i.polygonOffset(ve,$),D=ve,z=$)):he(i.POLYGON_OFFSET_FILL)}function pe(U){U?te(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function E(U){U===void 0&&(U=i.TEXTURE0+B-1),K!==U&&(i.activeTexture(U),K=U)}function b(U,ve,$){$===void 0&&(K===null?$=i.TEXTURE0+B-1:$=K);let ie=J[$];ie===void 0&&(ie={type:void 0,texture:void 0},J[$]=ie),(ie.type!==U||ie.texture!==ve)&&(K!==$&&(i.activeTexture($),K=$),i.bindTexture(U,ve||fe[U]),ie.type=U,ie.texture=ve)}function V(){const U=J[K];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function j(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ze(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ne(U){Ee.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Ee.copy(U))}function Ae(U){q.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),q.copy(U))}function $e(U,ve){let $=c.get(ve);$===void 0&&($=new WeakMap,c.set(ve,$));let ie=$.get(U);ie===void 0&&(ie=i.getUniformBlockIndex(ve,U.name),$.set(U,ie))}function Ve(U,ve){const ie=c.get(ve).get(U);l.get(ve)!==ie&&(i.uniformBlockBinding(ve,ie,U.__bindingPointIndex),l.set(ve,ie))}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,J={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,S=null,y=null,_=null,C=null,A=null,R=new Re(0,0,0),L=0,x=!1,M=null,w=null,I=null,D=null,z=null,Ee.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:he,bindFramebuffer:De,drawBuffers:Pe,useProgram:qe,setBlending:P,setMaterial:be,setFlipSided:se,setCullFace:de,setLineWidth:oe,setPolygonOffset:Ie,setScissorTest:pe,activeTexture:E,bindTexture:b,unbindTexture:V,compressedTexImage2D:j,compressedTexImage3D:ne,texImage2D:we,texImage3D:Ue,updateUBOMapping:$e,uniformBlockBinding:Ve,texStorage2D:Ze,texStorage3D:ce,texSubImage2D:Q,texSubImage3D:Le,compressedTexSubImage2D:ge,compressedTexSubImage3D:Se,scissor:Ne,viewport:Ae,reset:lt}}function ev(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return f?new OffscreenCanvas(E,b):br("canvas")}function v(E,b,V){let j=1;const ne=pe(E);if((ne.width>V||ne.height>V)&&(j=V/Math.max(ne.width,ne.height)),j<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const Q=Math.floor(j*ne.width),Le=Math.floor(j*ne.height);u===void 0&&(u=g(Q,Le));const ge=b?g(Q,Le):u;return ge.width=Q,ge.height=Le,ge.getContext("2d").drawImage(E,0,0,Q,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Q+"x"+Le+")."),ge}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function S(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(E,b,V,j,ne=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Q=b;if(b===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),b===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),b===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),b===i.RGBA){const Le=ne?yr:je.getTransfer(j);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=Le===at?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(E,b){let V;return E?b===null||b===gi||b===Ji?V=i.DEPTH24_STENCIL8:b===kn?V=i.DEPTH32F_STENCIL8:b===Ts&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===gi||b===Ji?V=i.DEPTH_COMPONENT24:b===kn?V=i.DEPTH_COMPONENT32F:b===Ts&&(V=i.DEPTH_COMPONENT16),V}function C(E,b){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==tt&&E.minFilter!==Tt?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function A(E){const b=E.target;b.removeEventListener("dispose",A),L(b),b.isVideoTexture&&h.delete(b)}function R(E){const b=E.target;b.removeEventListener("dispose",R),M(b)}function L(E){const b=n.get(E);if(b.__webglInit===void 0)return;const V=E.source,j=d.get(V);if(j){const ne=j[b.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&x(E),Object.keys(j).length===0&&d.delete(V)}n.remove(E)}function x(E){const b=n.get(E);i.deleteTexture(b.__webglTexture);const V=E.source,j=d.get(V);delete j[b.__cacheKey],a.memory.textures--}function M(E){const b=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let ne=0;ne<b.__webglFramebuffer[j].length;ne++)i.deleteFramebuffer(b.__webglFramebuffer[j][ne]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=E.textures;for(let j=0,ne=V.length;j<ne;j++){const Q=n.get(V[j]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(V[j])}n.remove(E)}let w=0;function I(){w=0}function D(){const E=w;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),w+=1,E}function z(E){const b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function B(E,b){const V=n.get(E);if(E.isVideoTexture&&oe(E),E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){const j=E.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,E,b);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function N(E,b){const V=n.get(E);if(E.version>0&&V.__version!==E.version){q(V,E,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function W(E,b){const V=n.get(E);if(E.version>0&&V.__version!==E.version){q(V,E,b);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function k(E,b){const V=n.get(E);if(E.version>0&&V.__version!==E.version){ae(V,E,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}const K={[It]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[ka]:i.MIRRORED_REPEAT},J={[tt]:i.NEAREST,[Uu]:i.NEAREST_MIPMAP_NEAREST,[Ns]:i.NEAREST_MIPMAP_LINEAR,[Tt]:i.LINEAR,[Nr]:i.LINEAR_MIPMAP_NEAREST,[mn]:i.LINEAR_MIPMAP_LINEAR},re={[Bu]:i.NEVER,[Yu]:i.ALWAYS,[Gu]:i.LESS,[Xc]:i.LEQUAL,[Hu]:i.EQUAL,[Xu]:i.GEQUAL,[Vu]:i.GREATER,[Wu]:i.NOTEQUAL};function ue(E,b){if(b.type===kn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Tt||b.magFilter===Nr||b.magFilter===Ns||b.magFilter===mn||b.minFilter===Tt||b.minFilter===Nr||b.minFilter===Ns||b.minFilter===mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,K[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,K[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,K[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,J[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,J[b.minFilter]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,re[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===tt||b.minFilter!==Ns&&b.minFilter!==mn||b.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ee(E,b){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",A));const j=b.source;let ne=d.get(j);ne===void 0&&(ne={},d.set(j,ne));const Q=z(b);if(Q!==E.__cacheKey){ne[Q]===void 0&&(ne[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ne[Q].usedTimes++;const Le=ne[E.__cacheKey];Le!==void 0&&(ne[E.__cacheKey].usedTimes--,Le.usedTimes===0&&x(b)),E.__cacheKey=Q,E.__webglTexture=ne[Q].texture}return V}function q(E,b,V){let j=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=i.TEXTURE_3D);const ne=Ee(E,b),Q=b.source;t.bindTexture(j,E.__webglTexture,i.TEXTURE0+V);const Le=n.get(Q);if(Q.version!==Le.__version||ne===!0){t.activeTexture(i.TEXTURE0+V);const ge=je.getPrimaries(je.workingColorSpace),Se=b.colorSpace===rn?null:je.getPrimaries(b.colorSpace),Ze=b.colorSpace===rn||ge===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let ce=v(b.image,!1,s.maxTextureSize);ce=Ie(b,ce);const we=r.convert(b.format,b.colorSpace),Ue=r.convert(b.type);let Ne=y(b.internalFormat,we,Ue,b.colorSpace,b.isVideoTexture);ue(j,b);let Ae;const $e=b.mipmaps,Ve=b.isVideoTexture!==!0,lt=Le.__version===void 0||ne===!0,U=Q.dataReady,ve=C(b,ce);if(b.isDepthTexture)Ne=_(b.format===ji,b.type),lt&&(Ve?t.texStorage2D(i.TEXTURE_2D,1,Ne,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Ne,ce.width,ce.height,0,we,Ue,null));else if(b.isDataTexture)if($e.length>0){Ve&&lt&&t.texStorage2D(i.TEXTURE_2D,ve,Ne,$e[0].width,$e[0].height);for(let $=0,ie=$e.length;$<ie;$++)Ae=$e[$],Ve?U&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,Ae.width,Ae.height,we,Ue,Ae.data):t.texImage2D(i.TEXTURE_2D,$,Ne,Ae.width,Ae.height,0,we,Ue,Ae.data);b.generateMipmaps=!1}else Ve?(lt&&t.texStorage2D(i.TEXTURE_2D,ve,Ne,ce.width,ce.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce.width,ce.height,we,Ue,ce.data)):t.texImage2D(i.TEXTURE_2D,0,Ne,ce.width,ce.height,0,we,Ue,ce.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ve&&lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Ne,$e[0].width,$e[0].height,ce.depth);for(let $=0,ie=$e.length;$<ie;$++)if(Ae=$e[$],b.format!==Vt)if(we!==null)if(Ve){if(U)if(b.layerUpdates.size>0){const ye=kl(Ae.width,Ae.height,b.format,b.type);for(const _e of b.layerUpdates){const Ge=Ae.data.subarray(_e*ye/Ae.data.BYTES_PER_ELEMENT,(_e+1)*ye/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,_e,Ae.width,Ae.height,1,we,Ge)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Ae.width,Ae.height,ce.depth,we,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Ne,Ae.width,Ae.height,ce.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Ae.width,Ae.height,ce.depth,we,Ue,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,Ne,Ae.width,Ae.height,ce.depth,0,we,Ue,Ae.data)}else{Ve&&lt&&t.texStorage2D(i.TEXTURE_2D,ve,Ne,$e[0].width,$e[0].height);for(let $=0,ie=$e.length;$<ie;$++)Ae=$e[$],b.format!==Vt?we!==null?Ve?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Ae.width,Ae.height,we,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,$,Ne,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?U&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,Ae.width,Ae.height,we,Ue,Ae.data):t.texImage2D(i.TEXTURE_2D,$,Ne,Ae.width,Ae.height,0,we,Ue,Ae.data)}else if(b.isDataArrayTexture)if(Ve){if(lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Ne,ce.width,ce.height,ce.depth),U)if(b.layerUpdates.size>0){const $=kl(ce.width,ce.height,b.format,b.type);for(const ie of b.layerUpdates){const ye=ce.data.subarray(ie*$/ce.data.BYTES_PER_ELEMENT,(ie+1)*$/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,ce.width,ce.height,1,we,Ue,ye)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,we,Ue,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ne,ce.width,ce.height,ce.depth,0,we,Ue,ce.data);else if(b.isData3DTexture)Ve?(lt&&t.texStorage3D(i.TEXTURE_3D,ve,Ne,ce.width,ce.height,ce.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,we,Ue,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Ne,ce.width,ce.height,ce.depth,0,we,Ue,ce.data);else if(b.isFramebufferTexture){if(lt)if(Ve)t.texStorage2D(i.TEXTURE_2D,ve,Ne,ce.width,ce.height);else{let $=ce.width,ie=ce.height;for(let ye=0;ye<ve;ye++)t.texImage2D(i.TEXTURE_2D,ye,Ne,$,ie,0,we,Ue,null),$>>=1,ie>>=1}}else if($e.length>0){if(Ve&&lt){const $=pe($e[0]);t.texStorage2D(i.TEXTURE_2D,ve,Ne,$.width,$.height)}for(let $=0,ie=$e.length;$<ie;$++)Ae=$e[$],Ve?U&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,we,Ue,Ae):t.texImage2D(i.TEXTURE_2D,$,Ne,we,Ue,Ae);b.generateMipmaps=!1}else if(Ve){if(lt){const $=pe(ce);t.texStorage2D(i.TEXTURE_2D,ve,Ne,$.width,$.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Ue,ce)}else t.texImage2D(i.TEXTURE_2D,0,Ne,we,Ue,ce);m(b)&&p(j),Le.__version=Q.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ae(E,b,V){if(b.image.length!==6)return;const j=Ee(E,b),ne=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+V);const Q=n.get(ne);if(ne.version!==Q.__version||j===!0){t.activeTexture(i.TEXTURE0+V);const Le=je.getPrimaries(je.workingColorSpace),ge=b.colorSpace===rn?null:je.getPrimaries(b.colorSpace),Se=b.colorSpace===rn||Le===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);const Ze=b.isCompressedTexture||b.image[0].isCompressedTexture,ce=b.image[0]&&b.image[0].isDataTexture,we=[];for(let ie=0;ie<6;ie++)!Ze&&!ce?we[ie]=v(b.image[ie],!0,s.maxCubemapSize):we[ie]=ce?b.image[ie].image:b.image[ie],we[ie]=Ie(b,we[ie]);const Ue=we[0],Ne=r.convert(b.format,b.colorSpace),Ae=r.convert(b.type),$e=y(b.internalFormat,Ne,Ae,b.colorSpace),Ve=b.isVideoTexture!==!0,lt=Q.__version===void 0||j===!0,U=ne.dataReady;let ve=C(b,Ue);ue(i.TEXTURE_CUBE_MAP,b);let $;if(Ze){Ve&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,$e,Ue.width,Ue.height);for(let ie=0;ie<6;ie++){$=we[ie].mipmaps;for(let ye=0;ye<$.length;ye++){const _e=$[ye];b.format!==Vt?Ne!==null?Ve?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ye,0,0,_e.width,_e.height,Ne,_e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ye,$e,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ye,0,0,_e.width,_e.height,Ne,Ae,_e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ye,$e,_e.width,_e.height,0,Ne,Ae,_e.data)}}}else{if($=b.mipmaps,Ve&&lt){$.length>0&&ve++;const ie=pe(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,$e,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ce){Ve?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,we[ie].width,we[ie].height,Ne,Ae,we[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,$e,we[ie].width,we[ie].height,0,Ne,Ae,we[ie].data);for(let ye=0;ye<$.length;ye++){const Ge=$[ye].image[ie].image;Ve?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ye+1,0,0,Ge.width,Ge.height,Ne,Ae,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ye+1,$e,Ge.width,Ge.height,0,Ne,Ae,Ge.data)}}else{Ve?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ne,Ae,we[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,$e,Ne,Ae,we[ie]);for(let ye=0;ye<$.length;ye++){const _e=$[ye];Ve?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ye+1,0,0,Ne,Ae,_e.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ye+1,$e,Ne,Ae,_e.image[ie])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),Q.__version=ne.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function fe(E,b,V,j,ne,Q){const Le=r.convert(V.format,V.colorSpace),ge=r.convert(V.type),Se=y(V.internalFormat,Le,ge,V.colorSpace),Ze=n.get(b),ce=n.get(V);if(ce.__renderTarget=b,!Ze.__hasExternalTextures){const we=Math.max(1,b.width>>Q),Ue=Math.max(1,b.height>>Q);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,Q,Se,we,Ue,b.depth,0,Le,ge,null):t.texImage2D(ne,Q,Se,we,Ue,0,Le,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),de(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,ne,ce.__webglTexture,0,se(b)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,ne,ce.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(E,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){const j=b.depthTexture,ne=j&&j.isDepthTexture?j.type:null,Q=_(b.stencilBuffer,ne),Le=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=se(b);de(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,Q,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,E)}else{const j=b.textures;for(let ne=0;ne<j.length;ne++){const Q=j[ne],Le=r.convert(Q.format,Q.colorSpace),ge=r.convert(Q.type),Se=y(Q.internalFormat,Le,ge,Q.colorSpace),Ze=se(b);V&&de(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,Se,b.width,b.height):de(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze,Se,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Se,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),B(b.depthTexture,0);const ne=j.__webglTexture,Q=se(b);if(b.depthTexture.format===Xi)de(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(b.depthTexture.format===ji)de(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function De(E){const b=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){const j=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){const ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",ne)};j.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=j}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");he(b.__webglFramebuffer,E)}else if(V){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=i.createRenderbuffer(),te(b.__webglDepthbuffer[j],E,!1);else{const ne=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),te(b.__webglDepthbuffer,E,!1);else{const j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ne)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(E,b,V){const j=n.get(E);b!==void 0&&fe(j.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&De(E)}function qe(E){const b=E.texture,V=n.get(E),j=n.get(b);E.addEventListener("dispose",R);const ne=E.textures,Q=E.isWebGLCubeRenderTarget===!0,Le=ne.length>1;if(Le||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=b.version,a.memory.textures++),Q){V.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[ge]=[];for(let Se=0;Se<b.mipmaps.length;Se++)V.__webglFramebuffer[ge][Se]=i.createFramebuffer()}else V.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let ge=0;ge<b.mipmaps.length;ge++)V.__webglFramebuffer[ge]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Le)for(let ge=0,Se=ne.length;ge<Se;ge++){const Ze=n.get(ne[ge]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&de(E)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ge=0;ge<ne.length;ge++){const Se=ne[ge];V.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ge]);const Ze=r.convert(Se.format,Se.colorSpace),ce=r.convert(Se.type),we=y(Se.internalFormat,Ze,ce,Se.colorSpace,E.isXRRenderTarget===!0),Ue=se(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,we,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,V.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),te(V.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),ue(i.TEXTURE_CUBE_MAP,b);for(let ge=0;ge<6;ge++)if(b.mipmaps&&b.mipmaps.length>0)for(let Se=0;Se<b.mipmaps.length;Se++)fe(V.__webglFramebuffer[ge][Se],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Se);else fe(V.__webglFramebuffer[ge],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let ge=0,Se=ne.length;ge<Se;ge++){const Ze=ne[ge],ce=n.get(Ze);t.bindTexture(i.TEXTURE_2D,ce.__webglTexture),ue(i.TEXTURE_2D,Ze),fe(V.__webglFramebuffer,E,Ze,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,0),m(Ze)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ge=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,j.__webglTexture),ue(ge,b),b.mipmaps&&b.mipmaps.length>0)for(let Se=0;Se<b.mipmaps.length;Se++)fe(V.__webglFramebuffer[Se],E,b,i.COLOR_ATTACHMENT0,ge,Se);else fe(V.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,ge,0);m(b)&&p(ge),t.unbindTexture()}E.depthBuffer&&De(E)}function X(E){const b=E.textures;for(let V=0,j=b.length;V<j;V++){const ne=b[V];if(m(ne)){const Q=S(E),Le=n.get(ne).__webglTexture;t.bindTexture(Q,Le),p(Q),t.unbindTexture()}}}const G=[],P=[];function be(E){if(E.samples>0){if(de(E)===!1){const b=E.textures,V=E.width,j=E.height;let ne=i.COLOR_BUFFER_BIT;const Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(E),ge=b.length>1;if(ge)for(let Se=0;Se<b.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Se=0;Se<b.length;Se++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Se]);const Ze=n.get(b[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,V,j,0,0,V,j,ne,i.NEAREST),l===!0&&(G.length=0,P.length=0,G.push(i.COLOR_ATTACHMENT0+Se),E.depthBuffer&&E.resolveDepthBuffer===!1&&(G.push(Q),P.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,G))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let Se=0;Se<b.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Se]);const Ze=n.get(b[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function se(E){return Math.min(s.maxSamples,E.samples)}function de(E){const b=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function oe(E){const b=a.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function Ie(E,b){const V=E.colorSpace,j=E.format,ne=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==Qi&&V!==rn&&(je.getTransfer(V)===at?(j!==Vt||ne!==jt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function pe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=B,this.setTexture2DArray=N,this.setTexture3D=W,this.setTextureCube=k,this.rebindTextures=Pe,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=de}function tv(i,e){function t(n,s=rn){let r;const a=je.getTransfer(s);if(n===jt)return i.UNSIGNED_BYTE;if(n===wo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ao)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zc)return i.BYTE;if(n===Uc)return i.SHORT;if(n===Ts)return i.UNSIGNED_SHORT;if(n===Eo)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===Ps)return i.HALF_FLOAT;if(n===kc)return i.ALPHA;if(n===Oc)return i.RGB;if(n===Vt)return i.RGBA;if(n===Bc)return i.LUMINANCE;if(n===Gc)return i.LUMINANCE_ALPHA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===Hc)return i.RED;if(n===Co)return i.RED_INTEGER;if(n===Vc)return i.RG;if(n===Ro)return i.RG_INTEGER;if(n===Po)return i.RGBA_INTEGER;if(n===fr||n===pr||n===mr||n===gr)if(a===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oa||n===Ba||n===Ga||n===Ha)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Va||n===Wa||n===Xa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Va||n===Wa)return a===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xa)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ya||n===qa||n===Za||n===$a||n===Ka||n===Ja||n===ja||n===Qa||n===eo||n===to||n===no||n===io||n===so||n===ro)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ya)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qa)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$a)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ka)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ja)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ja)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qa)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===to)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===no)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===io)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===so)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ro)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vr||n===ao||n===oo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vr)return a===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ao)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wc||n===lo||n===co||n===ho)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iv=`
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

}`;class sv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new kt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new gn({vertexShader:nv,fragmentShader:iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rv extends ns{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=new sv,m=t.getContextAttributes();let p=null,S=null;const y=[],_=[],C=new ee;let A=null;const R=new Kt;R.viewport=new et;const L=new Kt;L.viewport=new et;const x=[R,L],M=new wf;let w=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ae=y[q];return ae===void 0&&(ae=new ia,y[q]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(q){let ae=y[q];return ae===void 0&&(ae=new ia,y[q]=ae),ae.getGripSpace()},this.getHand=function(q){let ae=y[q];return ae===void 0&&(ae=new ia,y[q]=ae),ae.getHandSpace()};function D(q){const ae=_.indexOf(q.inputSource);if(ae===-1)return;const fe=y[ae];fe!==void 0&&(fe.update(q.inputSource,q.frame,c||a),fe.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",B);for(let q=0;q<y.length;q++){const ae=_[q];ae!==null&&(_[q]=null,y[q].disconnect(ae))}w=null,I=null,v.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,S=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",z),s.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,te=null,he=null;m.depth&&(he=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=m.stencil?ji:Xi,te=m.stencil?Ji:gi);const De={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(De),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new ei(d.textureWidth,d.textureHeight,{format:Vt,type:jt,depthTexture:new ih(d.textureWidth,d.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const fe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new ei(f.framebufferWidth,f.framebufferHeight,{format:Vt,type:jt,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ee.setContext(s),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(q){for(let ae=0;ae<q.removed.length;ae++){const fe=q.removed[ae],te=_.indexOf(fe);te>=0&&(_[te]=null,y[te].disconnect(fe))}for(let ae=0;ae<q.added.length;ae++){const fe=q.added[ae];let te=_.indexOf(fe);if(te===-1){for(let De=0;De<y.length;De++)if(De>=_.length){_.push(fe),te=De;break}else if(_[De]===null){_[De]=fe,te=De;break}if(te===-1)break}const he=y[te];he&&he.connect(fe)}}const N=new F,W=new F;function k(q,ae,fe){N.setFromMatrixPosition(ae.matrixWorld),W.setFromMatrixPosition(fe.matrixWorld);const te=N.distanceTo(W),he=ae.projectionMatrix.elements,De=fe.projectionMatrix.elements,Pe=he[14]/(he[10]-1),qe=he[14]/(he[10]+1),X=(he[9]+1)/he[5],G=(he[9]-1)/he[5],P=(he[8]-1)/he[0],be=(De[8]+1)/De[0],se=Pe*P,de=Pe*be,oe=te/(-P+be),Ie=oe*-P;if(ae.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ie),q.translateZ(oe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),he[10]===-1)q.projectionMatrix.copy(ae.projectionMatrix),q.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{const pe=Pe+oe,E=qe+oe,b=se-Ie,V=de+(te-Ie),j=X*qe/E*pe,ne=G*qe/E*pe;q.projectionMatrix.makePerspective(b,V,j,ne,pe,E),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function K(q,ae){ae===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ae.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ae=q.near,fe=q.far;v.texture!==null&&(v.depthNear>0&&(ae=v.depthNear),v.depthFar>0&&(fe=v.depthFar)),M.near=L.near=R.near=ae,M.far=L.far=R.far=fe,(w!==M.near||I!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),w=M.near,I=M.far),R.layers.mask=q.layers.mask|2,L.layers.mask=q.layers.mask|4,M.layers.mask=R.layers.mask|L.layers.mask;const te=q.parent,he=M.cameras;K(M,te);for(let De=0;De<he.length;De++)K(he[De],te);he.length===2?k(M,R,L):M.projectionMatrix.copy(R.projectionMatrix),J(q,M,te)};function J(q,ae,fe){fe===null?q.matrix.copy(ae.matrixWorld):(q.matrix.copy(fe.matrixWorld),q.matrix.invert(),q.matrix.multiply(ae.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ae.projectionMatrix),q.projectionMatrixInverse.copy(ae.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Es*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let re=null;function ue(q,ae){if(h=ae.getViewerPose(c||a),g=ae,h!==null){const fe=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let te=!1;fe.length!==M.cameras.length&&(M.cameras.length=0,te=!0);for(let Pe=0;Pe<fe.length;Pe++){const qe=fe[Pe];let X=null;if(f!==null)X=f.getViewport(qe);else{const P=u.getViewSubImage(d,qe);X=P.viewport,Pe===0&&(e.setRenderTargetTextures(S,P.colorTexture,d.ignoreDepthValues?void 0:P.depthStencilTexture),e.setRenderTarget(S))}let G=x[Pe];G===void 0&&(G=new Kt,G.layers.enable(Pe),G.viewport=new et,x[Pe]=G),G.matrix.fromArray(qe.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(qe.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(X.x,X.y,X.width,X.height),Pe===0&&(M.matrix.copy(G.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),te===!0&&M.cameras.push(G)}const he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Pe=u.getDepthInformation(fe[0]);Pe&&Pe.isValid&&Pe.texture&&v.init(e,Pe,s.renderState)}}for(let fe=0;fe<y.length;fe++){const te=_[fe],he=y[fe];te!==null&&he!==void 0&&he.update(te,ae,c||a)}re&&re(q,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}const Ee=new ph;Ee.setAnimationLoop(ue),this.setAnimationLoop=function(q){re=q},this.dispose=function(){}}}const li=new bn,av=new ut;function ov(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,jc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ft&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ft&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=e.get(p),y=S.envMap,_=S.envMapRotation;y&&(m.envMap.value=y,li.copy(_),li.x*=-1,li.y*=-1,li.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),m.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(li)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ft&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lv(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){const _=y.program;n.uniformBlockBinding(S,_)}function c(S,y){let _=s[S.id];_===void 0&&(g(S),_=h(S),s[S.id]=_,S.addEventListener("dispose",m));const C=y.program;n.updateUBOMapping(S,C);const A=e.render.frame;r[S.id]!==A&&(d(S),r[S.id]=A)}function h(S){const y=u();S.__bindingPointIndex=y;const _=i.createBuffer(),C=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,C,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const y=s[S.id],_=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,R=_.length;A<R;A++){const L=Array.isArray(_[A])?_[A]:[_[A]];for(let x=0,M=L.length;x<M;x++){const w=L[x];if(f(w,A,x,C)===!0){const I=w.__offset,D=Array.isArray(w.value)?w.value:[w.value];let z=0;for(let B=0;B<D.length;B++){const N=D[B],W=v(N);typeof N=="number"||typeof N=="boolean"?(w.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,I+z,w.__data)):N.isMatrix3?(w.__data[0]=N.elements[0],w.__data[1]=N.elements[1],w.__data[2]=N.elements[2],w.__data[3]=0,w.__data[4]=N.elements[3],w.__data[5]=N.elements[4],w.__data[6]=N.elements[5],w.__data[7]=0,w.__data[8]=N.elements[6],w.__data[9]=N.elements[7],w.__data[10]=N.elements[8],w.__data[11]=0):(N.toArray(w.__data,z),z+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,y,_,C){const A=S.value,R=y+"_"+_;if(C[R]===void 0)return typeof A=="number"||typeof A=="boolean"?C[R]=A:C[R]=A.clone(),!0;{const L=C[R];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return C[R]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(S){const y=S.uniforms;let _=0;const C=16;for(let R=0,L=y.length;R<L;R++){const x=Array.isArray(y[R])?y[R]:[y[R]];for(let M=0,w=x.length;M<w;M++){const I=x[M],D=Array.isArray(I.value)?I.value:[I.value];for(let z=0,B=D.length;z<B;z++){const N=D[z],W=v(N),k=_%C,K=k%W.boundary,J=k+K;_+=K,J!==0&&C-J<W.storage&&(_+=C-J),I.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=W.storage}}}const A=_%C;return A>0&&(_+=C-A),S.__size=_,S.__cache={},this}function v(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){const y=S.target;y.removeEventListener("dispose",m);const _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class cv{constructor(e={}){const{canvas:t=cd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const S=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ct,this.toneMapping=yn,this.toneMappingExposure=1;const _=this;let C=!1,A=0,R=0,L=null,x=-1,M=null;const w=new et,I=new et;let D=null;const z=new Re(0);let B=0,N=t.width,W=t.height,k=1,K=null,J=null;const re=new et(0,0,N,W),ue=new et(0,0,N,W);let Ee=!1;const q=new zo;let ae=!1,fe=!1;this.transmissionResolutionScale=1;const te=new ut,he=new ut,De=new F,Pe=new et,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let X=!1;function G(){return L===null?k:1}let P=n;function be(T,O){return t.getContext(T,O)}try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${To}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",_e,!1),P===null){const O="webgl2";if(P=be(O,T),P===null)throw be(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let se,de,oe,Ie,pe,E,b,V,j,ne,Q,Le,ge,Se,Ze,ce,we,Ue,Ne,Ae,$e,Ve,lt,U;function ve(){se=new _m(P),se.init(),Ve=new tv(P,se),de=new dm(P,se,e,Ve),oe=new Qg(P,se),de.reverseDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),Ie=new Sm(P),pe=new Bg,E=new ev(P,se,oe,pe,de,Ve,Ie),b=new pm(_),V=new xm(_),j=new Cf(P),lt=new hm(P,j),ne=new Mm(P,j,Ie,lt),Q=new Tm(P,ne,j,Ie),Ne=new bm(P,de,E),ce=new fm(pe),Le=new Og(_,b,V,se,de,lt,ce),ge=new ov(_,pe),Se=new Hg,Ze=new Zg(se),Ue=new cm(_,b,V,oe,Q,f,l),we=new Jg(_,Q,de),U=new lv(P,Ie,de,oe),Ae=new um(P,se,Ie),$e=new ym(P,se,Ie),Ie.programs=Le.programs,_.capabilities=de,_.extensions=se,_.properties=pe,_.renderLists=Se,_.shadowMap=we,_.state=oe,_.info=Ie}ve();const $=new rv(_,P);this.xr=$,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const T=se.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=se.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(T){T!==void 0&&(k=T,this.setSize(N,W,!1))},this.getSize=function(T){return T.set(N,W)},this.setSize=function(T,O,Y=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=T,W=O,t.width=Math.floor(T*k),t.height=Math.floor(O*k),Y===!0&&(t.style.width=T+"px",t.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(N*k,W*k).floor()},this.setDrawingBufferSize=function(T,O,Y){N=T,W=O,k=Y,t.width=Math.floor(T*Y),t.height=Math.floor(O*Y),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(w)},this.getViewport=function(T){return T.copy(re)},this.setViewport=function(T,O,Y,Z){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,O,Y,Z),oe.viewport(w.copy(re).multiplyScalar(k).round())},this.getScissor=function(T){return T.copy(ue)},this.setScissor=function(T,O,Y,Z){T.isVector4?ue.set(T.x,T.y,T.z,T.w):ue.set(T,O,Y,Z),oe.scissor(I.copy(ue).multiplyScalar(k).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(T){oe.setScissorTest(Ee=T)},this.setOpaqueSort=function(T){K=T},this.setTransparentSort=function(T){J=T},this.getClearColor=function(T){return T.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,Y=!0){let Z=0;if(T){let H=!1;if(L!==null){const le=L.texture.format;H=le===Po||le===Ro||le===Co}if(H){const le=L.texture.type,xe=le===jt||le===gi||le===Ts||le===Ji||le===wo||le===Ao,Te=Ue.getClearColor(),Ce=Ue.getClearAlpha(),ke=Te.r,Oe=Te.g,Fe=Te.b;xe?(g[0]=ke,g[1]=Oe,g[2]=Fe,g[3]=Ce,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=ke,v[1]=Oe,v[2]=Fe,v[3]=Ce,P.clearBufferiv(P.COLOR,0,v))}else Z|=P.COLOR_BUFFER_BIT}O&&(Z|=P.DEPTH_BUFFER_BIT),Y&&(Z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ue.dispose(),Se.dispose(),Ze.dispose(),pe.dispose(),b.dispose(),V.dispose(),Q.dispose(),lt.dispose(),U.dispose(),Le.dispose(),$.dispose(),$.removeEventListener("sessionstart",Go),$.removeEventListener("sessionend",Ho),ti.stop()};function ie(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const T=Ie.autoReset,O=we.enabled,Y=we.autoUpdate,Z=we.needsUpdate,H=we.type;ve(),Ie.autoReset=T,we.enabled=O,we.autoUpdate=Y,we.needsUpdate=Z,we.type=H}function _e(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ge(T){const O=T.target;O.removeEventListener("dispose",Ge),xt(O)}function xt(T){zt(T),pe.remove(T)}function zt(T){const O=pe.get(T).programs;O!==void 0&&(O.forEach(function(Y){Le.releaseProgram(Y)}),T.isShaderMaterial&&Le.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,Y,Z,H,le){O===null&&(O=qe);const xe=H.isMesh&&H.matrixWorld.determinant()<0,Te=Ch(T,O,Y,Z,H);oe.setMaterial(Z,xe);let Ce=Y.index,ke=1;if(Z.wireframe===!0){if(Ce=ne.getWireframeAttribute(Y),Ce===void 0)return;ke=2}const Oe=Y.drawRange,Fe=Y.attributes.position;let Ke=Oe.start*ke,nt=(Oe.start+Oe.count)*ke;le!==null&&(Ke=Math.max(Ke,le.start*ke),nt=Math.min(nt,(le.start+le.count)*ke)),Ce!==null?(Ke=Math.max(Ke,0),nt=Math.min(nt,Ce.count)):Fe!=null&&(Ke=Math.max(Ke,0),nt=Math.min(nt,Fe.count));const Mt=nt-Ke;if(Mt<0||Mt===1/0)return;lt.setup(H,Z,Te,Y,Ce);let _t,Je=Ae;if(Ce!==null&&(_t=j.get(Ce),Je=$e,Je.setIndex(_t)),H.isMesh)Z.wireframe===!0?(oe.setLineWidth(Z.wireframeLinewidth*G()),Je.setMode(P.LINES)):Je.setMode(P.TRIANGLES);else if(H.isLine){let ze=Z.linewidth;ze===void 0&&(ze=1),oe.setLineWidth(ze*G()),H.isLineSegments?Je.setMode(P.LINES):H.isLineLoop?Je.setMode(P.LINE_LOOP):Je.setMode(P.LINE_STRIP)}else H.isPoints?Je.setMode(P.POINTS):H.isSprite&&Je.setMode(P.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)hi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Je.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))Je.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const ze=H._multiDrawStarts,Lt=H._multiDrawCounts,it=H._multiDrawCount,ln=Ce?j.get(Ce).bytesPerElement:1,_i=pe.get(Z).currentProgram.getUniforms();for(let qt=0;qt<it;qt++)_i.setValue(P,"_gl_DrawID",qt),Je.render(ze[qt]/ln,Lt[qt])}else if(H.isInstancedMesh)Je.renderInstances(Ke,Mt,H.count);else if(Y.isInstancedBufferGeometry){const ze=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Lt=Math.min(Y.instanceCount,ze);Je.renderInstances(Ke,Mt,Lt)}else Je.render(Ke,Mt)};function st(T,O,Y){T.transparent===!0&&T.side===_n&&T.forceSinglePass===!1?(T.side=Ft,T.needsUpdate=!0,Fs(T,O,Y),T.side=Vn,T.needsUpdate=!0,Fs(T,O,Y),T.side=_n):Fs(T,O,Y)}this.compile=function(T,O,Y=null){Y===null&&(Y=T),p=Ze.get(Y),p.init(O),y.push(p),Y.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),T!==Y&&T.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const Z=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const le=H.material;if(le)if(Array.isArray(le))for(let xe=0;xe<le.length;xe++){const Te=le[xe];st(Te,Y,H),Z.add(Te)}else st(le,Y,H),Z.add(le)}),p=y.pop(),Z},this.compileAsync=function(T,O,Y=null){const Z=this.compile(T,O,Y);return new Promise(H=>{function le(){if(Z.forEach(function(xe){pe.get(xe).currentProgram.isReady()&&Z.delete(xe)}),Z.size===0){H(T);return}setTimeout(le,10)}se.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let on=null;function En(T){on&&on(T)}function Go(){ti.stop()}function Ho(){ti.start()}const ti=new ph;ti.setAnimationLoop(En),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(T){on=T,$.setAnimationLoop(T),T===null?ti.stop():ti.start()},$.addEventListener("sessionstart",Go),$.addEventListener("sessionend",Ho),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(O),O=$.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,O,L),p=Ze.get(T,y.length),p.init(O),y.push(p),he.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),q.setFromProjectionMatrix(he),fe=this.localClippingEnabled,ae=ce.init(this.clippingPlanes,fe),m=Se.get(T,S.length),m.init(),S.push(m),$.enabled===!0&&$.isPresenting===!0){const le=_.xr.getDepthSensingMesh();le!==null&&Dr(le,O,-1/0,_.sortObjects)}Dr(T,O,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(K,J),X=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,X&&Ue.addToRenderList(m,T),this.info.render.frame++,ae===!0&&ce.beginShadows();const Y=p.state.shadowsArray;we.render(Y,T,O),ae===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=m.opaque,H=m.transmissive;if(p.setupLights(),O.isArrayCamera){const le=O.cameras;if(H.length>0)for(let xe=0,Te=le.length;xe<Te;xe++){const Ce=le[xe];Wo(Z,H,T,Ce)}X&&Ue.render(T);for(let xe=0,Te=le.length;xe<Te;xe++){const Ce=le[xe];Vo(m,T,Ce,Ce.viewport)}}else H.length>0&&Wo(Z,H,T,O),X&&Ue.render(T),Vo(m,T,O);L!==null&&R===0&&(E.updateMultisampleRenderTarget(L),E.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(_,T,O),lt.resetDefaultState(),x=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],ae===!0&&ce.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Dr(T,O,Y,Z){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||q.intersectsSprite(T)){Z&&Pe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(he);const xe=Q.update(T),Te=T.material;Te.visible&&m.push(T,xe,Te,Y,Pe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||q.intersectsObject(T))){const xe=Q.update(T),Te=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Pe.copy(T.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Pe.copy(xe.boundingSphere.center)),Pe.applyMatrix4(T.matrixWorld).applyMatrix4(he)),Array.isArray(Te)){const Ce=xe.groups;for(let ke=0,Oe=Ce.length;ke<Oe;ke++){const Fe=Ce[ke],Ke=Te[Fe.materialIndex];Ke&&Ke.visible&&m.push(T,xe,Ke,Y,Pe.z,Fe)}}else Te.visible&&m.push(T,xe,Te,Y,Pe.z,null)}}const le=T.children;for(let xe=0,Te=le.length;xe<Te;xe++)Dr(le[xe],O,Y,Z)}function Vo(T,O,Y,Z){const H=T.opaque,le=T.transmissive,xe=T.transparent;p.setupLightsView(Y),ae===!0&&ce.setGlobalState(_.clippingPlanes,Y),Z&&oe.viewport(w.copy(Z)),H.length>0&&Is(H,O,Y),le.length>0&&Is(le,O,Y),xe.length>0&&Is(xe,O,Y),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Wo(T,O,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new ei(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Ps:jt,minFilter:mn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));const le=p.state.transmissionRenderTarget[Z.id],xe=Z.viewport||w;le.setSize(xe.z*_.transmissionResolutionScale,xe.w*_.transmissionResolutionScale);const Te=_.getRenderTarget();_.setRenderTarget(le),_.getClearColor(z),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),X&&Ue.render(Y);const Ce=_.toneMapping;_.toneMapping=yn;const ke=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),ae===!0&&ce.setGlobalState(_.clippingPlanes,Z),Is(T,Y,Z),E.updateMultisampleRenderTarget(le),E.updateRenderTargetMipmap(le),se.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Fe=0,Ke=O.length;Fe<Ke;Fe++){const nt=O[Fe],Mt=nt.object,_t=nt.geometry,Je=nt.material,ze=nt.group;if(Je.side===_n&&Mt.layers.test(Z.layers)){const Lt=Je.side;Je.side=Ft,Je.needsUpdate=!0,Xo(Mt,Y,Z,_t,Je,ze),Je.side=Lt,Je.needsUpdate=!0,Oe=!0}}Oe===!0&&(E.updateMultisampleRenderTarget(le),E.updateRenderTargetMipmap(le))}_.setRenderTarget(Te),_.setClearColor(z,B),ke!==void 0&&(Z.viewport=ke),_.toneMapping=Ce}function Is(T,O,Y){const Z=O.isScene===!0?O.overrideMaterial:null;for(let H=0,le=T.length;H<le;H++){const xe=T[H],Te=xe.object,Ce=xe.geometry,ke=Z===null?xe.material:Z,Oe=xe.group;Te.layers.test(Y.layers)&&Xo(Te,O,Y,Ce,ke,Oe)}}function Xo(T,O,Y,Z,H,le){T.onBeforeRender(_,O,Y,Z,H,le),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(_,O,Y,Z,T,le),H.transparent===!0&&H.side===_n&&H.forceSinglePass===!1?(H.side=Ft,H.needsUpdate=!0,_.renderBufferDirect(Y,O,Z,H,T,le),H.side=Vn,H.needsUpdate=!0,_.renderBufferDirect(Y,O,Z,H,T,le),H.side=_n):_.renderBufferDirect(Y,O,Z,H,T,le),T.onAfterRender(_,O,Y,Z,H,le)}function Fs(T,O,Y){O.isScene!==!0&&(O=qe);const Z=pe.get(T),H=p.state.lights,le=p.state.shadowsArray,xe=H.state.version,Te=Le.getParameters(T,H.state,le,O,Y),Ce=Le.getProgramCacheKey(Te);let ke=Z.programs;Z.environment=T.isMeshStandardMaterial?O.environment:null,Z.fog=O.fog,Z.envMap=(T.isMeshStandardMaterial?V:b).get(T.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,ke===void 0&&(T.addEventListener("dispose",Ge),ke=new Map,Z.programs=ke);let Oe=ke.get(Ce);if(Oe!==void 0){if(Z.currentProgram===Oe&&Z.lightsStateVersion===xe)return qo(T,Te),Oe}else Te.uniforms=Le.getUniforms(T),T.onBeforeCompile(Te,_),Oe=Le.acquireProgram(Te,Ce),ke.set(Ce,Oe),Z.uniforms=Te.uniforms;const Fe=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Fe.clippingPlanes=ce.uniform),qo(T,Te),Z.needsLights=Ph(T),Z.lightsStateVersion=xe,Z.needsLights&&(Fe.ambientLightColor.value=H.state.ambient,Fe.lightProbe.value=H.state.probe,Fe.directionalLights.value=H.state.directional,Fe.directionalLightShadows.value=H.state.directionalShadow,Fe.spotLights.value=H.state.spot,Fe.spotLightShadows.value=H.state.spotShadow,Fe.rectAreaLights.value=H.state.rectArea,Fe.ltc_1.value=H.state.rectAreaLTC1,Fe.ltc_2.value=H.state.rectAreaLTC2,Fe.pointLights.value=H.state.point,Fe.pointLightShadows.value=H.state.pointShadow,Fe.hemisphereLights.value=H.state.hemi,Fe.directionalShadowMap.value=H.state.directionalShadowMap,Fe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Fe.spotShadowMap.value=H.state.spotShadowMap,Fe.spotLightMatrix.value=H.state.spotLightMatrix,Fe.spotLightMap.value=H.state.spotLightMap,Fe.pointShadowMap.value=H.state.pointShadowMap,Fe.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=Oe,Z.uniformsList=null,Oe}function Yo(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=xr.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function qo(T,O){const Y=pe.get(T);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function Ch(T,O,Y,Z,H){O.isScene!==!0&&(O=qe),E.resetTextureUnits();const le=O.fog,xe=Z.isMeshStandardMaterial?O.environment:null,Te=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Qi,Ce=(Z.isMeshStandardMaterial?V:b).get(Z.envMap||xe),ke=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Oe=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Fe=!!Y.morphAttributes.position,Ke=!!Y.morphAttributes.normal,nt=!!Y.morphAttributes.color;let Mt=yn;Z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Mt=_.toneMapping);const _t=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Je=_t!==void 0?_t.length:0,ze=pe.get(Z),Lt=p.state.lights;if(ae===!0&&(fe===!0||T!==M)){const Ot=T===M&&Z.id===x;ce.setState(Z,T,Ot)}let it=!1;Z.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Lt.state.version||ze.outputColorSpace!==Te||H.isBatchedMesh&&ze.batching===!1||!H.isBatchedMesh&&ze.batching===!0||H.isBatchedMesh&&ze.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&ze.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&ze.instancing===!1||!H.isInstancedMesh&&ze.instancing===!0||H.isSkinnedMesh&&ze.skinning===!1||!H.isSkinnedMesh&&ze.skinning===!0||H.isInstancedMesh&&ze.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ze.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ze.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ze.instancingMorph===!1&&H.morphTexture!==null||ze.envMap!==Ce||Z.fog===!0&&ze.fog!==le||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ce.numPlanes||ze.numIntersection!==ce.numIntersection)||ze.vertexAlphas!==ke||ze.vertexTangents!==Oe||ze.morphTargets!==Fe||ze.morphNormals!==Ke||ze.morphColors!==nt||ze.toneMapping!==Mt||ze.morphTargetsCount!==Je)&&(it=!0):(it=!0,ze.__version=Z.version);let ln=ze.currentProgram;it===!0&&(ln=Fs(Z,O,H));let _i=!1,qt=!1,ss=!1;const dt=ln.getUniforms(),Qt=ze.uniforms;if(oe.useProgram(ln.program)&&(_i=!0,qt=!0,ss=!0),Z.id!==x&&(x=Z.id,qt=!0),_i||M!==T){oe.buffers.depth.getReversed()?(te.copy(T.projectionMatrix),ud(te),dd(te),dt.setValue(P,"projectionMatrix",te)):dt.setValue(P,"projectionMatrix",T.projectionMatrix),dt.setValue(P,"viewMatrix",T.matrixWorldInverse);const Yt=dt.map.cameraPosition;Yt!==void 0&&Yt.setValue(P,De.setFromMatrixPosition(T.matrixWorld)),de.logarithmicDepthBuffer&&dt.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&dt.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,qt=!0,ss=!0)}if(H.isSkinnedMesh){dt.setOptional(P,H,"bindMatrix"),dt.setOptional(P,H,"bindMatrixInverse");const Ot=H.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),dt.setValue(P,"boneTexture",Ot.boneTexture,E))}H.isBatchedMesh&&(dt.setOptional(P,H,"batchingTexture"),dt.setValue(P,"batchingTexture",H._matricesTexture,E),dt.setOptional(P,H,"batchingIdTexture"),dt.setValue(P,"batchingIdTexture",H._indirectTexture,E),dt.setOptional(P,H,"batchingColorTexture"),H._colorsTexture!==null&&dt.setValue(P,"batchingColorTexture",H._colorsTexture,E));const en=Y.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&Ne.update(H,Y,ln),(qt||ze.receiveShadow!==H.receiveShadow)&&(ze.receiveShadow=H.receiveShadow,dt.setValue(P,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Qt.envMap.value=Ce,Qt.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&O.environment!==null&&(Qt.envMapIntensity.value=O.environmentIntensity),qt&&(dt.setValue(P,"toneMappingExposure",_.toneMappingExposure),ze.needsLights&&Rh(Qt,ss),le&&Z.fog===!0&&ge.refreshFogUniforms(Qt,le),ge.refreshMaterialUniforms(Qt,Z,k,W,p.state.transmissionRenderTarget[T.id]),xr.upload(P,Yo(ze),Qt,E)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(xr.upload(P,Yo(ze),Qt,E),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&dt.setValue(P,"center",H.center),dt.setValue(P,"modelViewMatrix",H.modelViewMatrix),dt.setValue(P,"normalMatrix",H.normalMatrix),dt.setValue(P,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Ot=Z.uniformsGroups;for(let Yt=0,Ir=Ot.length;Yt<Ir;Yt++){const ni=Ot[Yt];U.update(ni,ln),U.bind(ni,ln)}}return ln}function Rh(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Ph(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,O,Y){pe.get(T.texture).__webglTexture=O,pe.get(T.depthTexture).__webglTexture=Y;const Z=pe.get(T);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,O){const Y=pe.get(T);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0};const Lh=P.createFramebuffer();this.setRenderTarget=function(T,O=0,Y=0){L=T,A=O,R=Y;let Z=!0,H=null,le=!1,xe=!1;if(T){const Ce=pe.get(T);if(Ce.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(P.FRAMEBUFFER,null),Z=!1;else if(Ce.__webglFramebuffer===void 0)E.setupRenderTarget(T);else if(Ce.__hasExternalTextures)E.rebindTextures(T,pe.get(T.texture).__webglTexture,pe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Fe=T.depthTexture;if(Ce.__boundDepthTexture!==Fe){if(Fe!==null&&pe.has(Fe)&&(T.width!==Fe.image.width||T.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(T)}}const ke=T.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(xe=!0);const Oe=pe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Oe[O])?H=Oe[O][Y]:H=Oe[O],le=!0):T.samples>0&&E.useMultisampledRTT(T)===!1?H=pe.get(T).__webglMultisampledFramebuffer:Array.isArray(Oe)?H=Oe[Y]:H=Oe,w.copy(T.viewport),I.copy(T.scissor),D=T.scissorTest}else w.copy(re).multiplyScalar(k).floor(),I.copy(ue).multiplyScalar(k).floor(),D=Ee;if(Y!==0&&(H=Lh),oe.bindFramebuffer(P.FRAMEBUFFER,H)&&Z&&oe.drawBuffers(T,H),oe.viewport(w),oe.scissor(I),oe.setScissorTest(D),le){const Ce=pe.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ce.__webglTexture,Y)}else if(xe){const Ce=pe.get(T.texture),ke=O;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ce.__webglTexture,Y,ke)}else if(T!==null&&Y!==0){const Ce=pe.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ce.__webglTexture,Y)}x=-1},this.readRenderTargetPixels=function(T,O,Y,Z,H,le,xe){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=pe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(Te=Te[xe]),Te){oe.bindFramebuffer(P.FRAMEBUFFER,Te);try{const Ce=T.texture,ke=Ce.format,Oe=Ce.type;if(!de.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!de.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-Z&&Y>=0&&Y<=T.height-H&&P.readPixels(O,Y,Z,H,Ve.convert(ke),Ve.convert(Oe),le)}finally{const Ce=L!==null?pe.get(L).__webglFramebuffer:null;oe.bindFramebuffer(P.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(T,O,Y,Z,H,le,xe){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=pe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(Te=Te[xe]),Te){const Ce=T.texture,ke=Ce.format,Oe=Ce.type;if(!de.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!de.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=T.width-Z&&Y>=0&&Y<=T.height-H){oe.bindFramebuffer(P.FRAMEBUFFER,Te);const Fe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Fe),P.bufferData(P.PIXEL_PACK_BUFFER,le.byteLength,P.STREAM_READ),P.readPixels(O,Y,Z,H,Ve.convert(ke),Ve.convert(Oe),0);const Ke=L!==null?pe.get(L).__webglFramebuffer:null;oe.bindFramebuffer(P.FRAMEBUFFER,Ke);const nt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await hd(P,nt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Fe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,le),P.deleteBuffer(Fe),P.deleteSync(nt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,O=null,Y=0){T.isTexture!==!0&&(hi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,T=arguments[1]);const Z=Math.pow(2,-Y),H=Math.floor(T.image.width*Z),le=Math.floor(T.image.height*Z),xe=O!==null?O.x:0,Te=O!==null?O.y:0;E.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,Y,0,0,xe,Te,H,le),oe.unbindTexture()};const Dh=P.createFramebuffer(),Ih=P.createFramebuffer();this.copyTextureToTexture=function(T,O,Y=null,Z=null,H=0,le=null){T.isTexture!==!0&&(hi("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,T=arguments[1],O=arguments[2],le=arguments[3]||0,Y=null),le===null&&(H!==0?(hi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=H,H=0):le=0);let xe,Te,Ce,ke,Oe,Fe,Ke,nt,Mt;const _t=T.isCompressedTexture?T.mipmaps[le]:T.image;if(Y!==null)xe=Y.max.x-Y.min.x,Te=Y.max.y-Y.min.y,Ce=Y.isBox3?Y.max.z-Y.min.z:1,ke=Y.min.x,Oe=Y.min.y,Fe=Y.isBox3?Y.min.z:0;else{const en=Math.pow(2,-H);xe=Math.floor(_t.width*en),Te=Math.floor(_t.height*en),T.isDataArrayTexture?Ce=_t.depth:T.isData3DTexture?Ce=Math.floor(_t.depth*en):Ce=1,ke=0,Oe=0,Fe=0}Z!==null?(Ke=Z.x,nt=Z.y,Mt=Z.z):(Ke=0,nt=0,Mt=0);const Je=Ve.convert(O.format),ze=Ve.convert(O.type);let Lt;O.isData3DTexture?(E.setTexture3D(O,0),Lt=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(E.setTexture2DArray(O,0),Lt=P.TEXTURE_2D_ARRAY):(E.setTexture2D(O,0),Lt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);const it=P.getParameter(P.UNPACK_ROW_LENGTH),ln=P.getParameter(P.UNPACK_IMAGE_HEIGHT),_i=P.getParameter(P.UNPACK_SKIP_PIXELS),qt=P.getParameter(P.UNPACK_SKIP_ROWS),ss=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,_t.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_t.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ke),P.pixelStorei(P.UNPACK_SKIP_ROWS,Oe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Fe);const dt=T.isDataArrayTexture||T.isData3DTexture,Qt=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){const en=pe.get(T),Ot=pe.get(O),Yt=pe.get(en.__renderTarget),Ir=pe.get(Ot.__renderTarget);oe.bindFramebuffer(P.READ_FRAMEBUFFER,Yt.__webglFramebuffer),oe.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ir.__webglFramebuffer);for(let ni=0;ni<Ce;ni++)dt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pe.get(T).__webglTexture,H,Fe+ni),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pe.get(O).__webglTexture,le,Mt+ni)),P.blitFramebuffer(ke,Oe,xe,Te,Ke,nt,xe,Te,P.DEPTH_BUFFER_BIT,P.NEAREST);oe.bindFramebuffer(P.READ_FRAMEBUFFER,null),oe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||pe.has(T)){const en=pe.get(T),Ot=pe.get(O);oe.bindFramebuffer(P.READ_FRAMEBUFFER,Dh),oe.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ih);for(let Yt=0;Yt<Ce;Yt++)dt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,en.__webglTexture,H,Fe+Yt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,en.__webglTexture,H),Qt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ot.__webglTexture,le,Mt+Yt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ot.__webglTexture,le),H!==0?P.blitFramebuffer(ke,Oe,xe,Te,Ke,nt,xe,Te,P.COLOR_BUFFER_BIT,P.NEAREST):Qt?P.copyTexSubImage3D(Lt,le,Ke,nt,Mt+Yt,ke,Oe,xe,Te):P.copyTexSubImage2D(Lt,le,Ke,nt,ke,Oe,xe,Te);oe.bindFramebuffer(P.READ_FRAMEBUFFER,null),oe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Qt?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Lt,le,Ke,nt,Mt,xe,Te,Ce,Je,ze,_t.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(Lt,le,Ke,nt,Mt,xe,Te,Ce,Je,_t.data):P.texSubImage3D(Lt,le,Ke,nt,Mt,xe,Te,Ce,Je,ze,_t):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,le,Ke,nt,xe,Te,Je,ze,_t.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,le,Ke,nt,_t.width,_t.height,Je,_t.data):P.texSubImage2D(P.TEXTURE_2D,le,Ke,nt,xe,Te,Je,ze,_t);P.pixelStorei(P.UNPACK_ROW_LENGTH,it),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ln),P.pixelStorei(P.UNPACK_SKIP_PIXELS,_i),P.pixelStorei(P.UNPACK_SKIP_ROWS,qt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ss),le===0&&O.generateMipmaps&&P.generateMipmap(Lt),oe.unbindTexture()},this.copyTextureToTexture3D=function(T,O,Y=null,Z=null,H=0){return T.isTexture!==!0&&(hi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,T=arguments[2],O=arguments[3],H=arguments[4]||0),hi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,Y,Z,H)},this.initRenderTarget=function(T){pe.get(T).__webglFramebuffer===void 0&&E.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?E.setTextureCube(T,0):T.isData3DTexture?E.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?E.setTexture2DArray(T,0):E.setTexture2D(T,0),oe.unbindTexture()},this.resetState=function(){A=0,R=0,L=null,oe.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}}class hv extends fo{constructor(){super();const e=new Hn;e.deleteAttribute("uv");const t=new nn({side:Ft}),n=new nn,s=new fh(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Be(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Be(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new Be(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new Be(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new Be(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new Be(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new Be(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new Be(e,ki(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new Be(e,ki(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new Be(e,ki(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new Be(e,ki(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new Be(e,ki(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new Be(e,ki(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function ki(i){const e=new Jn;return e.color.setScalar(i),e}const uv=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];function Jt(i,e,t){return i+(e-i)*t}function Me(i,e,t){return i<e?e:i>t?t:i}function ht(i,e,t){const n=Me(t,0,1);return{r:Jt(i.r,e.r,n),g:Jt(i.g,e.g,n),b:Jt(i.b,e.b,n)}}function jn(i,e,t){const n=Math.sin(i*127.1+e*311.7+t*74.7)*43758.5453123;return n-Math.floor(n)}function mi(i,e,t){const n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s,o=r*r*(3-2*r),l=a*a*(3-2*a),c=jn(n,s,t),h=jn(n+1,s,t),u=jn(n,s+1,t),d=jn(n+1,s+1,t);return Jt(Jt(c,h,o),Jt(u,d,o),l)}function _r(i,e,t){let n=0,s=.54,r=1;for(let a=0;a<3;a+=1)n+=s*mi(i*r,e*r,t+a*19.3),r*=2.08,s*=.48;return n}function bt(i,e,t,n,s,r){const a=Math.min(r,n*.5,s*.5);i.beginPath(),i.moveTo(e+a,t),i.lineTo(e+n-a,t),i.quadraticCurveTo(e+n,t,e+n,t+a),i.lineTo(e+n,t+s-a),i.quadraticCurveTo(e+n,t+s,e+n-a,t+s),i.lineTo(e+a,t+s),i.quadraticCurveTo(e,t+s,e,t+s-a),i.lineTo(e,t+a),i.quadraticCurveTo(e,t,e+a,t),i.closePath()}const dv={steak:[{stop:0,color:{r:190,g:64,b:58}},{stop:.4,color:{r:162,g:82,b:62}},{stop:.72,color:{r:158,g:88,b:32}},{stop:.96,color:{r:114,g:54,b:18}},{stop:1.15,color:{r:62,g:29,b:14}},{stop:1.32,color:{r:24,g:20,b:18}}],gyoza:[{stop:0,color:{r:246,g:237,b:217}},{stop:.42,color:{r:238,g:212,b:152}},{stop:.74,color:{r:212,g:138,b:42}},{stop:.98,color:{r:158,g:82,b:20}},{stop:1.16,color:{r:82,g:38,b:14}},{stop:1.34,color:{r:24,g:19,b:17}}],phone:[{stop:0,color:{r:162,g:172,b:166}},{stop:.42,color:{r:196,g:168,b:120}},{stop:.76,color:{r:204,g:132,b:44}},{stop:1,color:{r:146,g:76,b:22}},{stop:1.16,color:{r:66,g:32,b:16}},{stop:1.34,color:{r:22,g:18,b:18}}],tv:[{stop:0,color:{r:214,g:198,b:168}},{stop:.42,color:{r:224,g:186,b:116}},{stop:.76,color:{r:206,g:132,b:42}},{stop:1,color:{r:146,g:74,b:22}},{stop:1.16,color:{r:72,g:34,b:15}},{stop:1.34,color:{r:24,g:19,b:17}}],"mini-pan":[{stop:0,color:{r:52,g:57,b:64}},{stop:.45,color:{r:112,g:82,b:48}},{stop:.78,color:{r:194,g:120,b:38}},{stop:1.02,color:{r:156,g:76,b:22}},{stop:1.18,color:{r:68,g:32,b:16}},{stop:1.34,color:{r:22,g:18,b:17}}]},fv={steak:[{maxCook:.35,color:{r:228,g:92,b:86}},{maxCook:.66,color:{r:204,g:116,b:68}},{maxCook:.95,color:{r:176,g:94,b:32}},{maxCook:1.14,color:{r:116,g:56,b:22}},{maxCook:9.9,color:{r:42,g:32,b:30}}],gyoza:[{maxCook:.36,color:{r:254,g:244,b:220}},{maxCook:.66,color:{r:248,g:214,b:132}},{maxCook:.98,color:{r:224,g:142,b:38}},{maxCook:1.16,color:{r:146,g:74,b:22}},{maxCook:9.9,color:{r:40,g:31,b:28}}],phone:[{maxCook:.36,color:{r:174,g:188,b:180}},{maxCook:.68,color:{r:234,g:188,b:108}},{maxCook:1,color:{r:218,g:136,b:42}},{maxCook:1.16,color:{r:126,g:64,b:24}},{maxCook:9.9,color:{r:36,g:28,b:28}}],tv:[{maxCook:.36,color:{r:232,g:216,b:184}},{maxCook:.68,color:{r:242,g:194,b:104}},{maxCook:1,color:{r:218,g:138,b:40}},{maxCook:1.16,color:{r:132,g:66,b:24}},{maxCook:9.9,color:{r:38,g:30,b:28}}],"mini-pan":[{maxCook:.38,color:{r:66,g:72,b:82}},{maxCook:.7,color:{r:158,g:112,b:56}},{maxCook:1.02,color:{r:216,g:134,b:42}},{maxCook:1.18,color:{r:118,g:58,b:24}},{maxCook:9.9,color:{r:34,g:28,b:26}}]},pv={steak:[{r:212,g:76,b:72},{r:184,g:100,b:64},{r:168,g:92,b:32},{r:112,g:52,b:20},{r:58,g:28,b:16},{r:28,g:22,b:22}],gyoza:[{r:250,g:240,b:214},{r:242,g:208,b:136},{r:218,g:140,b:40},{r:154,g:80,b:22},{r:82,g:40,b:16},{r:28,g:22,b:20}],phone:[{r:168,g:180,b:174},{r:220,g:178,b:104},{r:208,g:132,b:42},{r:142,g:72,b:22},{r:68,g:32,b:18},{r:24,g:20,b:20}],tv:[{r:222,g:206,b:174},{r:234,g:188,b:106},{r:212,g:134,b:40},{r:144,g:72,b:22},{r:72,g:34,b:16},{r:26,g:20,b:18}],"mini-pan":[{r:60,g:66,b:76},{r:140,g:98,b:50},{r:204,g:126,b:40},{r:144,g:70,b:22},{r:68,g:32,b:16},{r:24,g:20,b:18}]};function lc(i,e){const t=dv[i];if(e<=t[0].stop){const s=t[0].color;return{r:s.r,g:s.g,b:s.b}}for(let s=1;s<t.length;s+=1)if(e<=t[s].stop){const r=t[s-1],a=t[s],o=(e-r.stop)/Math.max(1e-4,a.stop-r.stop);return ht(r.color,a.color,o)}const n=t[t.length-1].color;return{r:n.r,g:n.g,b:n.b}}function cc(i,e){const t=fv[i];for(let s=0;s<t.length;s+=1)if(e<=t[s].maxCook){const r=t[s].color;return{r:r.r,g:r.g,b:r.b}}const n=t[t.length-1].color;return{r:n.r,g:n.g,b:n.b}}function hc(i,e,t,n){const s=pv[i],r=Me(e/1.34,0,1)*(s.length-1),a=Math.floor(r),o=Math.min(s.length-1,a+1),l=r-a,c=(uv[(n&3)*4+(t&3)]+.5)/16,h=l>c?s[o]:s[a];return{r:h.r,g:h.g,b:h.b}}function mv(i,e,t,n,s){const r=Me(n,0,1)*(e-1),a=Me(s,0,1)*(t-1),o=Math.floor(r),l=Math.floor(a),c=Math.min(e-1,o+1),h=Math.min(t-1,l+1),u=r-o,d=a-l,f=i[l*e+o],g=i[l*e+c],v=i[h*e+o],m=i[h*e+c];return Jt(Jt(f,g,u),Jt(v,m,u),d)}function _h(i,e,t,n){if(i!=="phone"&&i!=="tv"&&i!=="mini-pan"&&i!=="gyoza")return null;const s=document.createElement("canvas");s.width=t,s.height=n;const r=s.getContext("2d"),a=new Uint8Array(t*n);if(i==="gyoza"&&e==="B"){r.fillStyle="#F5EAD2",r.fillRect(0,0,t,n);const o=r.createRadialGradient(t*.5,n*.62,t*.04,t*.5,n*.62,t*.44);o.addColorStop(0,"rgba(232, 198, 152, 0.42)"),o.addColorStop(.55,"rgba(240, 218, 178, 0.22)"),o.addColorStop(1,"rgba(245, 234, 210, 0)"),r.fillStyle=o,r.fillRect(0,0,t,n),r.strokeStyle="#C9AE82",r.lineWidth=Math.max(3,n*.055),r.beginPath(),r.moveTo(t*.04,n*.66),r.quadraticCurveTo(t*.5,n*.04,t*.96,n*.66),r.stroke();const l=7;for(let h=0;h<l;h+=1){const d=.12+(h+.5)/l*.76,f=.14+Math.pow((d-.5)*2,2)*.36,g=t*d,v=n*f,m=(d-.5)*.14,p=t*(d-m),S=n*(f+.36);r.strokeStyle="rgba(154, 118, 72, 0.76)",r.lineWidth=Math.max(2.6,t*.025),r.lineCap="round",r.beginPath(),r.moveTo(g,v),r.quadraticCurveTo(g+t*.025,(v+S)*.52,p,S),r.stroke(),r.strokeStyle="rgba(255, 251, 240, 0.9)",r.lineWidth=Math.max(2,t*.018),r.beginPath(),r.moveTo(g+t*.024,v+1),r.quadraticCurveTo(g+t*.046,(v+S)*.52,p+t*.018,S-2),r.stroke()}return{baseCool:new Uint8ClampedArray(r.getImageData(0,0,t,n).data)}}if(i==="gyoza"&&e==="A"){r.fillStyle="#F3E7CC",r.fillRect(0,0,t,n);const o=r.createRadialGradient(t*.5,n*.52,t*.08,t*.5,n*.52,t*.44);o.addColorStop(0,"rgba(235, 214, 174, 0.55)"),o.addColorStop(.7,"rgba(240, 224, 188, 0.2)"),o.addColorStop(1,"rgba(210, 184, 138, 0.45)"),r.fillStyle=o,r.fillRect(0,0,t,n),r.strokeStyle="rgba(182, 146, 92, 0.42)",r.lineWidth=1.4;for(let c=0;c<14;c+=1){const h=c/14*Math.PI*2,u=t*(.5+Math.cos(h)*.36),d=n*(.54+Math.sin(h)*.28);r.beginPath(),r.arc(u,d,Math.max(2.5,t*.028),0,Math.PI*2),r.stroke()}return{baseCool:new Uint8ClampedArray(r.getImageData(0,0,t,n).data)}}if(i==="phone"&&e==="A"){const o=v=>{r.fillStyle="#181C22",r.fillRect(0,0,t,n);const m=Math.max(4,Math.round(t*.055)),p=Math.max(5,Math.round(n*.036)),S=t-m*2,y=n-p*2;bt(r,m,p,S,y,Math.round(t*.12));const _=r.createLinearGradient(0,p,S,p+y);v?(_.addColorStop(0,"#2B1726"),_.addColorStop(.45,"#592338"),_.addColorStop(.8,"#9A3D2C"),_.addColorStop(1,"#261420")):(_.addColorStop(0,"#162447"),_.addColorStop(.45,"#26437A"),_.addColorStop(.78,"#C86D4A"),_.addColorStop(1,"#1E2544")),r.fillStyle=_,r.fill(),r.save(),bt(r,m,p,S,y,Math.round(t*.12)),r.clip();const C=r.createRadialGradient(t*.28,n*.42,2,t*.28,n*.42,t*.42);C.addColorStop(0,v?"rgba(255, 118, 66, 0.55)":"rgba(110, 198, 255, 0.44)"),C.addColorStop(1,"rgba(0, 0, 0, 0)"),r.fillStyle=C,r.fillRect(m,p,S,y);const A=r.createRadialGradient(t*.78,n*.68,2,t*.78,n*.68,t*.44);A.addColorStop(0,"rgba(255, 186, 102, 0.42)"),A.addColorStop(1,"rgba(0, 0, 0, 0)"),r.fillStyle=A,r.fillRect(m,p,S,y);const R=S*.31,L=Math.max(6,y*.036);bt(r,(t-R)*.5,p+y*.022,R,L,L*.5),r.fillStyle="#090B0E",r.fill();const x=p+y*.048,M=m+S*.075;r.fillStyle="#F5F8FF";for(let ue=0;ue<4;ue+=1){const Ee=Math.max(2,Math.round((ue+1)*y*.0065)),q=Math.max(2,Math.round(S*.02));r.fillRect(M+ue*(q+1.5),x-Ee,q,Ee)}const w=S*.145,I=Math.max(5,y*.028),D=m+S-w-S*.08,z=x-I+1;r.strokeStyle=v?"#FF5247":"#F2F6FF",r.lineWidth=Math.max(1.2,t*.01),bt(r,D,z,w,I,2.5),r.stroke(),r.fillStyle=v?"#FF4136":"#57E37A";const B=v?.28:.82;if(r.fillRect(D+2,z+2,Math.max(2,(w-4)*B),Math.max(2,I-4)),r.fillStyle=v?"#FF5247":"#F2F6FF",r.fillRect(D+w+1,z+I*.26,2,I*.48),r.textAlign="center",r.textBaseline="middle",r.fillStyle="rgba(240, 245, 255, 0.88)",r.font=`600 ${Math.max(8,Math.round(t*.072))}px Inter, -apple-system, sans-serif`,r.fillText("FRI  DEC 18",t*.5,p+y*.145),r.fillStyle="#FFFFFF",r.font=`800 ${Math.max(18,Math.round(t*.255))}px Inter, -apple-system, sans-serif`,r.fillText("02:52",t*.5,p+y*.255),v){const ue=m+S*.08,Ee=p+y*.355,q=S*.84,ae=y*.12;bt(r,ue,Ee,q,ae,10),r.fillStyle="rgba(224, 46, 36, 0.92)",r.fill(),r.strokeStyle="rgba(255, 214, 130, 0.9)",r.lineWidth=1.5,r.stroke(),r.fillStyle="#FFF9E8",r.font=`800 ${Math.max(8,Math.round(t*.075))}px Inter, sans-serif`,r.fillText("⚠ TEMP HIGH",t*.5,Ee+ae*.42),r.fillStyle="#FFE4A8",r.font=`600 ${Math.max(6,Math.round(t*.056))}px Inter, sans-serif`,r.fillText("机身过热 · 195°C",t*.5,Ee+ae*.76)}const N=v?.515:.465;[{accent:"#F29F38",title:"Sizzle",sub:"油温已就绪 · 翻面提醒"},{accent:"#48C774",title:"Battery",sub:v?"温度过高暂停充电":"98% · 正在待机"}].forEach((ue,Ee)=>{const q=p+y*(N+Ee*.155),ae=m+S*.07,fe=S*.86,te=y*.13;bt(r,ae,q,fe,te,10),r.fillStyle="rgba(255, 255, 255, 0.22)",r.fill(),r.strokeStyle="rgba(255, 255, 255, 0.28)",r.lineWidth=1,r.stroke();const he=te*.56;bt(r,ae+8,q+(te-he)*.5,he,he,4),r.fillStyle=ue.accent,r.fill(),r.textAlign="left",r.fillStyle="#FFFFFF",r.font=`700 ${Math.max(7,Math.round(t*.064))}px Inter, sans-serif`,r.fillText(ue.title,ae+he+14,q+te*.36),r.fillStyle="rgba(245, 248, 255, 0.84)",r.font=`500 ${Math.max(6,Math.round(t*.05))}px Inter, sans-serif`,r.fillText(ue.sub,ae+he+14,q+te*.72)});const k=Math.max(5,S*.072),K=p+y*.885;for(const ue of[m+S*.18,m+S*.82])r.beginPath(),r.arc(ue,K,k,0,Math.PI*2),r.fillStyle="rgba(15, 20, 32, 0.52)",r.fill(),r.strokeStyle="rgba(255, 255, 255, 0.28)",r.lineWidth=1,r.stroke(),r.beginPath(),r.arc(ue,K,k*.34,0,Math.PI*2),r.fillStyle="rgba(255, 255, 255, 0.82)",r.fill();const J=S*.36,re=Math.max(2.5,y*.014);bt(r,(t-J)*.5,p+y*.955,J,re,re*.5),r.fillStyle="rgba(255, 255, 255, 0.9)",r.fill(),r.restore()};o(!1);const l=new Uint8ClampedArray(r.getImageData(0,0,t,n).data);o(!0);const c=new Uint8ClampedArray(r.getImageData(0,0,t,n).data),h=document.createElement("canvas");h.width=t,h.height=n;const u=h.getContext("2d");u.fillStyle="#000000",u.fillRect(0,0,t,n);const d=[{cx:t*.42,cy:n*.38,rays:11,maxR:t*.65},{cx:t*.66,cy:n*.68,rays:9,maxR:t*.52}];u.strokeStyle="#FFFFFF";for(const v of d){for(let m=0;m<v.rays;m+=1){const p=m/v.rays*Math.PI*2+.21;u.lineWidth=m%3===0?1.8:1.1,u.beginPath(),u.moveTo(v.cx,v.cy);let S=v.cx,y=v.cy;for(let _=1;_<=6;_+=1){const C=(jn(m*13+_,v.rays,91)-.5)*.36,A=v.maxR/6*(.75+jn(_,m,44)*.5);S+=Math.cos(p+C)*A,y+=Math.sin(p+C)*A,u.lineTo(S,y)}u.stroke()}u.lineWidth=.95;for(const m of[v.maxR*.18,v.maxR*.36,v.maxR*.56]){u.beginPath();for(let p=0;p<=v.rays;p+=1){const S=p/v.rays*Math.PI*2+.21,y=.86+jn(p,Math.round(m),77)*.28,_=v.cx+Math.cos(S)*m*y,C=v.cy+Math.sin(S)*m*y;p===0?u.moveTo(_,C):u.lineTo(_,C)}u.stroke()}}const f=u.getImageData(0,0,t,n).data,g=new Float32Array(t*n);for(let v=0;v<t*n;v+=1){g[v]=f[v*4]/255;const m=v%t,p=Math.floor(v/t);m>t*.05&&m<t*.95&&p>n*.035&&p<n*.965&&(a[v]=1)}return{baseCool:l,baseHot:c,crackMap:g,screenRegion:a}}if(i==="phone"&&e==="B"){const o=r.createLinearGradient(0,0,t,n);o.addColorStop(0,"#A9B5AE"),o.addColorStop(.5,"#9BA8A0"),o.addColorStop(1,"#8A9890"),r.fillStyle=o,r.fillRect(0,0,t,n),r.strokeStyle="rgba(54, 62, 58, 0.45)",r.lineWidth=Math.max(3,t*.025),bt(r,4,4,t-8,n-8,t*.14),r.stroke();const l=t*.095,c=n*.055,h=t*.44,u=t*.46;bt(r,l,c,h,u,t*.08),r.fillStyle="#87948C",r.fill(),r.strokeStyle="#55605A",r.lineWidth=2,r.stroke();const d=[[l+h*.29,c+u*.28],[l+h*.29,c+u*.72],[l+h*.72,c+u*.5]],f=h*.21;for(const[v,m]of d)r.beginPath(),r.arc(v,m,f+2.5,0,Math.PI*2),r.fillStyle="#626C66",r.fill(),r.beginPath(),r.arc(v,m,f,0,Math.PI*2),r.fillStyle="#141922",r.fill(),r.beginPath(),r.arc(v,m,f*.52,0,Math.PI*2),r.fillStyle="#203252",r.fill(),r.beginPath(),r.arc(v-f*.28,m-f*.28,f*.22,0,Math.PI*2),r.fillStyle="rgba(210, 232, 255, 0.78)",r.fill();return r.beginPath(),r.arc(l+h*.72,c+u*.22,f*.36,0,Math.PI*2),r.fillStyle="#F7E9C8",r.fill(),r.beginPath(),r.arc(l+h*.72,c+u*.78,f*.32,0,Math.PI*2),r.fillStyle="#20242A",r.fill(),r.strokeStyle="rgba(244, 248, 244, 0.36)",r.lineWidth=Math.max(3,t*.025),r.beginPath(),r.arc(t*.5,n*.52,t*.23,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(t*.5,n*.52+t*.29),r.lineTo(t*.5,n*.52+t*.42),r.stroke(),r.beginPath(),r.arc(t*.5,n*.52,t*.085,0,Math.PI*2),r.fillStyle="rgba(72, 82, 78, 0.45)",r.fill(),{baseCool:new Uint8ClampedArray(r.getImageData(0,0,t,n).data)}}if(i==="tv"&&e==="A"){r.fillStyle="#D4C3A3",r.fillRect(0,0,t,n),r.strokeStyle="#6B5C49",r.lineWidth=Math.max(3,t*.024),bt(r,5,5,t-10,n-10,14),r.stroke();const o=Math.round(t*.085),l=Math.round(n*.11),c=Math.round(t*.635),h=Math.round(n*.78);bt(r,o-5,l-5,c+10,h+10,16),r.fillStyle="#25262B",r.fill(),r.save(),bt(r,o,l,c,h,13),r.clip();const u=["#EBEBEB","#F2DC38","#36DCE4","#40D450","#DE44D4","#E03B34","#2C52E2"],d=c/u.length,f=h*.72;u.forEach((M,w)=>{r.fillStyle=M,r.fillRect(o+w*d,l,Math.ceil(d)+1,f)});const g=["#2C52E2","#1D1E22","#DE44D4","#1D1E22","#36DCE4","#1D1E22","#EBEBEB"],v=h*.1;g.forEach((M,w)=>{r.fillStyle=M,r.fillRect(o+w*d,l+f,Math.ceil(d)+1,v)});const m=l+f+v,p=h-f-v,S=["#1A3868","#FFFFFF","#46267C","#1D1E22","#2E3036","#16171A"],y=c/S.length;S.forEach((M,w)=>{r.fillStyle=M,r.fillRect(o+w*y,m,Math.ceil(y)+1,p+1)}),r.fillStyle="rgba(0, 0, 0, 0.16)";for(let M=l;M<l+h;M+=3)r.fillRect(o,M,c,1);const _=r.createRadialGradient(o+c*.45,l+h*.45,c*.18,o+c*.5,l+h*.5,c*.68);_.addColorStop(0,"rgba(255, 255, 255, 0.10)"),_.addColorStop(.7,"rgba(0, 0, 0, 0.06)"),_.addColorStop(1,"rgba(10, 12, 16, 0.52)"),r.fillStyle=_,r.fillRect(o,l,c,h),r.fillStyle="rgba(255, 255, 255, 0.24)",r.beginPath(),r.ellipse(o+c*.25,l+h*.22,c*.18,h*.08,-.35,0,Math.PI*2),r.fill(),r.restore();const C=Math.round(t*.765),A=l-2,R=Math.round(t*.165),L=h+4;bt(r,C,A,R,L,7),r.fillStyle="#3B3936",r.fill(),r.strokeStyle="#1E1D1B",r.lineWidth=1.5,r.stroke();for(const M of[A+L*.2,A+L*.44]){const w=C+R*.5,I=R*.34;r.beginPath(),r.arc(w,M,I+2.5,0,Math.PI*2),r.fillStyle="#C9BFA8",r.fill(),r.beginPath(),r.arc(w,M,I,0,Math.PI*2),r.fillStyle="#262523",r.fill(),r.strokeStyle="#F2EAD8",r.lineWidth=2,r.beginPath(),r.moveTo(w,M),r.lineTo(w+I*.68,M-I*.5),r.stroke()}r.beginPath(),r.arc(C+R*.5,A+L*.6,Math.max(2.5,R*.12),0,Math.PI*2),r.fillStyle="#FF4B3A",r.fill(),r.fillStyle="#181716";for(let M=0;M<6;M+=1){const w=A+L*.68+M*(L*.045);r.fillRect(C+R*.16,w,R*.68,Math.max(2,L*.022))}for(let M=l;M<l+h;M+=1)for(let w=o;w<o+c;w+=1)a[M*t+w]=1;return{baseCool:new Uint8ClampedArray(r.getImageData(0,0,t,n).data),screenRegion:a}}if(i==="tv"&&e==="B"){r.fillStyle="#B8AA92",r.fillRect(0,0,t,n),r.strokeStyle="#6D6150",r.lineWidth=Math.max(3,t*.022),bt(r,6,6,t-12,n-12,12),r.stroke();const o=(c,h)=>{for(let u=0;u<h;u+=1){const d=c+u*Math.round(n*.055);for(const f of[.12,.53])bt(r,t*f,d,t*.35,Math.max(3,n*.026),2),r.fillStyle="#36312C",r.fill()}};return o(n*.13,4),o(n*.68,4),bt(r,t*.24,n*.39,t*.52,n*.23,8),r.fillStyle="#423E39",r.fill(),r.strokeStyle="#E8D9BA",r.lineWidth=1.5,r.stroke(),r.beginPath(),r.moveTo(t*.34,n*.44),r.lineTo(t*.39,n*.56),r.lineTo(t*.29,n*.56),r.closePath(),r.fillStyle="#F2C13A",r.fill(),r.fillStyle="#F2EAD8",r.font=`700 ${Math.max(8,Math.round(t*.058))}px Inter, monospace`,r.textAlign="left",r.textBaseline="middle",r.fillText("CRT-TV",t*.43,n*.48),r.font=`600 ${Math.max(7,Math.round(t*.044))}px Inter, monospace`,r.fillStyle="#D6C6A8",r.fillText("220V · SIZZLE",t*.43,n*.56),{baseCool:new Uint8ClampedArray(r.getImageData(0,0,t,n).data)}}if(i==="mini-pan"&&e==="A"){const o=t*.5,l=n*.5,c=Math.min(t,n)*.48;r.fillStyle="#23272D",r.fillRect(0,0,t,n);const h=r.createRadialGradient(o,l,c*.08,o,l,c);h.addColorStop(0,"#323740"),h.addColorStop(.68,"#23272E"),h.addColorStop(.88,"#171A1F"),h.addColorStop(1,"#3D434D"),r.fillStyle=h,r.beginPath(),r.arc(o,l,c,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(255, 255, 255, 0.05)",r.lineWidth=1;for(let f=c*.16;f<c*.84;f+=c*.11)r.beginPath(),r.arc(o,l,f,0,Math.PI*2),r.stroke();r.strokeStyle="rgba(242, 184, 75, 0.72)",r.lineWidth=Math.max(3,c*.08),r.beginPath(),r.arc(o-c*.04,l+c*.03,c*.44,0,Math.PI*2),r.stroke();const u=r.createRadialGradient(o-c*.05,l,2,o,l,c*.48);return u.addColorStop(0,"rgba(242, 184, 75, 0.42)"),u.addColorStop(.75,"rgba(224, 148, 42, 0.24)"),u.addColorStop(1,"rgba(242, 184, 75, 0)"),r.fillStyle=u,r.beginPath(),r.arc(o,l,c*.5,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(130, 140, 154, 0.55)",r.lineWidth=Math.max(2,c*.06),r.beginPath(),r.arc(o,l,c*.9,0,Math.PI*2),r.stroke(),{baseCool:new Uint8ClampedArray(r.getImageData(0,0,t,n).data)}}if(i==="mini-pan"&&e==="B"){const o=t*.5,l=n*.5,c=Math.min(t,n)*.48;r.fillStyle="#262A30",r.fillRect(0,0,t,n);const h=r.createRadialGradient(o,l,c*.1,o,l,c);h.addColorStop(0,"#363C45"),h.addColorStop(.72,"#282C33"),h.addColorStop(1,"#1D2026"),r.fillStyle=h,r.beginPath(),r.arc(o,l,c,0,Math.PI*2),r.fill();for(const d of[.84,.64,.42])r.strokeStyle="#15181C",r.lineWidth=Math.max(3,c*.06),r.beginPath(),r.arc(o,l,c*d,0,Math.PI*2),r.stroke(),r.strokeStyle="#525A66",r.lineWidth=Math.max(1.5,c*.028),r.beginPath(),r.arc(o,l,c*d-1.5,0,Math.PI*2),r.stroke();return r.textAlign="center",r.textBaseline="middle",r.fillStyle="#737D8B",r.font=`800 ${Math.max(12,Math.round(t*.15))}px Georgia, serif`,r.fillText("NO.3",o,l-c*.06),r.font=`700 ${Math.max(7,Math.round(t*.068))}px Inter, sans-serif`,r.fillStyle="#606976",r.fillText("CAST IRON",o,l+c*.18),{baseCool:new Uint8ClampedArray(r.getImageData(0,0,t,n).data)}}return null}function gv(i,e,t=128,n=84,s="A"){const r=document.createElement("canvas");r.width=t,r.height=n;const a=r.getContext("2d"),o=a.createImageData(t,n),l=document.createElement("canvas");l.width=t,l.height=n;const c=l.getContext("2d"),h=c.createImageData(t,n),u=document.createElement("canvas");u.width=t,u.height=n;const d=u.getContext("2d"),f=d.createImageData(t,n),g=_h(i,s,t,n),v=t*n,m=new Float32Array(v),p=new Float32Array(v),S=new Float32Array(v),y=new Float32Array(v),_=new Float32Array(v),C=new Float32Array(v);for(let A=0;A<n;A+=1){const R=A/Math.max(1,n-1);for(let L=0;L<t;L+=1){const x=L/Math.max(1,t-1),M=A*t+L,w=_r(x*5,R*5,e),I=_r(x*13.5,R*13.5,e+51.2),D=mi(x*30,R*30,e+113.7);if(m[M]=w*.62+I*.38-.5,p[M]=D-.5,i==="steak"){const W=_r(x*4.4,R*4.4,e+12)*1.45,k=Math.abs(Math.sin((x*8.4+R*4.8+W*3.1)*Math.PI)),K=Math.abs(Math.sin((x*4.5-R*6.8+W*2.2)*Math.PI)),J=(k<.13?(.13-k)/.13:0)*.8+(K<.08?(.08-K)/.08:0)*.5,re=R<.16?Me((.16-R)/.16,0,1)*.9:0,ue=Math.sin((x*26+R*9+W*4)*Math.PI)*.5+.5;S[M]=Me(J*.78+re,0,1),y[M]=k<.045?(.045-k)/.045:0,_[M]=Me(.45+ue*.25+S[M]*.15+p[M]*.25,0,1)}else if(i==="gyoza")if(s==="A"){const W=mi(x*22,R*18,e+29),k=Math.hypot((x-.5)*1.85,(R-.52)*1.95),K=Me((k-.55)*2.4,0,1)*(W>.44?1:.35),J=mi(x*14,R*12,e+88);S[M]=Me(K*.72+J*.28,0,1),y[M]=Me(K*(W<.42?.55:0),0,1),_[M]=Me(.48+J*.3+K*.18+p[M]*.2,0,1)}else{const W=.2+Math.pow((x-.5)*2,2)*.34,k=R-W,K=Me(1-Math.abs(k-.08)/.36,0,1)*(x>.1&&x<.9?1:.35),J=(x-.5)*7.2*Math.PI+k*3.2,re=Math.sin(J)*.5+.5,ue=Math.pow(Math.max(0,-Math.sin(J)),4.5)*K,Ee=Me(1-Math.hypot((x-.5)*1.9,(R-.64)*2.3),0,1);S[M]=Me(re*K*.65+Ee*.24,0,1),y[M]=Me(ue*.96,0,1),_[M]=Me(.42+re*K*.42-ue*.32+Ee*.18,0,1)}else if(i==="phone")S[M]=0,y[M]=g?.crackMap?g.crackMap[M]:0,_[M]=s==="A"?.52+p[M]*.04:.5+p[M]*.1;else if(i==="tv"){const W=g?.screenRegion?g.screenRegion[M]===1:!1;S[M]=W?1:0,y[M]=0,_[M]=W?.38:.58+p[M]*.12}else{const W=Math.hypot((x-.5)*2,(R-.5)*2),k=Math.sin(W*28)*.5+.5;S[M]=Me(k*.4,0,1),y[M]=0,_[M]=Me(.48+p[M]*.32+k*.18,0,1)}const z=(x-.5)*2,B=(R-.5)*2,N=Math.hypot(z,B);C[M]=Me(1-(N-.86)/.16,0,1)}}return{width:t,height:n,face:s,mottle:m,fineGrain:p,detail:S,crease:y,relief:_,mask:C,baseCool:g?.baseCool??null,baseHot:g?.baseHot??null,crackMap:g?.crackMap??null,screenRegion:g?.screenRegion??null,canvas:r,ctx:a,imageData:o,bumpCanvas:l,bumpCtx:c,bumpImageData:h,roughCanvas:u,roughCtx:d,roughImageData:f}}function uc(i,e,t=128,n=84,s="A"){const r=document.createElement("canvas");r.width=t,r.height=n;const a=r.getContext("2d"),o=a.createImageData(t,n),l=o.data,c=_h(i,s,t,n),h=new Uint8Array(t*n*4),u={r:190,g:64,b:58},d={r:246,g:232,b:216};for(let f=0;f<n;f+=1){const g=f/Math.max(1,n-1),v=n-1-f;for(let m=0;m<t;m+=1){const p=m/Math.max(1,t-1),S=f*t+m,y=(v*t+m)*4,_=mi(p*30,g*30,e+113.7)-.5;let C=0,A=0,R=.5;if(i==="steak"){const x=_r(p*4.4,g*4.4,e+12)*1.45,M=Math.abs(Math.sin((p*8.4+g*4.8+x*3.1)*Math.PI)),w=Math.abs(Math.sin((p*4.5-g*6.8+x*2.2)*Math.PI)),I=(M<.13?(.13-M)/.13:0)*.8+(w<.08?(.08-w)/.08:0)*.5,D=g<.16?Me((.16-g)/.16,0,1)*.9:0,z=Math.sin((p*26+g*9+x*4)*Math.PI)*.5+.5;C=Me(I*.78+D,0,1),A=M<.045?(.045-M)/.045:0,R=Me(.45+z*.25+C*.15+_*.25,0,1);const B=ht(u,d,C*.84),N=S*4;l[N]=Me(Math.round(B.r+(z-.5)*12),0,255),l[N+1]=Me(Math.round(B.g+(z-.5)*8),0,255),l[N+2]=Me(Math.round(B.b+(z-.5)*8),0,255),l[N+3]=255}else if(i==="gyoza")if(s==="A"){const x=mi(p*22,g*18,e+29),M=Math.hypot((p-.5)*1.85,(g-.52)*1.95),w=Me((M-.55)*2.4,0,1)*(x>.44?1:.35),I=mi(p*14,g*12,e+88);C=Me(w*.72+I*.28,0,1),A=Me(w*(x<.42?.55:0),0,1),R=Me(.48+I*.3+w*.18+_*.2,0,1)}else{const x=.2+Math.pow((p-.5)*2,2)*.34,M=g-x,w=Me(1-Math.abs(M-.08)/.36,0,1)*(p>.1&&p<.9?1:.35),I=(p-.5)*7.2*Math.PI+M*3.2,D=Math.sin(I)*.5+.5,z=Math.pow(Math.max(0,-Math.sin(I)),4.5)*w,B=Me(1-Math.hypot((p-.5)*1.9,(g-.64)*2.3),0,1);C=Me(D*w*.65+B*.24,0,1),A=Me(z*.96,0,1),R=Me(.42+D*w*.42-z*.32+B*.18,0,1)}else if(i==="phone")C=0,A=0,R=s==="A"?.52+_*.04:.5+_*.1;else if(i==="tv"){const x=c?.screenRegion?c.screenRegion[S]===1:!1;C=x?1:0,A=0,R=x?.38:.58+_*.12}else{const x=Math.hypot((p-.5)*2,(g-.5)*2),M=Math.sin(x*28)*.5+.5;C=Me(M*.4,0,1),A=0,R=Me(.48+_*.32+M*.18,0,1)}if(c?.baseCool){const x=S*4;l[x]=c.baseCool[x],l[x+1]=c.baseCool[x+1],l[x+2]=c.baseCool[x+2],l[x+3]=255}const L=c?.screenRegion&&c.screenRegion[S]===1?255:0;h[y]=Math.round(Me(C,0,1)*255),h[y+1]=Math.round(Me(A,0,1)*255),h[y+2]=L,h[y+3]=Math.round(Me(R,0,1)*255)}}return a.putImageData(o,0,0),{width:t,height:n,baseCanvas:r,auxData:h}}function vv(i,e,t,n,s,r=.5,a=!1,o="pbr",l=0){const{width:c,height:h,face:u,mottle:d,fineGrain:f,detail:g,crease:v,relief:m,mask:p,baseCool:S,baseHot:y,crackMap:_,screenRegion:C,imageData:A,ctx:R,bumpImageData:L,bumpCtx:x,roughImageData:M,roughCtx:w}=i,I=A.data,D=L.data,z=M.data,B=o==="pbr"&&!a,N=o==="pixel"?3:1;let W=0;for(let J=0;J<t.length;J+=1)t[J]>W&&(W=t[J]);const K=e==="phone"&&u==="A"&&Math.max(W,l)>.24&&y?y:S;for(let J=0;J<h;J+=1){const re=N>1?Math.floor(J/N)*N:J,ue=re/Math.max(1,h-1),Ee=N>1?Math.floor(J/N):J;for(let q=0;q<c;q+=1){const ae=N>1?Math.floor(q/N)*N:q,fe=ae/Math.max(1,c-1),te=N>1?Math.floor(q/N):q,he=J*c+q,De=re*c+ae,Pe=mv(t,n,s,fe,ue),qe=Me((Pe-.18)/.54,0,1),X=Me(Pe+d[De]*(.11+qe*.26)+f[De]*qe*.08,0,1.5);let G;const P=g[De],be=v[De];if(K){const de=De*4,oe={r:K[de],g:K[de+1],b:K[de+2]},Ie=o==="cel"?cc(e,X):o==="pixel"?hc(e,X,te,Ee):lc(e,X),pe=C!==null&&C[De]===1;if(e==="phone"&&u==="A"){const E=Me((X-.22)/.78,0,.76),b=o==="cel"?X<.72?{r:238,g:184,b:84}:X<1.08?{r:214,g:132,b:36}:{r:34,g:24,b:22}:ht({r:224,g:158,b:56},{r:148,g:76,b:20},Me((X-.45)/.62,0,1));if(G=ht(oe,b,E),X>1.02){const V=Me((X-1.02)/.24,0,1),j=Me(V*1.18+d[De]*.5,0,1);j>.28&&(G=ht(G,{r:16,g:14,b:16},Me((j-.28)*1.45,0,.96))),pe&&j>.22&&j<.44&&Math.abs(f[De])>.32&&(G=f[De]>0?{r:64,g:255,b:142}:{r:255,g:64,b:168});const ne=_?_[De]:0;ne>.16&&V>.08&&(G=ht(G,{r:242,g:246,b:255},Me(ne*(.65+V*.55),0,.94)))}}else if(e==="tv"&&u==="A")if(pe){const E=jn(te+Math.round(Pe*7),Ee,303),b=Me((X-.24)/.52,0,.72),V=E>.5?235:46,j=ht(oe,{r:V,g:V*.96,b:V*.88},b*.55),ne=Me((X-.34)/.68,0,.78);if(G=ht(j,Ie,ne),X>1.06){const Q=Me((X-1.06)/.24,0,1);G=ht(G,{r:20,g:18,b:18},Q*.92)}}else{const E=Me((X-.16)/.74,0,.88);G=ht(oe,Ie,E)}else if(e==="mini-pan"){const E=Me((X-.18)/.66,0,.82);G=ht(oe,Ie,E),X>.65&&X<1.12&&(G=ht(G,{r:224,g:146,b:44},P*.28))}else if(e==="gyoza"){const E=Me((X-.14)/.72,0,.88);if(G=ht(oe,Ie,E),be>.22){const b=X>.72?{r:102,g:48,b:14}:{r:162,g:128,b:82};G=ht(G,b,Me((be-.22)*.65,0,.5))}}else{const E=Me((X-.16)/.72,0,.84);G=ht(oe,Ie,E)}if(o==="cel"&&r>.1&&X<1.08)Math.exp(-Math.pow((fe-.28)*9.5,2)-Math.pow((ue-.24)*11.5,2))+Math.exp(-Math.pow((fe-.42)*15,2)-Math.pow((ue-.18)*15,2))*.65>.48&&(G=ht(G,{r:255,g:252,b:240},.52));else if(o==="pixel")G={r:Math.round(G.r/24)*24,g:Math.round(G.g/24)*24,b:Math.round(G.b/24)*24};else if(o==="pbr"){const E=f[De]*qe*18;if(G.r=Me(G.r+E,0,255),G.g=Me(G.g+E*.84,0,255),G.b=Me(G.b+E*.62,0,255),r>.05&&X<1.14){const b=Math.max(0,d[De]+.14)*r*(1-Me((X-.9)/.28,0,1));G.r=Math.min(255,G.r+b*36),G.g=Math.min(255,G.g+b*26),G.b=Math.min(255,G.b+b*12)}}}else if(o==="cel"){if(G=cc(e,X),e==="steak"&&P>.25){const de=X<.7?{r:252,g:236,b:214}:X<1.15?{r:236,g:176,b:86}:{r:108,g:58,b:28};G=ht(G,de,P>.48?.85:.45)}else if(e==="gyoza"&&P>.2){const de=u==="A"?X>.56?{r:216,g:126,b:32}:{r:255,g:244,b:212}:X>.68?{r:204,g:112,b:28}:{r:255,g:250,b:236};G=ht(G,de,.42)}be>.3&&(G=ht(G,e==="gyoza"?{r:96,g:64,b:38}:{r:58,g:38,b:26},Me((be-.3)*1.45,0,.76))),r>.1&&X<1.08&&Math.exp(-Math.pow((fe-.32)*8.5,2)-Math.pow((ue-.32)*11,2))+Math.exp(-Math.pow((fe-.46)*15,2)-Math.pow((ue-.26)*15,2))*.7>.42&&(G=ht(G,{r:255,g:252,b:238},.75))}else if(o==="pixel")G=hc(e,X,te,Ee),e==="steak"&&P>.38?G=X<.72?{r:244,g:226,b:204}:{r:218,g:158,b:74}:e==="gyoza"&&be>.42&&(G=X>.7?{r:126,g:64,b:20}:{r:194,g:176,b:142}),r>.15&&X<1.12&&d[De]>.25&&(te+Ee&3)===0&&(G={r:Math.min(255,G.r+42),g:Math.min(255,G.g+34),b:Math.min(255,G.b+16)});else{if(G=lc(e,X),e==="steak"&&P>.01){const oe=X<.72?ht({r:246,g:232,b:216},{r:222,g:164,b:84},X/.72):ht({r:222,g:164,b:84},{r:86,g:42,b:16},(X-.72)/.6);G=ht(G,oe,P*(X>1.2?.32:.82))}else if(e==="gyoza"&&P>.01){const oe=u==="A"?X>.5?{r:194,g:108,b:26}:{r:252,g:242,b:216}:X>.65?{r:184,g:98,b:24}:{r:255,g:249,b:236};if(G=ht(G,oe,P*.48),be>.05){const Ie=X>.75?{r:106,g:50,b:16}:{r:178,g:158,b:126};G=ht(G,Ie,be*.64)}}const de=f[De]*qe*26;if(G.r=Me(G.r+de,0,255),G.g=Me(G.g+de*.82,0,255),G.b=Me(G.b+de*.58,0,255),r>.05&&X<1.16){const oe=Math.max(0,d[De]+.16)*r*(1-Me((X-.92)/.28,0,1));G.r=Math.min(255,G.r+oe*44),G.g=Math.min(255,G.g+oe*32),G.b=Math.min(255,G.b+oe*14)}}const se=he*4;if(I[se]=G.r,I[se+1]=G.g,I[se+2]=G.b,I[se+3]=a?Math.round(p[he]*255):255,B){const de=qe*(.35+f[he]*.55+Math.abs(d[he])*.45),oe=X>1.12?Me((X-1.12)/.25,0,1)*(.28-f[he]*.4):0,Ie=_&&X>1.04?_[he]*.4:0,pe=Me(m[he]*.62+de*.46-oe*.35-Ie,0,1),E=Math.round(pe*255);D[se]=E,D[se+1]=E,D[se+2]=E,D[se+3]=255;let b;e==="phone"&&u==="A"&&X<.4?b=Jt(.1,.26,X/.4):X<.45?b=Jt(.24,.34,X/.45):X<1.05?b=Jt(.34,.52,(X-.45)/.6):b=Jt(.52,.94,Me((X-1.05)/.26,0,1)),e==="steak"?b=Me(b-P*.12+f[he]*.08,.16,.96):e==="mini-pan"?b=Me(b+.16+f[he]*.1-r*.08,.28,.96):b=Me(b+f[he]*.08-r*.06,.08,.96);const V=Math.round(b*255);z[se]=V,z[se+1]=V,z[se+2]=V,z[se+3]=255}}}R.putImageData(A,0,0),B&&(x.putImageData(L,0,0),w.putImageData(M,0,0))}function dc(i,e,t,n="pbr"){const s=i.width,r=i.height,a=e.kind==="phone"?Math.max(s,120):Math.max(s,128),o=e.kind==="phone"?Math.max(r,210):Math.max(r,96),l=gv(e.kind,e.seed+(t==="B"?77:0),a,o,t),c=t==="A"?e.faceA:e.faceB,h=t==="A"?e.faceB:e.faceA;let u=0;for(let v=0;v<h.length;v+=1)h[v]>u&&(u=h[v]);vv(l,e.kind,c,e.cols,e.rows,.38,!1,n,u);const d=i.getContext("2d");if(!d)return;d.clearRect(0,0,s,r),d.imageSmoothingEnabled=n!=="pixel",d.save();const f=n==="cel"?"#1C1917":"rgba(28, 23, 21, 0.34)",g=n==="cel"?2.4:1.8;if(e.kind==="steak")d.beginPath(),d.moveTo(s*.12,r*.42),d.bezierCurveTo(s*.08,r*.14,s*.36,r*.05,s*.62,r*.12),d.bezierCurveTo(s*.88,r*.18,s*.96,r*.46,s*.88,r*.68),d.bezierCurveTo(s*.78,r*.92,s*.5,r*.88,s*.36,r*.82),d.bezierCurveTo(s*.18,r*.88,s*.06,r*.68,s*.12,r*.42),d.closePath(),d.clip(),d.drawImage(l.canvas,0,0,s,r),d.strokeStyle=f,d.lineWidth=g,d.stroke();else if(e.kind==="gyoza")d.beginPath(),d.moveTo(s*.04,r*.74),d.bezierCurveTo(s*.12,r*.18,s*.36,r*.06,s*.5,r*.08),d.bezierCurveTo(s*.64,r*.06,s*.88,r*.18,s*.96,r*.74),d.bezierCurveTo(s*.82,r*.88,s*.66,r*.64,s*.5,r*.64),d.bezierCurveTo(s*.34,r*.64,s*.18,r*.88,s*.04,r*.74),d.closePath(),d.clip(),d.drawImage(l.canvas,0,0,s,r),d.strokeStyle=f,d.lineWidth=g,d.stroke();else if(e.kind==="phone"){const v=Math.min(s*.58,r*.56),m=r*.92,p=(s-v)*.5,S=(r-m)*.5;bt(d,p,S,v,m,v*.18),d.clip(),d.drawImage(l.canvas,p,S,v,m),d.strokeStyle=f,d.lineWidth=g,d.stroke()}else if(e.kind==="tv"){d.strokeStyle="#383532",d.lineWidth=2,d.beginPath(),d.moveTo(s*.5,r*.22),d.lineTo(s*.34,r*.05),d.moveTo(s*.5,r*.22),d.lineTo(s*.66,r*.05),d.stroke(),d.fillStyle="#383532",d.beginPath(),d.arc(s*.34,r*.05,2.2,0,Math.PI*2),d.arc(s*.66,r*.05,2.2,0,Math.PI*2),d.fill();const v=s*.14,m=r*.2,p=s*.72,S=r*.72;bt(d,v,m,p,S,10),d.clip(),d.drawImage(l.canvas,v,m,p,S),d.strokeStyle=f,d.lineWidth=g,d.stroke()}else{const v=Math.min(s*.34,r*.42),m=s*.4,p=r*.5;bt(d,m+v*.76,p-v*.18,v*.92,v*.36,v*.16),d.fillStyle="#2B3037",d.fill(),d.strokeStyle=f,d.lineWidth=1.4,d.stroke(),d.beginPath(),d.ellipse(m+v*1.46,p,v*.11,v*.06,0,0,Math.PI*2),d.fillStyle="#ECE6DA",d.fill(),d.beginPath(),d.arc(m,p,v,0,Math.PI*2),d.clip(),d.drawImage(l.canvas,m-v,p-v,v*2,v*2),d.strokeStyle=f,d.lineWidth=g,d.stroke()}d.restore()}function xv(i){switch(i){case"steak":return 0;case"gyoza":return 1;case"phone":return 2;case"tv":return 3;case"mini-pan":return 4}}function fc(i,e){const t=new Uint8Array(i*e*4);for(let s=0;s<i*e;s+=1)t[s*4+3]=255;const n=new Er(t,i,e,Vt,jt);return n.minFilter=Tt,n.magFilter=Tt,n.wrapS=Nn,n.wrapT=Nn,n.generateMipmaps=!1,n.flipY=!1,n.colorSpace=rn,n.needsUpdate=!0,{texture:n,data:t}}function hr(i,e){const{data:t,texture:n}=i,s=e.length;let r=0,a=0,o=!1;for(let l=0;l<s;l+=1){const c=e[l];a+=c,c>r&&(r=c);const h=c<=0?0:c>=1.5?1:c/1.5,u=Math.round(h*255),d=l*4;t[d]!==u&&(t[d]=u,t[d+1]=u,t[d+2]=u,o=!0)}return o&&(n.needsUpdate=!0),{maxCook:r,avgCook:s>0?a/s:0,changed:o}}const _v=`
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
`;function Mv(i){const e=i==="pbr"?0:i==="cel"?1:2;return`
vec2 szUv = clamp(vMaillardUv, 0.0, 1.0);
vec2 szSampleUv = szUv;
#if ${e} == 2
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
#if ${e} == 0
  float szBlisterDelta = szBlister * szSearAct * 0.065;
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
`}function va(i,e,t){const n=`sizzle-maillard-${e}-v1`;i.customProgramCacheKey=()=>n,i.onBeforeCompile=s=>{s.uniforms.uThermalMap=t.uThermalMap,s.uniforms.uAuxMap=t.uAuxMap,s.uniforms.uGridSize=t.uGridSize,s.uniforms.uFoodKind=t.uFoodKind,s.uniforms.uFaceIndex=t.uFaceIndex,s.uniforms.uSeed=t.uSeed,s.uniforms.uTime=t.uTime,s.uniforms.uOilSheen=t.uOilSheen,s.uniforms.uAmbientHeat=t.uAmbientHeat,s.uniforms.uMaxCook=t.uMaxCook,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vMaillardUv;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMaillardUv = uv;`);let r=s.fragmentShader.replace("#include <common>",`#include <common>
${_v}`).replace("#include <map_fragment>",Mv(e)).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += szEmissive;`);e==="pbr"&&(r=r.replace("#include <roughnessmap_fragment>","float roughnessFactor = szRoughness;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = szPerturbNormal(-vViewPosition, normal, szBumpHeight, faceDirection);`)),s.fragmentShader=r}}function pc(i){const e={uThermalMap:{value:i.thermalTex},uAuxMap:{value:i.auxTex},uGridSize:{value:new ee(i.cols,i.rows)},uFoodKind:{value:xv(i.kind)},uFaceIndex:{value:i.face==="A"?0:1},uSeed:{value:i.seed},uTime:{value:0},uOilSheen:{value:.54},uAmbientHeat:{value:0},uMaxCook:{value:0}},t=new uh({map:i.baseTex,roughness:.42,metalness:i.kind==="mini-pan"?i.face==="A"?.36:.42:i.kind==="phone"?i.face==="A"?.14:.26:.02,clearcoat:i.kind==="phone"&&i.face==="A"?.65:.18,clearcoatRoughness:.24,envMapIntensity:i.kind==="phone"?1.2:.9});va(t,"pbr",e);const n=new St({map:i.baseTex,gradientMap:i.celGradientMap});va(n,"cel",e);const s=new St({map:i.baseTex,gradientMap:i.pixelGradientMap});return va(s,"pixel",e),{pbr:t,cel:n,pixel:s,uniforms:e}}const xa=`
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
  wallMask = 1.0 - smoothstep(${(pn*.89).toFixed(3)}, ${(pn*.945).toFixed(3)}, panR);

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
`;function yv(){const i={uTime:{value:0},uOilCenter:{value:new ee(0,0)},uOilRadius:{value:.48},uOilFlow:{value:new ee(0,0)},uSizzleHeat:{value:.5},uOpacity:{value:1},uFoodContacts:{value:[new et,new et,new et,new et]},uContactCount:{value:0}},e=new uh({color:16763992,roughness:.04,metalness:.06,clearcoat:1,clearcoatRoughness:.02,ior:1.47,reflectivity:1,envMapIntensity:2.5,transparent:!0,opacity:.92,depthWrite:!1});e.customProgramCacheKey=()=>"sizzle-oil-pbr-v1",e.onBeforeCompile=s=>{s.uniforms.uTime=i.uTime,s.uniforms.uOilCenter=i.uOilCenter,s.uniforms.uOilRadius=i.uOilRadius,s.uniforms.uOilFlow=i.uOilFlow,s.uniforms.uSizzleHeat=i.uSizzleHeat,s.uniforms.uOpacity=i.uOpacity,s.uniforms.uFoodContacts=i.uFoodContacts,s.uniforms.uContactCount=i.uContactCount,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPanXZ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPanXZ = vec2(position.x, -position.y);`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
${xa}`).replace("#include <map_fragment>",`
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
totalEmissiveRadiance += szOilEmissive;`)};const t=new gn({uniforms:{uTime:i.uTime,uOilCenter:i.uOilCenter,uOilRadius:i.uOilRadius,uOilFlow:i.uOilFlow,uSizzleHeat:i.uSizzleHeat,uOpacity:i.uOpacity,uFoodContacts:i.uFoodContacts,uContactCount:i.uContactCount},vertexShader:`
      varying vec2 vPanXZ;
      void main() {
        vPanXZ = vec2(position.x, -position.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${xa}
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
    `,transparent:!0,depthWrite:!1,toneMapped:!1}),n=new gn({uniforms:{uTime:i.uTime,uOilCenter:i.uOilCenter,uOilRadius:i.uOilRadius,uOilFlow:i.uOilFlow,uSizzleHeat:i.uSizzleHeat,uOpacity:i.uOpacity,uFoodContacts:i.uFoodContacts,uContactCount:i.uContactCount},vertexShader:`
      varying vec2 vPanXZ;
      void main() {
        vPanXZ = vec2(position.x, -position.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${xa}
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
    `,transparent:!0,depthWrite:!1,toneMapped:!1});return{pbr:e,cel:t,pixel:n,uniforms:i}}function In(i,e,t){return i<e?e:i>t?t:i}function mc(i){const e=i.length,t=new Uint8Array(e*4);for(let s=0;s<e;s+=1){const r=In(Math.round(i[s]),0,255);t[s*4]=r,t[s*4+1]=r,t[s*4+2]=r,t[s*4+3]=255}const n=new Er(t,e,1,Vt);return n.minFilter=tt,n.magFilter=tt,n.generateMipmaps=!1,n.colorSpace=rn,n.needsUpdate=!0,n}function _a(i,e){const t=i.getAttribute("position"),n=i.getAttribute("normal");let s=null,r=n;r||(s=i.clone(),s.computeVertexNormals(),r=s.getAttribute("normal"));const a=new Map,o=t.count,l=new Array(o);for(let u=0;u<o;u+=1){const d=t.getX(u),f=t.getY(u),g=t.getZ(u),v=`${Math.round(d*2e3)},${Math.round(f*2e3)},${Math.round(g*2e3)}`;l[u]=v;const m=r.getX(u),p=r.getY(u),S=r.getZ(u),y=a.get(v);y?(y[0]+=m,y[1]+=p,y[2]+=S):a.set(v,[m,p,S])}const c=new Float32Array(o*3);for(let u=0;u<o;u+=1){const d=a.get(l[u]),f=Math.hypot(d[0],d[1],d[2])||1;c[u*3]=t.getX(u)+d[0]/f*e,c[u*3+1]=t.getY(u)+d[1]/f*e,c[u*3+2]=t.getZ(u)+d[2]/f*e}const h=new Xt;return h.setAttribute("position",new Wt(c,3)),i.index&&h.setIndex(i.index.clone()),s&&s.dispose(),h}function Sv(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d"),n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d");t.fillStyle="#ECE6DA",t.fillRect(0,0,256,256),s.fillStyle="#808080",s.fillRect(0,0,256,256);for(let l=0;l<256;l+=3){const c=l%6===0;t.fillStyle=c?"rgba(126, 110, 90, 0.07)":"rgba(255, 252, 245, 0.2)",t.fillRect(0,l,256,1),s.fillStyle=c?"#6e6e6e":"#969696",s.fillRect(0,l,256,1)}for(let l=0;l<256;l+=3){const c=l%6===0;t.fillStyle=c?"rgba(122, 106, 86, 0.06)":"rgba(255, 250, 240, 0.16)",t.fillRect(l,0,1,256),s.fillStyle=c?"#707070":"#909090",s.fillRect(l,0,1,256)}let r=4219;for(let l=0;l<820;l+=1){r=r*16807%2147483647;const c=r%256;r=r*16807%2147483647;const h=r%256;t.fillStyle=l%2===0?"rgba(105, 90, 72, 0.08)":"rgba(255, 255, 255, 0.12)",t.fillRect(c,h,2,1)}const a=new Rt(e);a.wrapS=It,a.wrapT=It,a.repeat.set(9,9),a.colorSpace=ct;const o=new Rt(n);return o.wrapS=It,o.wrapT=It,o.repeat.set(9,9),{map:a,bumpMap:o}}function bv(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.fillStyle="#F6F0E1",t.fillRect(0,0,256,256),t.fillStyle="rgba(218, 194, 158, 0.34)",t.fillRect(0,0,256,64),t.fillRect(0,128,256,64),t.fillRect(0,0,64,256),t.fillRect(128,0,64,256),t.strokeStyle="rgba(92, 74, 58, 0.24)",t.lineWidth=1.6;for(const r of[0,64,128,192]){t.beginPath();for(let a=0;a<=256;a+=16){const o=Math.sin(a*.08+r)*1.1;a===0?t.moveTo(a,r+o):t.lineTo(a,r+o)}t.stroke(),t.beginPath();for(let a=0;a<=256;a+=16){const o=Math.cos(a*.08+r)*1.1;a===0?t.moveTo(r+o,a):t.lineTo(r+o,a)}t.stroke()}let n=31337;t.fillStyle="rgba(84, 68, 52, 0.08)";for(let r=0;r<420;r+=1){n=n*16807%2147483647;const a=n%256;n=n*16807%2147483647;const o=n%256;t.fillRect(a,o,2,2)}const s=new Rt(e);return s.wrapS=It,s.wrapT=It,s.repeat.set(8,8),s.colorSpace=ct,s}function Tv(){const e=document.createElement("canvas");e.width=32,e.height=32;const t=e.getContext("2d"),n=16;for(let r=0;r<2;r+=1)for(let a=0;a<2;a+=1){const o=(a+r)%2===0;t.fillStyle=o?"#EFE4CF":"#DFCFAF",t.fillRect(a*n,r*n,n,n),t.fillStyle=o?"#F8F0DF":"#E9DCBE",t.fillRect(a*n,r*n,n,1),t.fillRect(a*n,r*n,1,n),t.fillStyle=o?"#D6C6A6":"#C8B592",t.fillRect(a*n,r*n+n-1,n,1),t.fillRect(a*n+n-1,r*n,1,n)}const s=new Rt(e);return s.wrapS=It,s.wrapT=It,s.repeat.set(14,14),s.minFilter=tt,s.magFilter=tt,s.generateMipmaps=!1,s.colorSpace=ct,s}function Ev(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d"),n=t.createImageData(256,256),s=document.createElement("canvas");s.width=256,s.height=256;const r=s.getContext("2d"),a=r.createImageData(256,256);let o=9001;for(let L=0;L<256;L+=1)for(let x=0;x<256;x+=1){o=o*16807%2147483647;const M=o%255/255,w=Math.sin(x*.22+Math.cos(L*.17)*2.1)*.5+Math.cos(L*.24-Math.sin(x*.19)*1.9)*.5,I=M<.08?-.35:0,D=In(Math.round((.52+(M-.5)*.62+w*.14+I)*255),10,250),z=In(Math.round((.54+(1-M)*.24-w*.06)*255),85,225),B=(L*256+x)*4;n.data[B]=D,n.data[B+1]=D,n.data[B+2]=D,n.data[B+3]=255,a.data[B]=z,a.data[B+1]=z,a.data[B+2]=z,a.data[B+3]=255}t.putImageData(n,0,0),r.putImageData(a,0,0);const l=new Rt(e);l.wrapS=It,l.wrapT=It,l.repeat.set(7,7);const c=new Rt(s);c.wrapS=It,c.wrapT=It,c.repeat.set(7,7);const h=256,u=document.createElement("canvas");u.width=h,u.height=h;const d=u.getContext("2d"),f=d.createImageData(h,h),g=document.createElement("canvas");g.width=h,g.height=h;const v=g.getContext("2d"),m=v.createImageData(h,h),p=document.createElement("canvas");p.width=h,p.height=h;const S=p.getContext("2d"),y=S.createImageData(h,h);let _=17731;for(let L=0;L<h;L+=1){const x=L/(h-1)*2-1;for(let M=0;M<h;M+=1){const w=M/(h-1)*2-1,I=Math.hypot(w,x),D=Math.atan2(x,w);_=_*16807%2147483647;const z=_%255/255,B=Math.sin(I*110)*.5+.5,N=Math.sin(w*5.2+Math.cos(x*4.4))*.5+.5,W=In(1-I*.88,0,1),k=18+z*9+B*3+(1-W)*8,K=3,J=(L*h+M)*4;f.data[J]=In(Math.round(k+W*2),14,46),f.data[J+1]=In(Math.round(k+1),15,48),f.data[J+2]=In(Math.round(k+K),18,54),f.data[J+3]=255;const re=In(.26+(1-W)*.3+(z-.5)*.16-N*.06,.18,.8),ue=Math.round(re*255);m.data[J]=ue,m.data[J+1]=ue,m.data[J+2]=ue,m.data[J+3]=255;const Ee=In(.5+(z-.5)*.44+(B-.5)*.14+Math.sin(D*14+I*18)*.04,.08,.92),q=Math.round(Ee*255);y.data[J]=q,y.data[J+1]=q,y.data[J+2]=q,y.data[J+3]=255}}d.putImageData(f,0,0),v.putImageData(m,0,0),S.putImageData(y,0,0);const C=new Rt(u);C.colorSpace=ct;const A=new Rt(g),R=new Rt(p);return{bumpMap:l,roughnessMap:c,floorMap:C,floorRoughnessMap:A,floorBumpMap:R}}function wv(){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d"),n=t.createImageData(64,64);let s=6021;for(let a=0;a<4096;a+=1){s=s*16807%2147483647;const o=s%100,l=o<18?30:o>84?58:42,c=a*4;n.data[c]=l,n.data[c+1]=l+2,n.data[c+2]=l+7,n.data[c+3]=255}t.putImageData(n,0,0);const r=new Rt(e);return r.wrapS=It,r.wrapT=It,r.repeat.set(3,3),r.minFilter=tt,r.magFilter=tt,r.generateMipmaps=!1,r.colorSpace=ct,r}function Oi(i,e,t){const s=document.createElement("canvas");s.width=128,s.height=128;const r=s.getContext("2d"),a=r.createRadialGradient(128/2,128/2,2,128/2,128/2,128/2);a.addColorStop(0,i),a.addColorStop(.5,e),a.addColorStop(1,t),r.fillStyle=a,r.fillRect(0,0,128,128);const o=new Rt(s);return o.colorSpace=ct,o}function Av(){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d"),n=64/2,s=t.createRadialGradient(n-4,n-4,2,n,n,n-4);s.addColorStop(0,"rgba(255, 252, 232, 0.92)"),s.addColorStop(.45,"rgba(255, 224, 134, 0.52)"),s.addColorStop(.82,"rgba(242, 184, 75, 0.85)"),s.addColorStop(1,"rgba(242, 184, 75, 0.0)"),t.fillStyle=s,t.beginPath(),t.arc(n,n,n-3,0,Math.PI*2),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.96)",t.beginPath(),t.arc(n-7,n-7,5,0,Math.PI*2),t.fill();const r=new Rt(e);return r.colorSpace=ct,r}function gc(i,e,t){const s=document.createElement("canvas");s.width=128,s.height=128;const r=s.getContext("2d"),a=[[64,58,30],[42,68,22],[86,68,22],[54,78,22],[76,78,20]];r.fillStyle=t;for(const[l,c,h]of a)r.beginPath(),r.arc(l,c,h+5,0,Math.PI*2),r.fill();r.fillStyle=i;for(const[l,c,h]of a)r.beginPath(),r.arc(l,c,h,0,Math.PI*2),r.fill();r.fillStyle=e,r.beginPath(),r.arc(64,80,26,.1*Math.PI,.9*Math.PI),r.fill();const o=new Rt(s);return o.colorSpace=ct,o}function Cv(){const e=document.createElement("canvas");e.width=96,e.height=96;const t=e.getContext("2d"),n=96/2,s=(a,o)=>{t.beginPath();for(let l=0;l<8;l+=1){const c=l/8*Math.PI*2-Math.PI/2,h=l%2===0?a:o,u=n+Math.cos(c)*h,d=n+Math.sin(c)*h;l===0?t.moveTo(u,d):t.lineTo(u,d)}t.closePath()};s(42,16),t.fillStyle="#1C1917",t.fill(),s(34,12),t.fillStyle="#FFCE47",t.fill(),s(19,7),t.fillStyle="#FFFDF2",t.fill();const r=new Rt(e);return r.colorSpace=ct,r}function ur(i,e,t){const s=document.createElement("canvas");s.width=8,s.height=8;const r=s.getContext("2d");t==="square"?(r.fillStyle=e,r.fillRect(1,1,6,6),r.fillStyle=i,r.fillRect(2,2,4,4)):(r.fillStyle=e,r.fillRect(2,1,4,6),r.fillRect(1,2,6,4),r.fillStyle=i,r.fillRect(2,2,4,4));const a=new Rt(s);return a.minFilter=tt,a.magFilter=tt,a.generateMipmaps=!1,a.colorSpace=ct,a}function Rv(i,e,t){return new gn({uniforms:{tDiffuse:{value:i},uResolution:{value:new ee(e,t)},uColorSteps:{value:22},uDitherStrength:{value:.62}},vertexShader:`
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
    `,depthTest:!1,depthWrite:!1,toneMapped:!1})}function mt(i,e,t){return i<e?e:i>t?t:i}function vc(i,e){if(!i)return e;const t=Number.parseFloat(i.trim());return Number.isFinite(t)&&t>=0?t:e}function _o(i,e,t){const n=Math.min(t,i*.9,e*.9),s=new ts;return s.moveTo(-i+n,-e),s.lineTo(i-n,-e),s.quadraticCurveTo(i,-e,i,-e+n),s.lineTo(i,e-n),s.quadraticCurveTo(i,e,i-n,e),s.lineTo(-i+n,e),s.quadraticCurveTo(-i,e,-i,e-n),s.lineTo(-i,-e+n),s.quadraticCurveTo(-i,-e,-i+n,-e),s}function Pv(i,e,t){if(i==="phone")return _o(e,t,e*.28);if(i==="tv")return _o(e,t,Math.min(e,t)*.22);if(i==="mini-pan"){const s=new ts;return s.absarc(0,0,e,0,Math.PI*2,!1),s}const n=new ts;return i==="steak"?(n.moveTo(-e*.84,-t*.14),n.bezierCurveTo(-e*.96,t*.56,-e*.42,t*.98,e*.16,t*.86),n.bezierCurveTo(e*.78,t*.74,e*1.02,t*.22,e*.84,-t*.34),n.bezierCurveTo(e*.66,-t*.86,e*.08,-t*.78,-e*.22,-t*.68),n.bezierCurveTo(-e*.58,-t*.82,-e*.92,-t*.54,-e*.84,-t*.14)):(n.moveTo(-e*1.04,-t*.42),n.bezierCurveTo(-e*.9,t*.68,-e*.36,t*1.16,0,t*1.12),n.bezierCurveTo(e*.36,t*1.16,e*.9,t*.68,e*1.04,-t*.42),n.bezierCurveTo(e*.78,-t*.88,e*.38,-t*.48,0,-t*.44),n.bezierCurveTo(-e*.38,-t*.48,-e*.78,-t*.88,-e*1.04,-t*.42)),n}function Lv(i){const e=Pv(i.kind,i.halfW,i.halfH),t=i.kind==="phone"?.0085:i.kind==="tv"?.02:i.kind==="mini-pan"?.012:Math.min(i.thickness*.3,.024),n=Math.max(.008,i.thickness-t*2),s=new qi(e,{depth:n,bevelEnabled:!0,bevelThickness:t,bevelSize:t*(i.kind==="phone"?.65:.95),bevelSegments:i.kind==="phone"?2:3,curveSegments:i.kind==="gyoza"?32:i.kind==="mini-pan"?40:24});s.translate(0,0,-n*.5),s.rotateX(-Math.PI/2);const r=s.index!==null,a=r?s.toNonIndexed():s;if(r&&s.dispose(),i.kind==="gyoza"){const S=a.getAttribute("position");a.computeBoundingBox();const y=a.boundingBox,_=Math.max(.001,y.max.x-y.min.x),C=Math.max(.001,y.max.z-y.min.z),A=y.min.y,R=y.max.y,L=Math.max(.001,R-A);for(let x=0;x<S.count;x+=1){const M=S.getX(x),w=S.getY(x),I=S.getZ(x),D=mt((w-A)/L,0,1);if(D>.28){const z=mt((M-y.min.x)/_,0,1),B=mt((I-y.min.z)/C,0,1),N=Math.sin(z*Math.PI),W=Math.sin(mt(B,0,1)*Math.PI)*N,k=mt(1-Math.abs(B-.24)/.28,0,1)*N,K=Math.sin((z-.5)*7*Math.PI),J=(.018+K*.0085)*k,re=mt((D-.28)/.72,0,1),ue=w+(W*.038+J)*re;S.setY(x,ue),k>.1&&S.setZ(x,I+K*.0045*k*re)}}S.needsUpdate=!0}a.computeVertexNormals();const o=a.getAttribute("position"),l=a.getAttribute("normal"),c=o.count/3;a.computeBoundingBox();const h=a.boundingBox,u=Math.max(.001,h.max.x-h.min.x),d=Math.max(.001,h.max.z-h.min.z),f=[[],[],[]];for(let S=0;S<c;S+=1){const y=S*3,_=(l.getY(y)+l.getY(y+1)+l.getY(y+2))/3;_<-.52?f[0].push(S):_>.42?f[1].push(S):f[2].push(S)}const g=new Float32Array(o.count*3),v=new Float32Array(o.count*3),m=new Float32Array(o.count*2);let p=0;a.clearGroups();for(let S=0;S<3;S+=1){const y=f[S],_=p;for(let C=0;C<y.length;C+=1){const A=y[C];for(let R=0;R<3;R+=1){const L=A*3+R,x=o.getX(L),M=o.getY(L),w=o.getZ(L);g[p*3]=x,g[p*3+1]=M,g[p*3+2]=w,v[p*3]=l.getX(L),v[p*3+1]=l.getY(L),v[p*3+2]=l.getZ(L);const I=(x-h.min.x)/u,D=(w-h.min.z)/d,z=S===0?1-I:I,B=1-D;m[p*2]=mt(z,0,1),m[p*2+1]=mt(B,0,1),p+=1}}y.length>0&&a.addGroup(_,y.length*3,S)}return a.setAttribute("position",new Wt(g,3)),a.setAttribute("normal",new Wt(v,3)),a.setAttribute("uv",new Wt(m,2)),a}function dr(i,e){const t=e==="cel"?1.1:1,n=i==="steak"?new Re(12078148):i==="gyoza"?new Re(15919314):i==="phone"?new Re(10266272):i==="tv"?new Re(12956562):new Re(2632755);return t!==1&&n.multiplyScalar(t),n}function Dv(i,e){if(e==="cel")switch(i){case"steak":return new Re(10112286);case"gyoza":return new Re(14192180);case"phone":return new Re(12877872);case"tv":return new Re(13139500);case"mini-pan":return new Re(12086820)}switch(i){case"steak":return new Re(7223834);case"gyoza":return new Re(12944696);case"phone":return new Re(10906152);case"tv":return new Re(10905636);case"mini-pan":return new Re(10246687)}}function Iv(i){switch(i){case"phone":return[160,288];case"tv":return[192,160];case"mini-pan":return[160,160];case"gyoza":return[160,108];default:return[128,84]}}function Fv(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=128*.5,s=128*.52;t.fillStyle="#FFFFFF",t.beginPath();for(let o=0;o<=48;o+=1){const l=o/48*Math.PI*2,c=.92+.08*Math.sin(l*7)+.05*Math.cos(l*11),h=128*.45*c,u=128*.36*c,d=n+Math.cos(l)*h,f=s+Math.sin(l)*u;o===0?t.moveTo(d,f):t.lineTo(d,f)}t.closePath(),t.fill(),t.globalCompositeOperation="destination-out";let r=8841;for(let o=0;o<42;o+=1){r=r*16807%2147483647;const l=r%1e3/1e3*Math.PI*2;r=r*16807%2147483647;const c=.56+r%1e3/1e3*.34;r=r*16807%2147483647;const h=2.2+r%100/100*4.5,u=n+Math.cos(l)*128*.42*c,d=s+Math.sin(l)*128*.33*c;t.beginPath(),t.arc(u,d,h,0,Math.PI*2),t.fill()}t.globalCompositeOperation="source-over";const a=new Rt(e);return a.colorSpace=ct,a}function zv(i,e){const t=new Bn(i*2.42,e*2.34);return t.rotateX(-Math.PI/2),t}class Uv{container;renderer;scene;camera;envTex;hemiLight;sunKey;rimWarm;oilSpecLight;celGradientMap;pixelGradientMap;celOutlineMat;celFoodOutlineMat;panGroup;handleGroup;panFloorGlowMat;burnerGlowMat;oilMesh;oilStyleMats;plateGroup;resizeObserver=null;styledBindings=[];celOutlines=[];ownedTextures=[];ownedMaterials=[];ownedGeometries=[];foodGroup;foodVisuals=new Map;currentPresetKey="";particles=[];particleCursor=0;particleEmitAccum=0;bubbleEmitAccum=0;particleTexByStyle;foodShadowTex;gyozaSkirtTex;pixelTarget;pixelBlitScene;pixelBlitCamera;pixelBlitMat;pixelBufW=320;pixelBufH=240;artStyle;plateBlend=0;particleSeed=777;tmpWorldPos=new F;tmpCharColor=new Re(2300953);tmpVecA=new F;tmpVecB=new F;tmpVecC=new F;tmpPanCenter=new F;constructor(e,t="pbr"){this.container=e,this.artStyle=t,this.renderer=new cv({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Dc,this.renderer.toneMapping=za,this.renderer.toneMappingExposure=1.08,this.renderer.outputColorSpace=ct,this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.renderer.domElement.style.touchAction="none",this.container.appendChild(this.renderer.domElement),this.scene=new fo,this.scene.background=new Re("#ECE6DA");const n=new vo(this.renderer);this.envTex=n.fromScene(new hv,.04).texture,this.scene.environment=this.envTex,this.scene.environmentIntensity=.65,n.dispose(),this.camera=new Kt(34,1,.1,30),this.celGradientMap=this.trackTex(mc([84,186,255])),this.pixelGradientMap=this.trackTex(mc([72,138,204,255])),this.celOutlineMat=this.trackMat(new Jn({color:1841431,side:Ft})),this.celFoodOutlineMat=this.trackMat(new Jn({color:1841431,side:Ft})),this.hemiLight=new bf(16775920,10192752,.92),this.scene.add(this.hemiLight),this.sunKey=new Nl(16774110,2.05),this.sunKey.position.set(2.8,5.8,2.4),this.sunKey.castShadow=!0,this.sunKey.shadow.mapSize.set(1024,1024),this.sunKey.shadow.camera.near=1,this.sunKey.shadow.camera.far=14,this.sunKey.shadow.camera.left=-3,this.sunKey.shadow.camera.right=3,this.sunKey.shadow.camera.top=3,this.sunKey.shadow.camera.bottom=-3,this.sunKey.shadow.bias=-8e-4,this.scene.add(this.sunKey),this.rimWarm=new Nl(16763798,.72),this.rimWarm.position.set(-2.6,2.6,-2),this.scene.add(this.rimWarm),this.oilSpecLight=new fh(16774364,1.55,8),this.oilSpecLight.position.set(1.15,2.6,1.05),this.scene.add(this.oilSpecLight);const s=Sv();this.trackTex(s.map),this.trackTex(s.bumpMap);const r=this.trackTex(bv()),a=this.trackTex(Tv()),o=this.trackGeo(new Bn(20,20)),l={pbr:this.trackMat(new nn({map:s.map,bumpMap:s.bumpMap,bumpScale:.008,roughness:.9,metalness:0})),cel:this.trackMat(new St({map:r,gradientMap:this.celGradientMap})),pixel:this.trackMat(new St({map:a,gradientMap:this.pixelGradientMap}))},c=new Be(o,l[this.artStyle]);c.rotation.x=-Math.PI/2,c.position.y=-.46,c.receiveShadow=!0,this.scene.add(c),this.styledBindings.push({mesh:c,materials:l});const h=new vn;h.position.y=-.446;const u={pbr:this.trackMat(new nn({color:2369324,roughness:.78,metalness:.38})),cel:this.trackMat(new St({color:3488066,gradientMap:this.celGradientMap})),pixel:this.trackMat(new St({color:3290688,gradientMap:this.pixelGradientMap}))},d=this.trackGeo(new zn(.86,.022,10,48)),f=new Be(d,u[this.artStyle]);f.rotation.x=Math.PI/2,h.add(f),this.styledBindings.push({mesh:f,materials:u});const g=this.trackGeo(new zn(.46,.018,10,36)),v=new Be(g,u[this.artStyle]);v.rotation.x=Math.PI/2,h.add(v),this.styledBindings.push({mesh:v,materials:u});const m=this.trackGeo(new Hn(.026,.02,.88));for(let te=0;te<6;te+=1){const he=new Be(m,u[this.artStyle]);he.rotation.y=te/6*Math.PI,h.add(he),this.styledBindings.push({mesh:he,materials:u})}const p=this.trackTex(Oi("rgba(232, 83, 42, 0.76)","rgba(232, 118, 42, 0.30)","rgba(232, 83, 42, 0.0)"));this.burnerGlowMat=this.trackMat(new Jn({map:p,transparent:!0,depthWrite:!1,blending:Mr,opacity:.6}));const S=new Be(this.trackGeo(new Bn(2.15,2.15)),this.burnerGlowMat);S.rotation.x=-Math.PI/2,S.position.y=.005,h.add(S),this.scene.add(h),this.panGroup=new vn,this.scene.add(this.panGroup);const y=Ev();this.trackTex(y.bumpMap),this.trackTex(y.roughnessMap),this.trackTex(y.floorMap),this.trackTex(y.floorRoughnessMap),this.trackTex(y.floorBumpMap);const _=this.trackTex(wv()),C={pbr:this.trackMat(new nn({color:2106152,roughness:.88,roughnessMap:y.roughnessMap,metalness:.44,bumpMap:y.bumpMap,bumpScale:.022,envMapIntensity:.85})),cel:this.trackMat(new St({color:3488322,gradientMap:this.celGradientMap})),pixel:this.trackMat(new St({map:_,color:12765394,gradientMap:this.pixelGradientMap}))},A={pbr:this.trackMat(new nn({color:3093563,roughness:.68,roughnessMap:y.roughnessMap,metalness:.56,bumpMap:y.bumpMap,bumpScale:.015,envMapIntensity:1.05})),cel:this.trackMat(new St({color:4936028,gradientMap:this.celGradientMap})),pixel:this.trackMat(new St({map:_,color:14476012,gradientMap:this.pixelGradientMap}))},R={pbr:this.trackMat(new nn({map:y.floorMap,roughness:.92,roughnessMap:y.floorRoughnessMap,metalness:.36,bumpMap:y.floorBumpMap,bumpScale:.018,envMapIntensity:1.15})),cel:this.trackMat(new St({color:2961720,gradientMap:this.celGradientMap})),pixel:this.trackMat(new St({map:_,color:11449534,gradientMap:this.pixelGradientMap}))},L=[new ee(0,-.055),new ee(.94,-.055),new ee(1.06,.02),new ee(1.13,Un+.015),new ee(1.095,Un+.03),new ee(1.045,Un+.015),new ee(1.005,.06),new ee(.955,0),new ee(0,0)],x=this.trackGeo(new Ms(L,72)),M=new Be(x,C[this.artStyle]);M.castShadow=!0,M.receiveShadow=!0,this.panGroup.add(M),this.styledBindings.push({mesh:M,materials:C}),this.addCelOutline(M,x,.022);const w=this.trackGeo(new ys(.955,64)),I=new Be(w,R[this.artStyle]);I.rotation.x=-Math.PI/2,I.position.y=.002,I.receiveShadow=!0,this.panGroup.add(I),this.styledBindings.push({mesh:I,materials:R});const D=this.trackGeo(new zn(1.09,.022,12,72)),z=new Be(D,A[this.artStyle]);z.rotation.x=Math.PI/2,z.position.y=Un+.014,this.panGroup.add(z),this.styledBindings.push({mesh:z,materials:A}),this.addCelOutline(z,D,.016),this.handleGroup=new vn;const B=this.handleGroup;B.rotation.y=-Math.PI*.27;const N=new ts;N.moveTo(0,-.075),N.lineTo(.84,-.058),N.quadraticCurveTo(.98,0,.84,.058),N.lineTo(0,.075),N.closePath();const W=new wr;W.absellipse(.76,0,.075,.028,0,Math.PI*2,!1,0),N.holes.push(W);const k=this.trackGeo(new qi(N,{depth:.036,bevelEnabled:!0,bevelThickness:.012,bevelSize:.01,bevelSegments:2}));k.rotateX(-Math.PI/2);const K=new Be(k,A[this.artStyle]);K.position.set(1.05,Un-.01,0),K.rotation.z=.14,K.castShadow=!0,B.add(K),this.styledBindings.push({mesh:K,materials:A}),this.addCelOutline(K,k,.018);const J=this.trackGeo(new zn(.11,.024,10,24,Math.PI)),re=new Be(J,A[this.artStyle]);re.rotation.x=Math.PI/2,re.rotation.z=Math.PI/2,re.position.set(-1.07,Un-.01,0),re.castShadow=!0,B.add(re),this.styledBindings.push({mesh:re,materials:A}),this.addCelOutline(re,J,.016),this.panGroup.add(B);const ue=this.trackTex(Oi("rgba(232, 83, 42, 0.30)","rgba(210, 96, 36, 0.10)","rgba(232, 83, 42, 0.0)"));this.panFloorGlowMat=this.trackMat(new Jn({map:ue,transparent:!0,depthWrite:!1,blending:Mr,opacity:.45}));const Ee=new Be(this.trackGeo(new ys(pn*.92,48)),this.panFloorGlowMat);Ee.rotation.x=-Math.PI/2,Ee.position.y=.004,this.panGroup.add(Ee),this.oilStyleMats=yv(),this.trackMat(this.oilStyleMats.pbr),this.trackMat(this.oilStyleMats.cel),this.trackMat(this.oilStyleMats.pixel);const q={pbr:this.oilStyleMats.pbr,cel:this.oilStyleMats.cel,pixel:this.oilStyleMats.pixel};this.oilMesh=new Be(this.trackGeo(new ys(pn*.945,72)),q[this.artStyle]),this.oilMesh.rotation.x=-Math.PI/2,this.oilMesh.position.y=.008,this.panGroup.add(this.oilMesh),this.styledBindings.push({mesh:this.oilMesh,materials:q}),this.foodGroup=new vn,this.panGroup.add(this.foodGroup),this.plateGroup=this.createCeramicPlate(),this.plateGroup.position.set(0,-.445,0),this.plateGroup.visible=!1,this.scene.add(this.plateGroup);const ae=this.trackTex(Av());this.particleTexByStyle={pbr:{steam:this.trackTex(Oi("rgba(255, 251, 244, 0.56)","rgba(248, 242, 232, 0.22)","rgba(248, 242, 232, 0.0)")),smoke:this.trackTex(Oi("rgba(34, 28, 25, 0.78)","rgba(48, 40, 36, 0.36)","rgba(34, 28, 25, 0.0)")),spark:this.trackTex(Oi("rgba(255, 232, 148, 0.98)","rgba(244, 184, 72, 0.62)","rgba(242, 184, 75, 0.0)")),bubble:ae},cel:{steam:this.trackTex(gc("#FFFDF8","#E9E1D2","#1C1917")),smoke:this.trackTex(gc("#48403D","#292321","#141110")),spark:this.trackTex(Cv()),bubble:ae},pixel:{steam:this.trackTex(ur("#FFFDF6","#DED5C6","puff")),smoke:this.trackTex(ur("#3E3634","#1E1A18","puff")),spark:this.trackTex(ur("#FFF2A6","#F29F28","square")),bubble:this.trackTex(ur("#FFF8CC","#F2B84B","square"))}},this.foodShadowTex=this.trackTex(Oi("rgba(14, 12, 10, 0.62)","rgba(14, 12, 10, 0.28)","rgba(14, 12, 10, 0.0)")),this.gyozaSkirtTex=this.trackTex(Fv());for(let te=0;te<84;te+=1){const he=this.trackMat(new th({map:this.particleTexByStyle[this.artStyle].steam,transparent:!0,opacity:0,depthWrite:!1})),De=new Od(he);De.visible=!1,this.scene.add(De),this.particles.push({active:!1,kind:"steam",x:0,y:0,z:0,vx:0,vy:0,vz:0,age:0,life:1,scale0:.1,scale1:.4,sprite:De,mat:he})}this.pixelTarget=this.createPixelRenderTarget(this.pixelBufW,this.pixelBufH),this.pixelBlitScene=new fo,this.pixelBlitCamera=new Oo(-1,1,1,-1,0,1),this.pixelBlitMat=this.trackMat(Rv(this.pixelTarget.texture,this.pixelBufW,this.pixelBufH));const fe=new Be(this.trackGeo(new Bn(2,2)),this.pixelBlitMat);this.pixelBlitScene.add(fe),this.applyArtStyle(this.artStyle),this.resize(),window.addEventListener("resize",this.resize),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>{this.resize()}),this.resizeObserver.observe(this.container))}getDomElement(){return this.renderer.domElement}getArtStyle(){return this.artStyle}setArtStyle(e){this.artStyle!==e&&(this.artStyle=e,this.applyArtStyle(e))}applyArtStyle(e){e==="pbr"?(this.scene.background=new Re("#ECE6DA"),this.scene.environment=this.envTex,this.scene.environmentIntensity=.65,this.renderer.toneMapping=za,this.renderer.toneMappingExposure=1.08,this.hemiLight.intensity=.92,this.sunKey.intensity=2.05,this.rimWarm.intensity=.72,this.oilSpecLight.intensity=1.55,this.renderer.domElement.style.imageRendering="auto"):e==="cel"?(this.scene.background=new Re("#F5EFE0"),this.scene.environment=null,this.scene.environmentIntensity=0,this.renderer.toneMapping=yn,this.renderer.toneMappingExposure=1,this.hemiLight.intensity=.85,this.sunKey.intensity=1.85,this.rimWarm.intensity=.22,this.oilSpecLight.intensity=0,this.renderer.domElement.style.imageRendering="auto"):(this.scene.background=new Re("#E8DEC8"),this.scene.environment=null,this.scene.environmentIntensity=0,this.renderer.toneMapping=yn,this.renderer.toneMappingExposure=1,this.hemiLight.intensity=.82,this.sunKey.intensity=1.9,this.rimWarm.intensity=.35,this.oilSpecLight.intensity=0,this.renderer.domElement.style.imageRendering="pixelated");for(const r of this.styledBindings)r.mesh.material=r.materials[e];const t=e==="cel";for(const r of this.celOutlines)r.visible=t;const n=e==="pixel";for(const r of this.foodVisuals.values()){const a=r.styles[e];r.mesh.material=[a.matA,a.matB,a.matSide],r.outlineMesh.visible=t;for(const o of r.extraMeshes)o.mesh.material=o.mats[e],o.outline&&(o.outline.visible=t);r.gyozaSkirt&&(r.gyozaSkirt.mesh.material=r.gyozaSkirt.mats[e]),r.baseTexA.minFilter=n?tt:mn,r.baseTexA.magFilter=n?tt:Tt,r.baseTexA.generateMipmaps=!n,r.baseTexA.needsUpdate=!0,r.baseTexB.minFilter=n?tt:mn,r.baseTexB.magFilter=n?tt:Tt,r.baseTexB.generateMipmaps=!n,r.baseTexB.needsUpdate=!0}const s=this.particleTexByStyle[e];for(const r of this.particles)if(r.active){if(r.kind==="bubble"&&e==="cel"){r.active=!1,r.sprite.visible=!1;continue}r.mat.map=s[r.kind],r.mat.needsUpdate=!0}}resize=()=>{const e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight),n=e/t;this.renderer.setSize(e,t,!1),this.camera.aspect=n;const s=t>e?272:244,r=Math.max(180,Math.min(280,s)),a=Math.max(120,Math.round(r*n));if(a!==this.pixelBufW||r!==this.pixelBufH){this.pixelBufW=a,this.pixelBufH=r;const k=this.pixelTarget;this.pixelTarget=this.createPixelRenderTarget(a,r),this.pixelBlitMat.uniforms.tDiffuse.value=this.pixelTarget.texture,this.pixelBlitMat.uniforms.uResolution.value.set(a,r),k.dispose()}const o=typeof window<"u"?window.getComputedStyle(this.container):null,l=vc(o?.getPropertyValue("--hud-top-h"),e<=780?96:68),c=vc(o?.getPropertyValue("--hud-bottom-h"),e<=560?116:92),h=Math.max(t*.42,t-l-c),u=mt(h/t,.42,.96),d=mt((c-l)/t,-.35,.35),f=mt((1.45-n)/(1.45-.58),0,1),g=f*f*(3-2*f),v=as.lerp(-Math.PI*.18,-Math.PI*.35,g);this.handleGroup.rotation.y=v;const m=as.lerp(33,35.5,g),p=as.degToRad(as.lerp(58.5,62.5,g)),S=this.tmpVecA.set(0,Math.sin(p),Math.cos(p)).normalize(),y=this.tmpVecB.set(1,0,0),_=this.tmpVecC.crossVectors(S,y).normalize(),C=Math.tan(as.degToRad(m)*.5),A=C*u*.94,R=C*n*.94,L=this.tmpPanCenter.set(.06*(1-g),.1,.08),x=Math.cos(v),M=-Math.sin(v);let w=3.8;const I=(k,K,J)=>{const re=k-L.x,ue=K-L.y,Ee=J-L.z,q=re*y.x+ue*y.y+Ee*y.z,ae=re*_.x+ue*_.y+Ee*_.z,fe=re*S.x+ue*S.y+Ee*S.z,te=fe+Math.abs(q)/Math.max(.05,R),he=fe+Math.abs(ae)/Math.max(.05,A);te>w&&(w=te),he>w&&(w=he)},D=1.2;for(let k=0;k<16;k+=1){const K=k/16*Math.PI*2,J=Math.cos(K)*D,re=Math.sin(K)*D;I(J,.06,re),I(J,.44,re)}for(const k of[1.45,2.04]){const K=x*k,J=M*k;I(K-M*.08,.48,J+x*.08),I(K+M*.08,.48,J-x*.08)}I(-x*1.24,.42,-M*1.24),I(0,.92,0);const z=d*w*C,B=L.x-_.x*z,N=L.y-_.y*z,W=L.z-_.z*z;this.camera.fov=m,this.camera.position.set(B+S.x*w,N+S.y*w,W+S.z*w),this.camera.lookAt(B,N,W),this.camera.updateProjectionMatrix()};syncAndRender(e,t){const n=`${e.presetId}:${e.bodies.map(_=>_.id).join(",")}`;n!==this.currentPresetKey&&(this.rebuildFoodVisuals(e),this.currentPresetKey=n);const s=e.phase==="plated"?1:0;this.plateBlend+=(s-this.plateBlend)*Math.min(1,t*6.5);const r=this.plateBlend>.01;this.plateGroup.visible=r;const a=.14,o=-this.plateBlend*3.1;this.panGroup.position.set(o,a+e.panKickZ*.28,0),this.panGroup.rotation.set(e.tiltY*(1-this.plateBlend),0,-e.tiltX*(1-this.plateBlend)),r&&(this.plateGroup.position.set((1-this.plateBlend)*2.6,-.445,0),this.plateGroup.scale.setScalar(.96+.12*this.plateBlend));const l=.92+Math.sin(e.time*9)*.08,c=mt((e.panHeat-.35)/1.05,0,1);this.burnerGlowMat.opacity=(.22+c*.62)*l*(1-this.plateBlend),this.panFloorGlowMat.opacity=(.14+c*.42)*l*(1-this.plateBlend);const h=e.oil.radius*1.08,u=Math.max(.05,pn-h*.9),d=Math.hypot(e.oil.x,e.oil.y),f=d>u?e.oil.x/d*u:e.oil.x,g=d>u?e.oil.y/d*u:e.oil.y,v=this.oilStyleMats.uniforms;v.uTime.value=e.time,v.uOilCenter.value.set(f,g),v.uOilRadius.value=h,v.uOilFlow.value.set(e.oil.vx,e.oil.vy),v.uSizzleHeat.value=mt(e.events.sizzleIntensity+c*.38,0,1.5),v.uOpacity.value=1-this.plateBlend;const m=v.uFoodContacts.value;let p=0;for(let _=0;_<e.bodies.length&&p<4;_+=1){const C=e.bodies[_];if(C.escaped)continue;const A=mt(1-C.z/.06,0,1);A<=.01||(m[p].set(C.x,C.y,C.radius,A),p+=1)}v.uContactCount.value=p;const S=this.artStyle,y=e.phase==="plated"?.36:.54;for(const _ of e.bodies){const C=this.foodVisuals.get(_.id);if(!C)continue;const A=hr(C.thermalA,_.faceA),R=hr(C.thermalB,_.faceB),L=C.faceMatsA.uniforms;L.uTime.value=e.time,L.uOilSheen.value=y,L.uAmbientHeat.value=R.maxCook,L.uMaxCook.value=A.maxCook;const x=C.faceMatsB.uniforms;if(x.uTime.value=e.time,x.uOilSheen.value=y,x.uAmbientHeat.value=A.maxCook,x.uMaxCook.value=R.maxCook,A.changed||R.changed||e.tick<=2||e.phase==="plated"){const ue=A.avgCook,Ee=mt((A.avgCook+R.avgCook)*.5,0,1.3),q=C.styles[S].matSide,ae=dr(_.kind,S),fe=Dv(_.kind,S);q.color.copy(ae).lerp(fe,mt(Ee/.95,0,1)),Ee>1.05&&q.color.lerp(this.tmpCharColor,mt((Ee-1.05)/.35,0,.85));for(const te of C.extraMeshes){if(!te.toastable)continue;const he=te.mats[S],De=S==="cel"?te.baseCelColor:S==="pixel"?te.basePixelColor:te.basePbrColor;De&&(he.color.copy(De).lerp(fe,mt((Ee-.15)/.85,0,.78)),Ee>1.05&&he.color.lerp(this.tmpCharColor,mt((Ee-1.05)/.3,0,.85)))}if(C.gyozaSkirt){const te=C.gyozaSkirt.mats[S],he=new Re(16182486),De=new Re(14454058);te.color.copy(he).lerp(De,mt(ue/.78,0,1)),ue>1.04&&te.color.lerp(this.tmpCharColor,mt((ue-1.04)/.28,0,.9)),te.opacity=mt(.32+ue*.62,.32,.88)}}const M=_.thickness*.5,w=.562,I=_.kind==="mini-pan"?Math.max(0,Math.cos(_.flipAngle))*.048:0,D=_.escaped?_.x:_.x*(1-this.plateBlend*.22)-o*this.plateBlend,z=_.escaped?_.y:_.y*(1-this.plateBlend*.22),B=_.escaped?_.z+M:_.z+M+.013+I-this.plateBlend*w;C.root.position.set(D,B,z),C.root.rotation.order="YXZ",C.root.rotation.set(0,-_.yaw,_.flipAngle);const N=_.squash,W=1+N*.12,k=Math.max(.76,1-N*.2);C.mesh.scale.set(W,k,W);const K=Math.max(0,_.z);C.shadowMesh.visible=!_.escaped,C.shadowMesh.position.set(D,.011-this.plateBlend*w,z),C.shadowMesh.rotation.z=_.yaw;const J=1+K*.55;C.shadowMesh.scale.set(_.halfW*2.15*J,_.halfH*2.15*J,1);const re=S==="cel"?.52:.48;C.shadowMesh.material.opacity=mt(re-K*.45,.08,re)}this.panGroup.updateMatrixWorld(!0),this.updateParticles(e,t),this.artStyle==="pixel"?(this.renderer.setRenderTarget(this.pixelTarget),this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),this.renderer.render(this.pixelBlitScene,this.pixelBlitCamera)):(this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera))}dispose(){window.removeEventListener("resize",this.resize),this.resizeObserver?.disconnect(),this.clearFoodVisuals(),this.pixelTarget.dispose(),this.envTex.dispose();for(const e of this.ownedGeometries)e.dispose();for(const e of this.ownedMaterials)e.dispose();for(const e of this.ownedTextures)e.dispose();this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.removeChild(this.renderer.domElement)}trackTex(e){return this.ownedTextures.push(e),e}trackMat(e){return this.ownedMaterials.push(e),e}trackGeo(e){return this.ownedGeometries.push(e),e}addCelOutline(e,t,n){const s=this.trackGeo(_a(t,n)),r=new Be(s,this.celOutlineMat);r.visible=this.artStyle==="cel",e.add(r),this.celOutlines.push(r)}createPixelRenderTarget(e,t){return new ei(e,t,{minFilter:tt,magFilter:tt,generateMipmaps:!1,samples:0,type:jt})}createCeramicPlate(){const e=new vn,t={pbr:this.trackMat(new nn({color:16249834,roughness:.24,metalness:.02})),cel:this.trackMat(new St({color:16644334,gradientMap:this.celGradientMap})),pixel:this.trackMat(new St({color:16117728,gradientMap:this.pixelGradientMap}))},n={pbr:this.trackMat(new nn({color:14273461,roughness:.45,metalness:.02})),cel:this.trackMat(new St({color:13215868,gradientMap:this.celGradientMap})),pixel:this.trackMat(new St({color:13218962,gradientMap:this.pixelGradientMap}))},s=[new ee(0,0),new ee(.78,0),new ee(.95,.03),new ee(1.16,.115),new ee(1.14,.132),new ee(.92,.055),new ee(.72,.026),new ee(0,.022)],r=this.trackGeo(new Ms(s,64)),a=new Be(r,t[this.artStyle]);a.castShadow=!0,a.receiveShadow=!0,e.add(a),this.styledBindings.push({mesh:a,materials:t}),this.addCelOutline(a,r,.02);const o=this.trackGeo(new zn(1.145,.008,8,64)),l=new Be(o,n[this.artStyle]);return l.rotation.x=Math.PI/2,l.position.y=.128,e.add(l),this.styledBindings.push({mesh:l,materials:n}),e}clearFoodVisuals(){for(const e of this.foodVisuals.values()){this.foodGroup.remove(e.root),this.foodGroup.remove(e.shadowMesh),e.mesh.geometry.dispose(),e.outlineMesh.geometry.dispose();for(const t of e.extraMeshes)t.mesh.geometry.dispose(),t.outline&&t.outline.geometry.dispose(),t.mats.pbr.dispose(),t.mats.cel.dispose(),t.mats.pixel.dispose();e.gyozaSkirt&&(e.gyozaSkirt.mesh.geometry.dispose(),e.gyozaSkirt.mats.pbr.dispose(),e.gyozaSkirt.mats.cel.dispose(),e.gyozaSkirt.mats.pixel.dispose());for(const t of["pbr","cel","pixel"])e.styles[t].matA.dispose(),e.styles[t].matB.dispose(),e.styles[t].matSide.dispose();e.baseTexA.dispose(),e.baseTexB.dispose(),e.auxTexA.dispose(),e.auxTexB.dispose(),e.thermalA.texture.dispose(),e.thermalB.texture.dispose(),e.shadowMesh.geometry.dispose(),e.shadowMesh.material.dispose()}this.foodVisuals.clear()}createStyledExtraPart(e,t,n){const s=n.celHex??n.pbrHex,r=n.pixelHex??s,a=n.doubleSide?_n:Vn,o={color:n.pbrHex,roughness:n.roughness??.45,metalness:n.metalness??.25,transparent:n.transparent??!1,opacity:n.opacity??1,alphaTest:n.alphaTest??0,side:a,envMapIntensity:1},l={color:s,gradientMap:this.celGradientMap,transparent:n.transparent??!1,opacity:n.opacity??1,alphaTest:n.alphaTest??0,side:a},c={color:r,gradientMap:this.pixelGradientMap,transparent:n.transparent??!1,opacity:n.opacity??1,alphaTest:n.alphaTest??0,side:a};n.map&&(o.map=n.map,l.map=n.map,c.map=n.map);const h={pbr:new nn(o),cel:new St(l),pixel:new St(c)},u=new Be(t,h[this.artStyle]);u.castShadow=!n.transparent,u.receiveShadow=!0,e.add(u);let d;if(n.outlineOffset&&n.outlineOffset>0){const f=_a(t,n.outlineOffset);d=new Be(f,this.celFoodOutlineMat),d.visible=this.artStyle==="cel",u.add(d)}return{mesh:u,mats:h,outline:d,toastable:n.toastable,basePbrColor:new Re(n.pbrHex),baseCelColor:new Re(s),basePixelColor:new Re(r)}}buildBodyAttachments(e,t){const n=[];let s=null;const r=e.thickness*.5;if(e.kind==="gyoza"){const a=zv(e.halfW,e.halfH);s=this.createStyledExtraPart(t,a,{pbrHex:16049343,celHex:16443838,pixelHex:15916974,map:this.gyozaSkirtTex,roughness:.62,metalness:0,transparent:!0,opacity:.34,alphaTest:.12,doubleSide:!0}),s.mesh.position.set(0,-r+.005,-e.halfH*.08);const o=7;for(let l=0;l<o;l+=1){const c=l/(o-1)*2-1,h=c*e.halfW*.72,u=-e.halfH*(.94-c*c*.68),d=(1-Math.abs(c)*.38)*.024,f=new Ar(.024,10,8);f.scale(1.15,d/.024,1.45);const g=this.createStyledExtraPart(t,f,{pbrHex:15984588,celHex:16642774,pixelHex:16115912,roughness:.56,metalness:0,outlineOffset:.0045,toastable:!0});g.mesh.position.set(h,r+.012*(1-Math.abs(c)*.4),u),g.mesh.rotation.y=-c*.55,n.push(g)}}else if(e.kind==="phone"){const a=new Hn(.012,.014,.095),o=this.createStyledExtraPart(t,a,{pbrHex:11976890,celHex:13423822,roughness:.28,metalness:.8,toastable:!0});o.mesh.position.set(-e.halfW-.004,0,-e.halfH*.24),n.push(o);for(const m of[-e.halfH*.36,-e.halfH*.14]){const p=new Hn(.012,.014,.068),S=this.createStyledExtraPart(t,p,{pbrHex:11976890,celHex:13423822,roughness:.28,metalness:.8,toastable:!0});S.mesh.position.set(e.halfW+.004,0,m),n.push(S)}const l=e.halfW*.43,c=e.halfW*.45,h=_o(l,c,.028),u=new qi(h,{depth:.014,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2});u.rotateX(-Math.PI/2);const d=-e.halfW*.38,f=-e.halfH*.58,g=this.createStyledExtraPart(t,u,{pbrHex:8885388,celHex:10070175,roughness:.36,metalness:.45,outlineOffset:.008,toastable:!0});g.mesh.position.set(d,r-.001,f),n.push(g);const v=[[-l*.42,-c*.42],[-l*.42,c*.42],[l*.44,0]];for(const[m,p]of v){const S=new Fn(.033,.035,.016,20),y=this.createStyledExtraPart(t,S,{pbrHex:6055008,celHex:7305844,roughness:.24,metalness:.85,outlineOffset:.0045});y.mesh.position.set(d+m,r+.016,f+p),n.push(y);const _=new Fn(.024,.024,.005,18),C=this.createStyledExtraPart(t,_,{pbrHex:1054758,celHex:1911620,roughness:.08,metalness:.4});C.mesh.position.set(d+m,r+.024,f+p),n.push(C)}}else if(e.kind==="tv"){const a=new Fn(.042,.052,.036,16);a.rotateX(Math.PI/2);const o=this.createStyledExtraPart(t,a,{pbrHex:3881013,celHex:4933443,roughness:.55,metalness:.3,outlineOffset:.008});o.mesh.position.set(0,0,-e.halfH-.014),n.push(o);for(const l of[-1,1]){const h=new Fn(.007,.009,.22,10);h.translate(0,.22*.5,0),h.rotateX(-Math.PI/2);const u=this.createStyledExtraPart(t,h,{pbrHex:13160406,celHex:14213352,roughness:.22,metalness:.88,outlineOffset:.005});u.mesh.position.set(l*.016,-.01,-e.halfH-.022),u.mesh.rotation.y=l*.56,u.mesh.rotation.x=.16,n.push(u);const d=new Ar(.019,12,10),f=this.createStyledExtraPart(u.mesh,d,{pbrHex:14476008,celHex:16054266,roughness:.2,metalness:.9,outlineOffset:.0055});f.mesh.position.set(0,0,-.22),n.push(f)}for(const l of[-.46,-.06]){const c=new Fn(.032,.036,.024,16),h=this.createStyledExtraPart(t,c,{pbrHex:2894376,celHex:3881013,roughness:.42,metalness:.35,outlineOffset:.006});h.mesh.position.set(-e.halfW*.695,-r-.011,e.halfH*l),n.push(h);const u=new Fn(.02,.02,.006,14),d=this.createStyledExtraPart(t,u,{pbrHex:13944491,celHex:15458504,roughness:.32,metalness:.5});d.mesh.position.set(-e.halfW*.695,-r-.024,e.halfH*l),n.push(d)}for(const l of[-.62,.62])for(const c of[-.42,.42]){const h=new Fn(.022,.028,.03,12);h.rotateX(Math.PI/2);const u=this.createStyledExtraPart(t,h,{pbrHex:2893860,celHex:3946032,roughness:.72,metalness:.1,outlineOffset:.005});u.mesh.position.set(e.halfW*l,r*c,e.halfH+.014),n.push(u)}}else if(e.kind==="mini-pan"){const a=e.halfW*1.03,o=e.halfW*.89,l=.058,c=[new ee(o,0),new ee(o*.96,-l),new ee(o*1.02,-l-.008),new ee(a*1.06,-l),new ee(a,0),new ee(o,0)],h=new Ms(c,44),u=this.createStyledExtraPart(t,h,{pbrHex:2369583,celHex:3817546,pixelHex:3817546,roughness:.64,metalness:.56,outlineOffset:.0075,toastable:!0});u.mesh.position.set(0,-r+.014,0),n.push(u);const d=new zn(a*1.01,.013,10,44);d.rotateX(Math.PI/2);const f=this.createStyledExtraPart(t,d,{pbrHex:3685960,celHex:5528682,pixelHex:5397096,roughness:.48,metalness:.68,toastable:!0});f.mesh.position.set(0,-r-l+.006,0),n.push(f);const g=new ts;g.moveTo(0,-.042),g.lineTo(.32,-.032),g.quadraticCurveTo(.38,0,.32,.032),g.lineTo(0,.042),g.closePath();const v=new wr;v.absellipse(.285,0,.034,.014,0,Math.PI*2,!1,0),g.holes.push(v);const m=new qi(g,{depth:.018,bevelEnabled:!0,bevelThickness:.006,bevelSize:.005,bevelSegments:2});m.rotateX(-Math.PI/2),m.rotateY(Math.PI);const p=this.createStyledExtraPart(t,m,{pbrHex:3093821,celHex:5002080,pixelHex:4870494,roughness:.56,metalness:.62,outlineOffset:.01,toastable:!0});p.mesh.position.set(-a*.96,-r-l*.62,0),p.mesh.rotation.z=.14,n.push(p);const S=new zn(.048,.011,8,20,Math.PI);S.rotateX(Math.PI/2),S.rotateZ(-Math.PI/2);const y=this.createStyledExtraPart(t,S,{pbrHex:3093821,celHex:5002080,pixelHex:4870494,roughness:.56,metalness:.62,outlineOffset:.008,toastable:!0});y.mesh.position.set(a*.99,-r-l*.65,0),n.push(y)}return{extraMeshes:n,gyozaSkirt:s}}rebuildFoodVisuals(e){this.clearFoodVisuals();const t=this.artStyle==="pixel";for(const n of e.bodies){const[s,r]=Iv(n.kind),a=uc(n.kind,n.seed,s,r,"A"),o=uc(n.kind,n.seed+77,s,r,"B"),l=new Rt(a.baseCanvas);l.colorSpace=ct,l.anisotropy=4,l.minFilter=t?tt:mn,l.magFilter=t?tt:Tt,l.generateMipmaps=!t;const c=new Rt(o.baseCanvas);c.colorSpace=ct,c.anisotropy=4,c.minFilter=t?tt:mn,c.magFilter=t?tt:Tt,c.generateMipmaps=!t;const h=new Er(a.auxData,a.width,a.height,Vt,jt);h.minFilter=Tt,h.magFilter=Tt,h.generateMipmaps=!1,h.flipY=!1,h.colorSpace=rn,h.needsUpdate=!0;const u=new Er(o.auxData,o.width,o.height,Vt,jt);u.minFilter=Tt,u.magFilter=Tt,u.generateMipmaps=!1,u.flipY=!1,u.colorSpace=rn,u.needsUpdate=!0;const d=fc(n.cols,n.rows),f=fc(n.cols,n.rows);hr(d,n.faceA),hr(f,n.faceB);const g=pc({kind:n.kind,face:"A",seed:n.seed,cols:n.cols,rows:n.rows,baseTex:l,auxTex:h,thermalTex:d.texture,celGradientMap:this.celGradientMap,pixelGradientMap:this.pixelGradientMap}),v=pc({kind:n.kind,face:"B",seed:n.seed+77,cols:n.cols,rows:n.rows,baseTex:c,auxTex:u,thermalTex:f.texture,celGradientMap:this.celGradientMap,pixelGradientMap:this.pixelGradientMap}),m=n.kind==="phone"?.72:n.kind==="mini-pan"?.52:.04,p=n.kind==="phone"?.28:n.kind==="mini-pan"?.62:.46,S={pbr:{matA:g.pbr,matB:v.pbr,matSide:new nn({color:dr(n.kind,"pbr"),roughness:p,metalness:m,envMapIntensity:n.kind==="phone"?1.3:.75})},cel:{matA:g.cel,matB:v.cel,matSide:new St({color:dr(n.kind,"cel"),gradientMap:this.celGradientMap})},pixel:{matA:g.pixel,matB:v.pixel,matSide:new St({color:dr(n.kind,"pixel"),gradientMap:this.pixelGradientMap})}},y=Lv(n),_=S[this.artStyle],C=new Be(y,[_.matA,_.matB,_.matSide]);C.castShadow=!0,C.receiveShadow=!0;const A=n.kind==="phone"?.011:n.kind==="gyoza"?.013:.015,R=_a(y,A),L=new Be(R,this.celFoodOutlineMat);L.visible=this.artStyle==="cel",C.add(L);const{extraMeshes:x,gyozaSkirt:M}=this.buildBodyAttachments(n,C),w=new vn;w.add(C),this.foodGroup.add(w);const I=new Jn({map:this.foodShadowTex,transparent:!0,depthWrite:!1,opacity:.46}),D=new Be(new Bn(1,1),I);D.rotation.x=-Math.PI/2,this.foodGroup.add(D),this.foodVisuals.set(n.id,{id:n.id,kind:n.kind,root:w,mesh:C,outlineMesh:L,extraMeshes:x,gyozaSkirt:M,shadowMesh:D,baseTexA:l,baseTexB:c,auxTexA:h,auxTexB:u,thermalA:d,thermalB:f,faceMatsA:g,faceMatsB:v,styles:S})}}nextRand(){return this.particleSeed=this.particleSeed*16807%2147483647,this.particleSeed/2147483647}spawnPanParticle(e,t,n,s,r,a,o,l,c,h){this.tmpWorldPos.set(t,n,s),this.panGroup.localToWorld(this.tmpWorldPos);const u=this.particles[this.particleCursor];this.particleCursor=(this.particleCursor+1)%this.particles.length,u.active=!0,u.kind=e,u.x=this.tmpWorldPos.x,u.y=this.tmpWorldPos.y,u.z=this.tmpWorldPos.z,u.vx=r,u.vy=a,u.vz=o,u.age=0,u.life=l,u.scale0=c,u.scale1=h,u.mat.map=this.particleTexByStyle[this.artStyle][e],u.sprite.visible=!0,u.sprite.position.set(u.x,u.y,u.z),u.sprite.scale.setScalar(c)}updateParticles(e,t){if(e.phase==="cooking"){if(e.events.landedImpact>.4){for(const n of e.bodies)if(!(n.escaped||n.z>.05))for(let s=0;s<5;s+=1){const r=this.nextRand()*Math.PI*2,a=.35+this.nextRand()*.55,o=s>=3;this.spawnPanParticle(o?"spark":"steam",n.x+Math.cos(r)*n.radius*.72,.08,n.y+Math.sin(r)*n.radius*.72,Math.cos(r)*a,.55+this.nextRand()*.5,Math.sin(r)*a,o?.34:.68,o?this.artStyle==="cel"?.13:.065:.17,o?.025:.52)}}if(this.bubbleEmitAccum+=t,this.artStyle!=="cel"&&e.events.sizzleIntensity>.1&&this.bubbleEmitAccum>=.032){this.bubbleEmitAccum=0;for(const n of e.bodies){if(n.escaped||n.z>.02)continue;const s=n.kind==="steak"?4:2;for(let r=0;r<s;r+=1){if(this.nextRand()>.72)continue;const a=this.nextRand()*Math.PI*2,o=n.x+Math.cos(a)*(n.halfW*1.05+.025),l=n.y+Math.sin(a)*(n.halfH*1.05+.025);Math.hypot(o,l)>pn*.92||this.spawnPanParticle("bubble",o,.024,l,Math.cos(a)*.08,.045+this.nextRand()*.055,Math.sin(a)*.08,.28+this.nextRand()*.2,this.artStyle==="pixel"?.045:.026,this.artStyle==="pixel"?.072:.062)}}}if(this.particleEmitAccum+=t,this.particleEmitAccum>=.075){this.particleEmitAccum=0;const n=1/Math.sqrt(Math.max(1,e.bodies.length)),s=(this.artStyle==="pbr"?.54:.36)*n;for(const r of e.bodies){if(r.escaped||r.z>.02)continue;const a=Math.cos(r.flipAngle)>=0?r.faceA:r.faceB;let o=0,l=-1;for(let c=0;c<a.length;c+=1)a[c]>o&&(o=a[c],a[c]>Ta&&(l=c));if(l>=0&&this.nextRand()<.75*n){const c=l%r.cols,h=Math.floor(l/r.cols),u=r.cols>1?c/(r.cols-1)*2-1:0,d=r.rows>1?h/(r.rows-1)*2-1:0,f=r.x+u*r.halfW*.75,g=r.y+d*r.halfH*.75;this.spawnPanParticle("smoke",f,.09,g,(this.nextRand()-.5)*.14,.68+this.nextRand()*.35,(this.nextRand()-.5)*.14,1.05,this.artStyle==="cel"?.13:.12,this.artStyle==="cel"?.36:.48)}if(e.events.sizzleIntensity>.15&&this.nextRand()<s){const c=(this.nextRand()-.5)*r.halfW*1.45,h=(this.nextRand()-.5)*r.halfH*1.45;this.spawnPanParticle("steam",r.x+c,.09,r.y+h,(this.nextRand()-.5)*.14,.48+this.nextRand()*.32,(this.nextRand()-.5)*.14,this.artStyle==="cel"?.72:.85,this.artStyle==="cel"?.11:this.artStyle==="pixel"?.1:.14,this.artStyle==="cel"?.27:this.artStyle==="pixel"?.24:.42)}if(this.artStyle==="cel"&&e.events.sizzleIntensity>.22&&this.nextRand()<.24*n){const c=this.nextRand()*Math.PI*2;this.spawnPanParticle("spark",r.x+Math.cos(c)*r.halfW*1.05,.07,r.y+Math.sin(c)*r.halfH*1.05,Math.cos(c)*.28,.52+this.nextRand()*.35,Math.sin(c)*.28,.38,.12,.045)}}}}for(let n=0;n<this.particles.length;n+=1){const s=this.particles[n];if(!s.active)continue;if(s.age+=t,s.age>=s.life){s.active=!1,s.sprite.visible=!1;continue}const r=s.age/s.life;s.kind==="spark"&&(s.vy-=2.4*t),s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t;const a=s.scale0+(s.scale1-s.scale0)*r;s.sprite.position.set(s.x,s.y,s.z),s.sprite.scale.setScalar(a);const o=Math.min(1,r*5),l=1-r*r;let c;s.kind==="bubble"?c=.92:s.kind==="smoke"?c=this.artStyle==="cel"?.78:.68:s.kind==="spark"?c=.96:c=this.artStyle==="cel"?.66:this.artStyle==="pixel"?.58:.4,s.mat.opacity=o*l*c}}}const xc=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M11 5.4L6.4 9H3.5A1.5 1.5 0 0 0 2 10.5v3A1.5 1.5 0 0 0 3.5 15h2.9l4.6 3.6a.8.8 0 0 0 1.3-.6V6a.8.8 0 0 0-1.3-.6Z" fill="currentColor" fill-opacity="0.18"/>
  <path d="M16 9a4.3 4.3 0 0 1 0 6"/>
  <path d="M18.9 6.3a8.2 8.2 0 0 1 0 11.4"/>
</svg>`,Nv=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M11 5.4L6.4 9H3.5A1.5 1.5 0 0 0 2 10.5v3A1.5 1.5 0 0 0 3.5 15h2.9l4.6 3.6a.8.8 0 0 0 1.3-.6V6a.8.8 0 0 0-1.3-.6Z" fill="currentColor" fill-opacity="0.14"/>
  <path d="M16.5 9.5l5 5"/>
  <path d="M21.5 9.5l-5 5"/>
</svg>`,kv=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="7.5" y="4.2" width="9" height="15.6" rx="2.4" transform="rotate(-14 12 12)" fill="currentColor" fill-opacity="0.15"/>
  <line x1="11.2" y1="16.4" x2="13.4" y2="15.9" stroke-width="2.2"/>
  <path d="M3.4 9.5a8.5 8.5 0 0 1 2.2-4.2"/>
  <path d="M20.6 14.5a8.5 8.5 0 0 1-2.2 4.2"/>
</svg>`,Ov=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="12" cy="12" r="6.2" fill="currentColor" fill-opacity="0.12"/>
  <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/>
  <line x1="12" y1="2.5" x2="12" y2="5.6"/>
  <line x1="12" y1="18.4" x2="12" y2="21.5"/>
  <line x1="2.5" y1="12" x2="5.6" y2="12"/>
  <line x1="18.4" y1="12" x2="21.5" y2="12"/>
</svg>`,Bv=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="12" cy="12" r="8.4" fill="currentColor" fill-opacity="0.16"/>
  <path d="M16.8 6.8a7.8 7.8 0 0 1-9.6 10.6 8.3 8.3 0 0 0 9.6-10.6Z" fill="currentColor" fill-opacity="0.28" stroke="none"/>
  <path d="M8.2 9.4a4.4 4.4 0 0 1 3.6-2.9" stroke-width="2.3"/>
  <circle cx="7.4" cy="12.2" r="0.9" fill="currentColor" stroke="none"/>
</svg>`,Gv=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M12.2 3.2l2.1 5.6 5.6 2.1-5.6 2.1-2.1 5.6-2.1-5.6-5.6-2.1 5.6-2.1 2.1-5.6Z" fill="currentColor" fill-opacity="0.2"/>
  <path d="M18.8 16.2l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" fill="currentColor" stroke="none"/>
</svg>`,Hv=`<svg class="ui-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <rect x="3.5" y="3.5" width="4.6" height="4.6" rx="0.9"/>
  <rect x="9.7" y="3.5" width="4.6" height="4.6" rx="0.9" opacity="0.55"/>
  <rect x="15.9" y="3.5" width="4.6" height="4.6" rx="0.9"/>
  <rect x="3.5" y="9.7" width="4.6" height="4.6" rx="0.9" opacity="0.55"/>
  <rect x="9.7" y="9.7" width="4.6" height="4.6" rx="0.9"/>
  <rect x="15.9" y="9.7" width="4.6" height="4.6" rx="0.9" opacity="0.55"/>
  <rect x="3.5" y="15.9" width="4.6" height="4.6" rx="0.9"/>
  <rect x="9.7" y="15.9" width="4.6" height="4.6" rx="0.9" opacity="0.55"/>
  <rect x="15.9" y="15.9" width="4.6" height="4.6" rx="0.9"/>
</svg>`;function Vv(i){switch(i){case"pbr":return Bv;case"cel":return Gv;case"pixel":return Hv}}const Wv=`<svg class="ui-ico-sm" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M5.5 7.75L10 12.25l4.5-4.5"/>
</svg>`,Xv=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <line x1="6.5" y1="6.5" x2="17.5" y2="17.5"/>
  <line x1="17.5" y1="6.5" x2="6.5" y2="17.5"/>
</svg>`,Yv=`<svg class="ui-ico flame-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M12.2 5.2c1.2 2.4 4.2 4.3 4.2 8.2a4.6 4.6 0 0 1-9.2 0c0-2.1 1-3.9 2.2-5.1.2 1.2 1 2 1.8 2.1-.3-1.9.2-3.9 1-5.2Z" fill="currentColor" fill-opacity="0.28"/>
</svg>`,qv=`<svg class="ui-ico flame-ico flame-ico-2" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M9.6 5.2c1 2.2 3.4 4 3.4 7.7a3.8 3.8 0 0 1-7.6 0c0-2 .9-3.6 1.9-4.7.2 1 .8 1.7 1.4 1.8-.2-1.7.2-3.5.9-4.8Z" fill="currentColor" fill-opacity="0.28"/>
  <path d="M19.2 4.2c1.1 2.5 3.8 4.4 3.8 8.4a4.1 4.1 0 0 1-8.2 0c0-2.1.9-3.9 2-5 .2 1.1.9 1.8 1.5 1.9-.2-1.9.2-3.9.9-5.3Z" fill="currentColor" fill-opacity="0.34"/>
</svg>`,Zv=`<svg class="ui-ico flame-ico flame-ico-3" viewBox="0 0 34 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M7.6 6.8c.9 1.9 2.9 3.4 2.9 6.5a3.2 3.2 0 0 1-6.4 0c0-1.6.7-3 1.5-3.9.2.8.7 1.4 1.2 1.5-.2-1.4.2-3 .8-4.1Z" fill="currentColor" fill-opacity="0.28"/>
  <path d="M17.2 3.4c1.2 2.7 4 4.8 4 9.2a4.3 4.3 0 0 1-8.6 0c0-2.3 1-4.1 2.1-5.4.2 1.1.9 1.9 1.6 2-.3-2 .2-4.2.9-5.8Z" fill="currentColor" fill-opacity="0.4"/>
  <path d="M26.8 6.8c.9 1.9 2.9 3.4 2.9 6.5a3.2 3.2 0 0 1-6.4 0c0-1.6.7-3 1.5-3.9.2.8.7 1.4 1.2 1.5-.2-1.4.2-3 .8-4.1Z" fill="currentColor" fill-opacity="0.28"/>
</svg>`;function $v(i){switch(i){case"low":return Yv;case"medium":return qv;case"high":return Zv}}const Kv=`<svg class="ui-ico-lg" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M7.2 12.2c0-4.4 3.4-7.6 7.8-7.6 2.8 0 5.2 1.4 6.5 3.6"/>
  <path d="M18.6 7.4l3.2 1.4.7-3.4"/>
  <path d="M3.5 16.2h12.2l1.6 2.6a1.4 1.4 0 0 1-1.2 2.1H6.6a2.8 2.8 0 0 1-2.5-1.5L3.5 16.2Z" fill="currentColor" fill-opacity="0.28"/>
  <line x1="16.2" y1="16.8" x2="24.2" y2="14.2" stroke-width="2.6"/>
  <ellipse cx="10.4" cy="10.8" rx="3.4" ry="1.6" transform="rotate(-18 10.4 10.8)" fill="currentColor" fill-opacity="0.35"/>
</svg>`,Jv=`<svg class="ui-ico-lg" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="14" cy="5.6" r="1.7" fill="currentColor"/>
  <path d="M5.2 16.6a8.8 8.8 0 0 1 17.6 0Z" fill="currentColor" fill-opacity="0.24"/>
  <line x1="2.8" y1="16.8" x2="25.2" y2="16.8" stroke-width="2.4"/>
  <path d="M6.4 19.8h15.2" stroke-width="2"/>
  <path d="M9.6 11.4a5.2 5.2 0 0 1 3.4-2.2" stroke-width="1.9"/>
</svg>`,_c=`<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M4.6 10.4A7.8 7.8 0 1 1 6.4 17"/>
  <path d="M4.4 5.5v5.1h5.1"/>
</svg>`,Mc={steak:`<svg class="item-art" viewBox="0 0 48 48" fill="none" aria-hidden="true">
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
  </svg>`};function Ma(i){return Mc[i]??Mc["mini-pan"]}const Mh="sizzle:lang";function ya(i){if(!i)return null;const e=i.trim().toLowerCase();return e==="zh"||e.startsWith("zh-")?"zh":e==="en"||e.startsWith("en-")?"en":null}function jv(){try{const i=new URLSearchParams(window.location.search),e=ya(i.get("lang"));if(e)return e}catch{}try{const i=ya(window.localStorage.getItem(Mh));if(i)return i}catch{}try{const i=ya(navigator.language);if(i)return i}catch{}return"zh"}function yc(i){try{window.localStorage.setItem(Mh,i)}catch{}try{document.documentElement.lang=i==="zh"?"zh-CN":"en"}catch{}}const yh={steak:{shortEn:"Steak",faceAEn:"Side A · Base",faceBEn:"Side B · Flip"},gyoza:{shortEn:"Gyoza",faceAEn:"Side A · Crust",faceBEn:"Side B · Pleats"},phone:{shortEn:"Phone",faceAEn:"Side A · Screen",faceBEn:"Side B · Cameras"},tv:{shortEn:"CRT TV",faceAEn:"Side A · Tube",faceBEn:"Side B · Back"},"mini-pan":{shortEn:"Mini Pan",faceAEn:"Side A · Inside",faceBEn:"Side B · Base"}};function Qv(i,e){return e==="zh"?i.shortZh:yh[i.id]?.shortEn??i.labelEn}function Sa(i,e){return e==="zh"?i.labelZh:i.labelEn}function Sc(i,e,t){if(t==="zh")return e==="A"?i.faceALabelZh:i.faceBLabelZh;const n=yh[i.id];return n?e==="A"?n.faceAEn:n.faceBEn:e==="A"?"Side A":"Side B"}const ex={zh:{stageAria:"Sizzle 3D 铸铁煎锅互动区",menuTriggerTitle:"换锅里煎什么",menuDrawerTitle:"下锅菜单",menuCloseAria:"关闭菜单",artStyleGroupAria:"画风切换",artLabels:{pbr:"写实 PBR",cel:"赛璐璐 Cel",pixel:"3D像素 Pixel"},gyroEnable:"开启手机体感颠锅",gyroDisable:"关闭体感，切回触控拖拽",recenterGyro:"回正零点（校准当前持机角）",soundMute:"静音",soundUnmute:"开启滋滋音效",langToggleTitle:"Switch to English",langBadge:"中",flameGroupAria:"火力档位",flameLabels:{low:"小火",medium:"中火",high:"猛火"},flipTitle:"颠勺翻面 (Space)",plateTitle:"出盘评分 (Enter)",resetTitle:"重新下锅 (R)",recalibratedToast:"已重新校平零点",golden:"金黄",raw:"夹生",burnt:"焦糊",maillardDistributionAria:"美拉德熟度分布",cookAgain:"再来一锅",escapedNote:(i,e)=>`飞出锅外 ${i} / ${e} 块`,faceGolden:i=>`金黄 ${i}%`},en:{stageAria:"Sizzle 3D cast-iron skillet interactive canvas",menuTriggerTitle:"Choose what to fry",menuDrawerTitle:"Fry Menu",menuCloseAria:"Close menu",artStyleGroupAria:"Art style",artLabels:{pbr:"Realistic PBR",cel:"Storybook Cel",pixel:"3D Pixel"},gyroEnable:"Enable phone tilt & gyro flip",gyroDisable:"Disable gyro (back to drag)",recenterGyro:"Recenter tilt zero-point",soundMute:"Mute sound",soundUnmute:"Unmute sizzle sound",langToggleTitle:"切换为中文",langBadge:"EN",flameGroupAria:"Burner heat",flameLabels:{low:"Low heat",medium:"Medium heat",high:"High heat"},flipTitle:"Flip / Toss (Space)",plateTitle:"Plate & Score (Enter)",resetTitle:"Reset Pan (R)",recalibratedToast:"Tilt zero-point recentered",golden:"Golden",raw:"Raw",burnt:"Burnt",maillardDistributionAria:"Maillard doneness distribution",cookAgain:"Cook Again",escapedNote:(i,e)=>`${i} of ${e} flipped out of the pan`,faceGolden:i=>`Golden ${i}%`}};function Bi(i){return ex[i]}const tx=[["当前设备不支持陀螺仪","Gyro unavailable — staying in drag mode"],["未授予陀螺仪权限","Motion orientation permission denied"],["未授予体感加速度权限","Motion sensor permission denied"],["体感权限请求失败","Sensor permission requires HTTPS"],["体感已开启","Gyro active · level zeroed"]];function nx(i,e){if(e==="zh")return i;for(const[t,n]of tx)if(i.includes(t))return n;return i}const Qe="#2E231D",Ye="#FFFDF8",Mn="#EF6B51",Sh="#F5C453",ix=1400,sx=4500,rx=12e3,ax=24e3,ox=5600;function lx(){try{if(window.matchMedia?.("(pointer: coarse)").matches||"ontouchstart"in window&&navigator.maxTouchPoints>0)return!0}catch{}return!1}function cx(){return`<svg class="gesture-svg gesture-drag-desktop" viewBox="0 0 220 120" fill="none" aria-hidden="true">
    <!-- Curved double-headed dashed track with crisp white sticker halo -->
    <g class="gesture-track">
      <path d="M 34 38 Q 110 80 186 38" stroke="${Ye}" stroke-width="12" stroke-linecap="round"/>
      <path d="M 48 24 L 31 37 L 45 53" stroke="${Ye}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 172 24 L 189 37 L 175 53" stroke="${Ye}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>

      <path d="M 38 40 Q 110 80 182 40" stroke="${Qe}" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="2 10.5"/>
      <path d="M 48 24 L 31 37 L 45 53" stroke="${Qe}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 172 24 L 189 37 L 175 53" stroke="${Qe}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Gliding hand-drawn mouse (left button tinted coral #EF6B51) -->
    <g class="gesture-actor-drag">
      <g transform="translate(88 22)">
        <rect x="0" y="0" width="44" height="64" rx="22" fill="${Ye}" stroke="${Ye}" stroke-width="7"/>
        <path d="M 22 1.5 C 10.5 1.5 1.5 10.5 1.5 22 L 1.5 27 L 22 27 Z" fill="${Mn}"/>
        <path d="M 22 1.5 C 33.5 1.5 42.5 10.5 42.5 22 L 42.5 27 L 22 27 Z" fill="${Ye}"/>
        <rect x="1.5" y="1.5" width="41" height="61" rx="20.5" stroke="${Qe}" stroke-width="3.4"/>
        <line x1="1.5" y1="27" x2="42.5" y2="27" stroke="${Qe}" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="22" y1="1.5" x2="22" y2="27" stroke="${Qe}" stroke-width="3.2" stroke-linecap="round"/>
      </g>
    </g>
  </svg>`}function hx(){return`<svg class="gesture-svg gesture-drag-touch" viewBox="0 0 220 124" fill="none" aria-hidden="true">
    <g class="gesture-track">
      <path d="M 34 38 Q 110 80 186 38" stroke="${Ye}" stroke-width="12" stroke-linecap="round"/>
      <path d="M 48 24 L 31 37 L 45 53" stroke="${Ye}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 172 24 L 189 37 L 175 53" stroke="${Ye}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>

      <path d="M 38 40 Q 110 80 182 40" stroke="${Qe}" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="2 10.5"/>
      <path d="M 48 24 L 31 37 L 45 53" stroke="${Qe}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 172 24 L 189 37 L 175 53" stroke="${Qe}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Stylized pointing hand gliding left-right -->
    <g class="gesture-actor-drag">
      <g transform="translate(86 24)">
        <circle cx="19" cy="10" r="11" fill="${Mn}" fill-opacity="0.32" class="gesture-touch-pulse"/>
        <path d="M 13.5 34 L 13.5 11.5 C 13.5 7.4 16.5 4.8 19.5 4.8 C 22.5 4.8 25.2 7.4 25.2 11.5 L 25.2 26.5 C 27.6 25.5 31.2 26.6 32.3 29.5 C 34.8 28.8 38.2 30.2 39 33.4 C 41.3 33.4 43.8 35.6 43.8 39.2 L 43.8 49.5 C 43.8 59.8 36.2 66.5 26 66.5 C 16.6 66.5 11 60.8 7.5 52.8 L 3.4 43.4 C 1.9 40 3.4 36.3 6.5 35.2 C 9.3 34.2 11.8 35.7 13.5 38.4 Z" fill="${Ye}" stroke="${Ye}" stroke-width="7" stroke-linejoin="round"/>
        <path d="M 13.5 34 L 13.5 11.5 C 13.5 7.4 16.5 4.8 19.5 4.8 C 22.5 4.8 25.2 7.4 25.2 11.5 L 25.2 26.5 C 27.6 25.5 31.2 26.6 32.3 29.5 C 34.8 28.8 38.2 30.2 39 33.4 C 41.3 33.4 43.8 35.6 43.8 39.2 L 43.8 49.5 C 43.8 59.8 36.2 66.5 26 66.5 C 16.6 66.5 11 60.8 7.5 52.8 L 3.4 43.4 C 1.9 40 3.4 36.3 6.5 35.2 C 9.3 34.2 11.8 35.7 13.5 38.4 Z" fill="${Ye}" stroke="${Qe}" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 16.2 12 C 16.2 9.4 17.6 7.8 19.4 7.8 C 21.2 7.8 22.5 9.4 22.5 12 L 22.5 15.6 L 16.2 15.6 Z" fill="${Mn}"/>
        <line x1="25.2" y1="26.5" x2="25.2" y2="36.5" stroke="${Qe}" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="32.3" y1="29.5" x2="32.3" y2="38.5" stroke="${Qe}" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="39" y1="33.4" x2="39" y2="41.2" stroke="${Qe}" stroke-width="2.6" stroke-linecap="round"/>
      </g>
    </g>
  </svg>`}function ux(){return`<svg class="gesture-svg gesture-drag-gyro" viewBox="0 0 220 124" fill="none" aria-hidden="true">
    <g class="gesture-track">
      <path d="M 38 78 Q 110 106 182 78" stroke="${Ye}" stroke-width="11.5" stroke-linecap="round"/>
      <path d="M 52 67 L 34 78 L 49 91" stroke="${Ye}" stroke-width="10.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 168 67 L 186 78 L 171 91" stroke="${Ye}" stroke-width="10.5" stroke-linecap="round" stroke-linejoin="round"/>

      <path d="M 41 79 Q 110 106 179 79" stroke="${Qe}" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="2 10"/>
      <path d="M 52 67 L 34 78 L 49 91" stroke="${Qe}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 168 67 L 186 78 L 171 91" stroke="${Qe}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Tilting hand-drawn phone -->
    <g class="gesture-actor-tilt">
      <g transform="translate(86 16)">
        <rect x="0" y="0" width="48" height="72" rx="11" fill="${Ye}" stroke="${Ye}" stroke-width="7"/>
        <rect x="1.5" y="1.5" width="45" height="69" rx="9.5" fill="${Ye}" stroke="${Qe}" stroke-width="3.4"/>
        <rect x="6.5" y="10" width="35" height="47" rx="4.5" fill="${Mn}" stroke="${Qe}" stroke-width="2.6"/>
        <path d="M 11.5 23 L 22 14.5" stroke="${Ye}" stroke-width="2.8" stroke-linecap="round" opacity="0.9"/>
        <line x1="18.5" y1="63" x2="29.5" y2="63" stroke="${Qe}" stroke-width="3.2" stroke-linecap="round"/>
      </g>
    </g>
  </svg>`}function dx(i){const e=i?`<g transform="translate(82 48)">
        <path d="M 13.5 34 L 13.5 11.5 C 13.5 7.4 16.5 4.8 19.5 4.8 C 22.5 4.8 25.2 7.4 25.2 11.5 L 25.2 26.5 C 27.6 25.5 31.2 26.6 32.3 29.5 C 34.8 28.8 38.2 30.2 39 33.4 C 41.3 33.4 43.8 35.6 43.8 39.2 L 43.8 49.5 C 43.8 59.8 36.2 66.5 26 66.5 C 16.6 66.5 11 60.8 7.5 52.8 L 3.4 43.4 C 1.9 40 3.4 36.3 6.5 35.2 C 9.3 34.2 11.8 35.7 13.5 38.4 Z" fill="${Ye}" stroke="${Ye}" stroke-width="7" stroke-linejoin="round"/>
        <path d="M 13.5 34 L 13.5 11.5 C 13.5 7.4 16.5 4.8 19.5 4.8 C 22.5 4.8 25.2 7.4 25.2 11.5 L 25.2 26.5 C 27.6 25.5 31.2 26.6 32.3 29.5 C 34.8 28.8 38.2 30.2 39 33.4 C 41.3 33.4 43.8 35.6 43.8 39.2 L 43.8 49.5 C 43.8 59.8 36.2 66.5 26 66.5 C 16.6 66.5 11 60.8 7.5 52.8 L 3.4 43.4 C 1.9 40 3.4 36.3 6.5 35.2 C 9.3 34.2 11.8 35.7 13.5 38.4 Z" fill="${Ye}" stroke="${Qe}" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 16.2 12 C 16.2 9.4 17.6 7.8 19.4 7.8 C 21.2 7.8 22.5 9.4 22.5 12 L 22.5 15.6 L 16.2 15.6 Z" fill="${Mn}"/>
        <line x1="25.2" y1="26.5" x2="25.2" y2="36.5" stroke="${Qe}" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="32.3" y1="29.5" x2="32.3" y2="38.5" stroke="${Qe}" stroke-width="2.6" stroke-linecap="round"/>
      </g>`:`<g transform="translate(86 52)">
        <rect x="0" y="0" width="42" height="60" rx="21" fill="${Ye}" stroke="${Ye}" stroke-width="7"/>
        <path d="M 21 1.5 C 10.2 1.5 1.5 10.2 1.5 21 L 1.5 25.5 L 21 25.5 Z" fill="${Mn}"/>
        <path d="M 21 1.5 C 31.8 1.5 40.5 10.2 40.5 21 L 40.5 25.5 L 21 25.5 Z" fill="${Ye}"/>
        <rect x="1.5" y="1.5" width="39" height="57" rx="19.5" stroke="${Qe}" stroke-width="3.4"/>
        <line x1="1.5" y1="25.5" x2="40.5" y2="25.5" stroke="${Qe}" stroke-width="3.1" stroke-linecap="round"/>
        <line x1="21" y1="1.5" x2="21" y2="25.5" stroke="${Qe}" stroke-width="3.1" stroke-linecap="round"/>
      </g>`;return`<svg class="gesture-svg gesture-flip-pointer" viewBox="0 0 200 152" fill="none" aria-hidden="true">
    <!-- Upward curved dashed toss arrow with white sticker halo -->
    <g class="gesture-track">
      <path d="M 96 120 Q 74 74 106 28" stroke="${Ye}" stroke-width="12" stroke-linecap="round"/>
      <path d="M 88 35 L 107 24 L 116 44" stroke="${Ye}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>

      <path d="M 95 117 Q 74 74 105 30" stroke="${Qe}" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="2 10"/>
      <path d="M 88 35 L 107 24 L 116 44" stroke="${Qe}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Playful coral & gold motion spark burst at the arrow tip -->
    <g class="gesture-spark">
      <path d="M 118 14 L 122 6" stroke="${Ye}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 129 22 L 138 17" stroke="${Ye}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 130 34 L 139 35" stroke="${Ye}" stroke-width="7" stroke-linecap="round"/>

      <path d="M 118 14 L 122 6" stroke="${Mn}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M 129 22 L 138 17" stroke="${Sh}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M 130 34 L 139 35" stroke="${Mn}" stroke-width="3.4" stroke-linecap="round"/>
    </g>

    <!-- Upward flick actor -->
    <g class="gesture-actor-flick">
      ${e}
    </g>
  </svg>`}function fx(){return`<svg class="gesture-svg gesture-flip-gyro" viewBox="0 0 210 152" fill="none" aria-hidden="true">
    <g class="gesture-track">
      <path d="M 118 118 Q 144 74 114 28" stroke="${Ye}" stroke-width="12" stroke-linecap="round"/>
      <path d="M 101 44 L 112 24 L 131 35" stroke="${Ye}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>

      <path d="M 118 116 Q 144 74 115 30" stroke="${Qe}" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="2 10"/>
      <path d="M 101 44 L 112 24 L 131 35" stroke="${Qe}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <g class="gesture-spark">
      <path d="M 96 15 L 91 7" stroke="${Ye}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 85 24 L 76 19" stroke="${Ye}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 96 15 L 91 7" stroke="${Mn}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M 85 24 L 76 19" stroke="${Sh}" stroke-width="3.4" stroke-linecap="round"/>
    </g>

    <!-- Upward wrist-flick phone -->
    <g class="gesture-actor-phone-flick">
      <g transform="translate(66 56)">
        <rect x="0" y="0" width="66" height="44" rx="10" fill="${Ye}" stroke="${Ye}" stroke-width="7"/>
        <rect x="1.5" y="1.5" width="63" height="41" rx="8.5" fill="${Ye}" stroke="${Qe}" stroke-width="3.4"/>
        <rect x="9" y="6.5" width="44" height="31" rx="4" fill="${Mn}" stroke="${Qe}" stroke-width="2.5"/>
        <path d="M 15 16 L 24 11" stroke="${Ye}" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="58" y1="16.5" x2="58" y2="27.5" stroke="${Qe}" stroke-width="3" stroke-linecap="round"/>
      </g>
    </g>
  </svg>`}function px(i,e){return i==="drag"?e==="gyro"?ux():e==="touch"?hx():cx():e==="gyro"?fx():dx(e==="touch")}function mx(){try{const i=new URLSearchParams(window.location.search).get("hint")?.trim().toLowerCase();if(i==="drag"||i==="flip")return i}catch{}return null}class gx{el;inputMode="TOUCH";isCoarse;suppressed=!1;visible=!1;currentStage=null;renderedKey="";hasTilted=!1;hasFlipped=!1;lastActivityMs=performance.now();lastShownMs=0;bootTimer=null;flipFollowupTimer=null;hideTimer=null;idleInterval=null;forcedStage;constructor(e){if(this.isCoarse=lx(),this.forcedStage=mx(),this.el=document.createElement("div"),this.el.className="gesture-hint",this.el.setAttribute("aria-hidden","true"),e.appendChild(this.el),this.forcedStage){this.show(this.forcedStage,!1);return}this.bootTimer=window.setTimeout(()=>{this.bootTimer=null,!this.hasTilted&&!this.suppressed&&this.show("drag",!1)},ix),this.idleInterval=window.setInterval(()=>{if(this.suppressed||this.visible)return;const t=performance.now(),n=t-this.lastActivityMs,s=t-this.lastShownMs;if(n>=rx&&s>=ax){const r=this.hasTilted?"flip":"drag";this.show(r,!0)}},2e3)}setInputMode(e){this.inputMode=e,this.visible&&this.currentStage&&this.renderSvg(this.currentStage)}setSuppressed(e){this.suppressed=e,e?this.hide():this.lastActivityMs=performance.now()}notifyTiltOrDrag(){this.forcedStage||(this.lastActivityMs=performance.now(),this.visible&&this.hide(),this.hasTilted||(this.hasTilted=!0,this.clearBootTimer(),!this.hasFlipped&&this.flipFollowupTimer===null&&(this.flipFollowupTimer=window.setTimeout(()=>{this.flipFollowupTimer=null,!this.hasFlipped&&!this.suppressed&&this.show("flip",!0)},sx))))}notifyFlip(){this.forcedStage||(this.lastActivityMs=performance.now(),this.hasTilted=!0,this.hasFlipped=!0,this.clearBootTimer(),this.clearFlipFollowupTimer(),this.visible&&this.hide())}notifyInteraction(){this.forcedStage||(this.lastActivityMs=performance.now(),this.visible&&this.hide())}show(e,t=!0){this.suppressed&&!this.forcedStage||(this.currentStage=e,this.renderSvg(e),this.visible=!0,this.lastShownMs=performance.now(),this.el.dataset.stage=e,this.el.classList.add("is-visible"),this.clearHideTimer(),t&&(this.hideTimer=window.setTimeout(()=>{this.hideTimer=null,this.hide()},ox)))}hide(){this.clearHideTimer(),this.visible=!1,this.el.classList.remove("is-visible")}dispose(){this.clearBootTimer(),this.clearFlipFollowupTimer(),this.clearHideTimer(),this.idleInterval!==null&&(window.clearInterval(this.idleInterval),this.idleInterval=null),this.el.remove()}getModality(){return this.inputMode==="GYRO"?"gyro":this.isCoarse||window.innerWidth<=780?"touch":"desktop"}renderSvg(e){const t=this.getModality(),n=`${e}:${t}`;this.renderedKey!==n&&(this.renderedKey=n,this.el.dataset.modality=t,this.el.innerHTML=px(e,t))}clearBootTimer(){this.bootTimer!==null&&(window.clearTimeout(this.bootTimer),this.bootTimer=null)}clearFlipFollowupTimer(){this.flipFollowupTimer!==null&&(window.clearTimeout(this.flipFollowupTimer),this.flipFollowupTimer=null)}clearHideTimer(){this.hideTimer!==null&&(window.clearTimeout(this.hideTimer),this.hideTimer=null)}}const bc=["low","medium","high"];class vx{mountEl;stageEl;root;topBar;bottomBar;dockEl;menuTriggerBtn;menuTriggerIcon;menuBackdrop;menuDrawer;menuTitleEl;menuCloseBtn;presetButtons=new Map;presetLabels=new Map;artGroup;artButtons=new Map;gyroBtn;recalBtn;muteBtn;langBtn;flameSeg;flameButtons=new Map;flipBtn;plateBtn;resetBtn;toastEl;scorecardWrap;scorecardBody;gestureHint;resizeObserver;onHudMetricsChange;lastTopPx=-1;lastBottomPx=-1;lang;activePreset="steak";activeArtStyle="pbr";inputMode="TOUCH";muted=!1;menuOpen=!1;scorecardOpen=!1;activeScorecard=null;toastTimer=null;constructor(e,t){this.mountEl=e,this.stageEl=document.getElementById("stage"),this.onHudMetricsChange=t.onHudMetricsChange,this.lang=jv(),yc(this.lang),this.root=document.createElement("div"),this.root.className="hud-layer",this.topBar=document.createElement("div"),this.topBar.className="hud-top";const n=document.createElement("div");n.className="pill-group menu-group",this.menuTriggerBtn=document.createElement("button"),this.menuTriggerBtn.type="button",this.menuTriggerBtn.className="pill-btn menu-trigger-btn",this.menuTriggerBtn.dataset.action="menu-toggle",this.menuTriggerBtn.setAttribute("aria-haspopup","dialog"),this.menuTriggerBtn.setAttribute("aria-expanded","false"),this.menuTriggerIcon=document.createElement("span"),this.menuTriggerIcon.className="menu-trigger-art",this.menuTriggerIcon.innerHTML=Ma(this.activePreset);const s=document.createElement("span");s.className="menu-trigger-chevron",s.innerHTML=Wv,this.menuTriggerBtn.append(this.menuTriggerIcon,s),this.menuTriggerBtn.addEventListener("click",()=>{this.toggleMenu()}),n.appendChild(this.menuTriggerBtn);const r=document.createElement("div");r.className="hud-top-right",this.artGroup=document.createElement("div"),this.artGroup.className="pill-group art-group",this.artGroup.setAttribute("role","tablist");for(const u of il){const d=document.createElement("button");d.type="button",d.className="pill-btn icon-btn art-btn",d.dataset.art=u.id,d.innerHTML=Vv(u.id),d.addEventListener("click",()=>{this.gestureHint.notifyInteraction(),t.onSelectArtStyle(u.id)}),this.artGroup.appendChild(d),this.artButtons.set(u.id,d)}const a=document.createElement("div");a.className="pill-group right-group",this.gyroBtn=document.createElement("button"),this.gyroBtn.type="button",this.gyroBtn.className="pill-btn icon-btn gyro-btn",this.gyroBtn.dataset.action="gyro",this.gyroBtn.innerHTML=`${kv}<span class="gyro-dot" aria-hidden="true"></span>`,this.gyroBtn.addEventListener("click",()=>{this.gestureHint.notifyInteraction(),t.onToggleGyro()}),this.recalBtn=document.createElement("button"),this.recalBtn.type="button",this.recalBtn.className="pill-btn icon-btn recal-btn",this.recalBtn.dataset.action="recenter",this.recalBtn.innerHTML=Ov,this.recalBtn.style.display="none",this.recalBtn.addEventListener("click",()=>{this.gestureHint.notifyInteraction(),t.onRecalibrateGyro()}),this.muteBtn=document.createElement("button"),this.muteBtn.type="button",this.muteBtn.className="pill-btn icon-btn",this.muteBtn.dataset.action="mute",this.muteBtn.innerHTML=xc,this.muteBtn.addEventListener("click",()=>{this.gestureHint.notifyInteraction(),t.onToggleMute()}),this.langBtn=document.createElement("button"),this.langBtn.type="button",this.langBtn.className="pill-btn lang-btn",this.langBtn.dataset.action="lang",this.langBtn.addEventListener("click",()=>{this.gestureHint.notifyInteraction(),this.toggleLang()}),a.append(this.gyroBtn,this.recalBtn,this.muteBtn,this.langBtn),r.append(this.artGroup,a),this.topBar.append(n,r),this.menuBackdrop=document.createElement("div"),this.menuBackdrop.className="menu-drawer-backdrop",this.menuBackdrop.addEventListener("click",u=>{u.target===this.menuBackdrop&&this.closeMenu()}),this.menuDrawer=document.createElement("div"),this.menuDrawer.className="menu-drawer",this.menuDrawer.setAttribute("role","dialog"),this.menuDrawer.setAttribute("aria-modal","false");const o=document.createElement("div");o.className="menu-drawer-head",this.menuTitleEl=document.createElement("div"),this.menuTitleEl.className="menu-drawer-title",this.menuCloseBtn=document.createElement("button"),this.menuCloseBtn.type="button",this.menuCloseBtn.className="pill-btn icon-btn menu-close-btn",this.menuCloseBtn.innerHTML=Xv,this.menuCloseBtn.addEventListener("click",()=>this.closeMenu()),o.append(this.menuTitleEl,this.menuCloseBtn);const l=document.createElement("div");l.className="menu-grid",l.setAttribute("role","listbox");for(const u of bs){const d=document.createElement("button");d.type="button",d.className="menu-card",d.dataset.preset=u.id,d.setAttribute("role","option");const f=document.createElement("span");f.className="menu-card-art",f.innerHTML=Ma(u.id);const g=document.createElement("span");g.className="menu-card-caption",d.append(f,g),d.addEventListener("click",()=>{this.closeMenu(),this.gestureHint.notifyInteraction(),t.onSelectPreset(u.id)}),l.appendChild(d),this.presetButtons.set(u.id,d),this.presetLabels.set(u.id,g)}this.menuDrawer.append(o,l),this.menuBackdrop.appendChild(this.menuDrawer),this.bottomBar=document.createElement("div"),this.bottomBar.className="hud-bottom",this.dockEl=document.createElement("div"),this.dockEl.className="dock",this.flameSeg=document.createElement("div"),this.flameSeg.className="flame-seg",this.flameSeg.setAttribute("role","group");for(const u of bc){const d=document.createElement("button");d.type="button",d.className="pill-btn flame-btn",d.dataset.flame=u,d.innerHTML=$v(u),d.addEventListener("click",()=>{this.gestureHint.notifyInteraction(),t.onSelectFlame(u)}),this.flameSeg.appendChild(d),this.flameButtons.set(u,d)}const c=document.createElement("div");c.className="dock-divider";const h=document.createElement("div");h.className="dock-actions",this.flipBtn=document.createElement("button"),this.flipBtn.type="button",this.flipBtn.className="action-btn is-flip",this.flipBtn.dataset.action="flip",this.flipBtn.innerHTML=Kv,this.flipBtn.addEventListener("click",()=>{this.gestureHint.notifyFlip(),t.onFlip()}),this.plateBtn=document.createElement("button"),this.plateBtn.type="button",this.plateBtn.className="action-btn is-plate",this.plateBtn.dataset.action="plate",this.plateBtn.innerHTML=Jv,this.plateBtn.addEventListener("click",()=>{this.closeMenu(),this.gestureHint.notifyInteraction(),t.onPlate()}),this.resetBtn=document.createElement("button"),this.resetBtn.type="button",this.resetBtn.className="action-btn is-reset",this.resetBtn.dataset.action="reset",this.resetBtn.innerHTML=_c,this.resetBtn.addEventListener("click",()=>{this.closeMenu(),this.gestureHint.notifyInteraction(),t.onReset()}),h.append(this.flipBtn,this.plateBtn,this.resetBtn),this.dockEl.append(this.flameSeg,c,h),this.bottomBar.appendChild(this.dockEl),this.root.append(this.topBar,this.bottomBar),e.appendChild(this.root),this.gestureHint=new gx(e),e.appendChild(this.menuBackdrop),this.toastEl=document.createElement("div"),this.toastEl.className="toast-banner",e.appendChild(this.toastEl),this.scorecardWrap=document.createElement("div"),this.scorecardWrap.className="scorecard-wrap",this.scorecardBody=document.createElement("div"),this.scorecardBody.className="scorecard",this.scorecardWrap.appendChild(this.scorecardBody),e.appendChild(this.scorecardWrap),window.addEventListener("keydown",this.handleWindowKeyDown),this.resizeObserver=typeof ResizeObserver<"u"?new ResizeObserver(()=>this.syncHudMetrics()):null,this.resizeObserver?.observe(this.topBar),this.resizeObserver?.observe(this.bottomBar),window.addEventListener("resize",this.syncHudMetrics),window.visualViewport?.addEventListener("resize",this.syncHudMetrics),this.applyLanguage(),window.requestAnimationFrame(()=>this.syncHudMetrics())}getLang(){return this.lang}setLang(e){this.lang!==e&&(this.lang=e,yc(e),this.applyLanguage(),this.scorecardOpen&&this.activeScorecard&&this.renderScorecardContents(this.activeScorecard),this.syncHudMetrics())}toggleLang(){this.setLang(this.lang==="zh"?"en":"zh")}isMenuOpen(){return this.menuOpen}openMenu(){this.menuOpen||(this.menuOpen=!0,this.menuBackdrop.classList.add("is-open"),this.menuTriggerBtn.classList.add("is-menu-open"),this.menuTriggerBtn.setAttribute("aria-expanded","true"),this.updateHintSuppression())}closeMenu(){this.menuOpen&&(this.menuOpen=!1,this.menuBackdrop.classList.remove("is-open"),this.menuTriggerBtn.classList.remove("is-menu-open"),this.menuTriggerBtn.setAttribute("aria-expanded","false"),this.updateHintSuppression())}toggleMenu(){this.menuOpen?this.closeMenu():this.openMenu()}setActivePreset(e){this.activePreset=e,this.menuTriggerIcon.innerHTML=Ma(e);const t=Fr(e),n=Bi(this.lang),s=Sa(t,this.lang),r=`${n.menuTriggerTitle} · ${s}`;this.menuTriggerBtn.title=r,this.menuTriggerBtn.setAttribute("aria-label",r);for(const[a,o]of this.presetButtons){const l=a===e;o.classList.toggle("is-active",l),o.setAttribute("aria-selected",l?"true":"false")}}setActiveArtStyle(e){this.activeArtStyle=e,this.mountEl.dataset.artStyle=e;for(const[t,n]of this.artButtons){const s=t===e;n.classList.toggle("is-art-active",s),n.setAttribute("aria-selected",s?"true":"false")}this.syncHudMetrics()}setActiveFlame(e){for(const[t,n]of this.flameButtons){const s=t===e;n.classList.toggle("is-flame-active",s),n.setAttribute("aria-pressed",s?"true":"false")}}setInputMode(e){this.inputMode=e;const t=e==="GYRO";this.gyroBtn.classList.toggle("is-gyro-active",t),this.gyroBtn.setAttribute("aria-pressed",t?"true":"false"),this.recalBtn.style.display=t?"inline-flex":"none",this.gestureHint.setInputMode(e),this.updateGyroLabels(),this.syncHudMetrics()}setMuted(e){this.muted=e,this.muteBtn.innerHTML=e?Nv:xc,this.muteBtn.setAttribute("aria-pressed",e?"true":"false"),this.updateMuteLabels()}showToast(e){this.toastEl.textContent=nx(e,this.lang),this.toastEl.classList.add("is-visible"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.remove("is-visible"),this.toastTimer=null},2400)}showRecalibratedToast(){this.showToast(Bi(this.lang).recalibratedToast)}showScorecard(e,t,n){this.closeMenu(),this.scorecardOpen=!0,this.activeScorecard={state:e,verdict:t,onCookAgain:n},this.dockEl.classList.add("is-hidden"),this.updateHintSuppression(),this.renderScorecardContents(this.activeScorecard),this.scorecardWrap.classList.add("is-open"),this.syncHudMetrics()}hideScorecard(){this.scorecardOpen=!1,this.activeScorecard=null,this.scorecardWrap.classList.remove("is-open"),this.dockEl.classList.remove("is-hidden"),this.updateHintSuppression(),this.syncHudMetrics()}dispose(){window.removeEventListener("keydown",this.handleWindowKeyDown),window.removeEventListener("resize",this.syncHudMetrics),window.visualViewport?.removeEventListener("resize",this.syncHudMetrics),this.resizeObserver?.disconnect(),this.gestureHint.dispose()}handleWindowKeyDown=e=>{e.key==="Escape"&&this.menuOpen&&(e.preventDefault(),this.closeMenu())};updateHintSuppression(){this.gestureHint.setSuppressed(this.menuOpen||this.scorecardOpen)}applyLanguage(){const e=Bi(this.lang);this.mountEl.dataset.lang=this.lang,this.stageEl&&this.stageEl.setAttribute("aria-label",e.stageAria);const t=Fr(this.activePreset),n=`${e.menuTriggerTitle} · ${Sa(t,this.lang)}`;this.menuTriggerBtn.title=n,this.menuTriggerBtn.setAttribute("aria-label",n),this.menuTitleEl.textContent=e.menuDrawerTitle,this.menuCloseBtn.title=e.menuCloseAria,this.menuCloseBtn.setAttribute("aria-label",e.menuCloseAria);for(const s of bs){const r=this.presetButtons.get(s.id),a=this.presetLabels.get(s.id),o=Sa(s,this.lang),l=Qv(s,this.lang);r&&(r.title=o,r.setAttribute("aria-label",o)),a&&(a.textContent=l)}this.artGroup.setAttribute("aria-label",e.artStyleGroupAria);for(const s of il){const r=this.artButtons.get(s.id);if(r){const a=e.artLabels[s.id];r.title=a,r.setAttribute("aria-label",a)}}this.updateGyroLabels(),this.recalBtn.title=e.recenterGyro,this.recalBtn.setAttribute("aria-label",e.recenterGyro),this.updateMuteLabels(),this.langBtn.textContent=e.langBadge,this.langBtn.title=e.langToggleTitle,this.langBtn.setAttribute("aria-label",e.langToggleTitle),this.flameSeg.setAttribute("aria-label",e.flameGroupAria);for(const s of bc){const r=this.flameButtons.get(s);if(r){const a=e.flameLabels[s];r.title=a,r.setAttribute("aria-label",a)}}this.flipBtn.title=e.flipTitle,this.flipBtn.setAttribute("aria-label",e.flipTitle),this.plateBtn.title=e.plateTitle,this.plateBtn.setAttribute("aria-label",e.plateTitle),this.resetBtn.title=e.resetTitle,this.resetBtn.setAttribute("aria-label",e.resetTitle)}updateGyroLabels(){const e=Bi(this.lang),t=this.inputMode==="GYRO"?e.gyroDisable:e.gyroEnable;this.gyroBtn.title=t,this.gyroBtn.setAttribute("aria-label",t)}updateMuteLabels(){const e=Bi(this.lang),t=this.muted?e.soundUnmute:e.soundMute;this.muteBtn.title=t,this.muteBtn.setAttribute("aria-label",t)}renderScorecardContents(e){const{state:t,verdict:n,onCookAgain:s}=e,r=Bi(this.lang),a=Fr(t.presetId),o=n.grade==="S+"?"grade-sp":n.grade==="S"?"grade-s":n.grade==="A"?"grade-a":n.grade==="CHARCOAL"?"grade-charcoal":"",l=this.lang==="zh"?n.chefLineZh:n.chefLineEn,c=this.lang==="zh"?n.chefLineEn:n.chefLineZh;this.scorecardBody.innerHTML=`
      <div class="scorecard-head">
        <div class="grade-cluster">
          <div class="grade-badge ${o}">${n.grade}</div>
          <div class="verdict-copy">
            <div class="verdict-primary">${l}</div>
            <div class="verdict-secondary">${c}</div>
          </div>
        </div>
        <div class="score-num">
          <strong>${n.score}</strong>
          <span>/ 100</span>
        </div>
      </div>
      <div class="faces-grid">
        <div class="face-card">
          <div class="face-card-label">
            <span>${Sc(a,"A",this.lang)}</span>
            <span>${r.faceGolden(n.faceAGoldenPct)}</span>
          </div>
          <div class="face-canvas-strip" data-face-strip="A"></div>
        </div>
        <div class="face-card">
          <div class="face-card-label">
            <span>${Sc(a,"B",this.lang)}</span>
            <span>${r.faceGolden(n.faceBGoldenPct)}</span>
          </div>
          <div class="face-canvas-strip" data-face-strip="B"></div>
        </div>
      </div>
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
      <div class="scorecard-actions">
        <button type="button" class="action-btn btn-again" data-action="cook-again">${_c}<span>${r.cookAgain}</span></button>
      </div>
    `;const h=this.scorecardBody.querySelector('[data-face-strip="A"]'),u=this.scorecardBody.querySelector('[data-face-strip="B"]'),d=t.bodies.filter(m=>!m.escaped),f=d.length>0?d.slice(0,6):t.bodies.slice(0,4),g=f.length===1;for(const m of f){const p=g?m.kind==="phone"?100:120:f.length<=4?54:40,S=g?m.kind==="phone"?106:m.kind==="tv"||m.kind==="mini-pan"?86:76:f.length<=4?36:30,y=document.createElement("canvas");y.className="face-preview-canvas",y.width=p,y.height=S,dc(y,m,"A",this.activeArtStyle),h.appendChild(y);const _=document.createElement("canvas");_.className="face-preview-canvas",_.width=p,_.height=S,dc(_,m,"B",this.activeArtStyle),u.appendChild(_)}this.scorecardBody.querySelector('[data-action="cook-again"]').addEventListener("click",s)}syncHudMetrics=()=>{const e=window.visualViewport?.height??window.innerHeight,t=this.topBar.getBoundingClientRect(),n=this.bottomBar.getBoundingClientRect(),s=Math.max(0,Math.round(t.bottom)),r=n.height>0?Math.max(0,Math.round(e-n.top)):0;if(s===this.lastTopPx&&r===this.lastBottomPx)return;this.lastTopPx=s,this.lastBottomPx=r;const a=`${s}px`,o=`${r}px`;this.mountEl.style.setProperty("--hud-top-h",a),this.mountEl.style.setProperty("--hud-bottom-h",o),this.stageEl&&(this.stageEl.style.setProperty("--hud-top-h",a),this.stageEl.style.setProperty("--hud-bottom-h",o)),this.onHudMetricsChange?.({topPx:s,bottomPx:r})}}const bh=document.getElementById("app"),Th=document.getElementById("stage");if(!bh||!Th)throw new Error("Missing #app or #stage mount element");function xx(){try{const i=new URLSearchParams(window.location.search).get("preset")?.trim().toLowerCase(),e=bs.find(t=>t.id===i);if(e)return e.id}catch{}return"steak"}let Ct=wc(xx(),"medium");const Eh=au(),Ht=new ru,Rs=new Uv(Th,Eh),Cr=(i=Ct.presetId,e=dn.getFlame())=>{Ct=wc(i,e),vt.hideScorecard(),vt.setActivePreset(i),vt.setActiveFlame(e)},wh=()=>{if(Ct.phase!=="cooking")return;Ht.unlock(),Ht.playPlateClink();const i=Vh(Ct);vt.showScorecard(Ct,i,()=>{Ht.unlock(),Cr(Ct.presetId,dn.getFlame())})},dn=new Qh(Rs.getDomElement(),{onFirstGesture:()=>{Ht.unlock()},onFlameChange:i=>{vt.setActiveFlame(i),vt.gestureHint.notifyInteraction()},onModeChange:(i,e)=>{vt.setInputMode(i),e&&vt.showToast(e)},onQuickPlate:()=>{wh()},onQuickReset:()=>{Cr(Ct.presetId,dn.getFlame())}}),vt=new vx(bh,{onSelectPreset:i=>{Ht.unlock(),Cr(i,dn.getFlame())},onSelectArtStyle:i=>{Ht.unlock(),Rs.setArtStyle(i),vt.setActiveArtStyle(i),ou(i)},onSelectFlame:i=>{Ht.unlock(),dn.setFlame(i)},onFlip:()=>{Ht.unlock(),dn.triggerFlip(.92),vt.gestureHint.notifyFlip()},onPlate:()=>{wh()},onReset:()=>{Ht.unlock(),Cr(Ct.presetId,dn.getFlame())},onToggleGyro:()=>{Ht.unlock(),dn.toggleGyro()},onRecalibrateGyro:()=>{dn.recalibrateGyro(),vt.showRecalibratedToast()},onToggleMute:()=>{Ht.unlock();const i=Ht.toggleMute();vt.setMuted(i)},onHudMetricsChange:()=>{Rs.resize()}});vt.setActivePreset(Ct.presetId);vt.setActiveArtStyle(Eh);vt.setActiveFlame(Ct.flame);vt.setInputMode(dn.getMode());vt.setMuted(Ht.isMuted());const _x=Rs.getDomElement();_x.addEventListener("pointerdown",()=>{vt.gestureHint.notifyTiltOrDrag()});window.addEventListener("keydown",i=>{i.code==="Space"?vt.gestureHint.notifyFlip():i.code==="ArrowLeft"||i.code==="ArrowRight"||i.code==="ArrowUp"||i.code==="ArrowDown"||i.code==="KeyW"||i.code==="KeyA"||i.code==="KeyS"||i.code==="KeyD"?vt.gestureHint.notifyTiltOrDrag():i.key!=="Escape"&&vt.gestureHint.notifyInteraction()});let Tc=performance.now(),ba=0;function Ah(i){const e=Math.min(.1,Math.max(0,(i-Tc)/1e3));Tc=i,ba+=e;let t=!1;for(;ba>=Gi;){const n=dn.sample(Gi),s=Ct.flipCount;Hh(Ct,n,Gi),Ht.update(Ct.events,Gi,Ct.presetId),Ct.flipCount>s?vt.gestureHint.notifyFlip():Math.hypot(n.tiltX,n.tiltY)>.045&&vt.gestureHint.notifyTiltOrDrag(),ba-=Gi,t=!0}t||Ht.update(Ct.events,e,Ct.presetId),Rs.syncAndRender(Ct,e),window.requestAnimationFrame(Ah)}window.requestAnimationFrame(Ah);
