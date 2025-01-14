
# Enunciado para o Alumnado

Tedes o seguinte código HTML que representa un formulario cun conxunto de checkboxes e catro botóns. O obxectivo é engadir a funcionalidade dos botóns utilizando JavaScript. Actualmente, o código JavaScript non está implementado.

O obxectivo é que, ao premer cada botón, se realicen as seguintes accións:

1. **Marcar Verano**: Marca o checkbox identificado como `verano`.
2. **Desmarcar Verano**: Desmarca o checkbox identificado como `verano`.
3. **Marcar Todo**: Marca todos os checkboxes no formulario.
4. **Desmarcar Todo**: Desmarca todos os checkboxes no formulario.

---

## Requisitos

1. Crear un ficheiro externo chamado **`funcions.js`** onde implementarás o código necesario.
2. As funcións deben ser:
   - `marcar`: Marca o checkbox con id `verano`.
   - `desmarcar`: Desmarca o checkbox con id `verano`.
   - `marcarTodo`: Marca todos os checkboxes do formulario.
   - `desmarcarTodo`: Desmarca todos os checkboxes do formulario.
3. No ficheiro JavaScript non está permitido usar `querySelectorAll`. Debedes empregar métodos como `getElementById` ou `getElementsByTagName`.
4. Non se pode modificar o código HTML.

---

## Código HTML Inicial

```html
<!DOCTYPE html>
<html>
    <head>
        <title>Checkbox de Verano</title>
        <script src="funcions.js" type="text/javascript"></script>
    </head>
    <body>
        <form action="" method="get">
            <label for="verano">¿Te gusta el verano?</label>
            <input type="checkbox" id="verano" name="verano" value="Si"/><br/>

            <label for="invierno">¿Te gusta el invierno?</label>
            <input type="checkbox" id="invierno" name="invierno" value="Si"/><br/>

            <label for="primavera">¿Te gusta la primavera?</label>
            <input type="checkbox" id="primavera" name="primavera" value="Si"/><br/>

            <label for="otonio">¿Te gusta el otoño?</label>
            <input type="checkbox" id="otonio" name="otonio" value="Si"/><br/>
        </form>
        
        <button onclick="marcar()">Marcar Verano</button>
        <button onclick="desmarcar()">Desmarcar Verano</button>
        <button onclick="marcarTodo()">Marcar Todo</button>
        <button onclick="desmarcarTodo()">Desmarcar Todo</button>
    </body>
</html>
```

---

## Entrega

- O ficheiro **`funcions.js`** coas funcións implementadas segundo o especificado.
- Proporcionar unha breve explicación de como probastes que cada botón realiza correctamente a súa acción.