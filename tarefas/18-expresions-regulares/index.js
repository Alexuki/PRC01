

function validarResultado(){
    let saida="";
    let input=document.getElementById("valor").value;
   
   

   //1. uno o más letras sueltas separadas por espacios. Por ejemplo, "a c é" es válida, pero "a c de" no.

   //let patron=/^[a-zá-ú]\s+$/gi;
   let patron=/^(?:[a-z]{1}\s{1})+$/;
   saida+=`<br> * Patron uno o más letras sueltas separadas por espacios. Por ejemplo, "a c é" es válida, pero "a c de" no.==>${patron.test(input)}`;
//2. una o más palabras (sólo letras inglesas minúsculas, separadas por uno o varios espacios).
     patron = /^[a-z]+(\s+[a-z]+)*\s*$/;
     saida+=`<br> * Patron 2. una o más palabras (sólo letras inglesas minúsculas, separadas por uno o varios espacios)..==>${patron.test(input)}`;

//3. una única palabra en mayúsculas.
patron = /^[A-Z]+$/;
saida+=`<br> * Patron 3. una única palabra en mayúsculas.==>${patron.test(input)}`;



//4. fecha de nacimiento: dd/mm/aaaa (la fecha puede no existir, por ejemplo, "00/00/0000" es válida).
patron =/^(?:0[0-9]|[12][0-9]|[3][01]\/(?:0[1-9]|[1][0-2])\/[0-9]{4})$/;

//5. un único número sin signo y con como mucho dos decimales (el separador puede ser punto o coma, pero sólo puede estar si hay decimales).

document.getElementById("resultado").innerHTML="Resultado: <br>"+saida;
 
}

 //Principal
   
 let botonValidar = document.getElementById("verificar");
 botonValidar.addEventListener("click", validarResultado, false);


