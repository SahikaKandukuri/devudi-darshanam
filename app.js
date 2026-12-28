const $=s=>document.querySelector(s),main=$('main'),music=$('audio'),voice=new Audio()
const temples=['Tirumala','Srisailam','Kanipakam'],foods=['Laddu','Pulihora','Modakam'],wishes=['Job','Exams','Love','Money','US visa','My own wish']
const blessings=['Udyogamaa? LinkedIn theruvu nayana, Instagram kaadu!','Pusthakam konnaava? Mundu adhi theruvu!','Naaku cheppaavu sare… thanaki cheppaava mari?','Dabbulaa? Eh, nenemaina ATM aa?','Naa aasheessulu sare… visa officer ni oppinchaali kada!','Alaage nayana. Nee korika neraverali.']
const plans=[[5,3],[4,5,3],[4,3],[2,5,3],[2,3],[5,4,3]]
const steps={2:'Break a coconut',3:'Walk around the temple 3 times',4:'Offer flowers',5:'Light a diya'}
const labels={2:'Coconut',3:'3 pradakshinalu',4:'Flowers',5:'Deepam'}
let person,wish,choice,rounds,queue,muted=false,ctx
let musicOn=localStorage.getItem('ddMusic')==='yes'
muted=localStorage.getItem('ddMute')==='yes'
function updateAudio(){
 voice.muted=muted
 $('#sound').textContent=muted?'Unmute':'Mute all'
 $('#sound').setAttribute('aria-pressed',muted)
 $('#music').textContent=musicOn?'♫ Music on':'♫ Music off'
 $('#music').setAttribute('aria-pressed',musicOn)
 if(muted||!musicOn)music.pause()
 else music.play().catch(()=>{})
 if(ctx)muted?ctx.suspend():ctx.resume()
}
music.volume=.07
const speaking=()=>!voice.paused&&!voice.ended&&!muted
let lineDone=Promise.resolve(),stopDialogue=null
voice.ontimeupdate=()=>{
 if(voice.duration && !voice.paused)
  main.style.setProperty('--played',voice.currentTime/voice.duration)
}
function say(n){
 if(muted)return
 // Register completion before loading. A tap during buffering must also wait.
 lineDone=new Promise(resolve=>{
  let finished=false
  function done(){
   if(finished)return
   finished=true
   voice.onended=voice.onerror=null
   main.style.removeProperty('--played')
   stopDialogue=null
   music.volume=.07
   setTimeout(resolve,muted?0:220)
  }
  stopDialogue=()=>{voice.pause();done()}
  music.volume=.014
  voice.onended=voice.onerror=done
  voice.src=n+'.wav?v=local-recording-1'
  voice.play().catch(done)
 })
}
function finishLine(){return lineDone}
function ring(){
 if(muted||!window.AudioContext)return
 ctx??=new AudioContext()
 for(let f of [523,1052,1448,2131]){
 let b=ctx.createOscillator(),g=ctx.createGain()
 b.frequency.value=f;g.gain.value=.018;g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+3)
 b.connect(g).connect(ctx.destination);b.start();b.stop(ctx.currentTime+3)
 }}
$('#sound').onclick=()=>{
 muted=!muted
 localStorage.setItem('ddMute',muted?'yes':'no')
 if(muted)stopDialogue?.()
 updateAudio()
}
$('#music').onclick=()=>{
 musicOn=!musicOn
 localStorage.setItem('ddMusic',musicOn?'yes':'no')
 updateAudio()
}
updateAudio()
$('#reset').onclick=()=>location.reload()
function animate(ms,fn){
 return new Promise(done=>{
 let start=performance.now()
 function frame(now){
 let k=Math.min(1,Math.max(0,(now-start)/ms))
 fn(k)
 if(k<1)requestAnimationFrame(frame);else done()
 }
 requestAnimationFrame(frame)
 })
}
function walk(a,x,y,ms){
 let X=a.x,Y=a.y
 a.dir=x<X?-1:1
 return animate(ms,k=>{a.x=X+(x-X)*k;a.y=Y+(y-Y)*k;a.walk=Math.sin(k* Math.PI*2*Math.round(ms/315))})
}
function dialog(label,text,button,fn,n){
 main.innerHTML='<div class="talk"><small></small><p></p><button class="gold"></button></div>'
 $('main small').textContent=label;$('main p').textContent=text
 const b=$('main button');b.textContent=button
 b.onclick=async()=>{
  b.disabled=true
  const action=b.textContent
  if(stopDialogue)b.textContent='Listening…'
  await finishLine()
  b.textContent=action
  fn()
 }
 if(n!=null)say(n)
}
function home(){
 v.shoes=true
 main.innerHTML='<small>Choose your temple</small><nav>'+temples.map((x,i)=>'<button aria-pressed="'+(i===temple)+'">'+x+'</button>').join('')+'</nav><button class="gold">Darshanam Chesukondi　→</button>'
 document.querySelectorAll('nav button').forEach((b,i)=>b.onclick=()=>{temple=i;home()})
 $('.gold').onclick=()=>{
 updateAudio()
 dialog('Temple entrance','Hmm… vachava? Raa babu, raa!','Leave footwear & enter',enter,0)
 }
}
async function enter(){
 main.innerHTML=''
 await animate(710,k=>{v.bow=Math.sin(Math.PI*k);if(k>.52)v.shoes=false})
 await walk(v,-128,442,640)
 priestHere=true
 await Promise.all([walk(v,-64,427,1200),walk(p,65,427,1700)])
 say(1)
 main.innerHTML='<form class="talk"><small>Pujari　•　Sankalpam</small><p>Enti sangathi? Em kaavaali neeku?</p><input id="person" placeholder="Mee peru" aria-label="Name" required maxlength="36" pattern=".*\\S.*"> <select required aria-label="Korika"><option value="">Mee korika</option>'+wishes.map((x,i)=>'<option value="'+i+'">'+x+'</option>').join('')+'</select><input id="other" hidden maxlength="90" placeholder="Naa korika…" aria-label="Custom wish" pattern=".*\\S.*"><br><button class="gold">Sankalpam　→</button></form>'
 const sel=$('select'),other=$('#other')
 sel.onchange=()=>{other.hidden=sel.value!=='5';other.required=!other.hidden}
 $('form').onsubmit=async e=>{
 e.preventDefault()
 const submit=$('form button')
 if(submit.disabled)return
 submit.disabled=true
 choice=+sel.value;person=$('#person').value.trim()
 wish=choice===5?other.value.trim():wishes[choice]
 for(const field of $('form').elements)field.disabled=true
 await finishLine()
 rounds=0;queue=plans[choice].slice()
 main.innerHTML='<section class="talk plan"><small></small><p>Idigo nee pooja lekka. Sarenaa?</p><ol></ol><button class="gold">Sare　→</button></section>'
 $('.plan small').textContent='Pujari  •  '+wishes[choice]
 for(const id of queue){
  const item=document.createElement('li')
  item.textContent=steps[id]
  $('.plan ol').append(item)
 }
 say(16)
 $('.plan button').onclick=async function(){
  this.disabled=true
  await finishLine()
  main.innerHTML=''
  await walk(p,320,391,1200)
  priestHere=false
  next()
 }
 }
}
function next(){
 let n=queue.shift()
 if(n==null){bless();return}
 if(n===3){round();return}
 let [title,msg,btn,kind]={
 2:['Kobbari kaya','Kobbari kaya kottu babu. Arey, phone kaadu!','Break coconut','nut'],
 4:['Pushparchana','Poolu itu pettu babu.','Offer flowers','petals'],
 5:['Deepam','Aa deepam kaastha veliginchu babu.','Light the lamp','light']
 }[n]
 dialog(title,msg,btn,async()=>{
 await walk(v,-65,422,450);v.dir=1;gift=kind
 await animate(1250,k=>{u=k;v.arm=Math.sin(Math.PI*k);v.bow=v.arm*.45})
 gift='';if(n===2)broken=true;if(n===4)flowers=true;if(n===5)lit=true
 ring();await animate(500,()=>{});await finishLine();next()
 },n)
}
function round(){
 orbit=true
 dialog('Pradakshina　•　'+rounds+' / 3',['Gudi chuttu moodu pradakshinalu. Adda daarulu vaddu!','Inka rendu unnaayi!','Aakhari roundu. Kaanivvu nayana!'][rounds],'Walk round '+(rounds+1),async()=>{
 if(!rounds)await walk(v,0,444,580)
 await animate(4900,k=>{
 let a=2*Math.PI*k
 v.x=-187*Math.sin(a);v.y=352+92*Math.cos(a)
 v.dir=Math.cos(a)>0?-1:1;v.walk=Math.sin(16*a)
 })
 rounds++;ring();await animate(450,()=>{})
 if(rounds<3)round()
 else{orbit=false;await walk(v,-65,422,640);v.dir=1;next()}
 },[3,17,18][rounds])
}
async function bless(){
 main.innerHTML='';priestHere=true
 await walk(p,61,422,1750);v.dir=1
 dialog(temples[temple]+'　•　'+person,blessings[choice],'Receive blessings',()=>serve(12),6+choice)
}
function serve(n){
 const [label,msg,button,kind]=[
 ['Theertham','Kudi cheyyi babu. Aa, Idigo theertham.','Extend hands','water'],
 ['Shatagopam','Kaastha thala vanchu nayana. Shubhamasthu!','Bow your head','crown'],
 ['Prasadam','Idigo prasadam. Malli line lo nilabadaku babu!','Receive prasadam','food']
 ][n-12]
 dialog('Pujari　•　'+label,msg,button,async()=>{
 gift=kind
 await animate(2400,k=>{
 u=k;p.arm=Math.min(1,Math.sin(k*Math.PI)*1.6)
 v.bow=n===13?p.arm:n===14?.12*k:0
 v.arm=n===13?0:n===14?Math.min(1,k*3):p.arm
 })
 gift=n===14?'done':''
 await finishLine();if(n===14){ring();receipt()}else serve(n+1)
 },n)
}
function receipt(){
 const date=new Date(),number='DD-'+date.getTime().toString(36).toUpperCase()
 const text=[temples[temple]+'  •  '+date.toLocaleDateString('en-IN'),person+'  ·  '+wish,plans[choice].map(id=>labels[id]).join('  •  '),'Theertham  ✓    Shatagopam  ✓',foods[temple]+' prasadam  ✓',blessings[choice]].join('\n')
 const full='Devudi Darshanam • '+number+'\n'+text
 main.innerHTML='<article id="receipt"><small>'+number+'</small><h2>Darshanam receipt</h2><p></p><a download="'+number+'.txt">Save receipt</a><a target="_blank" rel="noopener">WhatsApp</a><button>Malli Darshanam</button></article>'
 $('article p').textContent=text
 $('article a').href='data:text/plain;charset=utf-8,'+encodeURIComponent(full)
 $('article a+a').href='https://wa.me/?text='+encodeURIComponent(full)
 $('article button').onclick=()=>location.reload()
}
home()





