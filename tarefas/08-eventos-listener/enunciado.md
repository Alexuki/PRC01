## Enunciado.

O obxectivo deste exercicio é adaptar o anterior exercicio **empregando event listeners en lugar de atributos inline no HTML**.




### Código inicial

```html
<!DOCTYPE html>
<html>
  <body>
    <label for="nome">Cal é o teu nome?</label> 
    <input id="nome" type="text">
    <br>
    Cal é o teu apelido? 
    <input id="apelido" type="text">

    <p>Cando un campo colle o foco, a súa cor de fondo cambia; ao perder o foco, recupérase o fondo orixinal.</p>

    <script>
      // Engade aquí a lóxica para os event listeners e as funcións
    </script>
  </body>
</html>

```

### Pídese

**1. Funcionalidade básica:**
- Cando o campo de entrada do **nome** reciba o foco, o seu fondo debe cambiar a **amarelo**.
- Cando o campo de entrada do **apelido** reciba o foco, o seu fondo debe cambiar a **verde**.
- Ao **perder o foco**, o fondo de calquera campo debe restaurarse ao seu estado orixinal.

**2.Implementación en JavaScript:**
- Crear funcións para manexar os eventos de **foco** (`focus`) e **perda de foco** (`blur`).
- As funcións deben traballar con eventos e aplicar as cores correspondentes baseándose nun atributo personalizado (`data-focus-color`).

**3. Event listeners:**
- Engadir listeners para os eventos `focus` e `blur` aos campos de entrada utilizando `addEventListener`.
- A configuración dos listeners debe realizarse ao cargar o DOM (usando o evento `DOMContentLoaded`).

**4.Evitar atributos inline no HTML:**
- Toda a lóxica de interacción debe implementarse en JavaScript, deixando o HTML limpo e semántico.