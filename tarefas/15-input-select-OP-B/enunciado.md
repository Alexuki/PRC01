
# Enunciado para o Alumnado

O seguinte proxecto permite seleccionar unha provincia nun formulario e envialo ao servidor para ser procesado. O voso obxectivo é engadir validación en JavaScript para asegurarse de que unha opción foi seleccionada antes de enviar o formulario ao servidor.

---

## Requisitos

1. **Validación no lado do cliente:**
   - Antes de que o formulario sexa enviado ao servidor, débese verificar que unha provincia foi seleccionada no despregable.
   - Se non hai ningunha provincia seleccionada, debe mostrarse unha ventá emerxente (alert) indicando ao usuario que debe seleccionar unha opción.
   - Se todo é correcto, o formulario debe ser enviado.

2. **Implementación en ficheiro externo:**
   - A funcionalidade de validación debe implementarse no ficheiro externo chamado **`funcions.js`**.

3. **Non modificar o ficheiro HTML:**
   - Só se pode engadir o evento necesario para a validación dende o ficheiro `funcions.js`.

---

## Código HTML Inicial

```html
<!DOCTYPE html>
<html>
    <head>
        <meta http-equiv="content-type" content="text/html;charset=utf-8">
        <title>DWEC05 - Trabajando con un objeto Select</title>
        <script src="funcions.js" type="text/javascript"></script>
    </head>
    <body>
        <h1>Trabajando con un objeto Select</h1>
        <form id="formulario" action="procesar.php" method="POST">
            <p>
                <label for="provincias">Seleccione provincia: </label>
                <select name="provincias" id="provincias">
                    <option value="">Seleccione una provincia</option>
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
            <input type="submit" name="enviar" value="Enviar información"/>
        </form>
    </body>
</html>
```

---

## Indicacións

1. **Función de validación:**
   - Debes crear unha función chamada `validarFormulario` que verifique o seguinte:
     - Que unha provincia foi seleccionada (é dicir, o valor do select non é baleiro).
     - En caso de non cumprir o criterio, mostra unha ventá emerxente (alert) cunha mensaxe de erro e evita o envío do formulario.
   - En caso de cumprir o criterio, o formulario debe ser enviado.

2. **Asignación do evento:**
   - Engade o evento `submit` ao formulario dende o ficheiro `funcions.js` para chamar á función `validarFormulario`.

3. **Consellos:**
   - Utiliza o método `addEventListener` para asignar o evento `submit` ao formulario.
   - Usa `event.preventDefault()` para evitar o envío do formulario no caso de erro.

---

## Entrega

- O ficheiro **`funcions.js`** co código de validación implementado.
- Proba o funcionamento do código asegurándote de que o formulario non se envía se non se selecciona unha provincia e que se envía correctamente cando se selecciona unha.

---

### Notas

- A opción "Seleccione una provincia" no select ten un valor baleiro (`value=""`) e debe ser tratada como unha opción non válida.
- A validación debe realizarse unicamente en JavaScript, antes de que o formulario sexa enviado ao servidor.