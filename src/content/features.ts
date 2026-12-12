// Catálogo completo de lo que calcula la app. Fuente: .agents/product-marketing.md (tabla de afirmaciones).
export const featureGroups = [
    { id: 'participacion', icon: 'users', title: 'Participación', lead: 'Quién sostiene la conversación y quién no.', items: [
        ['Ranking de participación', 'Mensajes, palabras y porcentaje del total por persona.'],
        ['Clasificación de actividad', 'Activo, activo en eventos, esporádico, observador silencioso o inactivo.'],
        ['Quién inicia conversaciones', 'Quién escribe primero después de un silencio.'],
        ['Menciones', 'Quién menciona a quién y con qué frecuencia.'],
        ['Tiempo de respuesta', 'Cuánto tarda cada persona en contestar, en promedio.'],
        ['Mensajes eliminados y editados', 'Conteo por persona.'],
    ] },
    { id: 'salud', icon: 'pulse', title: 'Salud del grupo', lead: 'Si el grupo está vivo y a quién estás perdiendo.', items: [
        ['Puntaje de salud', 'Un número de 0 a 100 basado en participación y actividad.'],
        ['Semáforo', 'Verde activos, amarillo en riesgo, rojo inactivos.'],
        ['Alertas de silencio', 'Personas que participaban y dejaron de escribir.'],
        ['Quienes dejaron de escribir', 'Personas que participaban y ya no escriben, para que decidas qué hacer. AMIVA ve quién escribe, no quién lee.'],
        ['Tendencia', 'Si la actividad del grupo sube o baja.'],
        ['Sentimiento', 'Tono general: positivo, negativo o neutral.'],
    ] },
    { id: 'tiempo', icon: 'clock', title: 'Actividad en el tiempo', lead: 'Cuándo se mueve el grupo.', items: [
        ['Mapa de calor hora × día', 'Los momentos de la semana con más mensajes.'],
        ['Mensajes por fecha', 'La historia del grupo en un gráfico.'],
        ['Día y hora pico', 'Cuándo conviene mandar lo importante.'],
        ['Racha más larga', 'Días seguidos con actividad.'],
    ] },
    { id: 'eventos', icon: 'calendar', title: 'Eventos y organización', lead: 'Lo que se organiza en el chat.', items: [
        ['Detección de eventos', 'Convocatorias con fecha u hora y sus respuestas.'],
        ['Confirmaciones', 'Quién dijo que va y quién dijo que no.'],
        ['Patrones de recordatorios', 'A quién hay que mencionar seguido para que responda.'],
        ['Preguntas frecuentes', 'Lo que el grupo pregunta una y otra vez.'],
    ] },
    { id: 'deportes', icon: 'ball', title: 'Grupos deportivos', lead: 'Fútbol, vóley, básquet y tenis.', items: [
        ['Detección automática', 'Reconoce si el grupo organiza partidos.'],
        ['Listas y cupos', 'Lee las listas numeradas que se arman en el chat.'],
        ['Tiempo de llenado', 'Cuánto tarda en completarse cada convocatoria.'],
        ['Tasa de llenado', 'Qué porcentaje de los partidos llega al cupo.'],
        ['Asistencia por persona', 'En cuántas listas aparece cada uno.'],
    ] },
    { id: 'contenido', icon: 'smile', title: 'Contenido', lead: 'De qué y cómo se habla.', items: [
        ['Emojis más usados', 'En el grupo y por persona.'],
        ['Palabras frecuentes y nube de palabras', 'Sin contar palabras comunes.'],
        ['Enlaces compartidos', 'Por tipo: YouTube, Instagram, TikTok, Spotify y otros.'],
        ['Archivos compartidos', 'Cuántas fotos, audios y documentos se mandaron.'],
    ] },
    { id: 'tu-archivo', icon: 'history', title: 'Tu archivo de grupos', lead: 'Para seguir a tus grupos en el tiempo.', items: [
        ['Historial y comparación', 'Reimporta un grupo y compara con el análisis anterior.'],
        ['Notas por miembro', 'Recordatorios sobre una persona, guardados en tu teléfono.'],
        ['Búsqueda', 'Encuentra mensajes por texto.'],
        ['Miembro en varios grupos', 'Cómo participa la misma persona en cada grupo.'],
        ['Exportar PDF y CSV', 'Para la directiva o para una hoja de cálculo.'],
        ['Modo claro y oscuro', 'Como prefieras.'],
    ] },
    { id: 'ia', icon: 'message', title: 'AMIVA AI', lead: 'Preguntas sobre tus comunidades, con la evidencia a la vista. Opcional, usa la nube.', items: [
        ['Preguntas en lenguaje natural', 'Sobre participación, compromiso, actividades o salud.'],
        ['Evidencia separada de la interpretación', 'Cada respuesta distingue lo medido, la lectura de la IA y las sugerencias.'],
        ['Resúmenes y comparaciones', 'De un grupo o entre varios grupos.'],
        ['Transparencia', 'Pide permiso, necesita internet y envía estadísticas con los nombres cambiados por alias. Tus mensajes no se envían.'],
    ] },
] as const;
