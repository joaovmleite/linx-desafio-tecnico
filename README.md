<h1 align="center">Linx - Desafío Técnico</h1>

<p align="center">Este repositorio contiene la solución para el desafío técnico de Linx, que consiste en consumir la API de Open Brewery DB y replicar un diseño propuesto. La aplicación fue desarrollada con React y Vite.</p>

<p align="center">
  <img src="https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB" />
  <img src="https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/Firefox-FF7139?style=for-the-badge&logo=Firefox-Browser&logoColor=white" />
</p>

<p align="center"><a href="https://github.com/chaordic/desafio-frontend/tree/master">Enlace a la página original</a></p>

***

## Índice

- [Sobre el Proyecto](#sobre-el-proyecto)
- [Principales Funcionalidades](#principales-funcionalidades)
- [Diseño y Layout](#diseño-y-layout)
- [Decisiones Técnicas](#decisiones-técnicas)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Cómo Ejecutar](#cómo-ejecutar)
- [Capturas de Pantalla](#capturas-de-pantalla)
- [Consideraciones Finales](#consideraciones-finales)

---

## Sobre el Proyecto

El objetivo de este proyecto es crear una aplicación web que lista cervecerías obtenidas a través de la [Open Brewery DB API](https://www.openbrewerydb.org/). El desafío consiste en seguir fielmente el diseño propuesto por Linx en su documento PDF, demostrando habilidades en el consumo de APIs y la construcción de interfaces con React.

## Principales Funcionalidades

- **Listado de cervecerías:** Muestra una lista de cervecerías con información clave.
- **Paginación:** Permite navegar a través de la lista de cervecerías de forma paginada.
- **Vista de detalles:** Al seleccionar una cervecería, se muestra una vista con información más detallada.
- **Interfaz responsiva:** Layout adaptado para diferentes tamaños de pantalla, siguiendo el diseño propuesto.
- **Navegación por Teclado:** Soporte completo para accesibilidad, permitiendo navegar por todos los elementos interactivos (filtros, tarjetas, paginación) con la tecla `Tab`. Las tarjetas se pueden seleccionar con `Enter` y se puede navegar entre ellas usando las teclas de flecha.

## Diseño y Layout

El diseño de la interfaz se basó estrictamente en el layout proporcionado por Linx en un archivo PDF. El objetivo fue replicar el diseño visual y la experiencia de usuario con la mayor fidelidad posible, utilizando los assets y la estructura visual definidos.

- **Guía de diseño:** El archivo `src/assets/images/linx_layout.png` sirve como referencia visual del diseño esperado.
- **Decisiones visuales:** La paleta de colores, tipografía y espaciados se implementaron para coincidir con la propuesta original.

## Decisiones Técnicas

- **Stack:** React + Vite para una base de desarrollo moderna y rápida.
- **Estilos:** CSS Modules para encapsular los estilos de cada componente, evitando conflictos de clases y mejorando la mantenibilidad.
- **Consumo de API:** Se utiliza `fetch` para realizar las llamadas a la Open Brewery DB API.
- **Componentización:** La aplicación se divide en componentes reutilizables como `Header`, `Card`, `Breweries`, `BreweryDetails` y `Pagination` para una estructura clara y modular.

## Estructura del Proyecto

```
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   ├── react.svg
│   │   └── images/
│   │       └── linx_layout.png # Guía de diseño
│   ├── components/
│   │   ├── Breweries/          # Listado de cervecerías
│   │   ├── BreweryDetails/     # Vista de detalles
│   │   ├── Card/               # Componente de tarjeta individual
│   │   ├── Header/             # Cabecera de la aplicación
│   │   └── Pagination/         # Paginación
│   ├── App.jsx                 # Componente raíz
│   └── main.jsx                # Punto de entrada
├── index.html
├── package.json
└── README.md                   # Este archivo
```

## Cómo Ejecutar

1. **Requisitos previos:**
    - Node.js (18+ recomendado)
    - pnpm, npm o yarn

2. **Instalación:**
    ```bash
    pnpm install
    # o
    npm install
    # o
    yarn
    ```

3. **Ejecución en modo desarrollo:**
    ```bash
    pnpm dev
    # o
    npm run dev
    # o
    yarn dev
    ```
    Accede a [http://localhost:5173](http://localhost:5173) en el navegador.

## Capturas de Pantalla

A continuación se muestra el diseño de referencia que guió la implementación:

![Imagen de la página de inicio](https://i.postimg.cc/c1P7VJ7b/breweries-homepage.png)  
![Imagen de la página de detalles de una tarjeta](https://i.postimg.cc/5Nv51MnN/brewery-details.png)

## Consideraciones Finales

Este proyecto fue desarrollado con un enfoque en la calidad del código, la fidelidad al diseño y las buenas prácticas de desarrollo con React. La estructura modular facilita la comprensión y el mantenimiento.

---

**Autor:** João Leite  
**Blog:** [Astral Thoughts](https://astralfracture.bearblog.dev/)

---
