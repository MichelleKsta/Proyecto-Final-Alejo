/*
    PROYECTO: Dashboard de Clima
    ARCHIVO: renderHistory.js

    Este archivo permite mostrar el historial
    de las últimas ciudades buscadas.
*/

// Función para mostrar el historial de búsquedas
export function renderHistory(history, onSelect, onRemove) {

    // Buscamos el elemento donde aparecerá el historial
    const historyContainer = document.getElementById("historyList");

    // Limpiamos el contenido anterior
    historyContainer.innerHTML = "";

    // Comprobamos si el historial está vacío
    if (history.length === 0) {

        // Mostramos un mensaje cuando no hay búsquedas
        historyContainer.textContent = "Todavía no hay búsquedas.";

        // Terminamos la función
        return;
    }

    // Recorremos las ciudades guardadas
    history.forEach((city) => {

        // Creamos un contenedor para cada ciudad
        const cityItem = document.createElement("div");

        // Creamos un botón para seleccionar la ciudad
        const selectButton = document.createElement("button");

        // Mostramos el nombre de la ciudad y el país
        selectButton.textContent = `${city.name}, ${city.country || ""}`;

        // Indicamos que al hacer clic se seleccione la ciudad
        selectButton.addEventListener("click", () => {
            onSelect(city);
        });

        // Creamos un botón para eliminar la ciudad
        const removeButton = document.createElement("button");

        // Definimos el texto del botón
        removeButton.textContent = "Eliminar";

        // Indicamos que al hacer clic se elimine la ciudad
        removeButton.addEventListener("click", () => {
            onRemove(city.id);
        });

        // Agregamos los botones al contenedor de la ciudad
        cityItem.appendChild(selectButton);
        cityItem.appendChild(removeButton);

        // Agregamos la ciudad al historial de la página
        historyContainer.appendChild(cityItem);
    });
}