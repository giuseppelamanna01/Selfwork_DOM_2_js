let titolo = document.querySelector("#titolo");
let testo = document.querySelector("#testo");
let bottone = document.querySelector("#bottone");
let container = document.querySelector("#contenitore");

bottone.addEventListener("click", ()=>{
    if(titolo.value != "" && testo.value != ""){
        let articolo = document.createElement("div");
        articolo.innerHTML = `
        <h1>${titolo.value}</h1>
        <p>${testo.value}</p>
        `
        articolo.classList.add("art")
        container.appendChild(articolo)
        titolo.value = ""
        testo.value = ""
    }else{
        alert("I campi sono vuoti!!! Riempi questi campi per creare l'articolo")
    }
})

