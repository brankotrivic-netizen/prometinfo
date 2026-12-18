(()=>{
 const el=id=>document.getElementById(id), panel=el('gvPilot'), big=el('camBig'), frame=panel.querySelector('iframe');
 const bar=document.createElement('section');
 bar.style.cssText='padding:10px;border:1px solid #8999a8;border-radius:12px;margin:6px 0';
 bar.innerHTML='<b>Gornji Varoš · pogled proti BiH</b><div>Za 15 minut izberi ta zavihek v namiznem Chromu. Kamera mora ostati vidna. Model se prenese s spleta.</div><button class="cam">Začni spremljanje</button> <button class="cam" disabled>Ustavi</button><div role="status"></div><div></div><details><summary>Zgodovina meritev</summary><ol></ol></details>';
 panel.before(bar);bar.hidden=true;
 const [start,stop]=bar.querySelectorAll('button'), state=bar.querySelector('[role=status]'), stats=state.nextElementSibling, log=bar.querySelector('ol');
 let session,seq=0;
 const time=t=>new Date(t).toLocaleTimeString('sl-SI');
 function show(msg,color='#945900'){state.textContent=msg;state.style.cssText='background:white;border-left:5px solid;padding:5px;font-weight:bold;color:'+color}
 function finish(msg='Ustavljeno',color='#475569'){
  const s=session;session=null;
  if(s){
   clearInterval(s.timer);s.stream?.getTracks().forEach(t=>t.stop());s.video.srcObject=null;
   frame.contentWindow.postMessage({kind:'gv-clear'},'*')
  }
  start.disabled=false;stop.disabled=true;show(msg,color)
 }
 function reset(){
  finish('Izključeno');log.replaceChildren();stats.textContent='';bar.hidden=panel.hidden||!big.getAttribute('data-base')
 }
 new MutationObserver(reset).observe(big,{attributes:true,attributeFilter:['data-base']});
 new MutationObserver(()=>{if(panel.hidden)reset()}).observe(panel,{attributes:true,attributeFilter:['hidden']});
 stop.onclick=()=>finish();
 window.addEventListener('pagehide',()=>finish());
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&session?.timer)finish('Ustavljeno · zavihek je skrit')});
 function fail(){finish('Ni mogoče analizirati. Izberi ta zavihek v namiznem Chromu ali uporabi ročno primerjavo.','#aa2533')}
 function tick(s){
  if(session!==s)return;
  const now=Date.now();
  if(now-s.begin>=900000)return finish('Končano · 15 minut');
  stats.textContent='Začetek '+time(s.begin)+' · uspešne analize '+s.count+' · zadnja '+(s.last?time(s.last):'—')+' · '+(s.pending?'obdelava':'preverjanje čez '+Math.max(0,Math.ceil((s.next-now)/1000))+' s');
  if(s.pending){if(now-s.sent>90000)fail();return}
  if(now<s.next)return;
  const v=s.video,r=big.getBoundingClientRect();
  if(!big.naturalWidth||!big.complete||v.readyState<2||Math.abs(v.videoWidth/v.videoHeight-16/9)>.08||r.top<0||r.bottom>innerHeight||r.left<0||r.right>innerWidth){
   show('Čakam na vidno sliko kamere 16 : 9.');return
  }
  s.ctx.drawImage(v,0,0,800,450);
  const img=s.ctx.getImageData(0,0,800,450);
  s.next=now+15000;
  if(s.prev){
   let diff=0;
   for(let y=150;y<450;y+=2)for(let x=0;x<510;x+=2){
    const k=4*(y*800+x)+1;if(Math.abs(img.data[k]-s.prev.data[k])>25)diff++
   }
   if(diff<60){show('Ni zaznane spremembe na cesti · preveri čas kamere');return}
  }
  s.pending=++seq;s.sent=now;s.candidate=img;show('Analiziram sliko …');
  frame.contentWindow.postMessage({kind:'gv-scan',id:s.pending,img},'*')
 }
 window.addEventListener('message',e=>{
  const s=session,d=e.data;
  if(!s?.pending||e.source!==frame.contentWindow||d?.kind!=='gv-result'||d.id!==s.pending)return;
  if(!d.counts)return fail();
  s.prev=s.candidate;s.pending=0;s.count++;s.last=Date.now();
  const li=document.createElement('li');
  li.textContent=time(s.sent)+' · levi '+d.counts[0]+' · srednji '+d.counts[1]+' · desni '+d.counts[2];
  log.prepend(li);show('Aktivno · zaznave '+li.textContent,'#05664b');tick(s)
 });
 start.onclick=async()=>{
  if(session)return;
  if(!window.CropTarget||!navigator.mediaDevices?.getDisplayMedia)return fail();
  const s=session={video:document.createElement('video'),count:0,next:0};
  start.disabled=true;stop.disabled=false;log.replaceChildren();stats.textContent='';show('Izberi trenutni zavihek');
  try{
   const stream=await navigator.mediaDevices.getDisplayMedia({video:true,audio:false,preferCurrentTab:true});
   if(session!==s){stream.getTracks().forEach(t=>t.stop());return}
   s.stream=stream;
   const track=stream.getVideoTracks()[0];
   track.onended=()=>{if(session===s)finish()};
   await track.cropTo(await CropTarget.fromElement(big));
   if(session!==s)return;
   s.video.muted=true;s.video.srcObject=stream;await s.video.play();
   if(session!==s)return;
   const c=document.createElement('canvas');c.width=800;c.height=450;s.ctx=c.getContext('2d',{willReadFrequently:true});
   s.begin=Date.now();s.timer=setInterval(()=>tick(s),1000);tick(s)
  }catch{if(session===s)fail()}
 };
})();