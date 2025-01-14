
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
>> Indica a solución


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
>> Indica a solución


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
>> Indica a solución
