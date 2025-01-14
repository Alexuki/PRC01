## Enunciado .

O obxectivo deste exercicio é completar a funcionalidade dun formulario para que **reaccione a eventos de foco e perda de foco nos campos de entrada**. Ao obter o foco, os campos cambiarán de cor, e ao perder o foco, recuperarán a súa cor de fondo orixinal.

### Funcionalidade básica:
1. Cando o campo de entrada do nome obteña o foco, o seu fondo debe cambiar a amarelo.
2. Cando o campo de entrada do apelido obteña o foco, o seu fondo debe cambiar a verde.
3. **Ao perder o foco, o campo debe recuperar o seu fondo orixinal**.
4. Implementación en JavaScript:
   1. Crear funcións que manexen tanto o evento de foco (para cambiar a cor de fondo) como o evento de perda de foco (para restaurar a cor orixinal).
   2. As funcións deben ser flexibles e funcionar para calquera campo de entrada.


### Solución

```html 
<!DOCTYPE html>
<html>
  <body>
    <label for="nome">Cal é o teu nome?</label> 
    <input 
      id="nome" 
      type="text" 
      onfocus="changeBackgroundOnFocus(this, 'yellow')" 
      onblur="resetBackgroundOnBlur(this)">
    <br>
    Cal é o teu apelido? 
    <input 
      id="apelido" 
      type="text" 
      onfocus="changeBackgroundOnFocus(this, 'green')" 
      onblur="resetBackgroundOnBlur(this)">

    <p>Cando un campo colle o foco, a súa cor de fondo cambia; ao perder o foco, recupérase o fondo orixinal.</p>

    <script>
      // Cambia o fondo ao obter o foco
      function changeBackgroundOnFocus(element, color) {
          element.style.background = color;
      }

      // Restaura o fondo ao perder o foco
      function resetBackgroundOnBlur(element) {
          element.style.background = ""; // Volver ao fondo por defecto
      }
    </script>
  </body>
</html>

```