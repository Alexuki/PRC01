## Enunciado.

O obxectivo deste exercicio é que completes a funcionalidade dun formulario para que responda a eventos de foco nos campos de entrada. Seguindo as indicacións, debes engadir tanto o código JavaScript como as chamadas aos eventos no HTML.

### Código base.


O seguinte código serve como base para completar o exercicio. Inclúe a estrutura HTML inicial, pero está incompleto. Debes engadir o código JavaScript no bloque `<script>` e as chamadas aos eventos no HTML.

```html
<!DOCTYPE html>
<html>
  <body>
    <label for="nome"> Cal é o teu nome?</label> 
    <input id="nome" type="text">
    <br>
    Cal é o teu apelido? 
    <input type="text">

    <p>Cando o campo de entrada colle o foco, a súa cor de fondo debe cambiar.</p>

    <script>
      // Engade aquí as funcións de JavaScript necesarias para implementar a funcionalidade.
    </script>
  </body>
</html>

```
### Instrucións.
1. Engade as funcións necesarias no bloque `<script>` para cambiar a cor de fondo dos campos de entrada cando collen o foco.
2. Inclúe os atributos onfocus nos elementos HTML correspondentes para chamar ás túas funcións.