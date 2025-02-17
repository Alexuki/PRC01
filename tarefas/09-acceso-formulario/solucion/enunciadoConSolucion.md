
# Actividade: Introdución a Formularios en JavaScript

## Obxectivo
- Entender as diferentes formas de acceder aos elementos dun formulario utilizando JavaScript.
- Explorar métodos de manipulación de formularios a través de `document` e outras propiedades.

 
## A01-01: Acceso a formularios en JavaScript

### Código HTML
```html
<form name="formulario">
    <input type="text" name="elemento" id="elemento" />
</form>

<form name="otro_formulario">
  ...
</form>
```

### Enunciado
Enumera **todas as formas posibles** de acceder aos formularios definidos no código anterior.

### Guía para completar:
1. Emprega o acceso por nome de formulario (`document.formulario`).
2. Accede aos formularios a través do seu **id**.
3. Usa o array `document.forms` para referenciar formularios segundo a súa posición no DOM.

### Solución ampliada:
```javascript
// Por nome
var formularioPrincipal = document.formulario;
var formularioSecundario = document.otro_formulario;

// Por id (engade ids aos formularios se é necesario)
var formularioPrincipal = document.getElementById("formulario");
var formularioSecundario = document.getElementById("otro_formulario");

// Por índice dentro de document.forms
var formularioPrincipal = document.forms[0]; // Primeiro formulario no DOM
var formularioSecundario = document.forms[1]; // Segundo formulario no DOM

// Por nome dentro de document.forms
var formularioPrincipal = document.forms["formulario"];
var formularioSecundario = document.forms["otro_formulario"];
```



## A01-02: Acceso a elementos dun formulario

### Código HTML
```html
<form name="formulario">
    <input type="text" name="elemento" id="elemento" />
</form>
```

### Enunciado
Indica **dúas formas diferentes** de acceder ao elemento `<input>` co atributo `name="elemento"`.

### Solución ampliada:
```javascript
// Por id do elemento
var primerElemento = document.getElementById("elemento");

// Por nome de elemento dentro do formulario
var primerElemento = document.formulario.elemento;

// Alternativa: acceso a través da colección de elementos do formulario
var primerElemento = document.forms["formulario"].elements["elemento"];
```


## A01-03: Acceso a elementos dun formulario máis complexo

### Código HTML
```html
<form id="formularioBusqueda" action="cgi-bin/buscar.pl">
      <p>
            <input type="text" id="entrada" name="cEntrada">
            <input type="submit" id="enviar" name="enviar" value="Buscar...">
      </p>
</form>
```

### Enunciado
Indica **catro formas diferentes** de acceder ao elemento `<input>` etiquetado co id `"entrada"`.

### Guía para completar:
1. Usa o método clásico `getElementById`.
2. Accede ao elemento polo nome dentro do formulario.
3. Explora as coleccións `elements` dos formularios.
4. Utiliza `document.forms` para acceder aos elementos a través de diferentes rutas.

### Solución ampliada:
```javascript
// Por id
var entrada = document.getElementById("entrada");

// Por nome dentro do formulario
var entrada = document.formularioBusqueda.cEntrada;

// Por índice dentro da colección de elementos do formulario
var entrada = document.formularioBusqueda.elements[0];

// Usando document.forms para referenciar o formulario e o seu elemento
var entrada = document.forms["formularioBusqueda"].elements["cEntrada"];

// Outra alternativa con document.forms
var entrada = document.forms["formularioBusqueda"].cEntrada;
```
