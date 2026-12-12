// Copy de la home en inglés y español. Estructura y mensajes: .agents/product-brief.md
// Los nombres y números de los ejemplos son ficticios.
import type { Lang } from './index';

export interface HomeCopy {
    meta: { title: string; description: string };
    hero: { titleLead: string; titleMark: string; lead: string; trust: string[]; phoneLabel: string };
    problem: { title: string; lead: string; pains: { title: string; body: string }[]; quote: { text: string; who: string } };
    features: {
        id: string; title: string; lead: string; tabsLabel: string; phoneLabel: string;
        items: { id: string; title: string; verdict: string; body: string; points: string[] }[];
        seeAll?: { href: string; label: string };
    };
    how: { id: string; title: string; lead: string; steps: { title: string; body: string }[]; note: string };
    ai: {
        id: string; title: string; lead: string; phoneLabel: string;
        points: { title: string; body: string }[];
        disclosure: { title: string; body: string };
    };
    privacy: {
        id: string; title: string; lead: string;
        local: { title: string; tag: string; items: string[] };
        cloud: { title: string; tag: string; items: string[] };
        group: string; more: { href: string; label: string };
    };
    useCases: { id: string; title: string; lead: string; items: { title: string; who: string; example: string }[] };
    cta: { id: string; title: string; lead: string; note: string; contact: string; contactSubject: string };
}

const en: HomeCopy = {
    meta: {
        title: 'AMIVA: community intelligence for WhatsApp groups',
        description: 'Understand your communities, not just your messages. AMIVA analyzes exported WhatsApp groups on your phone: participation, engagement, activities and community health, plus an optional AI assistant. iPhone and Android, no account.',
    },
    hero: {
        titleLead: 'Understand your communities,',
        titleMark: 'not just your messages.',
        lead: 'Community intelligence for WhatsApp groups. Understand participation, discover activities, track engagement and ask AI about your communities.',
        trust: ['No account', 'No bots in your groups', 'Local-first analytics'],
        phoneLabel: 'AMIVA on an iPhone: the group "Grade 3B Parents" with health 78 out of 100, 31 active, 14 at risk and 11 inactive members, and silence alerts for Juan, Lucía and Pedro.',
    },
    problem: {
        title: 'Your community has a lot to say. Are you keeping up?',
        lead: 'Important activities, member participation and changes in engagement get buried in everyday conversations. AMIVA helps you see the bigger picture without reading every message.',
        pains: [
            { title: 'Members drift away quietly', body: 'Someone who always showed up stops writing. By the time you notice, they have left the group.' },
            { title: 'Events get buried', body: 'Dates, meetings and commitments scroll away under stickers and voice notes.' },
            { title: 'The same questions come back', body: 'Where, what time, how much. You answer, it gets lost, and someone asks again.' },
            { title: 'Many groups, no overall view', body: 'Each group lives in its own chat. Nothing tells you how the whole community is doing.' },
        ],
        quote: {
            text: 'What takes most of my time is reminding people of things that are supposedly already clear to everyone, and the last-minute management.',
            who: 'Admin of a football group of about 200 people, interviewed while designing AMIVA (translated from Spanish)',
        },
    },
    features: {
        id: 'features',
        title: 'Everything happening in your community, in perspective.',
        lead: 'Each screen answers a concrete question with a name, a number or a date, and every finding links back to the message it came from.',
        tabsLabel: 'Features',
        phoneLabel: 'AMIVA screens for each feature, with fictional data.',
        items: [
            { id: 'participation', title: 'Participation', verdict: 'Ana starts 4 out of 10 conversations.', body: 'Understand who participates and how: messages, who starts conversations, who gets mentioned and how fast people reply.', points: ['Member directory and ranking', 'Who starts and who replies', 'Each person’s trend over time'] },
            { id: 'engagement', title: 'Engagement', verdict: 'Juan hasn’t written in 21 days.', body: 'See whose participation is declining. Active: wrote in the last 14 days. At risk: 15 to 30 days. Inactive: longer. AMIVA sees who writes, not who reads: it gives context, not a verdict.', points: ['Status for each person', 'Silence alerts', 'Compare any two periods'] },
            { id: 'activities', title: 'Activities', verdict: 'Parents’ meeting on Thursday: 18 confirmed.', body: 'A timeline of what the group organized: events marked as proposed, confirmed or past, who confirmed, announcements, commitments, recurring topics and the questions that keep coming back. Read from the text: check before acting.', points: ['Proposed, confirmed or past', 'Announcements and commitments', 'Topics and recurring questions'] },
            { id: 'health', title: 'Community health', verdict: 'Health 78 out of 100, up 4.', body: 'A 0–100 score built from how many people are active, how many went quiet and how much each person takes part. Plus activity by day and hour, and whether it goes up or down.', points: ['Score you can explain', 'Heatmap by day and hour', 'Change since the last analysis'] },
            { id: 'multi', title: 'Multiple communities', verdict: 'Rosa moved from one group to another.', body: 'Analyze several groups and see each person across all of them: where they are active and where they went quiet.', points: ['One person across groups', 'Moves between groups', 'Group-by-group comparison'] },
            { id: 'assistant', title: 'AI assistant', verdict: '“Why did participation drop this month?”', body: 'Ask in plain language or start from a tool: summarize a group, explain a drop in participation, compare groups, get recommendations or a report for your board. Answers keep what was measured apart from what the AI interprets.', points: ['Summaries, comparisons and reports', 'Evidence apart from interpretation', 'Cloud AI, only with your permission'] },
        ],
    },
    how: {
        id: 'how-it-works',
        title: 'From conversations to community insights.',
        lead: 'AMIVA works with WhatsApp’s own export. Nothing to add to the group.',
        steps: [
            { title: 'Export your WhatsApp conversation', body: 'In the group, tap its name, then Export chat and Without media.' },
            { title: 'Import it into AMIVA', body: 'Choose AMIVA in the share sheet, or open the .txt or .zip from the app.' },
            { title: 'Analyze your community locally', body: 'The analysis runs on your phone. It works in airplane mode.' },
            { title: 'Explore analytics and insights', body: 'Participation, engagement, activities and health, for each group and across groups, with the period each analysis covers.' },
            { title: 'Ask AMIVA AI about your communities', body: 'Optional, with your permission. It sends statistics from your analysis, with names replaced, to a cloud AI provider.' },
        ],
        note: 'No bots. No account. No need to change how your community communicates.',
    },
    ai: {
        id: 'ai',
        title: 'Your community data. Your questions. AI-powered insights.',
        lead: 'Explore participation, investigate trends and understand what’s happening through natural-language questions.',
        phoneLabel: 'AMIVA AI on an iPhone: a question about why participation dropped, answered with measured data, an interpretation and a suggestion.',
        points: [
            { title: 'Grounded in your groups', body: 'Answers start from what AMIVA measured: dates and numbers from your analysis.' },
            { title: 'Evidence apart from interpretation', body: 'Each answer shows what is data, what is the AI’s reading and what is a suggestion.' },
            { title: 'It can be wrong', body: 'Each answer is marked as AI-generated. Check it before sharing it or acting on it.' },
        ],
        disclosure: {
            title: 'How AMIVA AI works',
            body: 'AMIVA AI needs internet and uses an external AI provider. It asks for your permission the first time. It sends your question and statistics from your analysis, with names replaced by aliases on your phone. Your messages are not sent. The rest of AMIVA works without it.',
        },
    },
    privacy: {
        id: 'privacy',
        title: 'Local-first analytics. Transparent AI.',
        lead: 'You know at all times what stays on your phone and what is sent to answer a question.',
        local: {
            title: 'On your phone',
            tag: 'Always',
            items: [
                'The chat is analyzed on the device.',
                'Conversation histories are not uploaded for analytics.',
                'Analytics work in airplane mode.',
                'No account and no email.',
                'Delete an analysis and it’s gone.',
            ],
        },
        cloud: {
            title: 'When you ask AMIVA AI',
            tag: 'Optional',
            items: [
                'It needs an internet connection.',
                'Your question and statistics from your analysis go to an external AI provider, with names replaced by aliases.',
                'Your messages are not sent. It asks for permission first.',
                'You can always tell when a feature uses the cloud.',
            ],
        },
        group: 'Nobody in the group finds out: AMIVA doesn’t join the group or send messages. It only reads the export you make.',
        more: { href: '/privacy', label: 'Read the privacy policy' },
    },
    useCases: {
        id: 'use-cases',
        title: 'Built for communities of all kinds.',
        lead: 'What AMIVA would show you in each one, with fictional data.',
        items: [
            { title: 'Sports teams', who: 'Amateur teams, volleyball, clubs and recreational groups.', example: 'Saturday’s list filled up in 2 h 14 min.' },
            { title: 'School communities', who: 'Parent groups, class reps and academies.', example: 'They asked 7 times what time the school play starts.' },
            { title: 'Neighborhood groups', who: 'Associations, buildings and local initiatives.', example: '6 questions this month about when the maintenance fee is due.' },
            { title: 'Clubs and associations', who: 'Professional groups and interest-based communities.', example: 'The group is most active on Tuesdays at 9 a.m.' },
            { title: 'Volunteer organizations', who: 'Nonprofits and volunteer networks.', example: 'Lucía was one of the most active and hasn’t written in 34 days.' },
        ],
    },
    cta: {
        id: 'download',
        title: 'Understand the communities you care about.',
        lead: 'Get a clearer picture of participation, engagement and everything happening in your WhatsApp groups.',
        note: 'For iPhone and Android. The app is in Spanish for now.',
        contact: 'Questions? Write to us',
        contactSubject: 'Question about AMIVA',
    },
};

const es: HomeCopy = {
    meta: {
        title: 'AMIVA: inteligencia comunitaria para grupos de WhatsApp',
        description: 'Entiende tus comunidades, no solo tus mensajes. AMIVA analiza en tu teléfono la exportación de tus grupos de WhatsApp: participación, desconexión, actividades y salud de la comunidad, con un asistente de IA opcional. iPhone y Android, sin cuenta.',
    },
    hero: {
        titleLead: 'Entiende tus comunidades,',
        titleMark: 'no solo tus mensajes.',
        lead: 'Inteligencia comunitaria para grupos de WhatsApp. Entiende la participación, descubre actividades, sigue el compromiso de tu gente y pregúntale a la IA sobre tus comunidades.',
        trust: ['Sin cuenta', 'Sin bots en tus grupos', 'Analítica local primero'],
        phoneLabel: 'AMIVA en un iPhone: el grupo Padres 3.º B con salud 78 de 100, 31 activos, 14 en riesgo y 11 inactivos, y alertas de silencio de Juan, Lucía y Pedro.',
    },
    problem: {
        title: 'Tu comunidad tiene mucho que decir. ¿Estás al día?',
        lead: 'Las actividades importantes, la participación y los cambios de compromiso quedan enterrados en la conversación de todos los días. AMIVA te muestra el panorama sin leer cada mensaje.',
        pains: [
            { title: 'La gente se aleja en silencio', body: 'Alguien que siempre estaba deja de escribir. Cuando lo notas, ya se salió del grupo.' },
            { title: 'Los eventos se pierden', body: 'Fechas, reuniones y compromisos quedan enterrados bajo stickers y audios.' },
            { title: 'Las mismas preguntas vuelven', body: 'Dónde, a qué hora, cuánto. Respondes, se pierde y alguien vuelve a preguntar.' },
            { title: 'Muchos grupos, ninguna vista general', body: 'Cada grupo vive en su chat. Nada te dice cómo está la comunidad completa.' },
        ],
        quote: {
            text: 'Lo que más tiempo me quita son los recordatorios de lo que se supone ya está claro para todos, y la gestión de última hora.',
            who: 'Admin de un grupo de fútbol de unas 200 personas, en una entrevista para diseñar AMIVA',
        },
    },
    features: {
        id: 'funciones',
        title: 'Todo lo que pasa en tu comunidad, en perspectiva.',
        lead: 'Cada pantalla responde una pregunta concreta con un nombre, un número o una fecha, y cada hallazgo te lleva al mensaje del que salió.',
        tabsLabel: 'Funciones',
        phoneLabel: 'Pantallas de AMIVA para cada función, con datos ficticios.',
        items: [
            { id: 'participation', title: 'Participación', verdict: 'Ana inicia 4 de cada 10 conversaciones.', body: 'Entiende quién participa y cómo: mensajes, quién arranca las conversaciones, a quién mencionan y cuánto tardan en responder.', points: ['Directorio y ranking de miembros', 'Quién arranca y quién responde', 'La tendencia de cada persona'] },
            { id: 'engagement', title: 'Compromiso', verdict: 'Juan no escribe hace 21 días.', body: 'Ve quién está participando menos. Activo: escribió en los últimos 14 días. En riesgo: de 15 a 30 días. Inactivo: más. AMIVA ve quién escribe, no quién lee: da contexto, no un veredicto.', points: ['Estado de cada persona', 'Alertas de silencio', 'Compara dos períodos'] },
            { id: 'activities', title: 'Actividades', verdict: 'Reunión de padres el jueves: 18 confirmaron.', body: 'Una línea de tiempo de lo que organizó el grupo: eventos marcados como propuestos, confirmados o pasados, quién confirmó, anuncios, compromisos, temas y las preguntas que siempre vuelven. Leído del texto: revísalo antes de actuar.', points: ['Propuesto, confirmado o pasado', 'Anuncios y compromisos', 'Temas y preguntas que se repiten'] },
            { id: 'health', title: 'Salud de la comunidad', verdict: 'Salud 78 de 100, sube 4.', body: 'Un puntaje de 0 a 100 que sale de cuántos están activos, cuántos se quedaron callados y cuánto participa cada uno. Además, la actividad por día y hora, y si sube o baja.', points: ['Puntaje que se puede explicar', 'Mapa de calor por día y hora', 'Cambio desde el último análisis'] },
            { id: 'multi', title: 'Varias comunidades', verdict: 'Rosa se pasó de un grupo a otro.', body: 'Analiza varios grupos y ve a cada persona en todos ellos: dónde está activa y dónde se quedó callada.', points: ['Una persona en todos tus grupos', 'Quién se mudó de grupo', 'Comparación grupo por grupo'] },
            { id: 'assistant', title: 'Asistente de IA', verdict: '“¿Por qué bajó la participación este mes?”', body: 'Pregunta en lenguaje natural o parte de una herramienta: resume un grupo, explica una caída de participación, compara grupos, pide recomendaciones o un informe para la directiva. Las respuestas separan lo medido de lo que interpreta la IA.', points: ['Resúmenes, comparaciones e informes', 'Evidencia separada de la interpretación', 'IA en la nube, solo con tu permiso'] },
        ],
        seeAll: { href: '/es/features', label: 'Ver todo lo que calcula' },
    },
    how: {
        id: 'como-funciona',
        title: 'De las conversaciones a entender tu comunidad.',
        lead: 'AMIVA usa la exportación que WhatsApp ya trae. No hay que agregar nada al grupo.',
        steps: [
            { title: 'Exporta el chat de WhatsApp', body: 'En el grupo, toca el nombre, luego Exportar chat y Sin archivos.' },
            { title: 'Ábrelo con AMIVA', body: 'Elige AMIVA en el menú de compartir, o abre el .txt o .zip desde la app.' },
            { title: 'Analiza tu comunidad en el teléfono', body: 'El análisis corre en tu celular. Funciona en modo avión.' },
            { title: 'Explora el análisis', body: 'Participación, compromiso, actividades y salud, de cada grupo y entre grupos, con el período que cubre cada análisis.' },
            { title: 'Pregúntale a AMIVA AI', body: 'Opcional y con tu permiso. Envía estadísticas de tu análisis, con los nombres cambiados, a un proveedor de IA en la nube.' },
        ],
        note: 'Sin bots. Sin cuenta. Sin cambiar cómo se comunica tu comunidad.',
    },
    ai: {
        id: 'ia',
        title: 'Los datos de tu comunidad. Tus preguntas. Respuestas con IA.',
        lead: 'Explora la participación, investiga tendencias y entiende qué está pasando con preguntas en lenguaje natural.',
        phoneLabel: 'AMIVA AI en un iPhone: una pregunta sobre por qué bajó la participación, respondida con datos medidos, una interpretación y una sugerencia.',
        points: [
            { title: 'Parte de tus grupos', body: 'Las respuestas arrancan de lo que AMIVA midió: fechas y números de tu análisis.' },
            { title: 'Evidencia separada de la interpretación', body: 'Cada respuesta muestra qué es dato, qué es lectura de la IA y qué es una sugerencia.' },
            { title: 'Puede equivocarse', body: 'Cada respuesta va marcada como generada con IA. Revísala antes de compartirla o actuar.' },
        ],
        disclosure: {
            title: 'Cómo funciona AMIVA AI',
            body: 'AMIVA AI necesita internet y usa un proveedor externo de IA. Te pide permiso la primera vez. Envía tu pregunta y estadísticas de tu análisis, con los nombres cambiados por alias en tu teléfono. Tus mensajes no se envían. El resto de AMIVA funciona sin ella.',
        },
    },
    privacy: {
        id: 'privacidad',
        title: 'Analítica local primero. IA transparente.',
        lead: 'Sabes en todo momento qué se queda en tu teléfono y qué se envía para responder una pregunta.',
        local: {
            title: 'En tu teléfono',
            tag: 'Siempre',
            items: [
                'El chat se analiza en el dispositivo.',
                'El historial no se sube para la analítica.',
                'La analítica funciona en modo avión.',
                'Sin cuenta ni correo.',
                'Borras un análisis y se va.',
            ],
        },
        cloud: {
            title: 'Cuando le preguntas a AMIVA AI',
            tag: 'Opcional',
            items: [
                'Necesita conexión a internet.',
                'Tu pregunta y estadísticas de tu análisis van a un proveedor externo de IA, con los nombres cambiados por alias.',
                'Tus mensajes no se envían. Te pide permiso antes.',
                'Siempre sabes cuándo una función usa la nube.',
            ],
        },
        group: 'Nadie del grupo se entera: AMIVA no entra al grupo ni manda mensajes. Solo lee la exportación que tú haces.',
        more: { href: '/es/privacidad', label: 'Lee la política de privacidad' },
    },
    useCases: {
        id: 'comunidades',
        title: 'Hecho para todo tipo de comunidades.',
        lead: 'Lo que AMIVA te mostraría en cada una, con datos ficticios.',
        items: [
            { title: 'Equipos deportivos', who: 'Equipos amateur, vóley, clubes y grupos recreativos.', example: 'La lista del sábado se llenó en 2 h 14 min.' },
            { title: 'Comunidades escolares', who: 'Padres, delegados y academias.', example: 'Preguntaron 7 veces a qué hora es la actuación.' },
            { title: 'Vecinos', who: 'Juntas, edificios e iniciativas del barrio.', example: '6 preguntas este mes sobre cuándo se paga el mantenimiento.' },
            { title: 'Clubes y asociaciones', who: 'Grupos profesionales y comunidades de interés.', example: 'El grupo se mueve los martes a las 9 a. m.' },
            { title: 'Voluntariado', who: 'ONG y redes de voluntarios.', example: 'Lucía era de las más activas y no escribe hace 34 días.' },
        ],
    },
    cta: {
        id: 'descargar',
        title: 'Entiende las comunidades que te importan.',
        lead: 'Ten una imagen más clara de la participación, el compromiso y todo lo que pasa en tus grupos de WhatsApp.',
        note: 'Para iPhone y Android.',
        contact: '¿Dudas? Escríbenos',
        contactSubject: 'Duda sobre AMIVA',
    },
};

export const home: Record<Lang, HomeCopy> = { en, es };
