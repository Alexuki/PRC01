// Variables globais
let intentos = 0;

// Función para xerar unha nova suma
const novaSuma = () => {
    const suma1 = Math.floor(Math.random() * 10);
    const suma2 = Math.floor(Math.random() * 10);

    document.getElementById("suma1").value = suma1;
    document.getElementById("suma2").value = suma2;

    // Gardar a suma no storage para o histórico
    sessionStorage.setItem("sumaActual", JSON.stringify({ suma1, suma2 }));
};

// Función para validar o resultado
const validarResultado = () => {
    const suma1 = parseInt(document.getElementById("suma1").value, 10);
    const suma2 = parseInt(document.getElementById("suma2").value, 10);
    const resultado = parseInt(document.getElementById("resultado").value, 10);
    const correcto = suma1 + suma2 === resultado;

    // Incrementar intentos
    intentos++;
    document.getElementById("intentos").textContent = intentos;

    // Obter o histórico e actualizar
    let historico = JSON.parse(sessionStorage.getItem("historico")) || [];
    historico.push({ suma1, suma2, resultado, correcto });
    sessionStorage.setItem("historico", JSON.stringify(historico));

    // Mostrar mensaxe
    alert(correcto ? "Correcto!" : "Incorrecto!");
    // Recargar a páxina e asi aforramos de limpar os inputs
    location.reload();
};

// Función para mostrar o número de acertos
const mostrarAcertos = () => {
    const historico = JSON.parse(sessionStorage.getItem("historico")) || [];
    const acertos = historico.filter((item) => item.correcto).length;
    alert(`Número de acertos: ${acertos}`);
};

// Función para mostrar o número de erros
const mostrarErros = () => {
    const historico = JSON.parse(sessionStorage.getItem("historico")) || [];
    const erros = historico.filter((item) => !item.correcto).length;
    alert(`Número de erros: ${erros}`);
};

// Función para mostrar o histórico das sumas nunha táboa
const mostrarHistorico = () => {
    const historico = JSON.parse(sessionStorage.getItem("historico")) || [];
    let html = `
        <table class="table">
            <thead>
                <tr>
                    <th>Sumando 1</th>
                    <th>Sumando 2</th>
                    <th>Resultado</th>
                    <th>Correcto</th>
                </tr>
            </thead>
            <tbody>
    `;

    historico.forEach((item) => {
        html += `
            <tr>
                <td>${item.suma1}</td>
                <td>${item.suma2}</td>
                <td>${item.resultado}</td>
                <td>${item.correcto ? "✅" : "❌"}</td>
            </tr>
        `;
    });

    html += "</tbody></table>";

    const modalBody = document.getElementById("modalBody");
    modalBody.innerHTML = html;

    const modal = new bootstrap.Modal(document.getElementById("historicoModal"));
    modal.show();
};

// Función para limpar a sesión
const limparSesion = () => {
    sessionStorage.clear();
    alert("Datos da sesión eliminados.");
    novaSuma();
    document.getElementById("intentos").textContent = 0;
};

// Eventos ao cargar o DOM
document.addEventListener("DOMContentLoaded", () => {
    novaSuma();

    document.getElementById("validar").addEventListener("click", validarResultado);
    document.getElementById("recargar").addEventListener("click", novaSuma);
    document.getElementById("acertos").addEventListener("click", mostrarAcertos);
    document.getElementById("erros").addEventListener("click", mostrarErros);
    document.getElementById("historico").addEventListener("click", mostrarHistorico);
    document.getElementById("limpar").addEventListener("click", limparSesion);
});
