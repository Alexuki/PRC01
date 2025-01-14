
# Enunciado Mellorado

Un cliente solicitou a creación dun xogo de sumas en formato web, deseñado para que a rapazallada poida practicar operacións matemáticas simples nunha interface atractiva e interactiva.

O xogo consiste en xerar sumas aleatorias de dous números e permitir que os usuarios introduzan a resposta. A aplicación debe verificar se a resposta é correcta e gardar un rexistro das partidas xogadas.

---

## Requisitos Funcionais

1. **Xeración de Sumas Aleatorias:**
   - Ao cargar a páxina, debe aparecer unha suma aleatoria. Cada vez que se cargue ou se xere unha nova suma, esta debe ser diferente.

2. **Deseño Responsivo e Atractivo:**
   - Empregar elementos de **Bootstrap** para o deseño da interface, mantendo un estilo consistente e profesional.
   - A interface debe ser o máis semellante á imaxe proporcionada.

3. **Lóxica dos Botóns:**
   - **Validar Resultado:** Verifica se a resposta introducida polo usuario é correcta. Mostra unha mensaxe indicando se foi un acerto ou un erro.
   - **Nova Suma:** Xera unha nova suma sen perder os datos da sesión actual.

4. **Rexistro de Partidas:**
   - Gardar cada intento nun array que inclúa:
     - Valores dos dous sumandos.
     - Resultado introducido.
     - Indicación de se o intento foi un acerto ou un erro.
   - O rexistro debe almacenarse en **sessionStorage**.

5. **Estatísticas de Partidas:**
   - **Mostrar Acertos:** Indica o número total de acertos.
   - **Mostrar Erros:** Indica o número total de erros.
   - **Mostrar Histórico:** Presenta todas as partidas realizadas (sumandos, resultado e se foron correctos) nunha táboa visualizada nunha ventá modal.

6. **Xestión de Sesións:**
   - Inclúe un botón para limpar a sesión, eliminando todos os rexistros almacenados.

---

## Condicións

1. **Eventos JavaScript:**
   - Non se permite a declaración de eventos en liña (ex.: `onclick` no HTML).
   - Os eventos deben declararse e manexarse exclusivamente no ficheiro `index.js`.

2. **Almacenamento:**
   - Proba a aplicación implementando o rexistro de partidas con:
     - **sessionStorage:** Os datos elimínanse ao pechar a pestaña.
     - **localStorage:** Os datos persisten despois de pechar o navegador.
   - Comenta as diferenzas observadas entre ambas implementacións.

3. **Prohibicións:**
   - Non está permitido o uso de cookies.

---

## Interface Proporcionada

Emprega o seguinte código HTML como base da interface:

```html
<!doctype html>
<html lang="gl">
  <head>
    <!-- Required meta tags -->
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <!-- Bootstrap CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.0-beta1/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-giJF6kkoqNQ00vy+HMDP7azOuL0xtbfIcaT9wjKHr8RbDVddVHyTfAAsrekwKmP1" crossorigin="anonymous">

    <title>Test de sumas - Intentos </title>
  </head>
  <body>
    <h1>Test de sumas! Intentos: <span id="intentos"> 0</span></h1>

    <div class="container">
      <div class="row">
         <div class="mb-3">
            <label for="suma1" class="form-label">Primer sumando</label>
            <input disabled type="number" class="form-control" id="suma1">
          </div>

          <div class="mb-3">
            <label for="suma2" class="form-label">Segundo sumando</label>
            <input disabled type="number" class="form-control" id="suma2">
          </div>
          
          <div class="mb-3">
            <label for="resultado" class="form-label">Resultado</label>
            <input type="number" class="form-control" id="resultado">
          </div>
          <div class="col-auto">
            <button id="validar" type="button" class="btn btn-primary mb-3">Validar Resultado</button>
          </div>
          <div class="col-auto">
            <button id="recargar" type="button" class="btn btn-warning mb-3">Nueva suma</button>
          </div>
      </div>

      <div class="row">
        <div class="col-auto">
            <button id="acertos" type="button" class="btn btn-success mb-3">Mostrar acertos</button>
        </div>
        <div class="col-auto">
            <button id="erros" type="button" class="btn btn-danger mb-3">Mostrar erros</button>
        </div>
        <div class="col-auto">
            <button id="historico" type="button" class="btn btn-info mb-3">Mostrar histórico</button>
        </div>
        <div class="col-auto">
            <button id="limpar" type="button" class="btn btn-secondary mb-3">Limpar sesión</button>
        </div>
      </div>
    </div>

    <!-- Modal para o histórico -->
    <div class="modal fade" id="historicoModal" tabindex="-1" aria-labelledby="historicoModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="historicoModalLabel">Histórico de sumas</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body" id="modalBody">
            <!-- Aquí vai o contido dinámico -->
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Pechar</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Bootstrap JS -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.0-beta1/dist/js/bootstrap.bundle.min.js" integrity="sha384-ygbV9kiqUc6oa4msXn9868pTtWMgiQaeYH7/t7LECLbyPA2x65Kgf80OJFdroafW" crossorigin="anonymous"></script>
    <script src="index.js"></script>
  </body>
</html>
```

---

## Resultado Final

Ao completar a tarefa, o alumnado terá unha aplicación funcional que:

1. Xera sumas aleatorias.
2. Rexistra intentos no historial.
3. Mostra estatísticas en tempo real.
4. Xestiona os datos de forma eficiente mediante `sessionStorage` ou `localStorage`.