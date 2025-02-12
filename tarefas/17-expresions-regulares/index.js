
//Función que valida o resultado é correcto. 
function validarResultado(){
    let saida="";
    let input=document.getElementById("valor").value;
   
   
   //Unica palabra ==> Posible solución . 
    let patron=/^[a-zá-ú]+$/gi;
   saida+=`<br> * Patron es una única palabra ==>${patron.test(input)}`;
   
   //son dos palabras
   patron=/^[A-Za-z]+\s+[A-Za-z]+$/g;
   //patron=/^\p{Alpha}+\s+\p{Alpha}+$/u;
   saida+=`<br> * Patron duas palabras ==>${patron.test(input)}`;
   
   //es una única palabra que contiene solamente caracteres ingleses
   patron=/^[a-z]+$/gi;
   saida+=`<br> * Patron  una única palabra que contiene solamente caracteres ingleses ==>${patron.test(input)}`;

   //es una cadena de vocales minúsculas sin acentuar en orden alfabético 
   patron=/^[aeiou]+$/;
   function ordenacion(input){
     return  /^[aeiou]+$/.test(input) && input.split("").sort().join("").replaceAll(",","")===input; 
   }
   saida+=`<br> * Patron  cadena de vocales minúsculas sin acentuar en orden alfabético ==>${ordenacion(input)}`;
 
   
   
   //es un único número
   patron=/^[0-9]{1}$/;
   patron=/^[\d]{1}$/;
   saida+=`<br> * Patron  un único número==>${patron.test(input)}`;

   //es un único número par
   patron=/^[\d]+[02468]{1}$/;
   saida+=`<br> * Patron  es un único número par ==>${patron.test(input)}`;

 
   //es un teléfono de 9 cifras que empieza por 6 o 9"
   patron=/^[69]{1}[\d]{8}$/;
   saida+=`<br> * Patron  teléfono de 9 cifras que empieza por 6 o 9" ==>${patron.test(input)}`;
   
   //es un número del DNI (de 1 a 8 números, con letra inglesa final mayúscula o sin ella
   patron=/^[\d]{1,8}[A-Z]?$/;
   saida+=`<br> * Patron es un número del DNI (de 1 a 8 números, con letra inglesa final mayúscula o sin ella" ==>${patron.test(input)}`;
   
   //es un código postal
    patron=/^[\d]{5}$/;
    saida+=`<br> * Patron es un código postal ==>${patron.test(input)}`;
   
   
   
   
   document.getElementById("resultado").innerHTML="Resultado: <br>"+saida;
   
   
   }
   
   //Principal
   
   let botonValidar = document.getElementById("verificar");
   botonValidar.addEventListener("click", validarResultado, false);