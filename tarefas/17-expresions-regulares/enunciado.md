## Tarefa expresións regulares.  
Nota: Agás que se indique o contrario, as letras poden ser minúsculas ou maiúsculas. Se o enunciado di letras inglesas, quere dicir que non se aceptan vogais acentuadas, ñ, ç, etc.

Escriba un programa que valide unha cadea de texto e que conste de:

1. Un formulario no cal se introduce a cadea de texto (letras ou números).  
2. Unha sección na cal se mostre se cumpre ou non a expresión regular: Na sección de resultados indícase se a cadea cumpre ou non os seguintes patróns:

- unha única palabra (só letras).  
- dúas palabras (só letras, separadas por un ou varios espazos).  
- unha única palabra que conteña só letras inglesas.  
- unha cadea de vogais minúsculas sen acentuar (a, e, i, o, u) en orde alfabética (pódense repetir as vogais). Por exemplo, "aaaeeu" é válida, pero "aauee" non.  
- un único número (sen decimais nin signo).  
- un único número par (sen decimais nin signo).  
- un único número de teléfono (9 cifras, comezando por 6 ou 9).  
- un único número do DNI (de 1 a 8 números, con letra inglesa final - admite maiúsculas e minúsculas).  
- un único código postal (cinco cifras, comezando por 0, 1, 2, 3 ou 4).

3. Este código JS define unha función chamada `validarResultado` que se encarga de comprobar se unha cadea de texto (introducida polo usuario nun campo de formulario) cumpre con diferentes patróns definidos mediante expresións regulares. Despois, mostra os resultados na pantalla.
### Ficheiro index.html 

```html
<!doctype html>
<html lang="gl">

<head>
  <!-- Required meta tags -->
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">

  <!-- Bootstrap CSS -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.0-beta1/dist/css/bootstrap.min.css" rel="stylesheet"
    integrity="sha384-giJF6kkoqNQ00vy+HMDP7azOuL0xtbfIcaT9wjKHr8RbDVddVHyTfAAsrekwKmP1" crossorigin="anonymous">

  <title>Verificar expresiones regulares</title>
</head>

<body>
  <h1>Verificar expresiones regulares</h1>

  <div class="container">
    <div class="row">
      <div class="mb-3">
        <label for="valor" class="form-label">Primer sumando</label>
        <input type="text" class="form-control" id="valor">
      </div>


      <div class="col-auto">
        <button id="verificar" type="submit" class="btn btn-warning mb-3">Verificar</button>
      </div>
    </div>
   
    <div class="container">
      <div id="resultado" class="row">
        Resultado:
      </div>
    </div>







    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.0-beta1/dist/js/bootstrap.bundle.min.js"
      integrity="sha384-ygbV9kiqUc6oa4msXn9868pTtWMgiQaeYH7/t7LECLbyPA2x65Kgf80OJFdroafW"
      crossorigin="anonymous"></script>
    <script src="index.js"></script>

</body>

</html>
```

### Ficheiro index.js do que partir.
```js

//Función que valida o resultado é correcto. 
function validarResultado(){
 let saida="";
 let input=document.getElementById("valor").value;


//Unica palabra ==> Posible solución . 
 let patron=/^[a-zá-ú]+$/
saida+=`<br> * Patron es una única palabra ==>${patron.test(input)}`;

//son dos palabras
  //TODO

//es una única palabra que contiene solamente caracteres ingleses
 //TODO

//es una cadena de vocales minúsculas sin acentuar en orden alfabético 
 //TODO

//es un único número
 //TODO

//es un único número par
 //TODO

//es un teléfono de 9 cifras que empieza por 6 o 9"
 //TODO

//es un número del DNI (de 1 a 8 números, con letra inglesa final mayúscula o sin ella
 //TODO

//es un código postal
 //TODO




document.getElementById("resultado").innerHTML="Resultado: <br>"+saida;


}

//Principal

let botonValidar = document.getElementById("verificar");
botonValidar.addEventListener("click", validarResultado, false);


```
### Capturas da aplicación
![alt text](captura01.png)


