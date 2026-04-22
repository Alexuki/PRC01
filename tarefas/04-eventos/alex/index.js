//función aleatorio xerar numero entre un minimo e un máximo
function getRandomInt (min,max){
    return Math.floor(Math.random()*(max-min+1)+min);
}

//Función para recargar a páxina
function recargar(){
    location.reload();
}


function validarResultado(){
    let s1 = parseInt(document.getElementById("suma1").value);
    let s2 = parseInt(document.getElementById("suma2").value);
    let suma = s1+s2;
    let res = parseInt(document.getElementById("resultado").value);

    if(suma==res){
        alert("Resultado correcto");
        recargar();
    }else{
        alert("Resultado incorrecto");
    }
}



//Ao cargar a páxina
let suma1 = document.getElementById("suma1").value=getRandomInt(0,10);
let suma2 = document.getElementById("suma2").value=getRandomInt(0,10);


//Asociar os listeners
let botonValidar = document.getElementById("validar");
botonValidar.addEventListener("click", validarResultado,false);

let botonNovaSuma = document.getElementById("recargar");
botonNovaSuma.addEventListener("click", recargar,false);