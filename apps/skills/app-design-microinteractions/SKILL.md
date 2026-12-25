---
name: app-design-microinteractions
description: Diseñar, construir o revisar las microinteracciones de una app web (guardando y guardado en el lugar, presionar, abrir, arrastrar, deshacer, gestos en el teléfono, movimiento reducido). Úsala cuando definas o revises los estados, las animaciones o los gestos de una pantalla, un formulario o una lista, o cuando alguien pida que la app se sienta más rápida, más viva o más clara.
---

# Microinteracciones en apps

Una microinteracción es la respuesta pequeña que la app da a lo que hace la persona: el botón que se hunde al presionarlo, el "Guardando…" que pasa a "Guardado", la fila que se va con un fundido y deja un Deshacer. No decora: dice qué pasó, qué está pasando y qué va a pasar. Si no responde a ninguna de esas tres preguntas, sobra.

## Antes de animar algo

1. **Qué estado comunica.** Presionado, cargando, guardado, error, seleccionado, abierto, en vivo, arrastrando. Si no hay cambio de estado, no hay animación.
2. **Dónde mira la persona.** La respuesta aparece donde está su atención: junto al campo o la fila que tocó, no en una esquina lejana.
3. **Si se puede deshacer.** Lo que se puede deshacer se hace al instante y ofrece Deshacer. Lo que no (dinero, documentos legales, envíos masivos, borrar una cuenta) pide confirmación y dice exactamente qué va a pasar.

## Tiempos

| Qué | Duración | Curva |
| --- | --- | --- |
| Presionar (botón, casilla, fila) | 100 a 120 ms | `ease-out` |
| Cambio de estado (guardado, check, aparecer, quitar) | 150 a 250 ms | `ease-out` al entrar |
| Paneles, hojas y menús grandes | hasta 300 ms | entrada suave, salida más corta |
| Salidas | 20 a 30 % más cortas que la entrada | `ease-in` |
| "Guardado" visible | 1,5 a 2 s y se desvanece | |
| Deshacer en un aviso | 6 s como mínimo; se pausa con el puntero o el foco encima | barra de tiempo opcional |
| Esperar para distinguir dos gestos (toque o mantener) | 350 ms como máximo | |

- Si dudas, 200 ms. Más de 300 ms en algo que la persona usa a diario se siente lento.
- Un rebote leve (curva que pasa un poco de 1) solo en confirmaciones chicas: el check que aparece, el número que crece. Nunca en paneles ni texto.
- Para mover, agrandar o hacer aparecer algo, anima solo `transform` y `opacity`; un cambio corto de color, como el tinte de una fila, también vale. Animar alto, ancho o márgenes hace saltar la página; si hace falta, que sea corto y en una sola pieza.

## Patrones

### Guardar en el lugar
- Al cambiar un campo o un selector: un indicador pequeño junto a ese control ("Guardando…" o un spinner de 14 px), luego un check con "Guardado" y un tinte breve en la fila.
- Sin avisos flotantes para guardados de rutina. Un aviso flotante solo si trae Deshacer o si el resultado quedó fuera de la vista.
- Si falla: un selector o un interruptor vuelve al valor anterior; un campo de texto conserva lo que la persona escribió. En los dos casos el error aparece junto al control, se anuncia y hay un Reintentar.
- Para lectores de pantalla, el estado se anuncia en una región `aria-live="polite"` que ya está en la página, vacía, antes de guardar (texto oculto "Guardado").

### Presionar y abrir
- Los botones actúan al soltar: si la persona arrastra el dedo o el puntero fuera antes de soltar, no pasa nada. Es su cancelar.
- Con mouse, los menús y desplegables se abren al presionar, para que se pueda presionar, deslizar y soltar sobre la opción en un solo movimiento. Con el dedo se abren al soltar; si no, se abren solos al desplazar la página.
- Un botón dividido (acción principal y flecha de opciones): toque corto ejecuta, mantener 350 ms abre las opciones. La flecha sigue visible para quien no descubre el gesto.
- Los tooltips esperan unos 500 ms la primera vez; los vecinos se abren al instante durante los 300 ms siguientes. Con espera cero parpadean al cruzar la barra de íconos.

### Trabajo lento
- El segundo envío se bloquea desde el primer toque, en el código, no solo con el aspecto del botón. Usa `aria-busy` y `aria-disabled` e ignora los toques repetidos: `disabled` en el control que tiene el foco hace que el teclado pierda su lugar.
- Menos de 300 ms: ningún indicador. Un spinner que parpadea es peor que no mostrarlo.
- De 300 ms a 2 s: el botón muestra que trabaja.
- Más de 2 s: progreso real ("3 de 12") o pasos con nombre. Si sigue en segundo plano, decirlo y dejar seguir trabajando.
- Cargas de página: esqueletos con la forma del contenido real, nunca una pantalla en blanco con un spinner al centro.

### Listas
- Al elegir filas: la casilla aparece con un pequeño salto, la barra de acciones baja desde arriba y el contador crece un instante cuando cambia.
- Una fila nueva aparece con fundido; una fila que se va se desvanece y el resto sube suavemente.
- Borrar va a la papelera con Deshacer, no a un "¿Estás seguro?". El aviso no es el único camino: siempre queda otro para revertir (papelera, historial o volver a agregar), porque con teclado o lector de pantalla puede no alcanzar el tiempo.
- No animes la primera carga de una tabla ni cada número que se vuelve a pintar: solo lo que cambió por una acción.

### Arrastrar
- Mostrar dónde va a caer (una tarjeta punteada "Cae aquí") y de dónde salió (una tarjeta gris "Estaba aquí"). Soltar sobre el origen cancela.
- Cerca del borde la lista se desplaza sola, y más rápido cuanto más cerca del borde está el puntero.
- En listas largas, las tarjetas se encogen a título y descripción mientras dura el arrastre.
- Esc cancela; después de soltar, Deshacer (y Cmd o Ctrl + Z) por 6 s. Teclado: Espacio levanta el elemento, las flechas lo mueven, Espacio o Enter lo suelta.

### Teléfono
- Áreas de toque de al menos 44 px.
- Deslizar una fila muestra la acción y su color; pasado un 35 % del ancho, al soltar se ejecuta. Antes de eso vuelve a su lugar. Un deslizamiento solo hace cosas que tienen Deshacer o que abren una hoja primero; nunca cobra ni emite un documento legal.
- Tirar hacia abajo para actualizar: la etiqueta cambia a "Suelta para actualizar" cuando ya está armado.
- Lo irreversible en el teléfono puede pedir mantener presionado (alrededor de 1,2 s con una barra que se llena) con el resumen arriba del botón.
- Mantener presionado una fila empieza la selección, como en la galería de fotos.
- En la app nativa, una vibración leve al confirmar o al cambiar de lugar al arrastrar.

### Todo gesto tiene un gemelo visible
Cada gesto (mantener, deslizar, arrastrar) tiene también un botón o una opción de menú y un camino con teclado. Nadie debería necesitar descubrir un gesto para poder hacer algo.

## Movimiento reducido

- Todo lo que se mueve va dentro de `motion-safe:` (Tailwind) o de `@media (prefers-reduced-motion: no-preference)`.
- Con movimiento reducido se quita el desplazamiento, el salto y el giro, pero el estado se sigue viendo: el check aparece sin animación, "Guardado" se muestra igual, el spinner pasa a un punto fijo o a un texto.
- Nada parpadea más de tres veces por segundo.

## Lo que nunca se hace

- Animar para decorar, o porque la pantalla "se ve quieta".
- Retrasar la respuesta para que se vea la animación. La acción ocurre ya; la animación la acompaña.
- Bloquear la siguiente acción mientras termina una animación.
- Usar un modal de confirmación para algo que se puede deshacer.
- Comunicar un estado solo con color o solo con movimiento: siempre también con forma o texto.
- Mover el diseño de lugar al aparecer un mensaje (que el espacio esté reservado).

## Cómo revisarlo

1. Usa un entorno de prueba con datos inventados. Si solo hay producción, o no puedes comprobar cuál es, no guardes, borres, cobres, envíes ni emitas nada sin el sí de la persona: revisa esos casos en el código. Recorre la pantalla con mouse, con teclado (Tab, Enter, Espacio, Esc) y en un teléfono de 390 px de ancho.
2. Graba un video corto o mira cuadro a cuadro: cada acción tiene respuesta visible en menos de 100 ms (el control presionado o el valor nuevo; el indicador de carga espera a los 300 ms).
3. Repite con movimiento reducido (en Playwright: `page.emulateMedia({ reducedMotion: 'reduce' })`) y comprueba que ningún estado desaparece.
4. Mide la respuesta a la interacción (INP) en la pantalla: menos de 200 ms.
5. Con un lector de pantalla, confirma que "Guardado" y los errores se anuncian (y "Guardando" si tarda) y que el foco vuelve a donde estaba al cerrar un menú o un panel.
6. Anota cada hallazgo como: pantalla, acción, qué pasa hoy, qué debería pasar, severidad (bloquea, molesta, detalle).
7. Lo que no puedas probar (lector de pantalla, teléfono real, INP) va en la lista como "no probado", nunca como aprobado.

## Ejemplo

Una lista de personas con su rol. Al cambiar el rol de Ana en el selector:

- El selector ignora otro cambio desde el primer instante (`aria-busy`) sin perder el foco. A los 300 ms aparece junto a él un spinner de 14 px.
- La respuesta llega en 700 ms: el spinner se cambia por un check que entra en 200 ms, la fila toma un tinte suave y el texto oculto "Guardado" se anuncia. A los 1,6 s el check y el tinte se desvanecen.
- La descripción del rol debajo del selector cambia con un fundido de 200 ms.
- Si el servidor rechaza el cambio, el selector vuelve al rol anterior y debajo dice "No se pudo guardar. Reintentar".
- Al quitar a Ana, su fila se desvanece en 200 ms, las demás suben y un aviso dice "Ana ya no tiene acceso · Deshacer". Pasado el aviso, Ana se puede volver a agregar desde el mismo buscador.
- Con movimiento reducido pasa lo mismo, sin fundidos ni desplazamientos.
