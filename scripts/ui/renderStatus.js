/*
    PROYECTO: Dashboard de Clima
    ARCHIVO: renderStatus.js

    Este archivo permite mostrar mensajes de carga,
    información y errores en nuestra aplicación.
*/


// ==========================================
// FUNCIÓN PARA MOSTRAR MENSAJES
// ==========================================

export function renderMessage(message, type = "info") {

    // Buscamos el elemento donde aparecerán los mensajes
    const messageContainer = document.getElementById("statusMessage");

    // Limpiamos los mensajes anteriores
    messageContainer.textContent = "";

    // Mostramos el nuevo mensaje
    messageContainer.textContent = message;

    // Asignamos una clase según el tipo de mensaje
    messageContainer.className = type;
}


// ==========================================
// FUNCIÓN PARA LIMPIAR MENSAJES
// ==========================================

export function clearMessage() {

    // Buscamos el contenedor de mensajes
    const messageContainer = document.getElementById("statusMessage");

    // Eliminamos el texto del mensaje
    messageContainer.textContent = "";

    // Eliminamos las clases anteriores
    messageContainer.className = "";
}