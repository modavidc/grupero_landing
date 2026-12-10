// Preguntas frecuentes. `home: true` aparece también en la home.
export interface Faq { q: string; a: string; home?: boolean }

export const faqs: Faq[] = [
    { home: true, q: '¿Me pueden banear de WhatsApp por usar Grupero?', a: 'No hay razón para eso. Grupero no se conecta a WhatsApp, no usa tu cuenta ni entra al grupo. Solo lee el archivo que tú exportas con la función oficial "Exportar chat".' },
    { home: true, q: '¿Los miembros del grupo se enteran?', a: 'No. Exportar un chat no avisa a nadie y Grupero no manda mensajes. Pero recuerda que el chat también es de ellos: usa lo que veas para cuidar el grupo, no para exponer a nadie.' },
    { home: true, q: '¿Mis mensajes se suben a algún servidor?', a: 'No. El análisis se hace en tu teléfono y la beta no tiene permiso de internet, así que no puede enviar nada. Lo puedes comprobar en la ficha de Google Play (Información de la app → Permisos) o usándola en modo avión.' },
    { home: true, q: '¿Cuánto cuesta?', a: 'Durante la beta es gratis. No hay planes ni pagos dentro de la app. Si algún día eso cambia, lo vamos a decir con tiempo y claro.' },
    { home: true, q: '¿Hay versión para iPhone?', a: 'Todavía no. La beta es solo para Android. Si administras desde iPhone, puedes exportar el chat ahí y abrirlo en un Android, o escribirnos para avisarte cuando haya novedades.' },
    { home: true, q: '¿Funciona con grupos grandes?', a: 'Está pensada para grupos de 30 a 250 personas, que es lo típico en grupos deportivos y de comunidad. Con grupos más grandes o historiales de varios años también funciona, pero tarda más en calcular. Si tienes uno así, pruébalo en la beta y cuéntanos cómo te fue.' },
    { q: '¿Qué formato de chat necesita?', a: 'El .txt o .zip que genera WhatsApp al exportar un chat "Sin archivos". Lee exportaciones en español o inglés, con hora de 12 o 24 horas. Está probada sobre todo con chats exportados desde Android; si un archivo de iPhone no carga bien, mándanos un aviso y lo revisamos.' },
    { q: '¿Puedo analizar varios grupos?', a: 'Sí. Cada grupo queda guardado en tu historial. Si vuelves a importar el mismo grupo más adelante, puedes comparar cómo cambió.' },
    { q: '¿Funciona sin conexión?', a: 'Sí, todo. Grupero no necesita internet para nada.' },
    { q: '¿Qué pasa con mis datos si borro la app?', a: 'Se borran. Los análisis viven solo en el almacenamiento de la app en tu teléfono. No hay copias en la nube.' },
    { q: '¿Puedo exportar los resultados?', a: 'Sí, en PDF para compartir con la directiva o en CSV para abrir en una hoja de cálculo.' },
    { q: '¿Por qué analiza solo lo que exporto?', a: 'Porque esa es la única forma de no tocar el grupo. Grupero ve exactamente lo que tú exportas, ni un mensaje más. Si quieres datos más recientes, exporta de nuevo.' },
];
