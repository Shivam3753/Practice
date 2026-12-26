const showdate=document.querySelector(".showdate");
const date=new Date();
showdate.innerText=date.toLocaleDateString();

const addbtn=document.querySelector(".addbutton");
let input=document.querySelector("input");
let listitems=document.querySelector(".listitems");
let id=0;
addbtn.addEventListener("click",function(){
    if(input.value!=""){
        let currentid=id;


        let task=input.value;
        let creatediv=document.createElement("div");
        creatediv.classList.add("addedlist");
        creatediv.classList.add(`in${currentid}`);

        let checkbox=document.createElement("input");
        checkbox.type="checkbox";
        checkbox.classList.add("checkbox")
        checkbox.classList.add(`check${currentid}`);

        let deletebutton=document.createElement("img");
        deletebutton.src="Images/deleteimg.png";
        deletebutton.classList.add("deletebutton");
        deletebutton.classList.add(`delete${currentid}`)

        let taskmessage=document.createElement("div");
        taskmessage.classList.add("taskmessage");
        taskmessage.innerText=task;
        taskmessage.classList.add(`message${currentid}`);

        creatediv.appendChild(checkbox)
        creatediv.appendChild(taskmessage);
        creatediv.appendChild(deletebutton);
        listitems.appendChild(creatediv);
        let box=document.querySelector(`.check${currentid}`);
        box.addEventListener("click",function(){
            let mess = document.querySelector(`.message${currentid}`);
            if (box.checked) {
                mess.style.textDecoration = "line-through";
            }
            else {
                mess.style.textDecoration = "none";
            }
        })
        let del=document.querySelector(`.delete${currentid}`);
        del.addEventListener("click",function(){
            let divcreated=document.querySelector(`.in${currentid}`);
            divcreated.style.display="none";
        })
        input.value="";
        id++;
    }
})