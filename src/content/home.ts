// Copy de la home. Reglas de voz y de qué se puede afirmar: .agents/product-marketing.md
// Los nombres de los ejemplos son ficticios.

export const hero = {
    titleLead: 'Entiende y cuida',
    titleMark: 'a tu comunidad.',
    lead: 'Para quienes administran grupos de WhatsApp. Exporta el chat y en segundos ves quién participa, quién se está apagando y qué se está organizando. Juan no escribe hace 21 días: ahora lo sabes antes de que se salga. Todo en tu celular.',
    trust: ['Gratis', 'Sin cuenta', 'Tus mensajes nunca salen de tu teléfono'],
};

export const problem = {
    title: 'Lo que un admin hace a mano cada semana.',
    lead: 'El chat te muestra mensajes. No te dice quién dejó de aparecer, quién siempre confirma ni qué se preguntó cinco veces esta semana.',
    pains: [
        { title: 'Repites lo mismo una y otra vez', body: 'La dirección, la hora, las reglas. Lo mandas, se pierde entre stickers y te lo vuelven a preguntar.' },
        { title: 'Persigues confirmaciones', body: 'Nadie dice si va. Terminas escribiendo uno por uno y mandando el tercer recordatorio a última hora.' },
        { title: 'Te enteras tarde de quién se fue', body: 'Alguien que siempre estaba lleva semanas sin escribir. Cuando lo notas, ya se salió del grupo.' },
    ],
    quote: {
        text: 'Lo que más tiempo me quita son los recordatorios de lo que se supone ya está claro para todos, y la gestión de última hora.',
        who: 'Admin de un grupo de fútbol de unas 200 personas, en una entrevista para diseñar Amiva',
    },
} as const;

export const questions = {
    title: 'Las cuatro preguntas que todo admin se hace.',
    lead: 'Cada pantalla responde una pregunta con un dato concreto: un nombre, un número o una fecha.',
    items: [
        {
            id: 'participa',
            q: '¿Quién participa de verdad?',
            verdict: 'Ana inicia 4 de cada 10 conversaciones.',
            body: 'Ranking por mensajes y palabras, quién arranca las conversaciones, a quién mencionan y cuánto tarda cada uno en responder.',
            points: ['Ranking de participación', 'Quién inicia conversaciones', 'Menciones y tiempo de respuesta'],
        },
        {
            id: 'apagando',
            q: '¿Quién se fue apagando?',
            verdict: 'Juan no escribe hace 21 días.',
            body: 'Un semáforo verde, amarillo y rojo con la actividad de cada persona que escribe, alertas de silencio y la lista de quienes dejaron de escribir. Tú decides qué hacer: Amiva ve quién escribe, no quién lee.',
            points: ['Semáforo de participación', 'Alertas de silencio', 'Lista de quienes dejaron de escribir'],
        },
        {
            id: 'viene',
            q: '¿Qué se viene?',
            verdict: 'Preguntaron 5 veces a qué hora es la reunión.',
            body: 'Detecta los eventos que se organizaron en el chat, los recordatorios que se repiten y las preguntas que siempre vuelven.',
            points: ['Detección de eventos', 'Patrones de recordatorios', 'Preguntas frecuentes del grupo'],
        },
        {
            id: 'sano',
            q: '¿Mi grupo está sano?',
            verdict: 'Salud 78 de 100. El grupo se mueve los martes a las 9 p. m.',
            body: 'Un puntaje de 0 a 100, el mapa de calor por hora y día, los días más activos, el tono general de las conversaciones y si la actividad sube o baja.',
            points: ['Puntaje de salud 0-100', 'Mapa de calor hora × día', 'Sentimiento y tendencia'],
        },
    ],
} as const;

export const audiences = {
    title: 'Grupos donde Amiva ya sirve.',
    lead: 'Un ejemplo de lo que te mostraría en cada uno, con datos ficticios.',
    items: [
        { title: 'Deportes y clubes', who: 'Equipos, ligas, pichangas y entrenamientos.', example: 'La lista del sábado se llenó en 2 h 14 min.' },
        { title: 'Colegio y academias', who: 'Padres, promociones, cursos y talleres.', example: 'Preguntaron 7 veces a qué hora es la actuación.' },
        { title: 'Vecinos y condominios', who: 'Juntas, edificios y asociaciones del barrio.', example: 'Preguntaron 6 veces cuándo se paga el mantenimiento.' },
        { title: 'Voluntariado y ONG', who: 'Coordinadores y redes de voluntarios.', example: 'Lucía era de las más activas y no escribe hace 34 días.' },
        { title: 'Trabajo y asociaciones', who: 'Equipos, gremios, comités y colegios profesionales.', example: 'El grupo se mueve los martes a las 9 a. m.' },
        { title: 'Comunidades de varios grupos', who: 'Quienes cuidan una red de grupos a la vez.', example: 'Diego está en 3 de tus grupos y solo escribe en uno.' },
    ],
} as const;

export const multiGroup = {
    title: '¿Manejas más de un grupo?',
    lead: 'Analiza cada uno y Amiva cruza los resultados: quién está en todos, quién se pasó de uno a otro y dónde participa de verdad cada persona.',
    points: [
        { title: 'Las mismas personas, en todos tus grupos', body: 'Ves a cada persona con lo que escribe en cada grupo donde aparece.' },
        { title: 'Quién se mudó de grupo', body: 'Detecta a quien dejó de escribir en un grupo y empezó a escribir en otro.' },
        { title: 'Un grupo a la vez', body: 'WhatsApp exporta cada grupo por separado. Amiva los junta por el nombre con que tienes guardada a cada persona.' },
    ],
};

export const sports = {
    title: 'Tu pichanga, en números.',
    lead: 'Si tu grupo organiza partidos, Amiva lo detecta solo (fútbol, vóley, básquet, tenis) y lee las listas que se arman en el chat.',
    stats: [
        { value: '2 h 14 min', label: 'tardó en llenarse la lista del sábado' },
        { value: '86 %', label: 'de los partidos completaron cupos' },
        { value: '12 de 14', label: 'confirmados en la última lista' },
    ],
    points: [
        { title: 'Cupos y listas', body: 'Lee las listas numeradas que se arman en el chat y sigue cómo se llenan.' },
        { title: 'Tiempo y tasa de llenado', body: 'Cuánto tarda en completarse cada convocatoria y cuántas llegan al cupo.' },
        { title: 'Asistencia por persona', body: 'Quién confirma siempre y quién casi nunca aparece en las listas.' },
    ],
};

export const privacy = {
    title: 'Tus mensajes nunca salen de tu teléfono.',
    lead: 'Lo puedes comprobar tú: pon el teléfono en modo avión y analiza un chat.',
    proof: {
        title: 'Funciona igual en modo avión.',
        body: 'Amiva no necesita internet para analizar nada: el chat se procesa en tu teléfono. Actívalo en modo avión y todo funciona igual. En Android, la app ni siquiera pide el permiso de internet: lo puedes ver en Ajustes → Apps → Amiva → Permisos.',
    },
    points: [
        { title: 'El análisis corre en tu celular', body: 'El chat se procesa en el teléfono. No hay servidores de Amiva que lo reciban.' },
        { title: 'Sin cuenta ni correo', body: 'Abres la app y la usas. No te pedimos registrarte ni datos personales.' },
        { title: 'Nadie del grupo se entera', body: 'Amiva no entra al grupo ni manda mensajes. Solo lee la exportación que tú haces.' },
        { title: 'Borras y se va', body: 'Eliminas un análisis o desinstalas la app y no queda copia en ningún otro lugar.' },
    ],
} as const;

export const finalCta = {
    title: 'Entiende a tu comunidad hoy.',
    lead: 'Descarga Amiva, exporta el chat de tu grupo y en segundos ves quién participa, quién se está apagando y qué se organizó. Gratis, sin cuenta y sin subir nada.',
    secondary: '¿Dudas? Escríbenos',
    note: 'Para iPhone y Android.',
};
