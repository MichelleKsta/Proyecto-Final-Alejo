/*
    PROYECTO: Dashboard de Clima
    ARCHIVO: renderCities.js

    Este archivo permite mostrar las ciudades
    encontradas para que el usuario pueda seleccionarlas.
*/

// Función para mostrar las ciudades encontradas
export function renderCities(cities) {

    // Buscamos el selector de ciudades
    const citySelect = document.getElementById("citySelect");

    // Limpiamos las opciones anteriores
    citySelect.innerHTML = "";

    // Creamos la opción inicial
    const initialOption = document.createElement("option");

    // Definimos el texto de la opción inicial
    initialOption.textContent = "Selecciona una ciudad:";

    // Dejamos la opción inicial sin valor
    initialOption.value = "";

    // Agregamos la opción inicial al selector
    citySelect.appendChild(initialOption);

    // Recorremos las ciudades encontradas
    cities.forEach((city, index) => {

        // Creamos una nueva opción
        const option = document.createElement("option");

        // Obtenemos el nombre de la ciudad
        const cityName = city.name || "";

        // Obtenemos el departamento o región
        const region = city.admin1 || "";

        // Obtenemos el país
        const country = city.country || "";

        // Organizamos los datos sin espacios ni comas innecesarias
        const details = [region, country].filter(Boolean);

        // Construimos el texto que aparecerá en el selector
    option.textContent = details.length > 0
    ? `📍 ${cityName}: ${details.join(" • ")}`
    : `📍 ${cityName}`;

        // Guardamos la posición de la ciudad
        option.value = index;

        // Agregamos la opción al selector
        citySelect.appendChild(option);
    });
}