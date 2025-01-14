
# Enunciado para o Alumnado

Tedes o seguinte código HTML que representa un formulario con un campo de entrada para contrasinal e un botón para mostrar ou ocultar o contrasinal. O obxectivo é implementar a funcionalidade en JavaScript para que o contrasinal sexa visible ou oculto ao premer o botón.

---

## Requisitos

1. Crear un ficheiro externo chamado **`funcions.js`** onde implementarás o código necesario.
2. A funcionalidade debe ser a seguinte:
   - Ao premer o botón "Mostrar Contrasinal", o campo de entrada debe cambiar de tipo `password` a `text`, de xeito que o contrasinal sexa visible.
   - Se o botón é premedo de novo, o tipo debe cambiar novamente a `password`, ocultando o contrasinal.
   - O texto do botón debe actualizarse dinámicamente entre "Mostrar Contrasinal" e "Ocultar Contrasinal" segundo corresponda.
3. Non se pode modificar o código HTML proporcionado, agás para enlazar o ficheiro JavaScript.

---

## Código HTML Inicial

```html
<!DOCTYPE html>
<html>
    <head>
        <title>Mostrar Contrasinal</title>
        <script src="funcions.js" type="text/javascript"></script>
    </head>
    <body>
        <form action="" method="post">
            <label for="password">Contrasinal:</label>
            <input type="password" id="password" name="password" /><br/>
            <button type="button" id="togglePassword">Mostrar Contrasinal</button>
        </form>
    </body>
</html>
```

---

## Indicacións

1. A funcionalidade debe estar implementada nunha función chamada `togglePasswordVisibility`.
2. O botón co id `togglePassword` debe ter asignado un evento `onclick` para chamar a esta función.
3. Proba o teu código asegurándote de que o contrasinal pode alternar entre ser visible e oculto correctamente.

---

## Entrega

- O ficheiro **`funcions.js`** coa funcionalidade solicitada.
- Unha breve explicación de como probastes o exercicio e asegurastes que cumpre os requisitos.