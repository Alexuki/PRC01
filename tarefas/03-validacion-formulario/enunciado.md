## Enunciado: Completa a validación. 
Partindo do código HTML básico proporcionado, o obxectivo é implementar unha validación robusta no lado do cliente usando JavaScript.  

### Código Base
O seguinte é o código co que debes traballar:

```html 
<!DOCTYPE html>
<html>
<head>
  <title> Práctica</title>
</head>
<body>
  <form action="somefile.php" >
    <div>
      <label for="uname">Choose a username: </label>
      <!-- 
       Debe contemplar:
       * Campo obrigatorio
       * Expresión regular de 4 a 8 carácteres en minusculas
       * Tamaño do input a 8 carácteres.
       * Mensaxe a amosar no navegador: "4 a  8 letras en minúsculas"
       -->
      <input type="text" id="uname" name="name" >
      <span class="validity"></span>
      <p>O username debe ter carácteres minúsculos e 4-8 carácteres de lonxitude.</p>
    </div>
    <div>
      <button type="submit">Submit</button>
    </div>
  </form>

  <!-- JavaScript-->
  <script>
    var input = document.getElementById('uname');
    input.oninvalid = function (event) {
      event.target.setCustomValidity(' usuario únicamente admite letras minúsculas, por exemplo: manolo');
    }
  </script>
</body>
</html>


```

#### Instrucións
1. Immplementa as valiacións en HTML5 para:
   1.  Campo obrigatorio
   2.  Expresión regular de 4 a 8 carácteres en minusculas
   3.  Tamaño do input a 8 carácteres.
   4.  Mensaxe a amosar no navegador: "4 a  8 letras en minúsculas"
2. Implementa as validacións en **JavaScript** para:
   1. Comprobar que o campo `Username` cumpre as regras antes de enviar o formulario.
   2. Mostrar mensaxes de erro personalizadas cando o valor introducido non sexa válido.
   3. Limpar a mensaxe de erro cando o valor sexa válido.
3. O formulario non debe enviarse ata que o campo `Username` sexa válido.
4. Substitúe a funcionalidade de `oninvalid` actual por unha validación máis avanzada e amigable.

### Solución.
#### Validación en HTML5
1. Campo Obrigatorio:
   1. Usamos o atributo required no elemento `<input>` para asegurarnos de que non se deixe baleiro.
2. Expresión Regular:
   1. O atributo `pattern="[a-z]{4,8}"` valida que o texto introducido só teña letras minúsculas cunha lonxitude de 4 a 8 caracteres.
3. Tamaño do Campo:
   1. O atributo `size="8"` define o ancho visible do campo, mentres que `maxlength="8"` limita o número máximo de caracteres.
4. Mensaxe no Navegador:
   1. O atributo `title="4 a 8 letras en minúsculas"` proporciona unha descrición útil ao usuario cando ocorre un erro.
#### Validación en JS

1. Ao Enviar o Formulario:
   1. Utilízase o evento submit para comprobar que o valor introducido cumpre coa expresión regular.
   2. Se o valor non é válido:
      1. Mostramos unha mensaxe de erro personalizada no elemento `<span> con id="error"`.
      2. Preven o envío do formulario con event.preventDefault().
   3. Validación en Tempo Real:
      1. Usamos o evento input para comprobar cada vez que o usuario escribe.
      2. Se o valor é válido, a mensaxe de erro desaparece automaticamente.
   4. Mensaxes de Erro Personalizadas:
      1. A mensaxe de erro está centrada en guiar ao usuario para introducir un valor válido.

A solución combina validacións en HTML5 e JavaScript para ofrecer unha experiencia robusta.