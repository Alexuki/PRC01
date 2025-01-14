
# Enunciado para o Alumnado

Tedes o seguinte código HTML que representa un formulario cunha lista despregable (select) que permite seleccionar unha provincia. O obxectivo é implementar a funcionalidade en JavaScript para mostrar a información da opción seleccionada ao premer o botón.

---

## Requisitos

1. Crear un ficheiro externo chamado **`funcions.js`** onde implementarás o código necesario.
2. A funcionalidade debe ser a seguinte:
   - Ao premer o botón "Consultar información de la opción", debe aparecer unha ventá emerxente (alert) coa información da opción seleccionada.
   - A información debe incluír:
     - O texto da opción seleccionada.
     - O valor da opción seleccionada.
3. Non se pode modificar o código HTML proporcionado, agás para enlazar o ficheiro JavaScript.

---

## Código HTML Inicial

```html
<!DOCTYPE  html>
<html>
    <head>
        <meta  http-equiv="content-type"  content="text/html;charset=utf-8">
        <title>DWEC05 - Trabajando con un objeto Select</title>
    </head>
    <body>
        <h1>Trabajando con un objeto Select</h1>
        <form id="formulario">
            <p>
                <label for="provincias">Seleccione provincia: </label>
                <select name="provincias" id="provincias">
                    <option value="AL">Almería</option>
                    <option value="JA">Jaen</option>
                    <option value="GR">Granada</option>
                    <option value="MA">Málaga</option>
                    <option value="SE">Sevilla</option>
                    <option value="CO">Córdoba</option>
                    <option value="CA">Cádiz</option>
                    <option value="HU">Huelva</option>
                </select>
            </p>
            <p>
                Selecciona una opción y pulsa el botón.
            </p>
            <input type="button" name="boton" value="Consultar información de la opción" onclick="consultar()"/>
        </form>
        <script  src="funcions.js" type="text/javascript"></script>

    </body>
</html>
```

---

## Indicacións

1. A funcionalidade debe estar implementada nunha función chamada `consultar` no ficheiro **`funcions.js`**.
2. A función debe:
   - Obter a lista despregable co id `provincias`.
   - Obter o texto e o valor da opción seleccionada.
   - Mostrar esta información mediante unha ventá emerxente (alert).
3. O botón debe ter asignado o evento `click` mediante o método `addEventListener`.

---

## Entrega

- O ficheiro **`funcions.js`** coa funcionalidade implementada.
- Proporcionar unha breve explicación de como probastes o exercicio e asegurastes que cumpre os requisitos.