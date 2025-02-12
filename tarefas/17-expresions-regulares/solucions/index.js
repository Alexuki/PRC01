
//Función que valida o resultado é correcto. 
function validarResultado(){
    let saida="";
    let input=document.getElementById("valor").value;
   
   
   //Unica palabra
    let patron=/^[a-zá-ú]+$/
   saida+=`<br> * Patron es una única palabra ==>${patron.test(input)}`;
   
   //son dos palabras
   //patron=/^[a-zá-ú]+ +[a-zá-ú]$/gi;
   patron=/^[á-úA-Z]+\s+[A-Zá-ú]+$/gi;
   saida+=`<br> * Patron son dos palabras ==>${patron.test(input)}`;
   
   //es una única palabra que contiene solamente caracteres ingleses
   patron=/^\w+$/i;
   saida+=`<br> * Es una única palabra que contiene solamente caracteres ingleses==>${patron.test(input)}`;
   
   //es una cadena de vocales minúsculas sin acentuar en orden alfabético 
   patron=/^a*e*i*o*u*$/;
   saida+=`<br> * Es una cadena de vocales minúsculas sin acentuar en orden alfabético==>${patron.test(input)}`;
   
   //es un único número
   patron= /^[0-9]+$/;
   saida+=`<br> * Es un único número=>${patron.test(input)}`;
   
   //es un único número par
   patron= /^[0-9]*[02468]$/;
   saida+=`<br> * es un único número par ==>${patron.test(input)}`;
   
   //es un teléfono de 9 cifras que empieza por 6 o 9"
   patron= /^[69][0-9]{8}$/;
   saida+=`<br> * es un teléfono de 9 cifras que empieza por 6 o 9 ==>${patron.test(input)}`;
   
   //es un número del DNI (de 1 a 8 números, con letra inglesa final mayúscula o sin ella
   patron= /^[0-9]{1,8}[A-Z]?$/;
   saida+=`<br> * es un número del DNI (de 1 a 8 números, con letra inglesa final mayúscula o sin ella  ==>${patron.test(input)}`;
   
   //es un código postal
   patron= /^[0-4][0-9]{4}$/;
   saida+=`<br> *  es un código postal==>${patron.test(input)}`;
   
   
   
   
   
   document.getElementById("resultado").innerHTML="Resultado: <br>"+saida;
   
   
   }
   
   //Principal
   
   let botonValidar = document.getElementById("verificar");
   botonValidar.addEventListener("click", validarResultado, false);
   
    