# Contexto de marketing de Amiva

Fuente de verdad para escribir copy de la web. Lo que diga la app manda: si algo aquí choca con `grupero_app` (sobre todo `.agents/product.md`, `docs/features.md` y `CHANGELOG.md`), corre el skill `sync-from-app` y corrige este archivo.

**Versión del documento:** v2
**Última revisión:** 2026-12-10 (cambio de nombre: Grupero → Amiva; nuevo posicionamiento)

## Producto

**Visión (definición del fundador):** "Amiva es una herramienta para entender y cuidar comunidades a través de sus conversaciones."
**Portada (lo que hace hoy):** "Entiende y cuida a tu comunidad." Para quienes administran grupos de WhatsApp. Visión para el nombre y el "en pocas palabras"; lo concreto ("grupos de WhatsApp") en la portada, por claridad y búsqueda.
**Público:** admins de cualquier comunidad (deportes, colegio, vecinos, voluntariado, trabajo, varios grupos). Deportes es el primer caso de uso, no la identidad. No apuntar a familias ni amigos curiosos.
**Palabras prohibidas extra:** "inteligencia" (suena a IA), "anticipa"/"predice"/"te avisa" (la app no vigila ni predice: ve lo que pasó hasta la última exportación), "purga", "radiografía" (copy viejo), "100 %".
**Nombre:** Amiva se escribe así en el texto (no AMIVA). Riesgo conocido: en español B y V suenan igual, al dictarlo pueden escribir "Amiba". Validar marca y dominio antes del lanzamiento.
**Frase de entidad (úsala igual en todas partes):** "Amiva es una herramienta para entender y cuidar comunidades a través de sus conversaciones. Hoy es una app para Android que analiza en el teléfono la exportación de un grupo de WhatsApp y le muestra al admin quién participa, quién se está apagando y qué se organizó."
**Cómo funciona:** WhatsApp → Exportar chat → Sin archivos → compartir con Amiva (o abrir el .txt/.zip). El análisis corre en el teléfono.
**Estado:** v0.1.0, disponible en App Store y Google Play (decisión 2026-12-10: la web la presenta como producto listo para usar, no como beta). Gratis, sin monetización.
**Conversión:** descargar la app desde los botones de tienda (`APP_STORE_URL`, `PLAY_STORE_URL` en `src/config.ts`). Alternativa: escribir por correo (`CONTACT_EMAIL`).

## Público

- **Principal:** admins de grupos deportivos y recreativos en LATAM (pichangas, vóley, ligas amateur), de 30 a 250 miembros.
- **Secundario:** admins de grupos de colegio, barrio, comunidad y trabajo.
- **Anti-persona:** quien quiere leer chats ajenos o espiar a una persona. Amiva es para gestionar un grupo que administras.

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
| **"En Android la app no tiene permiso de internet"** | `android/app/src/main/AndroidManifest.xml` sin `INTERNET`. **Frágil:** deja de ser cierto cuando llegue la IA (ver abajo). |

Si una feature no está en esta tabla, no se menciona.

## Lo que NO se puede afirmar

- **IA de cualquier tipo.** La app tiene un modo OpenAI viejo que se va a reemplazar (`grupero_app/docs/internals/ia.md`). La IA se anuncia solo cuando la versión nueva exista, y entonces la privacidad cambia a: "tus mensajes nunca salen de tu teléfono; si activas el asistente, se envían estadísticas con los nombres cambiados".
- **"100% offline" como eslogan.** La frase correcta es "tus mensajes nunca salen de tu teléfono".
- Métricas de uso, ratings, descargas, testimonios, logos de clientes. **No hay ninguno publicado todavía.**
- Precios, planes, "Pro", "gratis para siempre".
- Decisión 2026-12-10: Amiva se lanza en Android y iPhone a la vez. Se puede decir "para Android y iPhone". NO decir que las exportaciones de iPhone están probadas (el parser no tiene cobertura real) ni usar el permiso de internet como prueba en iPhone: ahí la prueba es el modo avión. La web no debe publicarse antes de que exista el build de iOS.
- Nombres de competidores.
- Que funciona "con cualquier grupo" o en tiempos concretos ("en 30 segundos").

## Objeciones

| Objeción | Respuesta |
|---|---|
| ¿Me banean de WhatsApp? | No hay razón: no se conecta a WhatsApp ni usa tu cuenta. Lee la exportación oficial. |
| ¿Los miembros se enteran? | No. Exportar no avisa a nadie y Amiva no manda mensajes. |
| ¿Suben mis mensajes? | No. Corre en el teléfono y no hay servidores. Prueba: modo avión (y en Android, sin permiso de internet). |
| ¿Cuánto cuesta? | Gratis. |
| ¿iPhone? | Sí, está en App Store y Google Play. Las exportaciones de iPhone tienen otro formato: si no carga, que escriban. |

## Voz

- Español neutro latinoamericano, cercano, como un amigo que también administra grupos. Tuteo.
- Frases cortas, verbos concretos, ejemplos con nombres ficticios comunes (Ana, Juan, Diego, Rosa).
- **Las features se muestran como veredictos**, no como listas: "Juan no escribe hace 21 días" en vez de "Alertas de inactividad".
- Títulos de sección como oraciones con punto final. Botones y etiquetas sin punto.
- Palabras que sí: admin, grupo, pichanga, lista, cupos, quién, se fue apagando, radiografía (solo en texto corrido, no como titular).
- Palabras que no: potencia, revoluciona, inteligente, desbloquea, impulsa, solución, experiencia, "todo en uno", "sin esfuerzo".
- Sin signos de exclamación, sin guiones largos, sin emojis en el copy (sí en los mockups).

## Mockups y capturas

- Las capturas de `grupero_app/docs/product/assets/app/` **no se publican**: muestran el tema viejo, el resumen con IA y números de teléfono reales.
- Los mockups son HTML/CSS con datos ficticios y llevan la nota "Ilustración con datos ficticios".

## Changelog del documento

- v1 (2026-12-09): primera versión, armada desde la app, las personas y el rediseño de la landing para la beta cerrada.
