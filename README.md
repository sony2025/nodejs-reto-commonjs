# Script de Números Aleatorios con Lodash

Este proyecto demuestra el uso de la librería lodash en Node.js para generar números aleatorios usando CommonJS.

## Archivos del proyecto

- `index.js` - Archivo principal que importa y utiliza la función generadora
- `randomGenerator.js` - Módulo que contiene la función para generar números aleatorios
- `package.json` - Configuración del proyecto y dependencias

## Características

- Utiliza `lodash.random(1, 100)` para generar números aleatorios entre 1 y 100
- Implementa el sistema de módulos CommonJS (require/module.exports)
- Incluye documentación JSDoc en las funciones

## Instalación

```bash
npm install
```

## Uso

### Ejecutar directamente con Node.js

```bash
node index.js
```

### Ejecutar con npm

```bash
npm start
```

## Dependencias

- **lodash**: ^4.17.21 - Librería de utilidades para JavaScript

## Ejemplo de salida

```text
=== Script de Números Aleatorios con Lodash ===
Generando número aleatorio entre 1 y 100...
Número aleatorio generado: 42
Número específico solicitado: 21
```