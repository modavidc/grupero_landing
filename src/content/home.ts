// Copy de la home. Reglas de voz y de qué se puede afirmar: .agents/product-marketing.md
// Los nombres de los ejemplos son ficticios.

export const hero = {
    eyebrow: 'La radiografía de tu grupo de WhatsApp',
    titleLead: 'Juan no escribe',
    titleMark: 'hace 21 días.',
    lead: 'Grupero lee la exportación de tu grupo de WhatsApp en tu celular y te dice quién se está apagando, quién sostiene la conversación y qué eventos vienen. Sin bots en el grupo y sin subir tus chats a ningún lado.',
    cta: 'Quiero ser tester',
    secondary: 'Ver cómo funciona',
    trust: ['Beta gratuita para Android', 'Sin cuenta', 'Tus mensajes nunca salen de tu teléfono'],
};

export const plainWords = {
    title: 'Grupero, en pocas palabras.',
    body: 'Grupero es una app para Android hecha para quienes administran grupos de WhatsApp: pichangas, vóley, ligas amateur, grupos del colegio o del barrio. Exportas el chat desde WhatsApp, lo compartes con Grupero y en segundos ves un ranking de participación, un semáforo de quién está activo, en riesgo o inactivo, alertas de silencio, los eventos que se organizaron y un puntaje de salud del grupo. Todo se calcula en el teléfono. Nadie del grupo instala nada ni se entera.',
    facts: [
        { label: 'Plataforma', value: 'Android' },
        { label: 'Estado', value: 'Beta cerrada' },
        { label: 'Precio', value: 'Gratis en la beta' },
        { label: 'Cuenta', value: 'No hace falta' },
    ],
};

export const problem = {
    eyebrow: 'El trabajo invisible del admin',
    title: 'Administrar un grupo es leerlo todo y aun así no enterarte.',
    lead: 'El chat te muestra mensajes. No te dice quién dejó de aparecer, quién siempre confirma ni qué se preguntó cinco veces esta semana.',
    pains: [
        { icon: 'repeat', title: 'Repites lo mismo una y otra vez', body: 'La dirección, la hora, las reglas. Lo mandas, se pierde entre stickers y te lo vuelven a preguntar.' },
        { icon: 'clock', title: 'Persigues confirmaciones', body: 'Faltan dos para completar y no sabes a quién escribirle. Terminas mandando el tercer recordatorio a última hora.' },
        { icon: 'user-x', title: 'Te enteras tarde de quién se fue', body: 'Alguien que siempre estaba lleva semanas sin escribir. Cuando lo notas, ya se salió del grupo.' },
    ],
    quote: {
        text: 'Lo que más tiempo me quita son los recordatorios de lo que se supone ya está claro para todos, y la gestión de última hora.',
        who: 'Admin de un grupo de fútbol de unas 200 personas, en una entrevista para diseñar Grupero',
    },
} as const;

export const steps = {
    eyebrow: 'Cómo funciona',
    title: 'Tres pasos. Ninguno toca tu grupo.',
    lead: 'Usas la función de exportar que WhatsApp ya trae. No hay que agregar números, bots ni pedirle nada a los miembros.',
    items: [
        { n: '1', title: 'Exporta el chat', body: 'En el grupo, toca el nombre o el menú ⋮ → Más → Exportar chat → Sin archivos.' },
        { n: '2', title: 'Compártelo con Grupero', body: 'En el menú de compartir elige Grupero. También puedes abrir un .txt o .zip desde la app.' },
        { n: '3', title: 'Mira la radiografía', body: 'En segundos tienes ranking, semáforo, alertas, eventos y el puntaje de salud del grupo.' },
    ],
};

export const questions = {
    eyebrow: 'Qué te dice',
    title: 'Las cuatro preguntas que todo admin se hace.',
    lead: 'Grupero no te da 40 gráficos para que los interpretes. Te responde lo que necesitas saber para administrar.',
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
            body: 'Un semáforo verde, amarillo y rojo con la actividad de cada miembro, alertas de silencio y una lista de inactivos para que decidas qué hacer.',
            points: ['Semáforo de participación', 'Alertas de silencio', 'Lista de purga de inactivos'],
        },
        {
            id: 'viene',
            q: '¿Qué se viene?',
            verdict: 'Preguntaron 5 veces por la dirección de la cancha.',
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

export const sports = {
    eyebrow: 'Grupos deportivos',
    title: 'Tu pichanga, en números.',
    lead: 'Si tu grupo organiza partidos, Grupero lo detecta solo (fútbol, vóley, básquet, tenis) y lee las listas que se arman en el chat.',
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
    eyebrow: 'Privacidad',
    title: 'Tus mensajes nunca salen de tu teléfono.',
    lead: 'No es una promesa de marketing, es cómo está hecha la app. Y lo puedes comprobar tú.',
    proof: {
        title: 'La beta ni siquiera tiene permiso de internet.',
        body: 'Sin ese permiso, Android no deja que una app se conecte a nada. Lo puedes ver en la ficha de Grupero en Google Play, en Información de la app → Permisos: no aparece «acceso completo a la red». Y si activas el modo avión, todo funciona igual.',
    },
    points: [
        { icon: 'wifi-off', title: 'El análisis corre en tu celular', body: 'El chat se procesa en el teléfono. No hay servidores de Grupero que lo reciban.' },
        { icon: 'user-off', title: 'Sin cuenta ni correo', body: 'Abres la app y la usas. No te pedimos registrarte ni datos personales.' },
        { icon: 'bot', title: 'Nadie del grupo se entera', body: 'Grupero no entra al grupo ni manda mensajes. Solo lee la exportación que tú haces.' },
        { icon: 'trash', title: 'Borras y se va', body: 'Eliminas un análisis o desinstalas la app y no queda copia en ningún otro lugar.' },
    ],
} as const;

export const finalCta = {
    title: 'Buscamos los primeros admins que la prueben.',
    lead: 'La beta es gratis y cerrada. Te pedimos usarla con tu grupo y contarnos qué te sirvió y qué no. Si administras un grupo deportivo, mejor todavía.',
    cta: 'Quiero ser tester',
    secondary: 'Prefiero escribir',
    note: 'Por ahora solo Android. Sin formularios de pago ni tarjeta.',
};
