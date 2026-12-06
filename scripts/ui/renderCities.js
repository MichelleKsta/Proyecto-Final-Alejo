/*
    PROYECTO: Dashboard de Clima
    ARCHIVO: renderCities.js

    Este archivo permite mostrar las ciudades
    encontradas para que el usuario pueda seleccionarlas.
*/

// Función para mostrar las ciudades encontradas
export function renderCities(cities) {

    // Buscamos el elemento donde aparecerán las ciudades
    const citySelect = document.getElementById("citySelect");

    // Limpiamos las opciones anteriores
    citySelect.innerHTML = "";

    // Creamos la primera opción del selector
    const initialOption = document.createElement("option");

    // Definimos el texto de la primera opción
    initialOption.textContent = "Selecciona una ciudad";

    // Dejamos esta opción sin un valor válido
    initialOption.value = "";

    // Agregamos la opción al selector
    citySelect.appendChild(initialOption);

    // Recorremos todas las ciudades encontradas
    cities.forEach((city, index) => {

        // Creamos una nueva opción
        const option = document.createElement("option");

        // Construimos el nombre de la ciudad
        const cityName = city.name;

        // Obtenemos la región o departamento
        const region = city.admin1 || "";

        // Obtenemos el país
        const country = city.country || "";

        // Mostramos el nombre, la región y el país
        option.textContent = `${cityName}, ${region}, ${country}`;

        // Guardamos la posición de la ciudad
        option.value = index;

        // Agregamos la opción al selector
        citySelect.appendChild(option);
    });
}