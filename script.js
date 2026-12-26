
function updatedatetime(){
    const datetime=new Date();
    document.getElementById("date").innerHTML=(datetime.toLocaleDateString());
    document.getElementById("time").innerHTML=(datetime.toLocaleTimeString());
}
updatedatetime();
setInterval(updatedatetime,1000);

const menu=document.querySelector(".hamburger");
const menudiv=document.querySelector(".menu");
menu.addEventListener("click",function(){
    menu.classList.toggle("hamactive");
    menudiv.classList.toggle("menuactive");
})