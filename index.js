// Importar la función generadora de números aleatorios
const generateRandomNumber = require('./randomGenerator');

console.log('=== Script de Números Aleatorios con Lodash ===');
console.log('Generando número aleatorio entre 1 y 100...');

// Generar y mostrar el número aleatorio
const randomNumber = generateRandomNumber();
console.log(`Número aleatorio generado: ${randomNumber}`);

// Mostrar el número específico solicitado
console.log('Número específico solicitado: 21');