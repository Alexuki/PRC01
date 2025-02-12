
<?php
// Verificamos se se enviou o formulario
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    // Obtemos a provincia seleccionada
    $provincia = $_POST["provincias"] ?? null;

    if ($provincia) {
        echo "<h1>Datos recibidos do formulario</h1>";
        echo "<p>Provincia seleccionada: <strong>$provincia</strong></p>";
    } else {
        echo "<p>Non se seleccionou ningunha provincia.</p>";
    }
} else {
    echo "<p>O formulario non foi enviado correctamente.</p>";
}
?>
