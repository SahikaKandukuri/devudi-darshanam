function sandal(x,y){
 r(x-10,y-6,21,8,'#481a26',4);r(x-10,y-8,21,7,'#b5532b',4);l('#ffbe54',3,x-5,y-7,x,y-4,x+5,y-7)
}
function drawActor(a){
 const old=a===p,skin=old?'#d88151':'#f4a363',cloth=old?'#fd8632':'#36babc'
 at(a.x,a.y,(a.y-260)/620+.84,()=>{
 c.scale(a.dir,1);o(0,1,31,7,'#230f2a77')
 for(let i of [-1,1]){
 let x=i*(10+a.walk*10),y=Math.min(0,a.walk*i*9)
 l(skin,10,i*9,-22,x,y-5);o(x+3,y-4,9,5,skin)
 if(a.shoes)sandal(x+3,y)}
 c.translate(0,-Math.abs(a.walk)*4+Math.sin(t*3)*.9)
 r(-19,-39,38,29,cream,8);r(-18,-17,36,4,gold)
 c.translate(0,-35);c.rotate(a.bow*.58)
 r(-20,-31,40,38,cloth,10);r(-20,0,40,4,gold)
 l(old?cream:'#ffbc42',6,13,-29,-11,2,-11,11)
 l(skin,10,-13,-18,-19,-4-a.arm*10,-16+a.arm*45,2-a.arm*13)
 l(skin,11,12,-19,20,-6-a.arm*7,20+a.arm*18,1-a.arm*15)
 o(20+a.arm*18,1-a.arm*15,7,6,skin)
 c.translate(0,-53);c.rotate(a.bow*.23)
 o(0,-2,32,32,ink);o(-25,5,9,10,skin);o(26,5,8,10,skin)
 o(3,1,29,29,skin);o(4,3,27,25,old?'#ec995c':'#ffbb7a')
 if(old){
 o(-10,-33,12,11,ink);r(-20,-30,21,4,gold,2)
 o(2,-10,26,18,'#ec995c');o(-24,-2,5,14,ink)
 for(let y of [-14,-10,-6])r(-4,y,18,2,cream,1)
 o(5,-9,2,5,red);o(-26,13,4,5,gold)
 o(5,18,21,15,'#fff0d6');o(-2,12,10,4,'#fff7de');o(14,12,10,4,'#fff7de')
 }else{
 o(-11,-21,23,13,ink);o(15,-24,17,10,ink);o(-23,-7,7,18,ink);o(-4,-29,14,10,ink)
 r(3,-13,4,9,red,2);o(-14,10,6,3,'#fb8a63')}
 for(let i of [-1,1]){
 let x=6+i*11
 l(ink,2,x-4,-4,x,-6,x+3,-5)
 if(a.bow>.4||Math.sin(3*t)>.985)l(ink,2,x-3,4,x+3,4)
 else{o(x,3,3.8,5,ink);o(x+1,1,1.4,1.7,'white')}}
 if(old&&speaking())o(6,17,5,2+Math.abs(Math.sin(14*t))*3,ink)
 else l(ink,2,2,old?16:14,6,old?18:16,11,old?16:14)
 })
}
function offerings(){
 let arc=Math.sin(u*Math.PI)
 if(gift==='nut'){o(-35+35*u,375-10*u-94*arc,16,20,'#773a23');o(-39+35*u,371-10*u-94*arc,8,14,'#ad6335')}
 if(gift==='petals')for(let i=0;i<23;i++)flower(-37+u*(i*6-28),367-arc*(65+i%5*18)-13*u,i%2?'#ff88ad':'#fff2a6')
 if(gift==='light')lamp(-28+75*u,370-22*u-arc*35,1.5)
 if(gift==='water'){
 let x=21-44*arc
 l(gold,5,24,366,x,356);o(x,355,12,5,gold);o(x,354,9,3,'#9fe5ff')
 if(u>.24&&u<.78)o(x,359+((u-.24)*6%1)*22,3,5,'#9ceeff')}
 if(gift==='crown'){
 let f=Math.min(1,arc*1.4)
 at(31-62*f,365-57*f-23*arc,1,()=>{
 glow(0,0,66,'#fff06b88');o(0,-9,22,19,gold);o(0,-30,6,6,cream);r(-27,-9,54,12,'#d87b21',4);r(-26,-8,52,5,gold);mark(-14,.52)})}
 if(gift==='food'||gift==='done'){
 let x=33-54*u,y=373-19*arc
 o(x,y,26,7,'#68ac52');for(let i of [-1,1,0])o(x+10*i,y-15+Math.abs(i)*8,8,8,gold)}
}
function paint(ms){
 t=ms/1000
 let W=cv.clientWidth,H=cv.clientHeight,d=Math.min(2,devicePixelRatio)
 if(cv.width!==Math.round(W*d)||cv.height!==Math.round(H*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)}
 let s=Math.min(W/517,H/750),top=H*.195-88*s
 c.setTransform(d*s,0,0,d*s,W*d/2,top*d)
 backdrop(W/s/2,H/s)
 r(-215,459,430,5,'#d28049',2)
 for(let i=-210;i<215;i+=17)o(i,461,2,2,cream)
 if(!v.shoes){sandal(-178,482);sandal(-155,482)}
 if(orbit)for(let i=0;i<66;i++){let a=i*Math.PI/33;o(187*Math.sin(a),352+92*Math.cos(a),3,2,'#ffe197b0')}
 if(v.y<350)drawActor(v)
 shrine()
 if(v.y>=350)drawActor(v)
 if(priestHere)drawActor(p)
 offerings()
 for(let i=0;i<42;i++){
 let x=Math.sin(i*319)*W/s/2+8*Math.cos(t+i),y=490-(t*20+i*93)%620
 o(x,y,1.6,1.6,'#ffdc7baa')}
 requestAnimationFrame(paint)
}
requestAnimationFrame(paint)
