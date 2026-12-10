# Contexto de marketing de Grupero

Fuente de verdad para escribir copy de la web. Lo que diga la app manda: si algo aquí choca con `grupero_app` (sobre todo `.agents/product.md`, `docs/features.md` y `CHANGELOG.md`), corre el skill `sync-from-app` y corrige este archivo.

**Versión del documento:** v1
**Última revisión:** 2026-12-09

## Producto

**En una línea:** La radiografía de tu grupo de WhatsApp para el admin: quién aparece, quién desapareció, qué eventos vienen. Sin bots y sin subir tus chats.
**Frase de entidad (úsala igual en todas partes):** "Grupero es una app para Android que analiza la exportación de un grupo de WhatsApp en el teléfono y le muestra al admin quién participa, quién se fue apagando y qué eventos vienen."
**Cómo funciona:** WhatsApp → Exportar chat → Sin archivos → compartir con Grupero (o abrir el .txt/.zip). El análisis corre en el teléfono.
**Estado:** v0.1.0, beta cerrada, solo Android. Sin precios ni monetización.
**Conversión:** tocar "Quiero ser tester" (`BETA_SIGNUP_URL` en `src/config.ts`). Alternativa: escribir por correo (`CONTACT_EMAIL`).

## Público

- **Principal:** admins de grupos deportivos y recreativos en LATAM (pichangas, vóley, ligas amateur), de 30 a 250 miembros.
- **Secundario:** admins de grupos de colegio, barrio, comunidad y trabajo.
- **Anti-persona:** quien quiere leer chats ajenos o espiar a una persona. Grupero es para gestionar un grupo que administras.

## Dolores (con las palabras del admin)

- "El admin-loro": repetir la dirección, la hora y las reglas porque nadie lee.
- Perseguir confirmaciones y buscar reemplazos a última hora.
- No saber quién se fue apagando hasta que ya se salió.
- Cita real (entrevista, se puede usar anónima): "Lo que más tiempo me quita son los recordatorios de lo que se supone ya está claro para todos, y la gestión de última hora."

## Lo que se puede afirmar (y de dónde sale)

| Afirmación | Fuente que la respalda |
|---|---|
| Ranking, iniciadores, menciones, tiempo de respuesta | `local_analysis_service.dart` |
| Semáforo verde/amarillo/rojo, alertas de silencio, lista de purga | `features_screen.dart`, `purge_list_card.dart` |
| Puntaje de salud 0-100, sentimiento, tendencia | `group_health_panel.dart` |
| Heatmap hora × día, actividad por fecha, días más activos | CHANGELOG 0.1.0 |
| Eventos, recordatorios, preguntas frecuentes | CHANGELOG 0.1.0 |
| Deportes: fútbol, vóley, básquet, tenis; cupos, tiempo y tasa de llenado, asistencia | CHANGELOG 0.1.0 |
| Historial y comparación, notas, búsqueda, miembro en varios grupos | `docs/features.md` |
| Exportar PDF/CSV, modo claro/oscuro | CHANGELOG 0.1.0 |
| **"La beta no tiene permiso de internet"** | `android/app/src/main/AndroidManifest.xml` sin `INTERNET`. **Frágil:** deja de ser cierto cuando llegue la IA (ver abajo). |

Si una feature no está en esta tabla, no se menciona.

## Lo que NO se puede afirmar

- **IA de cualquier tipo.** La app tiene un modo OpenAI viejo que se va a reemplazar (`grupero_app/docs/internals/ia.md`). La IA se anuncia solo cuando la versión nueva exista, y entonces la privacidad cambia a: "tus mensajes nunca salen de tu teléfono; si activas el asistente, se envían estadísticas con los nombres cambiados".
- **"100% offline" como eslogan.** La frase correcta es "tus mensajes nunca salen de tu teléfono".
- Métricas de uso, ratings, descargas, testimonios, logos de clientes. **No hay ninguno publicado todavía.**
- Precios, planes, "Pro", "gratis para siempre".
- iPhone disponible. Soporte probado de exportaciones de iPhone (el parser no tiene cobertura real).
- Nombres de competidores.
- Que funciona "con cualquier grupo" o en tiempos concretos ("en 30 segundos").

## Objeciones

| Objeción | Respuesta |
|---|---|
| ¿Me banean de WhatsApp? | No hay razón: no se conecta a WhatsApp ni usa tu cuenta. Lee la exportación oficial. |
| ¿Los miembros se enteran? | No. Exportar no avisa a nadie y Grupero no manda mensajes. |
| ¿Suben mis mensajes? | No. Corre en el teléfono y la beta no tiene permiso de internet. |
| ¿Cuánto cuesta? | Gratis durante la beta. |
| ¿iPhone? | Todavía no. Solo Android. |

## Voz

- Español neutro latinoamericano, cercano, como un amigo que también administra grupos. Tuteo.
- Frases cortas, verbos concretos, ejemplos con nombres ficticios comunes (Ana, Juan, Diego, Rosa).
- **Las features se muestran como veredictos**, no como listas: "Juan no escribe hace 21 días" en vez de "Alertas de inactividad".
- Títulos de sección como oraciones con punto final. Botones y etiquetas sin punto.
- Palabras que sí: admin, grupo, pichanga, lista, cupos, quién, se fue apagando, radiografía (como eyebrow, no como titular).
- Palabras que no: potencia, revoluciona, inteligente, desbloquea, impulsa, solución, experiencia, "todo en uno", "sin esfuerzo".
- Sin signos de exclamación, sin guiones largos, sin emojis en el copy (sí en los mockups).

## Mockups y capturas

- Las capturas de `grupero_app/docs/product/assets/app/` **no se publican**: muestran el tema viejo, el resumen con IA y números de teléfono reales.
- Los mockups son HTML/CSS con datos ficticios y llevan la nota "Ilustración con datos ficticios".

## Changelog del documento

- v1 (2026-12-09): primera versión, armada desde la app, las personas y el rediseño de la landing para la beta cerrada.
