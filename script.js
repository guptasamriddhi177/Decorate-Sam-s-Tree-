"use strict";

// The image sheets are kept intact; each ornament is a clipped portion of its source.
const painted = "holly-collection.webp";
const glass = "glass-collection.webp";
const ornaments = [
  ["star", "Glass star", "glass", "star.webp", 864,1536,[43,219,762,973],"polygon(44% 0,57% 0,54% 12%,57% 16%,57% 21%,60% 23%,62% 33%,69% 47%,91% 50%,99% 54%,100% 57%,94% 64%,76% 76%,83% 96%,82% 100%,76% 99%,50% 89%,21% 99%,17% 99%,17% 94%,21% 76%,4% 62%,0 56%,2% 52%,32% 47%,40% 34%,39% 23%,44% 21%,43% 16%,46% 13%)"],
  ["bow","Plaid bow","painted",painted,864,1536,[239,8,338,244],"polygon(8% 8%,22% 3%,38% 10%,49% 25%,56% 24%,72% 8%,86% 0,95% 8%,98% 26%,97% 36%,87% 43%,69% 42%,99% 80%,88% 81%,82% 98%,63% 80%,49% 48%,35% 77%,18% 98%,15% 81%,0 80%,27% 43%,11% 47%,4% 40%,4% 23%)"],
  ["holly","Holly bauble","painted",painted,864,1536,[590,9,238,278],"polygon(44% 0,58% 0,59% 12%,64% 13%,65% 23%,82% 33%,94% 47%,100% 62%,96% 80%,82% 93%,64% 99%,37% 99%,17% 92%,6% 81%,1% 65%,3% 50%,14% 36%,35% 23%,36% 14%,43% 12%)"],
  ["bird","Little robin","painted",painted,864,1536,[238,199,279,183],"polygon(52% 0,58% 1%,60% 15%,63% 17%,63% 27%,75% 21%,83% 18%,91% 22%,96% 33%,100% 36%,95% 42%,92% 57%,85% 74%,69% 91%,49% 99%,32% 94%,20% 81%,5% 51%,0 39%,3% 31%,11% 32%,38% 44%,48% 27%,48% 17%,52% 15%)"],
  ["candy","Candy swirl","painted",painted,864,1536,[30,9,195,396],"polygon(46% 0,59% 0,61% 7%,67% 8%,67% 15%,83% 23%,94% 34%,99% 47%,96% 59%,87% 71%,68% 84%,45% 100%,42% 94%,33% 82%,18% 72%,5% 60%,0 48%,5% 36%,18% 25%,35% 16%,36% 8%,44% 7%)"],
  ["cottage","Snowy cottage","painted",painted,864,1536,[47,367,235,273],"polygon(47% 0,58% 0,60% 9%,65% 10%,65% 20%,80% 29%,91% 42%,98% 58%,100% 71%,92% 85%,77% 95%,54% 99%,32% 96%,14% 87%,3% 73%,0 58%,6% 43%,17% 30%,40% 20%,40% 11%,46% 9%)"],
  ["bell","Jingle bell","painted",painted,864,1536,[508,278,311,275],"polygon(21% 1%,32% 0,44% 9%,53% 13%,70% 8%,82% 9%,91% 15%,94% 25%,90% 33%,82% 37%,91% 52%,99% 69%,79% 56%,70% 46%,73% 62%,78% 77%,80% 84%,73% 89%,58% 94%,57% 100%,45% 100%,42% 93%,22% 90%,15% 85%,24% 74%,31% 61%,36% 38%,20% 45%,0 56%,4% 43%,21% 32%,18% 24%)"],
  ["pink","Pink finial","painted",painted,864,1536,[309,381,202,311],"polygon(47% 0,57% 0,60% 9%,67% 10%,66% 18%,60% 22%,60% 26%,83% 34%,97% 43%,99% 50%,94% 58%,76% 64%,66% 66%,69% 72%,66% 78%,58% 80%,62% 89%,50% 100%,43% 94%,40% 83%,34% 78%,32% 72%,36% 66%,12% 59%,2% 51%,1% 44%,13% 35%,39% 27%,38% 22%,38% 10%,45% 9%)"],
  ["striped","Green stripes","painted",painted,864,1536,[369,637,195,237],"polygon(47% 0,60% 0,62% 10%,68% 12%,68% 22%,83% 31%,95% 46%,100% 60%,95% 77%,80% 92%,56% 100%,38% 99%,18% 89%,5% 72%,0 57%,5% 43%,18% 30%,40% 21%,40% 12%,46% 10%)"],
  ["fir","Tiny tree","painted",painted,864,1536,[489,803,207,254],"polygon(44% 0,57% 0,59% 10%,63% 11%,63% 22%,79% 30%,91% 43%,98% 60%,100% 74%,90% 87%,75% 96%,52% 100%,30% 96%,13% 87%,3% 73%,1% 57%,7% 43%,21% 30%,39% 22%,39% 12%,44% 10%)"],
  ["ruby","Ruby glass","glass",glass,864,1536,[4,402,211,226],"polygon(40% 0,57% 0,59% 11%,76% 17%,90% 29%,98% 45%,99% 63%,92% 80%,78% 94%,52% 100%,28% 96%,9% 83%,1% 63%,1% 43%,9% 27%,24% 17%,39% 11%)"],
  ["emerald","Emerald glass","glass",glass,864,1536,[460,439,237,254],"polygon(44% 0,59% 0,62% 10%,74% 14%,86% 24%,95% 39%,100% 58%,97% 73%,88% 87%,70% 97%,50% 100%,31% 97%,13% 85%,4% 71%,0 54%,4% 39%,14% 26%,29% 16%,43% 10%)"],
  ["gold","Golden glass","glass",glass,864,1536,[476,813,169,226],"polygon(42% 0,61% 0,64% 9%,70% 14%,70% 28%,85% 36%,96% 49%,100% 65%,97% 78%,86% 90%,71% 98%,50% 100%,29% 97%,13% 88%,3% 76%,0 61%,5% 47%,17% 35%,34% 28%,34% 14%,40% 9%)"],
  ["midnight","Midnight teal","glass",glass,864,1536,[482,84,176,248],"polygon(35% 0,62% 0,65% 11%,80% 16%,93% 29%,99% 44%,96% 55%,85% 62%,80% 62%,84% 72%,77% 81%,66% 87%,61% 95%,50% 100%,42% 98%,34% 91%,29% 83%,20% 76%,18% 69%,22% 61%,11% 56%,3% 46%,0 36%,5% 24%,17% 16%,34% 11%)"],
  ["clock","Almost midnight","glass","clock.webp",1404,1536,[252,27,893,1413],"polygon(47% 0,53% 0,57% 2%,59% 5%,58% 10%,54% 15%,61% 15%,63% 18%,65% 26%,71% 29%,73% 35%,87% 42%,95% 52%,99% 62%,99% 72%,96% 81%,90% 88%,83% 92%,85% 96%,82% 99%,76% 100%,69% 96%,66% 96%,48% 97%,32% 96%,26% 100%,20% 99%,15% 96%,16% 91%,8% 84%,2% 74%,0 62%,2% 52%,9% 43%,20% 37%,26% 35%,26% 31%,34% 26%,36% 17%,39% 16%,46% 15%,42% 10%,41% 6%,43% 2%)"]
].map(([id,name,group,file,iw,ih,crop,clip])=>({id,name,group,file,iw,ih,crop,clip}));

const $ = id => document.getElementById(id);
const tree=$("tree"), palette=$("palette"), placed=$("placed");
let items=[], picked=null, selected=null, group="all", drag=null, suppressClickUntil=0;
let lights=false, owner=false, ready=false, pending=false, firebase=null;
const template=id=>ornaments.find(o=>o.id===id);
const status=message=>{$("status").textContent=message;};
function connection(message,online=false){
  $("connection").textContent=message;
  $("connection").classList.toggle("connected",online);
}
function art(o,mode){
  const a=document.createElement("span"),[x,y,w,h]=o.crop;
  a.className="art";
  a.style.aspectRatio=w+"/"+h;
  if(mode==="tile"){a.style.height="100%";a.style.width="auto";a.style.flexShrink="1";}
  a.style.backgroundImage='url("./assets/'+o.file+'")';
  a.style.backgroundSize=(o.iw/w*100)+"% "+(o.ih/h*100)+"%";
  a.style.backgroundPosition=(x/(o.iw-w)*100)+"% "+(y/(o.ih-h)*100)+"%";
  a.style.clipPath=o.clip;
  return a;
}
function paletteRender(){
  palette.replaceChildren();
  for(const o of ornaments.filter(o=>group==="all"||o.group===group)){
    const b=document.createElement("button");b.type="button";b.className="ornament";
    b.dataset.type=o.id;b.setAttribute("aria-pressed",String(picked===o.id));
    b.setAttribute("aria-label","Pick "+o.name);
    const wrap=document.createElement("span");wrap.className="art-wrap";
    wrap.append(art(o,"tile"));
    const name=document.createElement("span");name.className="ornament-name";name.textContent=o.name;
    b.append(wrap,name);
    b.addEventListener("click",()=>{if(Date.now()>suppressClickUntil)pick(o.id);});
    b.addEventListener("pointerdown",e=>startDrag(e,o.id,null));
    palette.append(b);
  }
}
function selectionRender(){
  for(const b of palette.querySelectorAll("button")) b.setAttribute("aria-pressed",String(b.dataset.type===picked));
  const item=items.find(i=>i.id===selected);
  for(const b of placed.children)b.classList.toggle("chosen",b.dataset.id===selected);
  $("selectionText").textContent=item?template(item.type).name+" selected":picked?template(picked).name+" picked — tap the tree":"Nothing picked yet.";
  $("remove").hidden=!owner;
  $("remove").disabled=!owner||!item||!ready||pending;
  $("wishDisplay").hidden=!item;
  $("wishPreview").textContent=item?item.wish:"";
}
function pick(id){
  picked=picked===id?null:id;selected=null;selectionRender();
  status(picked?"Write a wish, then tap a branch.":"");
}
function widthFor(o){
  const [, ,w,h]=o.crop;
  return Math.min(o.id==="star"?25:20,19*w/h);
}
function render(){
  placed.replaceChildren();
  for(const i of items){
    const o=template(i.type),b=document.createElement("button");
    b.type="button";b.className="placed-ornament";
    b.dataset.id=i.id;b.setAttribute("aria-label",o.name+" on tree; read wish");
    b.style.left=i.x+"%";b.style.top=i.y+"%";b.style.width=widthFor(o)+"%";
    b.style.aspectRatio=o.crop[2]+"/"+o.crop[3];b.append(art(o));
    b.addEventListener("click",e=>{
      e.stopPropagation();
      if(Date.now()<=suppressClickUntil)return;
      selected=i.id;picked=null;selectionRender();
      $("wishDisplay").scrollIntoView({block:"nearest",behavior:"smooth"});
    });
    placed.append(b);
  }
  $("count").textContent=items.length+" ornament"+(items.length===1?"":"s");
  $("hint").hidden=items.length>0;
  $("lightsButton").textContent=lights?"✦ Lights on":"✦ Lights off";
  $("lightsButton").setAttribute("aria-pressed",String(lights));
  $("lights").hidden=!lights;selectionRender();
}
function coords(e){
  const r=tree.getBoundingClientRect();
  return {x:(e.clientX-r.left)/r.width*100,y:(e.clientY-r.top)/r.height*100};
}
function valid(x,y,type){
  if(type==="star"&&y>=5&&y<=20&&x>=35&&x<=63)return true;
  return y>=16&&y<=91&&Math.abs(x-49)<7+(y-16)*.56;
}
function wishValue(){return $("message").value.replace(/\s+/g," ").trim();}
function messageCount(){
  $("messageCount").textContent=$("message").value.length+"/160";
  $("message").removeAttribute("aria-invalid");
}
$("message").addEventListener("input",messageCount);
async function place(type,x,y){
  if(!ready||!firebase){status("The shared tree isn't connected yet.");return false;}
  if(pending)return false;
  if(!valid(x,y,type)){status("A little closer to the branches!");return false;}
  const wish=wishValue();
  if(!wish||wish.length>160){
    $("message").setAttribute("aria-invalid","true");
    status("A wish is a must before hanging an ornament!");
    $("message").focus();$("message").scrollIntoView({block:"center",behavior:"smooth"});
    return false;
  }
  pending=true;selectionRender();
  try{
    await firebase.add({type,x:Math.round(x*10)/10,y:Math.round(y*10)/10,wish});
    $("message").value="";messageCount();picked=null;selected=null;
    status("Cute! Your ornament and wish are on the tree.");
    return true;
  }catch(e){
    console.error(e);status("Couldn't hang it. Check the connection and try again.");
    return false;
  }finally{pending=false;selectionRender();}
}
tree.addEventListener("click",e=>{
  if(Date.now()<=suppressClickUntil)return;
  if(picked){const {x,y}=coords(e);place(picked,x,y);}
  else status("Pick an ornament from the box first.");
});
tree.addEventListener("keydown",e=>{
  if(e.target!==tree||!picked||!["Enter"," "].includes(e.key))return;
  e.preventDefault();
  const spots=[[49,29],[37,45],[62,46],[48,56],[24,69],[73,70],[42,79],[58,85]];
  const [x,y]=picked==="star"?[48,12]:spots[items.length%spots.length];
  place(picked,x,y);
});
function startDrag(e,type,id){
  if(e.button!==0||drag||id!==null)return;
  drag={pointerId:e.pointerId,type,sx:e.clientX,sy:e.clientY,ghost:null};
}
window.addEventListener("pointermove",e=>{
  if(!drag||drag.pointerId!==e.pointerId)return;
  if(!drag.ghost&&Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)>8){
    const o=template(drag.type),ghost=document.createElement("div");
    ghost.className="drag-ghost";ghost.style.width=tree.clientWidth*widthFor(o)/100+"px";
    ghost.style.aspectRatio=o.crop[2]+"/"+o.crop[3];
    const graphic=art(o);graphic.style.width="100%";graphic.style.height="100%";
    ghost.append(graphic);document.body.append(ghost);drag.ghost=ghost;
  }
  if(drag.ghost){drag.ghost.style.left=e.clientX+"px";drag.ghost.style.top=e.clientY+"px";}
});
function endDrag(e,canceled){
  if(!drag||drag.pointerId!==e.pointerId)return;
  const d=drag;drag=null;if(!d.ghost)return;
  d.ghost.remove();suppressClickUntil=Date.now()+350;if(canceled)return;
  const {x,y}=coords(e);picked=d.type;selected=null;selectionRender();place(d.type,x,y);
}
window.addEventListener("pointerup",e=>endDrag(e,false));
window.addEventListener("pointercancel",e=>endDrag(e,true));
$("remove").addEventListener("click",async()=>{
  if(!owner||!ready||pending||!selected)return;
  if(!confirm("Remove this ornament and its wish from the shared tree?"))return;
  pending=true;selectionRender();
  try{await firebase.remove(selected);selected=null;status("Ornament removed.");}
  catch(e){console.error(e);status("Couldn't remove the ornament. Owner permission required.");}
  finally{pending=false;selectionRender();}
});
$("lightsButton").addEventListener("click",()=>{
  lights=!lights;render();status(lights?"A little extra sparkle.":"Lights off.");
});
for(let row=0;row<7;row++){
  const y=27+row*9,half=9+row*4.9;
  for(let j=0;j<5;j++){
    const x=49-half+2*half*j/4,dot=document.createElement("i");dot.className="light";
    dot.style.left=x+"%";dot.style.top=(y+Math.sin(j*1.4+row)*2.5)+"%";
    dot.style.animationDelay=(-.31*(row*5+j))+"s";$("lights").append(dot);
  }
}
for(const b of document.querySelectorAll(".tab")){
  b.addEventListener("click",()=>{
    group=b.dataset.group;
    for(const t of document.querySelectorAll(".tab")){t.classList.toggle("active",t===b);t.setAttribute("aria-pressed",String(t===b));}
    paletteRender();
  });
}
async function copyLink(){
  const input=$("shareLink");
  try{await navigator.clipboard.writeText(input.value);status("Link copied!");}
  catch{input.focus();input.select();status("Copy the selected tree link to share it.");}
}
$("share").addEventListener("click",async()=>{
  $("shareLink").value=location.href.split("#")[0].split("?")[0];$("shareBox").hidden=false;
  if(navigator.share){try{await navigator.share({title:"Decorate Samriddhi's tree!",url:$("shareLink").value});return;}catch(e){if(e.name==="AbortError")return;}}
  await copyLink();
});
$("copyLink").addEventListener("click",copyLink);
$("ownerLogin").addEventListener("click",async()=>{
  if(!firebase)return;
  try{await firebase.login();}
  catch(e){console.error(e);status("Owner sign-in didn't complete. Try again.");}
});
$("ownerLogout").addEventListener("click",async()=>{
  if(!firebase)return;
  try{await firebase.logout();}
  catch(e){console.error(e);status("Couldn't sign out. Try again.");}
});
function userChanged({isOwner,authenticated,nonAnonymous}){
  owner=isOwner;ready=authenticated;selected=null;
  $("ownerLogin").hidden=nonAnonymous;
  $("ownerLogout").hidden=!nonAnonymous;
  connection(owner?"Owner mode — removal enabled.":authenticated?"Live shared tree":"Connecting...",authenticated);
  if(nonAnonymous&&!owner)status("This account isn't the tree owner. Check your Firebase owner UID.");
  selectionRender();
}
function updateItems(raw){
  items=Object.entries(raw||{}).filter(([id,i])=>i&&template(i.type)&&Number.isFinite(i.x)&&Number.isFinite(i.y)&&typeof i.wish==="string"&&i.wish.trim()).map(([id,i])=>({id,type:i.type,x:i.x,y:i.y,wish:i.wish.slice(0,160)}));
  if(!items.some(i=>i.id===selected))selected=null;
  render();
}
async function connect(){
  const config=window.TREE_FIREBASE;
  if(!config||!config.apiKey||config.apiKey.startsWith("PASTE_")||!config.databaseURL||config.databaseURL.startsWith("PASTE_")){
    connection("Firebase setup needed — shared decorating is disabled until connected.");
    return;
  }
  try{
    const {connectTree}=await import("./firebase-tree.js");
    firebase=await connectTree(config,{onItems:updateItems,onUser:userChanged,onError:e=>{
      console.error(e);connection("Connection lost or permission denied. Check Firebase setup.");ready=false;selectionRender();
    }});
    $("ownerLogin").disabled=false;
  }catch(e){
    console.error(e);connection("Couldn't connect to Firebase. Check configuration.");
  }
}
paletteRender();render();connect();