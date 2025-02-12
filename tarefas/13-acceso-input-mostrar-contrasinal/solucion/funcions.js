// Función para alternar a visibilidade do contrasinal
const togglePasswordVisibility = () => {
    const passwordInput = document.getElementById("password");
    const toggleButton = document.getElementById("togglePassword");

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleButton.textContent = "Ocultar Contrasinal";
    } else {
        passwordInput.type = "password";
        toggleButton.textContent = "Mostrar Contrasinal";
    }
};

// Asignar a función ao evento do botón
 document.getElementById("togglePassword").addEventListener("click", togglePasswordVisibility);