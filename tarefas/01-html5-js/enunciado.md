
# Enunciado

A continuación, móstrase un formulario en HTML que recolle información sobre notificacións de salarios. O obxectivo é que completes as validacións necesarias no código para garantir que os datos introducidos polos usuarios cumpran os requisitos. 

Deberás engadir validacións HTML (atributos como `required`, `pattern`, etc.) e tamén validacións mediante JavaScript (mensaxes personalizadas en caso de erro) para os seguintes campos:

1. **Nome**: Só se deben permitir caracteres alfabéticos e espazos, cunha lonxitude mínima de 3 caracteres e máxima de 15.
2. **Apelidos**: Só se deben permitir caracteres alfabéticos e espazos, cunha lonxitude mínima de 4 caracteres e máxima de 15.
3. **Días traballados**: Só se deben permitir números entre 0 e 31.
4. **Email**: Debe ser un correo electrónico válido.

Completa o código para implementar as validacións necesarias.

---

## Código base (sen validacións)

```html
<!DOCTYPE html>
<html>
<head>
  <title>UD 6</title>
  <style>
    input:invalid {
        border-color: red;
    }

    input,
    input:valid {
        border-color: olivedrab;
    }

    .error {
        color: red;
    }
  </style>
</head>
<body>
<h2>Notificar salarios</h2>

<form method="post">
  <div>
    <label for="nome">Nome: </label>
    <input type="text" id="nome" name="name" size="18"> <span class="error" id="erronome"></span>
    <br><br>

    <label for="apelidos">Apelidos: </label>
    <input type="text" id="apelidos" name="apelidos" size="18"> <span class="error" id="erroapelidos"></span>
    <br><br>

    <label for="dias">Días traballados: </label>
    <input type="text" id="dias" name="dias" size="18"> <span class="error" id="errodias"></span>
    <br><br>

    <label for="email">Email: </label>
    <input type="email" id="email" name="email" size="18"> <span class="error" id="erroemail"></span>
    <br><br>
  </div>
  <div>
    <button id="enviar">Enviar</button>
  </div>
</form>

<script>
  // Engade aquí as validacións en JavaScript
</script>

</body>
</html>
```

---

## Instrucións

1. Engade as validacións HTML necesarias aos campos do formulario.
2. Implementa validacións en JavaScript para mostrar mensaxes personalizadas en caso de erro.
3. Proba o formulario para asegurarte de que funciona correctamente e que as validacións se activan cando corresponda.
