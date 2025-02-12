/**
 * Función para mostrar os datos seleccionados nun formulario de actores.
 * 
 * Esta función percorre todos os elementos de tipo radio do formulario chamado "formulario"
 * e verifica cal deles está seleccionado (checked). Se un elemento está seleccionado,
 * mostra o seu valor nunha alerta.
 */
const mostrarDatos = () => {
    for (let i = 0; i < document.formulario.actores.length; i++) {
        if (document.formulario.actores[i].checked) {
            alert(document.formulario.actores[i].value);
        }
    }
}

/**
 * Engade un evento de escoita ao botón co ID "consultar".
 * 
 * Cando o botón é clicado, chama á función mostrarDatos para mostrar os datos seleccionados.
 */
document.getElementById("consultar").addEventListener("click", mostrarDatos);