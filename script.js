const btnMais = document.querySelectorAll(".mais");
const btnMenos = document.querySelectorAll(".menos");
const paragrafo = document.querySelectorAll(".paragrafo");
const container = document.querySelector("#container");
const article = document.querySelector("#card")

btnMais.forEach((botaoma,indice)=>{
    botaoma.addEventListener("click",function(){
    paragrafo[indice].classList.remove("hidden");
    botaoma.classList.add("hidden");
    btnMenos[indice].classList.remove("hidden");
    if (article.offsetHeight >= window.innerHeight){
        container.classList.remove("h-screen");
        container.classList.add("h-auto");
        container.classList.add("overflow-y-auto");
        article.classList.add("my-15");
    }
    else{
        container.classList.remove("h-auto");
        article.classList.remove("my-15");
        container.classList.remove("overflow-y-auto");
        container.classList.add("h-screen");
    }
    })
});

btnMenos.forEach((botaome,indice)=>{
    botaome.addEventListener("click",function(){
    paragrafo[indice].classList.add("hidden");
    botaome.classList.add("hidden");
    btnMais[indice].classList.remove("hidden");
    if (article.offsetHeight >= window.innerHeight){
        container.classList.remove("h-screen");
        container.classList.add("h-auto");
        container.classList.add("overflow-y-auto");
        article.classList.add("my-15");
    }
    else{
        container.classList.remove("h-auto");
        container.classList.remove("overflow-y-auto");
        article.classList.remove("my-15");
        container.classList.add("h-screen");
    }
    })
});




