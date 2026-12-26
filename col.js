const ele=document.querySelector(".change");
let colors="0123456789ABCDEF";
const body=document.querySelector("body");
function changecolors(){
    let color="#";
    for(let i=0;i<6;i++){
        idx=Math.floor(Math.random()*16);
        color+=colors[idx];
    }
    body.style.backgroundColor=color;
}
let timer;
const stop=document.querySelector(".stop");
ele.addEventListener("click",function(){
    if(!timer){
        timer=setInterval(changecolors,1000);
    }
})
stop.addEventListener("click",function(){
    clearInterval(timer);
    timer=null;
})