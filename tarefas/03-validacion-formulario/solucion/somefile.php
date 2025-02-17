<?php
// Verificar se o formulario foi enviado
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    // Obter o valor do campo "name" enviado polo formulario
    $username = $_POST['name'] ?? '';

    // Definir a expresión regular para validar o nome de usuario
    $pattern = "/^[a-z]{4,8}$/";

    // Validar o nome de usuario
    if (preg_match($pattern, $username)) {
        // Se o nome de usuario é válido
        echo "<h2>Formulario enviado correctamente!</h2>";
        echo "<p>O nome de usuario introducido é: <strong>" . htmlspecialchars($username) . "</strong></p>";
    } else {
        // Se o nome de usuario non é válido
        echo "<h2>Erro no formulario</h2>";
        echo "<p>O nome de usuario introducido non cumpre as regras.</p>";
        echo "<p>Requisitos: Só letras minúsculas, entre 4 e 8 caracteres.</p>";
    }
} else {
    // Se o formulario non foi enviado correctamente
    echo "<h2>Acceso non permitido</h2>";
    echo "<p>Por favor, envíe o formulario correctamente.</p>";
}
?>
