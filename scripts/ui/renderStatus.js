/*
    PROYECTO: Dashboard de Clima
    ARCHIVO: renderStatus.js

    Este archivo permite mostrar mensajes
    de carga y errores en nuestra aplicación.
*/

// Función para mostrar un mensaje en la página
export function renderMessage(message, type = "info") {

    // Buscamos el elemento donde aparecerán los mensajes
    const messageContainer = document.getElementById("statusMessage");

    // Limpiamos los mensajes anteriores
    messageContainer.textContent = "";

    // Mostramos el mensaje recibido
    messageContainer.textContent = message;

    // Guardamos el tipo de mensaje como una clase CSS
    messageContainer.className = type;
}


// Función para limpiar los mensajes de la página
export function clearMessage() {

    // Buscamos el elemento donde aparecen los mensajes
    const messageContainer = document.getElementById("statusMessage");

    // Eliminamos el texto del mensaje
    messageContainer.textContent = "";

    // Eliminamos las clases anteriores
    messageContainer.className = "";
}