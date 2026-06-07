let allPlus = document.querySelectorAll(".question .header img");
let allPara = document.querySelectorAll(".question p")

allPlus.forEach((plus , i) => {
    let isopen = false;
    plus.addEventListener("click" , function(e){
        if(isopen){
            plus.setAttribute("src" , "assets/images/icon-plus.svg")
            allPara[i].classList.remove("show");
            isopen = false;
        }
        else{
            plus.setAttribute("src" , "assets/images/icon-minus.svg")
            allPara[i].classList.add("show");
            isopen = true;
        }
    })
})