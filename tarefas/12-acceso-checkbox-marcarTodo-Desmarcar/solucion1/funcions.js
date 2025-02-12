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
    const checkboxes = document.getElementsByTagName("input");
    for (let i = 0; i < checkboxes.length; i++) {
        if (checkboxes[i].type === "checkbox") {
            checkboxes[i].checked = true;
        }
    }
};

// Función para desmarcar todos os checkboxes
const desmarcarTodo = () => {
    const checkboxes = document.getElementsByTagName("input");
    for (let i = 0; i < checkboxes.length; i++) {
        if (checkboxes[i].type === "checkbox") {
            checkboxes[i].checked = false;
        }
    }
};
