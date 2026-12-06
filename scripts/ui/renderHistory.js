/*
    PROYECTO: Dashboard de Clima
    ARCHIVO: renderHistory.js

    Este archivo se encarga de mostrar las últimas
    ciudades consultadas y permitir seleccionarlas
    o eliminarlas del historial.
*/


// ==========================================
// FUNCIÓN PARA MOSTRAR EL HISTORIAL
// ==========================================

export function renderHistory(history, onSelect, onRemove) {

    // Buscamos el contenedor del historial en el HTML
    const historyContainer = document.getElementById("historyList");

    // Limpiamos el contenido anterior
    historyContainer.innerHTML = "";

    // Comprobamos si el historial está vacío
    if (history.length === 0) {

        // Mostramos un mensaje cuando no hay búsquedas
        historyContainer.textContent = "Todavía no hay ciudades en el historial.";

        return;
    }

    // Recorremos las ciudades guardadas
    history.forEach((city) => {

        // Creamos un contenedor para cada ciudad
        const cityItem = document.createElement("div");

        // Asignamos una clase para identificar cada elemento
        cityItem.className = "history-item";

        // Creamos el botón para volver a consultar la ciudad
        const selectButton = document.createElement("button");

        // Asignamos una clase al botón de selección
        selectButton.className = "history-select";

        // Mostramos el nombre de la ciudad y su país
        selectButton.textContent = [
            city.name,
            city.country
        ].filter(Boolean).join(", ");

        // Indicamos qué sucede al seleccionar la ciudad
        selectButton.addEventListener("click", () => {
            onSelect(city);
        });

        // Creamos el botón para eliminar la ciudad
        const removeButton = document.createElement("button");

        // Asignamos una clase al botón de eliminación
        removeButton.className = "history-remove";

        // Definimos el texto del botón
        removeButton.textContent = "Eliminar";

        // Indicamos qué sucede al eliminar la ciudad
        removeButton.addEventListener("click", () => {
            onRemove(city.id);
        });

        // Agregamos los botones al contenedor
        cityItem.appendChild(selectButton);
        cityItem.appendChild(removeButton);

        // Agregamos la ciudad al historial de la página
        historyContainer.appendChild(cityItem);
    });
}