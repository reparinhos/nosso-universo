// Adicione aqui as fotos e vídeos que você enviar para as pastas assets.
const photos = [
   {src:"assets/fotos/foto1.jpg",caption:"Minha vida.",category:"special"},
   {src:"assets/fotos/foto2.jpg",caption:"Primeiro passeio",category:"travel"},
   {src:"assets/fotos/foto3.jpg",caption:"Um dia comum",category:"everyday"},
   {src:"assets/fotos/foto4.jpg",caption:"Aquela viagem",category:"special"},
   {src:"assets/fotos/foto5.jpg",caption:"Aquele momento gostoso",category:"special"},
   {src:"assets/fotos/foto6.jpg",caption:"Aquela viagem",category:"special"},
   {src:"assets/fotos/foto7.jpg",caption:"Aquela viagem",category:"special"},
   {src:"assets/fotos/foto8.jpg",caption:"Aquela viagem",category:"special"},
   {src:"assets/fotos/foto9.jpg",caption:"Aquela viagem",category:"special"},
   {src:"assets/fotos/foto10.jpg",caption:"Aquela viagem",category:"special"},
   {src:"assets/fotos/foto11.jpg",caption:"Aquela viagem",category:"special"},
   {src:"assets/fotos/foto12.jpg",caption:"entre outras viagens...",category:"special"},
];
const videos = [
   {src:"assets/videos/video-01.mp4",title:"Adoramos uma pousadinha",description:"Pra curtir juntinhos."},
   {src:"assets/videos/video-02.mp4",title:"Entre Banhos de Piscinas",description:"Um dia para guardar."},
   {src:"assets/videos/video-03.mp4",title:"Momentos espontâneos",description:"É assim que eu mais amo."},
   {src:"assets/videos/video-04.mp4",title:"Uma praia...",description:"só nossa"},
   {src:"assets/videos/video-05.mp4",title:"Agarradinhos",description:"Como eu mais amo."},
   {src:"assets/videos/video-06.mp4",title:"Linda",description:"Como sempre."},
   {src:"assets/videos/video-07.mp4",title:"Entre tantas viagens...",description:"Eu viajo em vc."},
];
const $=s=>document.querySelector(s);
let shown=[],active=0;
function renderPhotos(filter="all"){
 shown=photos.filter(p=>filter==="all"||p.category===filter);
 const grid=$("#photoGrid");grid.innerHTML="";
 if(!shown.length){const d=document.createElement("div");d.className="empty";d.textContent="Suas lembranças vão aparecer aqui. Cadastre as fotos no arquivo app.js.";grid.append(d);}
 shown.forEach((p,i)=>{const b=document.createElement("button");b.className="photo-card";const im=document.createElement("img");im.src=p.src;im.alt=p.caption||"Lembrança do casal";im.loading="lazy";const cap=document.createElement("span");cap.textContent=p.caption||"Uma lembrança nossa";b.append(im,cap);b.onclick=()=>open(i);grid.append(b);});
 $("#count").textContent=shown.length+" fotos";
}
function renderVideos(){const g=$("#videoGrid");g.innerHTML="";if(!videos.length){const d=document.createElement("div");d.className="video-empty";d.textContent="Seus filmes e momentos especiais aparecerão aqui.";g.append(d);return;}videos.forEach(v=>{const a=document.createElement("article");a.className="video-card";const el=document.createElement("video");el.src=v.src;el.controls=true;el.preload="metadata";el.playsInline=true;const h=document.createElement("h3");h.textContent=v.title||"Uma lembrança em movimento";const p=document.createElement("p");p.textContent=v.description||"";a.append(el,h,p);g.append(a);});}
function open(i){active=i;$("#large").src=shown[i].src;$("#caption").textContent=shown[i].caption||"";$("#lightbox").hidden=false;}
function step(n){active=(active+n+shown.length)%shown.length;open(active);}
$("#openGift").onclick=()=>{$("#openGift").classList.add("opening");setTimeout(()=>$("#intro").classList.add("hide"),650);};
document.querySelectorAll("[data-filter]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-filter]").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderPhotos(b.dataset.filter);});
$("#reveal").onclick=()=>{$("#letter").hidden=false;$("#reveal").textContent="Surpresa revelada ♥";$("#reveal").disabled=true;$("#letter").scrollIntoView({behavior:"smooth"});};
$("#close").onclick=()=>$("#lightbox").hidden=true;$("#prev").onclick=()=>step(-1);$("#next").onclick=()=>step(1);
$("#lightbox").onclick=e=>{if(e.target.id==="lightbox")$("#lightbox").hidden=true;};
document.onkeydown=e=>{if($("#lightbox").hidden)return;if(e.key==="Escape")$("#lightbox").hidden=true;if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1);};
const audio=$("#music");audio.src="assets/musica.mp3";$("#sound").onclick=async()=>{try{if(audio.paused){await audio.play();$("#sound").textContent="♫ Som ligado";}else{audio.pause();$("#sound").textContent="♫ Som";}}catch{$("#sound").textContent="♫ Música opcional";}};
renderPhotos();renderVideos();
