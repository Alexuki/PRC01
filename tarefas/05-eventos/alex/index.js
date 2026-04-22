const min=1;
const max=20;
 
 //Obten un numero aleatorio entre un maximo e un minimo
 function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

//Funcion para recargar a páxina 
function recargar(){
    location.reload();
}

//Función que valida o resultado é correcto. 
function validarResultado(evt){
    let valor =parseInt(evt.target.innerHTML);
    console.log(valor);
    if(valor%3==0){
        alert("Acertaches é multiplo de 3");
    }else{
        alert(`Error: ${valor} NON é multiplo de 3`) ;
    }
    location.reload();
}

//Principal
let listaBotons=[...document.getElementsByClassName("btn")];

listaBotons.forEach(btn => {
    btn.innerHTML = getRandomInt(min, max);
    btn.addEventListener("mouseenter", validarResultado);
});