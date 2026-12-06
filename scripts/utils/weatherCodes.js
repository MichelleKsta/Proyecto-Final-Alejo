/*
    PROYECTO: Dashboard de Clima
    ARCHIVO: weatherCodes.js

    Este archivo identifica el estado del clima
    y asigna una descripción y un emoji.
*/

// Creamos una función para interpretar los códigos del clima
export function getWeatherInfo(code) {

    // Revisamos el código recibido y devolvemos su información
    switch (code) {

        // Cielo despejado
        case 0:
            return { description: "Despejado...", icon: "☀️" };

        // Principalmente despejado
        case 1:
            return { description: "Principalmente despejado...", icon: "🌤️" };

        // Parcialmente nublado
        case 2:
            return { description: "Parcialmente nublado...", icon: "⛅" };

        // Nublado
        case 3:
            return { description: "Nublado...", icon: "☁️" };

        // Niebla
        case 45:
        case 48:
            return { description: "Niebla...", icon: "🌫️" };

        // Llovizna
        case 51:
        case 53:
        case 55:
            return { description: "Llovizna...", icon: "🌦️" };

        // Llovizna helada
        case 56:
        case 57:
            return { description: "Llovizna helada...", icon: "🌧️" };

        // Lluvia
        case 61:
        case 63:
        case 65:
            return { description: "Lluvia...", icon: "🌧️" };

        // Lluvia helada
        case 66:
        case 67:
            return { description: "Lluvia helada...", icon: "🌧️" };

        // Nieve
        case 71:
        case 73:
        case 75:
            return { description: "Nevada...", icon: "❄️" };

        // Granos de nieve
        case 77:
            return { description: "Granos de nieve...", icon: "❄️" };

        // Lluvia en forma de chaparrones
        case 80:
        case 81:
        case 82:
            return { description: "Chaparrones...", icon: "🌧️" };

        // Chaparrones de nieve
        case 85:
        case 86:
            return { description: "Chaparrones de nieve...", icon: "🌨️" };

        // Tormenta eléctrica
        case 95:
            return { description: "Tormenta eléctrica...", icon: "⛈️" };

        // Tormenta eléctrica con granizo
        case 96:
        case 99:
            return { description: "Tormenta con granizo...", icon: "⛈️" };

        // Código no reconocido
        default:
            return { description: "Estado del clima desconocido...", icon: "🌡️" };
    }
}