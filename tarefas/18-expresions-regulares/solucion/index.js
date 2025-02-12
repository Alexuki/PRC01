
//Función que valida o resultado é correcto. 
function validarResultado(){
    let saida="";
    let input=document.getElementById("valor").value;
   
   
   //-es uno o más caracteres sueltos separados por espacios
   let patron= /[:alpha]+\s/gi; 
   saida+=`<br> * es uno o más caracteres sueltos separados por espacios ==>${patron.test(input)}`;
   
     
   //-es una o más palabras con caracteres ingleses
   patron=/^[a-z]+( +[a-z]+)*$/i;
   saida+=`<br> * es una o más palabras con caracteres ingleses ==>${patron.test(input)}`;
   
   //-es una única palabra en mayúsculas"
   patron= /^[A-Z]+$/;
   saida+=`<br> * es una única palabra en mayúsculas ==>${patron.test(input)}`;
   
   //- es una fecha con el formato dd/mm/aaaa
   patron= /^[0-9]{1,2}\/[0-9]{1,2}\/[0-9]{4}$/    ;
   saida+=`<br> * es una fecha con el formato dd/mm/aaaa ==>${patron.test(input)}`;
   
   //-es un número sin signo y puede que hasta dos decimales
   patron= /^[0-9]+([\.,][0-9]{1,2})?$/;
   saida+=`<br> * es un número sin signo y puede que hasta dos decimales ==>${patron.test(input)}`;
    
   
   
   
   
   
   document.getElementById("resultado").innerHTML="Resultado: <br>"+saida;
   
   
   }
   
   //Principal
   
   let botonValidar = document.getElementById("verificar");
   botonValidar.addEventListener("click", validarResultado, false);
   
    