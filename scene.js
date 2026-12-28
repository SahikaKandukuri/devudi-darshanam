const cv=document.querySelector('canvas'),c=cv.getContext('2d')
let t=0,temple=0,stage='home',lit=false,flowers=false,broken=false,priestHere=false,gift='',u=0,orbit=false
function actor(x,y,dir){return {x,y,dir,walk:0,bow:0,arm:0,shoes:false}}
const v=actor(-170,482,1),p=actor(285,427,-1)
const ink='#30162f',gold='#ffbb45',cream='#fff0be',red='#be4140'
function r(x,y,w,h,k,d=0){c.fillStyle=k;c.beginPath();c.roundRect(x,y,w,h,d);c.fill()}
function o(x,y,w,h,k){c.fillStyle=k;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()}
function l(k,w,...a){c.strokeStyle=k;c.lineWidth=w;c.lineCap='round';c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.stroke()}
function at(x,y,s,fn){c.save();c.translate(x,y);c.scale(s,s);fn();c.restore()}
function glow(x,y,d,k){let g=c.createRadialGradient(x,y,0,x,y,d);g.addColorStop(0,k);g.addColorStop(1,'transparent');r(x-d,y-d,d*2,d*2,g)}
function lamp(x,y,s=1){at(x,y,s,()=>{glow(0,-5,34,'#ffad35b0');o(0,-6,4,7+Math.sin(t*7+x),gold);o(0,-4,2,5,cream);o(0,1,10,4,'#b64e2c');r(-10,0,20,2,gold)})}
function flower(x,y,k){at(x,y,1,()=>{for(let i=0;i<6;i++){c.rotate(Math.PI/3);o(4,0,3,2,k)}o(0,0,2,2,gold)})}
function bell(x,y){at(x,y,1,()=>{l('#ad6133',3,0,-140,0,0);c.rotate(Math.sin(t*1.7+x)*.11);o(0,24,5,6,'#ce7134');o(0,4,5,6,gold);o(0,16,12,12,gold);r(-16,21,32,5,gold,2);r(-8,10,4,10,cream,2)})}
function backdrop(w,h){
 let sky=c.createLinearGradient(0,-140,0,355)
 ;['#100d2a','#291e54','#784781','#ef7771','#ffc068'].forEach((k,i)=>sky.addColorStop(i/4,k))
 r(-w,-900,2*w,1500,sky)
 for(let i=1;i<170;i++){let x=Math.sin(i*76)*w,y=i*139%610-380
 c.globalAlpha=.6+.36*Math.cos(i+t*2);o(x,y,1.3,1.3,cream)}c.globalAlpha=1
 glow(0,210,210,'#ffce85b0');o(0,198,94,94,'#ffdd91')
 for(let j=0;j<3;j++)for(let i=-15;i<16;i++)o(i*125+j*45,365,146,70+j*4+Math.cos(i*5+j)*38,['#934778','#683769','#3f2856'][j])
 for(let i=-16;i<=16;i++){
 let x=i*103,y=327+Math.sin(i*8)*12
 r(x-32,y,64,57,'#342344');for(let k=0;k<5;k++)r(x-32+k*5,y-k*9,64-k*10,10,'#342344',3)
 for(let k=-1;k<=1;k++)r(x+k*16-3,y+7,6,13,'#eb9356',3)}
 let g=c.createLinearGradient(0,344,0,600);g.addColorStop(0,'#ae5b61');g.addColorStop(.45,'#583451');g.addColorStop(1,'#170f29');r(-w,344,w*2,h+900,g)
 for(let i=-32;i<=32;i++)l('#29163c55',2,i*47,344,i*169,650)
 for(let y of [355,373,397,430,478,547])l('#36183a66',2,-w,y,w,y)
 for(let side of [-1,1])at(0,0,1,()=>{
 c.scale(side,1)
 for(let i=0;i<18;i++){let x=234+60*i;r(x-26,329,52,38,'#783751');r(x-30,325,60,8,'#f18c4c');r(x-23,338,46,22,'#412345',4);lamp(x,322)}
 for(let i=0;i<8;i++){let x=265+i*95;r(x,160,16,178,'#312044');for(let k=0;k<8;k++)o(x+Math.sin(k*4)*44,160+Math.cos(k*5)*50,53,41,'#35224c')}
 for(let x=269;x<w+60;x+=150){
 r(x-26,59,52,391,'#301c40');r(x-17,80,7,311,'#64314d');r(x-6,80,12,311,'#482444')
 for(let y of [80,110,375,402,430]){r(x-36,y,72,21,'#622d48',4);r(x-36,y,72,5,'#d97947',3)}
 r(x-48,443,96,24,'#3c1e39',6);lamp(x-40,437,1.5)}
 for(let i=0;i<18;i++)lamp(220+i*42,483+Math.sin(i)*4,1.1)
 })
 for(let i=-10;i<10;i++){let x=i*260;if(i===-1||i===0)continue
 for(let j=0;j<=26;j++){let y=26+46*Math.sin(j*Math.PI/26)
 o(x+j*10,y+8,6,10,'#39604b');o(x+j*10,y,8,8,j%5===0?'#c53843':'#f99c31');o(x+j*10,y-3,6,4,'#ffcf50')}
 bell(x+130,78)}
}
function mark(y,s){at(0,y,s,()=>{
 if(!temple){l(cream,4,-10,-13,-7,6,0,12,7,6,10,-13);l('#ff5742',4,0,-10,0,4)}
 if(temple===1){for(let i=-1;i<=1;i++)r(-13,i*7,26,4,cream,2);o(0,1,3,6,'#ff5936')}
 if(temple===2){o(-12,0,8,11,'#ef8050');o(12,0,8,11,'#ef8050');o(0,-2,11,12,gold);l(gold,6,0,4,0,14,7,14);o(-5,-2,2,2,ink);o(5,-2,2,2,ink)}
 })}
function shrine(){
 let tone=['#d84b40','#477aa2','#d15a32'][temple]
 o(0,365,160,27,'#30153577')
 for(let i=0;i<3;i++){r(-140+i*9,360-i*10,280-i*18,13,red,3);r(-140+i*9,360-i*10,280-i*18,4,'#ffac54')}
 r(-106,245,212,95,tone)
 for(let side of [-1,1])at(side*80,0,1,()=>{
 r(-18,250,36,90,'#803348');r(-13,250,26,90,'#ffb447');r(-9,250,6,90,'#ffdd79')
 for(let y of [260,272,321,334])r(-21,y,42,7,'#ef7731',2)
 lamp(0,333)})
 r(-50,248,100,94,'#672138',27);r(-41,255,82,91,'#251326',33)
 glow(0,300,57,'#ff8c3088')
 o(0,291,26,31,'#f6a536');o(0,295,22,25,'#412333')
 r(-11,269,22,16,gold,7);r(-16,282,32,5,cream,2)
 mark(300,.85)
 for(let i=0;i<=16;i++)flower(-28+i*3.5,301+26*Math.sin(i*Math.PI/16),i%4?'#ffe79e':'#ee4743')
 for(let j=0;j<5;j++){
 let w=120-j*17,y=240-j*24
 r(-w+9,y-21,w*2-18,25,tone,6)
 for(let x=-w+21;x<w-10;x+=22){o(x,y-9,8,11,'#742740');o(x,y-8,4,7,'#f5953d');o(x,y-13,3,3,cream)}
 r(-w-3,y-3,2*w+6,13,'#ef7936',4);r(-w-5,y,2*w+10,5,'#ffca5d',3)
 for(let x of [-w,w])o(x,y-6,4,7,gold)}
 o(0,121,41,20,'#c84c32');r(-46,123,92,7,gold,3)
 for(let x of [-27,0,27]){o(x,105,6,9,gold);l(gold,2,x,93,x,107)}
 o(0,239,24,23,gold);o(0,239,20,19,'#812543');mark(239,1)
 if(lit)for(let x of [-49,49])lamp(x,351,1.6)
 if(flowers)for(let i=0;i<15;i++)flower(i*9-63,352+Math.sin(i)*4,i%2?'#ff7596':'#ffb330')
 if(broken)for(let x of [-14,14]){o(x,370,12,8,'#662f26');o(x,367,10,5,cream)}
}
