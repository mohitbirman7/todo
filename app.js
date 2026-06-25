let input = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");

btn.addEventListener("click", function () {
    if(input.value.trim()!=""){
        let li = document.createElement("li");
    li.innerText = input.value.trim();
    li.style.fontFamily = "monospace";
    ul.appendChild(li);
    
    let del = document.createElement("button");
    del.classList.add("delete");
    del.innerText="Delete";
    let count = 40-((li.innerText).length);
    let star=document.createElement("span");
    star.append("*".repeat(count))
    li.append(star);
    input.value="";


    li.appendChild(del);
    // console.log(del.classList);
    }
});
ul.addEventListener("click",function(event){
    if(event.target.nodeName=="BUTTON"){
        let par = event.target.parentElement;
        par.remove();
    }
});
    

