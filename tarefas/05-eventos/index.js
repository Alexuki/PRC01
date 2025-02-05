//función aleatorio xerar numero entre un minimo e un máximo
const MIN=0;
const MAX=10; 

function getRandomInt (min,max){
    return Math.floor(Math.random()*(max-min)+min);
}


//funcion para validar o resultado se é multiplo de 3
function validarResultado(evt){
    console.log(evt.target.innerHTML)
    let valor = parseInt(evt.target.innerHTML);

    if(valor%3===0){
        alert("acertaches é un multiplo de 3");
    }else{
        alert(`Error: ${valor} non é multiplo de 3`);
    }
}

//Ao cargar a páxina mostrará os valores aleatorios nos input
let listaBotons =document.getElementsByClassName("btn");

for(i=0; i<listaBotons.length; i++){
    let aux = listaBotons[i]; 
    aux.innerHTML=getRandomInt(MIN,MAX);
    aux.addEventListener("mouseenter", validarResultado,false); 
}
