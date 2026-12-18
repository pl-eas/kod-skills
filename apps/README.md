# Apps y desarrollo

Para quienes construyen apps web, con o sin KOD: que se sientan rápidas y claras, y que no tengan agujeros de seguridad conocidos.

## Fichas

`app-design-microinteractions`: las respuestas pequeñas de la app (guardando y guardado en el lugar, presionar, abrir, arrastrar, deshacer, gestos en el teléfono, movimiento reducido), con tiempos concretos y cómo revisarlas.

`app-audit-cybersecurity`: una lista fija de pruebas de seguridad para correr antes de cada entrega (ID en la URL, registro como admin, claves expuestas, precios editados, webhooks de pago falsos, cupones en paralelo, fuerza bruta, inyección al chatbot, archivos maliciosos, inyección SQL, respaldos y registros). Solo contra apps propias y con autorización.

Estas fichas son para el equipo que construye, no para atender clientes, así que no entran en `guides.json`.

## Prompts para copiar

**Revisar una pantalla:**

> Revisa las microinteracciones de [pantalla o componente] con la ficha app-design-microinteractions. Dame una tabla con lo que pasa hoy, lo que debería pasar y la severidad, y después arregla lo que sea seguro arreglar.

**Auditar antes de entregar:**

> Corre la auditoría app-audit-cybersecurity sobre [app] en el entorno de prueba [URL], con las cuentas de prueba de los espacios A y B. Tengo autorización del dueño. No toques producción. Entrégame el informe con severidad y arreglo propuesto por hallazgo.
