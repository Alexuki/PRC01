## Enunciado: Completa a validación. 
Partindo do código HTML básico proporcionado, deberás implementar a validación no lado do cliente usando JavaScript. Este exercicio busca que completes o formulario para que cumpra os requisitos indicados e poida validar correctamente os datos antes de ser enviado.

### Código HTML Base

Este é o punto de partida para o exercicio. Non inclúe validacións completas, e o teu obxectivo será implementalas en JavaScript e con atributos de html5.

```html
<!DOCTYPE html>
<html>
<head>
    <title>Validación Nome de Usuario</title>
</head>
<body>
    <h2>Formulario de Usuario</h2>

    <form id="userForm" action="somefile.php" method="POST">
        <label for="username">Nome de Usuario:</label>
        <input
            type="text"
            id="username"
            name="username"
            placeholder="Username">
        <span id="error" style="color: red;"></span>
        <br><br>
        <button type="submit">Enviar</button>
    </form>
</body>
</html>

```



### Requisitos do Exercicio

1. **Validación con HTML5**
   1. Campo obrigatorio.
   2. Expresión regular para validar o usuario cunha lonxitude de 1 a 15 caracteres. 
   3. A mensaxe a mostrar será: *"O usuario únicamente admite letras minúsculas, cunha lonxitude de 1 a 15 caracteres. Por exemplo: manolo"*

2. **Validación con JavaScript**:
   1. Implementa a validación para o campo de Nome de Usuario usando JavaScript.
   2. Regras de validación:
      1. O nome de usuario só pode conter letras minúsculas (a-z).
      2. A lonxitude debe ser de 1 a 15 caracteres.
   3. Usa unha expresión regular para comprobar o valor introducido.
3. **Mensaxes de Erro**:
   1. Se o nome de usuario non é válido, o formulario non debe enviarse.
   2. Mostra unha mensaxe de erro personalizada no elemento <span> co id="error".
   3. A mensaxe debe desaparecer automaticamente cando o usuario comeza a escribir de novo.
4. **Evita o Envío se hai Erros**:
   1. Utiliza event.preventDefault() para evitar que o formulario se envíe se os datos non son válidos.