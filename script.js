const box=document.getElementById("lightbox"), large=document.getElementById("large");
document.querySelectorAll(".zoom").forEach(b=>b.addEventListener("click",()=>{large.src=b.dataset.img;box.classList.add("open")}));
document.getElementById("close").addEventListener("click",()=>box.classList.remove("open"));
box.addEventListener("click",e=>{if(e.target===box)box.classList.remove("open")});
document.addEventListener("keydown",e=>{if(e.key==="Escape")box.classList.remove("open")});