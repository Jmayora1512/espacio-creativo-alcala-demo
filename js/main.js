/* ======================================================
   ESPACIO CREATIVO ALCALÁ
   Proyecto: TF-CLIENTE-001
   Desarrollo: TecniFlow
   Versión: 1.0
   ====================================================== */

"use strict";

document.addEventListener("DOMContentLoaded", function () {

    /* ==================================================
       01. INICIALIZACIÓN DE ICONOS LUCIDE
       ================================================== */

    if (typeof lucide !== "undefined") {

        lucide.createIcons();

        console.info("Espacio Creativo Alcalá: iconos cargados correctamente.");

    } else {

        console.error("No se ha podido cargar la biblioteca Lucide.");

    }


    /* ==================================================
       02. ACTUALIZACIÓN AUTOMÁTICA DEL AÑO
       ================================================== */

    const elementoAnio = document.getElementById("anio");

    if (elementoAnio) {

        elementoAnio.textContent = new Date().getFullYear();

    }


    /* ==================================================
       03. CONFIRMACIÓN DE INICIALIZACIÓN
       ================================================== */

    console.info("Espacio Creativo Alcalá: aplicación inicializada.");
    console.info("Desarrollado por TecniFlow.");

});