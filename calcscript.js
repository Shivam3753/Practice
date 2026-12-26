const element=document.querySelectorAll('.ele');
let expression=document.querySelector('.expression');
let exp="";
element.forEach((ele)=>{
    ele.addEventListener('click',function(){
        if(ele.innerHTML=="AC"){
            exp="";
            expression.innerText='';
        }
        else if(ele.innerHTML=="="){
            let ans=eval(exp);
            expression.innerText=`${ans}`;
            exp=`${ans}`;
        }
        else if(ele.innerHTML=='X'){
            exp+="*";
            expression.innerText=exp;
        }
        else if(ele.classList.contains("backspace")){
            exp=exp.slice(0,-1);
            expression.innerText=exp;
        }
        else{
            exp+=ele.innerText;
            expression.innerText=exp;
        }
    })
})