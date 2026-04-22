//función aleatorio xerar numero entre un minimo e un máximo
const MIN=0;
const MAX=10;
const INTENTOS_CLAVE = "intentos";

const getAleatorio = (min, max) => Math.floor(Math.random() * (max - min + 1) + min);


//Ao cargar a páxina mostrará os valores aleatorios nos input
let listaBotons = [...document.getElementsByClassName("btnNumber")];

listaBotons.forEach(btn => {
    btn.innerHTML = getAleatorio(MIN, MAX);
    btn.addEventListener("click", function(evt) {
        let valor = parseInt(evt.target.innerHTML);
        let intentos = JSON.parse(localStorage.getItem(INTENTOS_CLAVE)) ?? [];

        let info_intento = {
            "valor": valor,
            "resultado": valor % 3 === 0
        };
        intentos.push(info_intento);
        
        localStorage.setItem(INTENTOS_CLAVE, JSON.stringify(intentos));

        if (info_intento["resultado"]) {
            alert("Acertaches é un multiplo de 3");
        } else {
            alert(`Error: ${valor} non é multiplo de 3`);
        }

    });
});


function verEstadisticas() {
    let intentosString = localStorage.getItem(INTENTOS_CLAVE);
    let listaIntentos = JSON.parse(intentosString) ?? [];

    if(listaIntentos.length===0){
        alert("Non hai intentos");
        return;
    }

    let acertados = listaIntentos.filter((item)=>item["resultado"]);
    let porcentaxeAcertos = acertados.length / listaIntentos.length * 100;

    alert(`Número de intentos: ${listaIntentos.length}\nNúmero de acertos: ${acertados.length}\nPorcentaxe de acertos: ${porcentaxeAcertos}%`);
}

let btnEstadisticas= document.getElementById("btnStats"); 


btnEstadisticas.addEventListener("click",verEstadisticas,false);

