const _ = require('lodash');

/**
 * Función que genera un número aleatorio entre 1 y 100 usando lodash
 * @returns {number} Número aleatorio entre 1 y 100
 */
function generateRandomNumber() {
    return _.random(1, 100);
}

// Exportar la función usando CommonJS
module.exports = generateRandomNumber;