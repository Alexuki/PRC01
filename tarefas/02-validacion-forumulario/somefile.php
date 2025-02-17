<?php
// Nome do arquivo: somefile.php

// Comprobar se o formulario foi enviado
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Obter o nome de usuario do formulario
    $username = $_POST['username'];

    // Definir a expresión regular para validar
    $pattern = "/^[a-z]{1,15}$/";

    // Validar o nome de usuario
    if (preg_match($pattern, $username)) {
        // Se é válido, mostrar unha mensaxe de éxito
        echo "<h2>Formulario enviado correctamente!</h2>";
        echo "<p>Nome de usuario válido: " . htmlspecialchars($username) . "</p>";
    } else {
        // Se non é válido, mostrar unha mensaxe de erro
        echo "<h2>Erro no formulario</h2>";
        echo "<p>O nome de usuario non é válido. Só se admiten letras minúsculas e debe ter entre 1 e 15 caracteres.</p>";
    }
} else {
    echo "<h2>Non se enviou ningún formulario</h2>";
}
?>
