const scores=["theme0.wav","theme1.wav","theme2.wav","theme3.wav","theme4.wav","theme5.wav"]
const web=typeof document!='undefined', canvas=web?document.querySelector('canvas'):tt.createCanvas(),c=canvas.getContext('2d')
const ink='#171717',paper='#f5efda',red='#ed4829',white='#fffcf0',blue='#274ebf',tau=Math.PI*2
let W,H,D,X,Y,S
function resize(){
 let d=web?window:tt.getSystemInfoSync()
 W=web?innerWidth:d.windowWidth;H=web?innerHeight:d.windowHeight
 D=Math.min(3,web?devicePixelRatio:d.pixelRatio||2)
 canvas.width=W*D;canvas.height=H*D;S=Math.min(W/390,H/790);X=(W-390*S)/2;Y=(H-790*S)/2
}
resize()
let seed=4
function r(){seed=seed*16807%2147483647;return seed/2147483647}
function rect(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function oval(x,y,a,b,f){c.beginPath();c.ellipse(x,y,a,b,0,0,tau);c.fillStyle=f;c.fill()}
function stroke(f,w){c.lineWidth=w;c.strokeStyle=f;c.stroke()}
function path(p,f,w=0){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(w)stroke(f,w);else{c.closePath();c.fillStyle=f;c.fill()}}
function label(t,x,y,n,f=ink,align='center',font='sans-serif',bold=600){c.fillStyle=f;c.font=font=='monospace'?'600 '+n+'px monospace':web?'400 '+(n+1)+'px "LXGW WenKai Screen","LXGW WenKai","FangSong","STFangsong","Songti SC",serif':'normal '+n+'px serif';c.textAlign=align;c.textBaseline='middle';c.fillText(t,x,y)}
function at(x,y,z,a,fn){c.save();c.translate(x,y);c.rotate(a);c.scale(z,z);fn();c.restore()}
function star(x,y,s,f){path([[x,y-s],[x+s*.14,y-s*.14],[x+s*.78,y],[x+s*.14,y+s*.14],[x,y+s],[x-s*.14,y+s*.14],[x-s*.78,y],[x-s*.14,y-s*.14]],f)}
function torn(x,y,w,h,f){let p=[];for(let i=0;i<=w;i+=3)p.push([x+i,y+r()*4]);p.push([x+w,y],[x+w,y+h]);for(let i=w;i>=0;i-=3)p.push([x+i,y+h-r()*4]);path(p,f)}

const atlas=web?new Image():tt.createImage()
const cuts=[[3,117,421,225],[428,33,384,383],[826,17,425,395],[9,465,416,331],[444,418,373,410],[823,447,430,345],[5,909,413,280],[419,842,409,362],[841,837,410,397]]
const names='眼月花蝶像鱼手云星'
const rules=[
 ['01','月食','把月亮叠在眼睛上','eclipse'],
 ['10','失眠的月亮','让眼睛浮在月面上','blink'],
 ['03','目光出逃','让蝴蝶遮住眼睛','wings'],
 ['24','春天的雕像','让石像枕着花','bloom'],
 ['42','脑内花园','让花开在石像上','bloom'],
 ['45','记忆只有七秒','让鱼穿过石像','school'],
 ['57','鱼的天气','用云盖住鱼','rain'],
 ['75','天空潜水员','让鱼潜入云层','bubble'],
 ['36','捕蝶者','用手碰触蝴蝶','swarm'],
 ['14','石头的背面','把石像移到月亮前','orbit'],
 ['28','花火','把星光放进花心','spark'],
 ['34','都市的昆虫','让石像长出蝶翼','wings'],
 ['17','月亮下雨了','让云掠过月面','rain'],
 ['65','指尖有海','让鱼亲吻指尖','school'],
 ['40','另一个我','把眼睛贴到石像上','blink'],
 ['18','许愿池','让星光落进月亮','orbit']
]
const extra=web?new Image():tt.createImage(),sea=web?new Image():tt.createImage()
cuts.push([0,0,416,418],[420,12,409,382],[832,8,422,392],[29,421,351,407],[414,423,420,404],[871,417,362,414],[0,839,404,415],[411,834,414,411],[853,833,367,421])
const glyph='0123456789abcdefghijklmnopqrstuvwxyz'
rules.push(
 ['79','雨季来信','把云放在向日葵上方','grow'],
 ['b2','春日来客','让壶嘴朝左下方的花浇水','grow'],
 ['b9','把太阳种下','让向日葵接住壶里的水','grow'],
 ['72','一场花事','让雨滴落进红花','grow'],
 ['9a','金色的午后','让蜜蜂找到向日葵','honey'],
 ['2a','酿一滴红','让蜜蜂找到红花','honey'],
 ['93','太阳的翅膀','让蓝蝶飞向向日葵','honey'],
 ['23','纸上有春天','让蓝蝶飞向红花','honey'],
 ['fg','九月的风','把落叶放到风扇右边','gust'],
 ['fc','离地三厘米','把气球放到风扇右边','gust'],
 ['f7','季风','把云放到风扇右边','gust'],
 ['ed','归巢','让燕子飞向拱门','portal'],
 ['e5','海的另一边','让金鱼游向拱门','portal'],
 ['h8','时间的刻度','把星星放到怀表旁','ticks'],
 ['h1','月相钟','让怀表靠近月亮','ticks'],
 ['ce','云端入口','把门放进热气球','orbit'])
const album=web?new Image():tt.createImage(),scenery=web?new Image():tt.createImage()
const tabs=['梦境','万物','外太空','城市','世界','森林']
const stickers=['土星','宇航员','卫星','陨石','出租车','电话亭','磁带','红伞','罗盘','飞机','旅行箱','帆船','鹿','蘑菇','蕨叶','猫头鹰']
const trays=[Array.from({length:9},(_,i)=>i),Array.from({length:9},(_,i)=>i+9),[18,19,20,21,1,8,17,14,0],[22,23,24,25,7,13,0,8,17],[26,27,28,29,12,14,5,7,1],[30,31,32,33,3,9,10,7,16]]
const starts=[
 [[1,146,273,206],[4,226,355,256],[3,98,398,129,-.32],[8,295,212,63,.16]],
 [[1,241,266,176],[4,226,385,228],[9,95,450,121,-.25],[10,226,201,56,.08],[7,96,259,129]],
 [[18,125,262,185,-.12],[19,268,399,155,.15],[8,275,204,64]],
 [[23,289,415,156],[22,116,491,170],[25,112,254,134,-.1]],
 [[26,101,246,112],[29,272,439,145],[27,259,241,133,-.25]],
 [[30,135,413,172],[31,282,487,98],[32,55,468,110],[33,264,241,83]]
]
const scenes=[4,1,5,6,7,8],hints=[0,16,32,34,36,38]
const journals=[]
const notes=[
 ['ij','失重来信','让宇航员靠近土星','float'],
 ['ik','遥远信号','把卫星送入土星轨道','radio'],
 ['mn','末班车','让出租车停靠电话亭','radio'],
 ['p7','晴天借伞','把云放到红伞上方','shower'],
 ['qr','出发以前','让飞机靠近罗盘','route'],
 ['st','装进行李的海','让帆船靠近旅行箱','sea'],
 ['uv','林中来客','让鹿靠近蘑菇','spores'],
 ['wx','夜的眼睛','让猫头鹰藏进蕨叶','night']
]
const endings=[
 ['l8','借来的流星','把陨石和星光放在一起','meteor','许完愿，记得把星星还给夜空。'],
 ['jh','地球时间','让宇航员靠近怀表','reverse','他只离开一分钟，家里的花开了三次。'],
 ['k0','有人在看','让卫星遇见眼睛','scan','信号的另一端，也有人眨了一下眼。'],
 ['ie','环外来客','让土星穿过拱门','ringdoor','门外的那圈光，是土星的门铃。'],
 ['on','留言已满','把磁带送进电话亭','wave','最后一条留言里，只有风声。'],
 ['m7','雨夜空车','把云拖到出租车旁','taxi','雨停了，后座还留着一小片海。'],
 ['pd','飞行伞','让燕子靠近红伞','birds','从今天起，下雨也可以向南飞。'],
 ['oh','倒带以后','让磁带靠近怀表','tape','倒回那一秒，这次我说了再见。'],
 ['r7','云上航线','让飞机钻进云里','flight','云层上方，今天还没有结束。'],
 ['q5','洄游指南','让金鱼碰到罗盘','compass','指针不再朝北，它指向出生的河。'],
 ['tc','轻于海水','把气球系在帆船旁','lift','退潮以后，帆船驶向天空。'],
 ['s1','月光行李','把月亮收进行李箱','luggage','过海关时，月光从箱缝里漏了出来。'],
 ['u3','鹿角的春天','让蓝蝶停在鹿角旁','antler','第一朵春天，长在鹿的头顶。'],
 ['v7','雨后的村庄','让云靠近蘑菇','village','每一把小伞下面，都亮起一扇窗。'],
 ['xg','秋天的信','把枫叶交给猫头鹰','post','森林收到了秋天寄来的第一封信。'],
 ['wa','萤光小径','让蜜蜂飞到蕨叶旁','firefly','天黑以后，回家的路自己亮了。']
]
notes.push(...endings)
function finale(a,b,q){
 let x=(a.x+b.x)/2,y=(a.y+b.y)/2,f=q[3],gold='#ffe292',ice='#cbf8ff'
 const cycle=(i,s=.25)=>(i*.618+t*s)%1
 c.save()
 if(f==='meteor')for(let i=0;i<6;i++){
 let u=cycle(i,.42),xx=x+132-u*256,yy=y-130+i*29+u*116
 c.globalAlpha=Math.sin(Math.PI*u);path([[xx,yy],[xx+55,yy-26],[xx+2,yy+2]],ice);star(xx,yy,9,white)
 }
 if(f==='reverse')at(x,y,1,-t*.6,()=>{for(let i=0;i<24;i++)at(0,0,1,i*tau/24,()=>rect(80,0,i%3?5:13,2,gold));sprite(1,93,0,24)})
 if(f==='scan')at(x,y,1,t,()=>{for(let j=0;j<16;j++){c.globalAlpha=(16-j)/52;at(0,0,1,-j*.04,()=>path([[0,0],[97,0],[97,-5]],ice))}c.globalAlpha=1;star(94,0,7,white)})
 if(f==='ringdoor')for(let i=0;i<4;i++){let u=cycle(i,.28);c.globalAlpha=1-u;at(b.x,b.y,1,-.35,()=>{c.beginPath();c.ellipse(0,0,26+u*115,8+u*43,0,0,tau);stroke(gold,2)})}
 if(f==='wave')for(let j=-16;j<=16;j++){let h=3+Math.abs(Math.sin(j*.51+t*3)*Math.cos(j*.15-t))*27;rect(x+j*5,y+34-h,2,h*2,j%3?white:red)}
 if(f==='taxi')for(let i=0;i<7;i++){let u=cycle(i,.53);c.globalAlpha=1-u;c.beginPath();c.ellipse(a.x+Math.sin(i*9)*67,a.y+a.s*.26+i*5,30*u,6*u,0,0,tau);stroke(ice,1.6)}
 if(f==='birds')for(let i=0;i<3;i++){let u=cycle(i,.16);c.globalAlpha=Math.sin(u*Math.PI);sprite(13,x+120-u*240,y-50-u*45+Math.sin(t*3+i)*8,42-i*5,.15)}
 if(f==='tape')for(let j of [-1,1])at(x+j*39,y+32,1,-t*3,()=>{c.beginPath();c.arc(0,0,22,0,tau);stroke(white,2);for(let i=0;i<5;i++)oval(Math.cos(i*tau/5)*13,Math.sin(i*tau/5)*13,3,3,gold)})
 if(f==='flight')for(let j=0;j<13;j++){let u=(t*.26+j/13)%1;oval(x-119+u*238,y+54-95*Math.sin(u*3.14),2.4,2.4,white);if(!j)sprite(27,x-119+u*238,y+54-95*Math.sin(u*3.14),46,-Math.cos(u*3.14)*.7)}
 if(f==='compass')at(a.x,a.y,1,Math.atan2(b.y-a.y,b.x-a.x)+Math.sin(t*2)*.22,()=>{path([[74,0],[0,-6],[-52,0],[0,6]],white);path([[74,0],[0,-6],[0,6]],red);oval(0,0,4,4,ink)})
 if(f==='lift'){let h=y-70+Math.sin(t)*12;for(let j of [-1,1])path([[x,h],[x+j*22,h+47]],white,1);sprite(12,x,h-19,53);sprite(29,x,h+53,58,.1*Math.sin(t))}
 if(f==='luggage')for(let j=0;j<12;j++){let u=cycle(j,.24);c.globalAlpha=1-u;star(a.x+Math.sin(j*8)*(30+u*39),a.y-u*110,5+u*7,gold)}
 if(f==='antler')for(let i=0;i<4;i++)sprite(3,a.x+Math.cos(t+i*1.57)*46,a.y-a.s*.36+Math.sin(2*t+i)*15,28,.32*Math.sin(t*3+i),.7+.29*Math.cos(7*t+i))
 if(f==='village')for(let j=-2;j<=2;j++){let h=a.y+40+Math.sin(j*5)*9; sprite(31,a.x+34*j,h,40);oval(a.x+34*j,h+6,3,4,gold);star(a.x+34*j,h+6,6+Math.sin(t*3+j)*3,white)}
 if(f==='post')for(let i=0;i<5;i++){let u=cycle(i,.18);c.globalAlpha=Math.sin(Math.PI*u);sprite(16,x+Math.sin(i*21+u*5)*71,y-98+u*205,28,u*5)}
 if(f==='firefly')for(let i=0;i<19;i++){let xx=x+Math.cos(t*.6+i*17)*88,yy=y+Math.sin(t+i*13)*58;c.globalAlpha=.55+.44*Math.sin(i+t*3);oval(xx,yy,8,8,'#ffff6844');star(xx,yy,5,gold)}
 c.restore()
}

rules.push(...notes)
for(let i=0;i<16;i++){
 let row=Math.floor(i/4),col=i%4
 cuts.push([col*313.5+1,row*313.5+1,311,311])
}
function openPage(n){
 if(n===bank)return
 journals[bank]={objects,scene,undo,goal}
 bank=n;let data=journals[n]
 objects=data?data.objects:starts[n].map(a=>piece(...a))
 scene=data?data.scene:scenes[n];undo=data?data.undo:[];goal=data?data.goal:hints[n]
 sel=drag=null;lineEnd=expires=0;toast='';music()
}
function breathe({a,b,q}){
 if(q[4])return finale(a,b,q)
 let x=(a.x+b.x)/2,y=(a.y+b.y)/2
 if(q[3]=='shower'){for(let i=0;i<11;i++)star(a.x+Math.sin(i*134)*a.s*.35,a.y-a.s*.16+Math.sin(t*4+i)*4,3,white);return}
 if(q[3]=='radio'){for(let i=0;i<3;i++){c.beginPath();c.arc(b.x,b.y-b.s*.32,9+((t*17+i*12)%36),3.6,5.8);stroke('#fff3cfa9',1.5)}return}
 if(q[3]=='route'){for(let j=0;j<12;j++){let v=(j/12+t*.12)%1;oval(a.x+(b.x-a.x)*v,a.y+(b.y-a.y)*v-42*Math.sin(v*Math.PI),2,2,red)}return}
 if(q[3]=='sea'){for(let j=0;j<4;j++)for(let i=0;i<35;i++)rect(x-68+4*i,y+32+j*5+Math.sin(i*.5+t*3)*3,4,1.4,white);return}
 if(q[3]=='float'){at(a.x,a.y,1,-.44,()=>{c.beginPath();c.ellipse(0,0,a.s*.67,a.s*.28,0,0,tau);stroke('#fffbda8c',.8);star(a.s*.67*Math.cos(t),a.s*.28*Math.sin(t),9,white)});return}
 for(let i=0;i<15;i++){let h=(i*.38+t*.18)%1;star(x+Math.sin(13*i+t)*76,y+50-h*145,6*Math.sin(h*Math.PI),q[3]=='night'?'#d6f8ff':'#ffdd71')}
}
let player=null,muted=false,started=false,track=-1
function music(){
 if(!started)return
 if(track!==bank){
 if(player){player.pause();if(!web)player.destroy()}
 track=bank
 player=web?new Audio(scores[bank]):tt.createInnerAudioContext()
 if(!web)player.src=scores[bank]
 player.loop=true;player.volume=.55
 }
 if(muted||paused||(web&&document.hidden))player.pause()
 else{let active=player,p=player.play();if(p&&p.catch)p.catch(()=>{if(player===active&&player.paused&&!muted&&!paused)started=false})}
}

let bank=0,paused=false,last=0,clock=0,cursor={x:195,y:290},loaded=0
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const list=k=>objects.filter(o=>o.k===k)
function wind(x,y){
 return list(15).reduce((v,p)=>v+(x>=p.x&&x-p.x<310?Math.max(0,1-Math.abs(y-p.y)/112):0),0)
}
function rain(p){
 let x=p.x-(p.k==11?p.s*.43:0),y=p.y+(p.k==11?-p.s*.12:p.s*.18)
 return {x,y,slant:wind(x,y)*.62,w:p.k==11?10:p.s*.34}
}
function under(a,b){let {x,y,w,slant}=rain(a),dy=b.y-y;return dy>0&&dy<285&&Math.abs(x+slant*dy-b.x)<w+b.s*.29}
function living(){
 let all=[]
 const add=(a,b)=>{let id=glyph[a.k]+glyph[b.k],q=rules.find(q=>q[0]==id);if(q)all.push({a,b,q})}
 for(let a of objects)for(let b of objects){
 if((a.k===7||a.k===11)&&(b.k===2||b.k===9)&&under(a,b))add(a,b)
 if(a.k===15&&[16,12,7].includes(b.k)&&b.x>a.x&&b.x-a.x<310&&Math.abs(a.y-b.y)<112)add(a,b)
 if(a.k===17&&[8,1].includes(b.k)&&dist(a,b)<135)add(a,b)
 if(a.k===14&&[13,5].includes(b.k)&&dist(a,b)<72)add(a,b)
 if([9,2].includes(a.k)&&[3,10].includes(b.k)&&dist(a,b)<85)add(a,b)
 }
 return all
}
function step(dt){
 let flowers=objects.filter(p=>[2,9].includes(p.k)),water=objects.filter(p=>[7,11].includes(p.k))
 for(let p of flowers){
 let wet=water.some(a=>under(a,p))
 p.bloom=clamp((p.bloom||0)+dt*(wet?.75:-.12),0,1)
 }
 for(let p of objects){
 if((p===sel&&drag)||!dt)continue
 let {k,x,y}=p,dx=0,dy=0
 let speed=list(17).some(h=>dist(h,p)<130)?.2:1
 if([3,10,13,5].includes(k)){
 let insect=k==3||k==10,targets=insect?flowers:list(14)
 let score=o=>dist(o,p)-(o.bloom||0)*190
 let a=targets.sort((a,b)=>score(a)-score(b))[0]
 if(a&&(dist(a,p)<(insect?215:235)||a.bloom>.45)){
 let radius=insect?(a.s*.32+10):20
 dx=(a.x+Math.sin(t*1.6+k)*radius-x)*1.6
 dy=(a.y+Math.cos(t*1.6+k)*radius*.7-y)*1.6
 if(!insect&&dist(a,p)<30&&list(14).length>1&&t>(p.cool||0)){
 let doors=list(14),exit=doors[(doors.indexOf(a)+1)%doors.length]
 p.x=exit.x;p.y=exit.y;p.cool=t+3;continue
 }
 }}
 if([12,16,7].includes(k)){dx+=wind(x,y)*(k==16?86:32);if(k==16)dy+=wind(x,y)*Math.cos(t*4)*70}
 p.x=clamp(x+dx*speed*dt,26,364);p.y=clamp(y+dy*speed*dt,162,548)
 }
}
function weather(p){
 if(p.k==7||p.k==11){
 let {x,y,w,slant}=rain(p)
 for(let i=0;i<24;i++){
 let h=(t*154+89*i)%285,x0=x+Math.sin(i*928)*w+h*slant
 path([[x0,y+h],[x0+slant*9,y+h+9]],i%2?'#d8edffbf':'#80cbffcc',1.4)
 }}
 if(p.k==15)for(let i=0;i<9;i++){let x=p.x+((i*66+t*89)%290),y=p.y+Math.sin(i*16)*49;path([[x,y],[x+25,y-2]],'#fffffba8',1.2)}
 if(p.k==17){c.beginPath();c.arc(p.x,p.y,130,0,tau);stroke('#ffdfa367',1)}
}
function liveSprite(p,links){
 let {k,x,y,s,a}=p,b=p.bloom||0,free=sel!==p||!drag
 let flip=1
 if(free){
 if([18,19,20,21,27,29,33].includes(k))y+=Math.sin(t*1.25+k)*6
 if([20,26].includes(k))a+=.17*Math.sin(t)
 if(k===22)x+=Math.sin(t*.92)*12
 if(k===24)for(let j=0;j<4;j++)star(x-22+j*16,y-s*.35-8*Math.sin(t*4+j),5,white)
 if(k===3||k===10)flip=.79+.21*Math.sin(t*(k==10?24:8))
 if([3,10,5,12,13,16].includes(k))y+=Math.sin(t*2+k)*5
 if(k==16)a+=Math.sin(t*2)*.4
 if(k==8)a+=t*.3
 if(k==0){x+=clamp((cursor.x-x)*.07,-12,12);y+=clamp((cursor.y-y)*.07,-9,9)}
 }
 at(x,y,1,a,()=>{
 if(k===0&&free)c.scale(1,1-.95*Math.pow(Math.max(0,Math.cos(t*1.8)),48))
 sprite(k,0,0,s*(1+.32*b),0,flip)
 if(k==17)path([[0,4],[Math.sin(t)*s*.19,4-Math.cos(t)*s*.19]],red,1.7)
 })
 if(b>.1)for(let i=0;i<5;i++)star(x+Math.cos(t+i*1.26)*s*.55,y+Math.sin(t+i*1.26)*s*.55,6*b,'#ffe186')
}

let endingLine='',lineEnd=0;let objects=[],scene=4,sel=null,drag=null,book=false,ready=false,t=0,undo=[],found=[],page=0,toast='',expires=0,goal=0
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
function piece(k,x,y,s,a=0){return {k,x,y,s,a}}
objects=starts[0].map(a=>piece(...a))
function storeBook(){
 try{let v=JSON.stringify(found);if(web)localStorage.setItem('heye03',v);else tt.setStorageSync('heye03',v)}catch{}
}
try{let v=JSON.parse((web?localStorage.getItem('heye03'):tt.getStorageSync('heye03'))||'[]');if(Array.isArray(v))found=rules.filter(q=>v.includes(q[0])).map(q=>q[0])}catch{}
function say(s){toast=s;expires=Date.now()+1850}
function snap(){undo.push(JSON.stringify([objects,scene]));if(undo.length>50)undo.shift()}
function restore(){if(!undo.length)return say('还没有可以撤销的操作');[objects,scene]=JSON.parse(undo.pop());sel=null}
function sprite(k,x,y,s,a=0,sx=1){
 if(!ready)return
 let [l,h,w,b]=cuts[k],z=s/Math.max(w,b)
 at(x,y,1,a,()=>{c.scale(sx,1);c.drawImage(k<9?atlas:k<18?extra:album,l,h,w,b,-w*z/2,-b*z/2,w*z,b*z)})
}
function pairs(){
 let all=[]
 for(let i=0;i<objects.length;i++)for(let j=i+1;j<objects.length;j++){
 let a=objects[i],b=objects[j],d=Math.hypot(a.x-b.x,a.y-b.y),q=rules.find(q=>q[0]==glyph[a.k]+glyph[b.k])
 if(!q&&Math.max(a.k,b.k)>=18)q=notes.find(n=>n[0]===glyph[b.k]+glyph[a.k])
 if(q&&(q[3]==='shower'?under(a.k===7?a:b,a.k===7?b:a):d<(a.s+b.s)*(notes.includes(q)?.55:.32)))all.push({a,b,q})
 }
 return all.concat(living())
}
function discover(){
 let fresh=pairs().filter(p=>!found.includes(p.q[0]))
 if(fresh.length){for(let {q} of fresh)if(!found.includes(q[0]))found.push(q[0]);storeBook();let ending=fresh.find(p=>p.q[4]);if(ending){say('《'+ending.q[1]+'》');expires=Date.now()+1500;endingLine=ending.q[4];lineEnd=expires+3700;return}say('✦  解锁《'+fresh[0].q[1]+'》'+(fresh.length>1?'  +'+(fresh.length-1):''))}
}
function effects({a,b,q}){
 if(notes.includes(q)){if(glyph[a.k]!==q[0][0])[a,b]=[b,a];breathe({a,b,q});return}
 if(['grow','gust'].includes(q[3]))return
 if(['portal','ticks','honey'].includes(q[3])){
 for(let i=0;i<5;i++){let u=t+i*tau/5;star(a.x+Math.cos(u)*a.s*.48,a.y+Math.sin(u)*a.s*.48,5+i%3,'#ffdf86')}return}
 let x=b.x,y=b.y,f=q[3],s=clamp(b.s/130,.6,1.6);let intensity=1-Math.hypot(a.x-b.x,a.y-b.y)/((a.s+b.s)*.32)
 for(let i=0;i<3+intensity*7;i++){
 let u=i*tau/7+t*.48,v=(i*.373+t*.22)%1,R=(48+v*48)*s
 if(f=='rain')rect(x+(i-3)*12,y+v*147,1.3,12,white)
 if(f=='bubble'){c.beginPath();c.arc(x+Math.sin(i*32+t)*29,y-120*v,2+6*v,0,tau);stroke(white,1)}
 if(f=='orbit'&&i==0)sprite(8,a.x+Math.sin(t)*a.s*.54,a.y+Math.cos(t)*a.s*.48,37,t)
 if(f=='spark'||f=='eclipse')star(x+Math.cos(u)*R,y+Math.sin(u)*R,12*(1-v),white)
 if(f=='school'&&i<4)sprite(5,(x+380-v*380)%380,y+Math.sin(u)*55,30+i*6,.1)
 if(f=='swarm'||f=='bloom')sprite(f=='swarm'?3:2,x+Math.sin(u)*R,y+Math.cos(u)*R,14+22*v,u)
 }
}
function picture(){
 c.save();c.beginPath();c.rect(18,152,354,406);c.clip();seed=21
 rect(18,152,354,406,[blue,'#1a534b','#df5537','#e8dfc6'][scene]||blue);if(scene==4&&ready)c.drawImage(sea,18,152,354,406)
 if(scene>=5&&ready){let k=scene-5;c.drawImage(scenery,k%2*627+3,Math.floor(k/2)*627+3,621,621,18,152,354,406)}
 for(let i=0;i<275;i++)oval(18+r()*354,152+r()*398,r(),.67,'#ffffffad')
 for(let i=0;i<13;i++)star(28+r()*332,170+r()*275,2+r()*7,white)
 if(scene==0){
 for(let row=0;row<2;row++)for(let x=12;x<375;){let w=13+Math.floor(r()*35),y=481-r()*74+row*49;rect(x,y,w,160,row?ink:'#393832');rect(x+w*.52,y-r()*24,1,30,ink);for(let a=x+4;a<x+w-2;a+=6)for(let b=y+5;b<554;b+=9)if(r()<.6)rect(a,b,3,5,r()<.78?paper:red);x+=w+1}
 at(65,198,1,-.13,()=>{rect(-28,-12,56,24,red);label('03:17',0,1,14,white,'center','monospace')})}
 if(scene==1){oval(195,345,142,142,'#e4d9a8');for(let i=0;i<72;i++)at(195,345,1,i*tau/72,()=>rect(48,0,94,.55,'#322f2999'));oval(195,345,57,57,red)}
 if(scene==2){torn(15,373,360,200,ink);for(let i=0;i<500;i++)rect(10+r()*360+Math.sin(t+i)*4,376+r()*180,r()*44,r()*1.6,i%4?blue:white)}
 if(scene==3){for(let i=0;i<26;i++)rect(18,154+i*16,354,.6,'#877f6944');torn(18,248,360,139,ink);oval(188,349,116,116,red)}
 let groups=pairs()
 objects.forEach(weather);objects.forEach(p=>liveSprite(p,groups))
 groups.forEach(effects)
 for(let i=0;i<2100;i++)rect(18+r()*354,152+r()*406,1.3,1.3,i%2?'#ffffff24':'#00000022')
 label(['NIGHT SHIFT','PAPILIO','LOW TIDE','CUT & PASTE','AFTERGLOW','ORBIT','MIDNIGHT','ATLAS','WOODLAND'][scene],30,539,11,white,'left','monospace')
 if(sel){let p=sel;at(p.x,p.y,1,p.a,()=>{for(let m of [-1,1])for(let n of [-1,1]){let x=m*p.s/2,y=n*p.s/2;path([[x-m*10,y],[x,y],[x,y-n*10]],white,2)}})}
 c.restore()
}
function btn(x,y,w,s,b=ink){rect(x,y,w,39,b);label(s,x+w/2,y+20,13,white)}
function draw(){
 t=clock
 c.setTransform(D*S,0,0,D*S,D*X,D*Y);rect(-X/S,-Y/S,W/S,H/S,'#232326');rect(0,0,390,790,paper)
 label('電孒手賬',15,43,32,ink,'left','serif',900);star(158,42,11,red);label('MIRAGE',177,37,15,ink,'left','monospace');label('LIVING PAPER',177,54,9,ink,'left','monospace')
 btn(259,24,113,book?'返回画布 ↗':'图鉴   '+found.length+' / 56',red)
 rect(18,78,354,1.5,ink)
 if(book){
 label('意象图鉴',19,111,23,ink,'left');label('点选一行，设为灵感提示',19,142,14,ink,'left')
 rules.slice(page*8,page*8+8).forEach(([id,title,tip],i)=>{
 let y=191+i*63,seen=found.includes(id)
 rect(18,y-26,354,55,seen?'#dbdcc0':'#e7dfca')
 sprite(glyph.indexOf(id[0]),48,y,42);sprite(glyph.indexOf(id[1]),89,y,40)
 label(seen?title:'？  未发现',125,y-9,15,seen?red:ink,'left');label(tip,125,y+12,12,ink,'left');label('↗',349,y,16)
 })
 for(let j=0;j<7;j++)btn(18+j*51,711,48,'0'+(j+1),page===j?red:ink);return
 }
 let g=pairs(),p=g.find(q=>q.b===sel||q.a===sel)||g[g.length-1]
 label(p?p.q[1]:'自由暗房',18,105,21,ink,'left','serif',900)
 label(muted?'× ♫':'♫',173,105,18,muted?red:ink);label(paused?'继续 ▷':'暂停 Ⅱ',236,105,15,ink);label('换底图  ↻',369,105,14,ink,'right')
 label(Date.now()<expires?toast:Date.now()<lineEnd?endingLine:goal===-1?'自由创作中 · 在图鉴里选一条灵感':('灵感  /  '+rules[goal][2]),19,133,14,red,'left')
 picture()
 if(!ready)label('正在冲洗底片…',195,337,18,white)
 tabs.forEach((name,i)=>{
 let x=18+i*59.5
 if(bank===i)rect(x,563,56,33,ink)
 label('0'+(i+1),x+27,571,9,bank===i?paper:red,'center','monospace')
 label(name,x+28,587,13,bank===i?paper:ink)})
 for(let i=0;i<9;i++){
 let x=54+i%5*71,y=i<5?626:684
 rect(x-35,y-27,66,54,sel&&sel.k==trays[bank][i]?'#f4a681':'#c9c1ac');sprite(trays[bank][i],x-2,y,51)
 }
 rect(303,657,66,54,ink);label('撤销',336,677,14,white);label(objects.length+' / 24',336,697,10,paper,'center','monospace')
 ;['置底','移除',web?'存图':'完成'].forEach((s,i)=>btn(18+i*120,721,114,s,i==2?red:ink))
 label(sel?'已选 · '+['眼睛','月亮','罂粟','蓝蝶','石像','金鱼','手','云','星','向日葵','蜜蜂','水壶','气球','燕子','拱门','风扇','枫叶','怀表',...stickers][sel.k]:'OUYEYE   /   ISSUE 03   ·   拖入画中',18,776,10,ink,'left');label('清空画布',370,776,12,ink,'right')
 if(drag&&drag.newbie&&drag.y>558)sprite(sel.k,drag.x,drag.y,66)
}
function save(){
 sel=null;draw()
 if(!web){say('已隐藏选框，可截图留念');return}
 let out=document.createElement('canvas');out.width=1062;out.height=1218
 out.getContext('2d').drawImage(canvas,(X+18*S)*D,(Y+152*S)*D,354*S*D,406*S*D,0,0,1062,1218)
 let a=document.createElement('a');a.href=out.toDataURL();a.download='Journal-'+Date.now()+'.png';a.click();say('已请求保存 PNG')
}
function down(x,y){
 if(!ready||drag||x<12||x>378)return
 if(y<76&&x>254){book=!book;return}
 if(book){
 if(y>702){page=clamp(Math.floor((x-18)/51),0,6);return}
 let i=Math.floor((y-160)/63);if(i>=0&&i<8){let g=i+8*page;openPage(g<16?0:g<32?1:g<40?2+Math.floor((g-32)/2):2+Math.floor((g-40)/4));goal=g;book=false;lineEnd=expires=0}return
 }
 if(y<152){if(x>=150&&x<=194&&y<125){muted=!muted;music();return}if(x>194&&x<=279&&y<125){paused=!paused;music();return}if(x>279&&y<125){snap();scene=(scene+1)%9}else if(y>119){goal=goal==55?-1:goal+1;lineEnd=expires=0}return}
 if(y<559){
 let hit=objects.slice().reverse().find(p=>{
 let dx=x-p.x,dy=y-p.y,cs=Math.cos(p.a),sn=Math.sin(p.a),[,,w,h]=cuts[p.k]
 return Math.abs(dx*cs+dy*sn)<p.s*w/Math.max(w,h)/2&&Math.abs(dy*cs-dx*sn)<p.s*h/Math.max(w,h)/2})
 sel=hit
 if(sel){snap();drag={dx:x-sel.x,dy:y-sel.y};objects.splice(objects.indexOf(sel),1);objects.push(sel)}
 return
 }
 if(y<598){openPage(clamp(Math.floor((x-18)/59.5),0,5));return}
 if(y<716){
 let k=Math.floor((x-18)/71)+(y>655?5:0)
 if(k==9){restore();return}
 if(k<0||k>8)return;k=trays[bank][k]
 if(objects.length>=24)return say('画布满了，先移除一张吧')
 snap();sel=piece(k,195,342,[151,114,126,140,185,145,162,157,82,125,59,132,121,112,154,114,79,100,176,142,111,98,148,138,128,131,107,141,116,141,145,93,116,92][k]);objects.push(sel);drag={newbie:true,x,y,dx:0,dy:0};return
 }
 if(y>763){if(x>293){snap();objects=[];sel=null}return}
 let i=Math.floor((x-18)/120)+3
 if(i==5)return save()
 if(!sel)return say('先点一下画中的贴纸')
 snap()
 if(i==3){objects.splice(objects.indexOf(sel),1);objects.unshift(sel)}
 if(i==4){objects.splice(objects.indexOf(sel),1);sel=null}
 if(sel)discover()
}
function move(x,y){if(!drag)return;drag.x=x;drag.y=y;if(drag.newbie&&y>558)return;sel.x=clamp(x-drag.dx,18,372);sel.y=clamp(y-drag.dy,152,558)}
function up(x,y){if(!drag)return;move(x,y);drag=null;discover()}
function cancel(){if(drag){drag=null;restore()}draw()}
let toneCtx=null,lastBeat='',layer
function unlockLayer(){
 if(!web)return
 try{
 const A=window.AudioContext||window.webkitAudioContext
 if(!A)return
 if(!toneCtx){toneCtx=new A();layer=toneCtx.createGain();layer.connect(toneCtx.destination)}
 if(toneCtx.state==='suspended')toneCtx.resume().catch(()=>{})
 }catch{}
}
function accent(){
 if(!layer)return
 let now=toneCtx.currentTime,enabled=player&&!player.paused&&!paused&&!muted&&!document.hidden&&objects.length>=5
 layer.gain.setTargetAtTime(enabled?.68:0,now,.04)
 if(!enabled)return
 let beat=Math.floor(player.currentTime*[66,94,60,98,84,72][bank]/30)
 let id=bank+'-'+beat
 if(id===lastBeat)return
 lastBeat=id
 if(beat%4!==2&&!(objects.length>=8&&beat%4===1))return
 let root=[[50,45,53,48],[53,48,50,46],[42,45,40,47],[45,41,48,43],[50,55,52,45],[48,53,46,51]][bank][Math.floor(beat/8)%4]
 let add=[19,24,26,19,14,24,19,26][(Math.floor(beat/4)+bank)%8]
 let osc=toneCtx.createOscillator(),amp=toneCtx.createGain()
 osc.frequency.value=440*2**((root+add-69)/12)
 osc.type=[1,3,4].includes(bank)?'triangle':'sine'
 amp.gain.setValueAtTime(.0001,now);amp.gain.exponentialRampToValueAtTime(.037,now+.03);amp.gain.exponentialRampToValueAtTime(.0001,now+1.1)
 osc.connect(amp);amp.connect(layer);osc.start(now);osc.stop(now+1.12)
}

const fingers=new Map()
let pinch=null
function gesture(){
 let [a,b]=[...fingers.values()]
 return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(3,dist(a,b)),angle:Math.atan2(b.y-a.y,b.x-a.x)}
}
function touch(event,id,cx,cy){
 let x=(cx-X)/S,y=(cy-Y)/S
 if(event==0){
 if(fingers.size>=2)return
 unlockLayer();if(!started){started=true;music()}
 fingers.set(id,{x,y})
 if(fingers.size===1){down(x,y)}
 else if(drag&&sel){pinch={...gesture(),ox:sel.x,oy:sel.y,s:sel.s,a:sel.a};drag.newbie=false}
 }else if(!fingers.has(id))return
 else if(event==3){fingers.clear();pinch=null;cancel();return}
 else if(event==1){
 fingers.set(id,{x,y})
 if(pinch&&sel){
 let g=gesture(),z=g.angle-pinch.angle,r=clamp(pinch.s*g.d/pinch.d,32,445)/pinch.s
 let u=(pinch.ox-pinch.x)*r,v=(pinch.oy-pinch.y)*r
 sel.x=clamp(g.x+Math.cos(z)*u-Math.sin(z)*v,18,372);sel.y=clamp(g.y+Math.sin(z)*u+Math.cos(z)*v,152,558)
 sel.s=pinch.s*r;sel.a=pinch.a+z
 }else if(fingers.size==1)move(x,y)
 }else{
 fingers.delete(id)
 if(pinch){pinch=null;let p=[...fingers.values()][0];drag={dx:p.x-sel.x,dy:p.y-sel.y}}
 else if(!fingers.size)up(x,y)
 }
 if(!paused)cursor={x,y}
 draw()
}
if(web){
 window.onresize=()=>{resize();draw()}
 document.addEventListener('visibilitychange',music)
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);touch(0,e.pointerId,e.clientX,e.clientY)}
 canvas.onpointermove=e=>{if(!paused)cursor={x:(e.clientX-X)/S,y:(e.clientY-Y)/S};if(fingers.has(e.pointerId))touch(1,e.pointerId,e.clientX,e.clientY)}
 canvas.onpointerup=e=>touch(2,e.pointerId,e.clientX,e.clientY)
 canvas.onpointercancel=e=>touch(3,e.pointerId,0,0)
 canvas.addEventListener('wheel',e=>{e.preventDefault();if(!sel||book)return;snap();if(e.shiftKey)sel.a+=Math.sign(e.deltaY)*.12;else sel.s=clamp(sel.s*Math.exp(-.001*e.deltaY),32,445);discover();draw()},{passive:false})
}else{
 ;['onTouchStart','onTouchMove','onTouchEnd','onTouchCancel'].forEach((name,i)=>tt[name](e=>{for(let p of e.changedTouches)touch(i,p.identifier,p.clientX,p.clientY)}))
 tt.onHide(()=>{if(player)player.pause()});tt.onShow(music)
}

for(let img of [atlas,extra,sea,album,scenery])img.onload=()=>{if(++loaded===5){ready=true;discover();draw()}}
album.src='s5.png';scenery.src='b5.png';atlas.src='sheet.png';extra.src='art3.png';sea.src='sea.png'
draw();setInterval(()=>{
 accent();let now=Date.now(),dt=Math.min(.08,(now-last)/1000);last=now
 if(!ready||book||drag)return
 if(!paused){clock+=dt;step(dt);discover()}
 if(player&&!muted){let target=.38+.018*Math.min(10,objects.length);if(Math.abs(player.volume-target)>.01)player.volume=target}
 if(now>expires)toast=''
 draw()
},50)
