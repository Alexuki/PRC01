//función aleatorio xerar numero entre un minimo e un máximo
const MIN=0;
const MAX=10; 

function getRandomInt (min,max){
    return Math.floor(Math.random()*(max-min)+min);
}

const getAleatorio = (min,max) => Math.floor(Math.random()*(max-min)+min);

 

//Ao cargar a páxina mostrará os valores aleatorios nos input
let listaBotons =document.getElementsByClassName("btnNumber");

for(i=0; i<listaBotons.length; i++){
    let aux = listaBotons[i]; 
    aux.innerHTML=getRandomInt(MIN,MAX);
   
    //aux.addEventListener("mouseenter", validarResultado,false); 
    
    aux.addEventListener("click",function(evt){
        console.log(evt.target.innerHTML)
        let valor = parseInt(evt.target.innerHTML);

        //Gardar en localStorage 
        let intentos = JSON.parse(localStorage.getItem("intentos"));  
        
        //Se non hai nada en intentos, crea un array vacío
        if(!intentos) intentos = [];

        let obxecto = {
                       "valor":valor,
                       "resultado":valor%3===0
                    };

        intentos.push(obxecto); 
        localStorage.setItem("intentos", JSON.stringify(intentos));

        if(valor%3===0){
            alert("acertaches é un multiplo de 3");
        }else{
            alert(`Error: ${valor} non é multiplo de 3`);
        }
         
    })
}


function verEstadisticas(){
    let intentosString = localStorage.getItem("intentos");
    let listaIntentos = JSON.parse(intentosString);

    if(listaIntentos.length===0){
        alert("Non hai intentos");
        return;
    }

    let acertados = listaIntentos.filter((item)=>item["resultado"]===true);

    let porcentaxeAcertos = acertados.length/listaIntentos.length*100;

    alert(`Número de intentos: ${listaIntentos.length}\nNúmero de acertos: ${acertados.length}\nPorcentaxe de acertos: ${porcentaxeAcertos}%`);
}

let btnEstadisticas= document.getElementById("btnStats"); 


btnEstadisticas.addEventListener("click",verEstadisticas,false);

