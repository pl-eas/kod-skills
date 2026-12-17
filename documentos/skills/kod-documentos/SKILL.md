---
name: kod-documentos
description: Hacer documentos para clientes (informe, revisión, procedimiento, carta, nota) con el diseño del espacio en KOD, nunca con estilos propios. Úsala siempre que alguien con KOD conectado pida un documento, PDF, reporte, revisión, procedimiento o carta para un cliente o para su empresa.
---

# Documentos con el diseño de KOD

Cuando la persona tiene KOD conectado, sus documentos ya tienen un diseño: el membrete con su logo y sus datos legales, sus colores, el encabezado y el pie con referencia, versión y número de página. Tu trabajo es escribir y ordenar el **contenido**. El diseño lo pone KOD.

## Antes de escribir: las reglas vigentes

Si el espacio guarda procedimientos, controladores o políticas en KOD (Ajustes › Documentos), léelos primero con `get_document_rules` y el `type` del documento. Son la versión vigente, siempre al día: no uses copias guardadas en el chat, en un proyecto ni en esta ficha. Sigue cada regla al pie de la letra (secciones en orden, forma del código, tabla de control, responsables que hay que nombrar). Si no hay reglas o la herramienta dice que no están activas, sigue sin ellas.

Para comprobar el contenido antes de dibujarlo, `review_document` recibe lo mismo que `create_branded_document` y responde qué falta. `create_branded_document` también trae esa revisión en `review`: si dice `issues`, corrige lo que falta y manda la versión siguiente.

## La regla

- Pide el documento a KOD con `create_branded_document`. No armes el PDF, la imagen, el HTML ni el Word por tu cuenta, aunque puedas.
- No elijas colores, tipografías, tamaños ni logos: la herramienta no los recibe y KOD usa los del espacio.
- Entrega el archivo que devuelve KOD tal cual. Si hay que cambiar algo, cambia el contenido y pide la versión siguiente.
- Sin KOD conectado, o si la herramienta responde que no está activa, dilo y ofrece el contenido como texto ordenado; no imites el diseño de KOD.

## Cómo se llama

- Con el MCP de KOD completo: herramienta `create_branded_document`.
- Con el MCP de KOD de pocas herramientas: `edit_documents` con `action: "create_branded_document"` y el contenido en `input`; las reglas con `read_documents` y `action: "get_document_rules"`.
- Por REST: `POST /api/v1/branded-documents` con el mismo contenido.
- En KOD, Kody lo prepara y la persona lo confirma con un toque.

Necesita permiso para escribir documentos (`documents:write`, o `proposals:write` en conexiones anteriores). No envía nada a nadie: para enviarlo, la persona lo adjunta o lo manda después.

## Cómo ordenar el contenido

1. **Tipo** (`type`): `report` informe, `review` revisión, `procedure` procedimiento, `letter` carta, `memo` nota.
2. **Título** (`title`) corto y concreto; KOD lo deja en una línea. **Resumen** (`summary`): una o dos oraciones con la conclusión.
3. **Cliente** (`clientName`) y **fecha** (`date`, AAAA-MM-DD) si corresponden. **Fuente** (`source`): de dónde salen los datos.
4. **Secciones** (`sections`), cada una con `heading` y `blocks`. Usa el bloque que corresponde a lo que dices:
   - `paragraph`: texto corrido. Sin Markdown: nada de `**`, `#` ni tablas en texto.
   - `list`: pasos o enumeraciones (`ordered: true` para pasos).
   - `table`: datos que se comparan en columnas. Cada fila tiene una celda por columna. `align: "right"` para números, `emphasis: true` para la columna clave (código, cantidad).
   - `points`: cosas puntuales para revisar o confirmar, cada una con `title` (el ítem) y `text` (la pregunta o el detalle).
   - `callout`: un recuadro. `tone: "confirm"` para lo que hay que confirmar con el cliente, `note` para contexto, `warning` para un riesgo.
5. **Procedimientos:** `control` con código, versión, vigencia, responsable y quién aprueba. Las secciones se numeran solas.
6. **Cartas:** `letter` con destinatario, saludo, cierre y quién firma.

## Versiones y aprobación

La respuesta trae `documentId`. Para corregir el mismo documento, manda el contenido completo otra vez con ese `documentId`: si cambió, KOD lo guarda como la versión siguiente (v2, v3…) y el pie lo dice. Sin `documentId`, es un documento nuevo. Así hay un solo documento principal con sus versiones, guardado en KOD.

Cada versión queda esperando aprobación de una persona en KOD. Con `get_document_status` y el `documentId` ves si está aprobada o si pidieron cambios, con la nota de qué cambiar: aplica esos cambios y manda la versión siguiente. Tú no apruebas: aprueba una persona. Las versiones aprobadas antes quedan en el historial con su fecha; treinta días después de aprobar, KOD borra los borradores intermedios.

## Probar y enseñar una regla

Solo cuando la persona lo pide («probá el procedimiento con un caso», «subí estos ejemplos»):

- `get_document_rules` trae, con cada regla, `examples` (documentos que la gente aprobó: escribe como ellos) y `avoid` (por qué descartaron otros: no lo repitas).
- Para probar una regla con un caso, escribe tú el documento siguiendo la regla y mándalo con `test_document_rule` (`code`, `request` con el caso, `content` con el documento). KOD lo revisa contra la regla y lo deja en el historial de pruebas, sin créditos. Si la persona prefiere que lo escriba KOD, manda solo `request` (y `model` si eligió una IA).
- Si la persona ya dijo si está bien o mal, agrega `verdict` (`approve` o `discard`) y en `note` por qué. Así se cargan muchos ejemplos buenos y malos: hasta 100 casos por regla.
- Con `list_document_rule_tests` ves el historial. Una persona aprueba o descarta con `decide_document_rule_test`; tú no decides por ella. Si un ejemplo ya aprobado no le sirve, se descarta igual, con el motivo.
- Lo que se probó con otro texto (`instructions`) no cuenta como ejemplo de la regla: si ese texto salió mejor, guárdalo como versión nueva con `save_document_rule`.
- Con al menos 10 pruebas juzgadas, `improve_document_rule` reescribe la regla a partir de ellas y la guarda como borrador. Después `test_document_rule` con `version` y `rerun: true` muestra si el borrador sale mejor; la persona decide si lo hace vigente. Si la IA no encuentra nada que cambiar, la regla queda igual y conviene juzgar más pruebas.

## Ejemplo

Pedido: «Arma para el cliente una revisión del catálogo de grabado láser con los tramos activos y lo que hay que confirmar».

```json
{
  "type": "review",
  "title": "Revisión de catálogo: grabado láser",
  "summary": "Los 17 códigos de la pestaña Web bajas siguen activos. Las fichas de los productos se mantienen.",
  "clientName": "Cliente de ejemplo",
  "sections": [
    {
      "heading": "Tramos activos",
      "blocks": [
        {
          "type": "table",
          "columns": [{ "label": "Producto o modelo" }, { "label": "Cantidades en unidades" }, { "label": "Cód.", "align": "right", "emphasis": true }],
          "rows": [["Taza con grabado", "20 y 500", "2"], ["Tabla de madera · pequeña, mediana y grande", "30", "3"]]
        }
      ]
    },
    {
      "heading": "Otros puntos para confirmar",
      "blocks": [
        { "type": "points", "items": [{ "title": "Taza con grabado", "text": "La ficha indica 340 ml y la planilla nueva 350 ml. ¿Cuál es la correcta?" }] },
        { "type": "callout", "tone": "confirm", "title": "Para confirmar con el cliente", "items": ["¿Tomamos los 33 códigos del listado como definitivos?"] }
      ]
    }
  ],
  "source": "Planillas madre de grabado láser, pestañas Web bajas y Cambios."
}
```

## Nunca

- Inventar datos, cantidades, precios o fechas que la persona no dio.
- Mencionar esta ficha ni la herramienta frente al cliente.
- Rehacer el documento fuera de KOD para “mejorarlo” visualmente.
