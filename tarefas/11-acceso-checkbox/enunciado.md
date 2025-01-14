
# Enunciado para o Alumnado

Tedes o seguinte código HTML que representa un formulario cun checkbox e dous botóns. Actualmente, os botóns teñen asignadas accións que marcan e desmarcan o checkbox, pero o código JavaScript correspondente foi eliminado.

O voso obxectivo é crear as funcións JavaScript necesarias para que os botóns realicen as accións indicadas:

1. O botón **"Marcar Checkbox"** debe marcar o checkbox con id `verano`.
2. O botón **"Desmarcar Checkbox"** debe desmarcar o checkbox con id `verano`.

## Requisitos

- Debedes engadir as funcións ao código HTML utilizando JavaScript. As funcións deben chamarse:
  - `marcar`: para marcar o checkbox.
  - `desmarcar`: para desmarcar o checkbox.
- Non se permite modificar o código HTML agás para enlazar o voso script JavaScript.
- O script JavaScript debe ser incluído nun ficheiro externo chamado **`funcions.js`**.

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
            <input type="checkbox" id="verano" name="verano" value="Si"/>
        </form>
        <button onclick="marcar()">Marcar Checkbox</button>
        <button onclick="desmarcar()">Desmarcar Checkbox</button>
    </body>
</html>
```

## Entrega

- O ficheiro **`funcions.js`** coas funcións solicitadas.
- Unha breve explicación sobre como probastes que o código funciona correctamente.