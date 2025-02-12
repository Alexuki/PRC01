// Función para marcar o checkbox de verano
const marcar = () => {
    document.getElementById("verano").checked = true;
};

// Función para desmarcar o checkbox de verano
const desmarcar = () => {
    document.getElementById("verano").checked = false;
};

// Función para marcar todos os checkboxes
const marcarTodo = () => {
    const checkboxes = document.querySelectorAll("input[type='checkbox']");
    checkboxes.forEach(checkbox => {
        checkbox.checked = true;
    });
};

// Función para desmarcar todos os checkboxes
const desmarcarTodo = () => {
    const checkboxes = document.querySelectorAll("input[type='checkbox']");
    checkboxes.forEach(checkbox => {
        checkbox.checked = false;
    });
};
