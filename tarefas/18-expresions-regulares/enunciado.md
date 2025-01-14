# Tarefa expresións regulares.

 Nota: Salvo que se indique lo contrario, las letras pueden ser minúsculas o mayúsculas. Si el enunciado dice letras inglesas, quiere decir que no se aceptan vocales acentuadas, ñ, ç, etc.

Escriba un programa que valide una cadena de texto y que conste:
- Un formulario en cual se indroduce la cadena de texto  (letras o números). 
- Una sección en la cual se muestre si cumple o no la expresión regular:

 En la sección de resultos se indica si la cadena cumple o no los siguientes patrones: 

1. uno o más letras sueltas separadas por espacios. Por ejemplo, "a c é" es válida, pero "a c de" no.
1. una o más palabras (sólo letras inglesas minúsculas, separadas por uno o varios espacios).
1. una única palabra en mayúsculas.
1. fecha de nacimiento: dd/mm/aaaa (la fecha puede no existir, por ejemplo, "00/00/0000" es válida).
1. un único número sin signo y con como mucho dos decimales (el separador puede ser punto o coma, pero sólo puede estar si hay decimales).
 



 ### Código html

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

  <title>Verificar expresiones regulares 2</title>
</head>

<body>
  <h1>Verificar expresiones regulares 2</h1>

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