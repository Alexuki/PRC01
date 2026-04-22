<!DOCTYPE html>
<html>
<head>
  <title>UD 6</title>
  <style>
    .error {
      color: red;
      font-size: 0.9em;
    }
  </style>
</head>
<body>
  <h2>Formulario de Usuario</h2>
  <form id="userForm" action="somefile.php" method="POST">
    <div>
      <label for="uname">Choose a username: </label>
      <input 
        type="text" 
        id="uname" 
        name="name" 
        required 
        size="8" 
        maxlength="8" 
        pattern="[a-z]{4,8}" 
        title="4 a 8 letras en minúsculas">
      <span id="error" class="error"></span>
      <p>O username debe ter carácteres minúsculos e 4-8 carácteres de lonxitude.</p>
    </div>
    <div>
      <button type="submit">Submit</button>
    </div>
  </form>

  <!-- JavaScript -->
  <script>
    const form = document.getElementById('userForm');
    const usernameInput = document.getElementById('uname');
    const errorSpan = document.getElementById('error');

    // Validar ao enviar o formulario
    form.addEventListener('submit', (event) => {
      const usernameValue = usernameInput.value;
      const pattern = /^[a-z]{4,8}$/;

      if (!pattern.test(usernameValue)) {
        // Mostrar mensaxe de erro e impedir envío
        errorSpan.textContent = "O usuario debe ter só letras minúsculas e entre 4 e 8 carácteres.";
        event.preventDefault();
      } else {
        errorSpan.textContent = ""; // Limpar erros se é válido
      }
    });

    // Limpar erros mentres o usuario escribe
    usernameInput.addEventListener('input', () => {
      const pattern = /^[a-z]{4,8}$/;
      if (pattern.test(usernameInput.value)) {
        errorSpan.textContent = ""; // Limpar erro se válido
      }
    });
  </script>
</body>
</html>
