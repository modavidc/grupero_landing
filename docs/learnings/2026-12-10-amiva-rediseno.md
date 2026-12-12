# Learnings: de Grupero a Amiva

**Fecha:** 2026-12-10

## Qué cambió

- Nombre, ícono y posicionamiento nuevos: Amiva, "entender y cuidar comunidades a través de sus conversaciones". Para admins de cualquier comunidad; deportes pasa a ser un caso de uso.
- De "beta con testers" a producto disponible en App Store y Google Play.
- Mockups rehechos como réplicas de iPhone a tamaño real, siguiendo la técnica de outlayr (dibujar a 402×874 pt y escalar, marco de hardware realista, un teléfono fijo con pantallas que cambian).
- Limpieza anti-slop: sin etiquetas, emojis, cuadritos de íconos, pills, pasos numerados ni texto gris claro; fuente de texto Atkinson Hyperlegible Next en vez de Inter.

## Lo que aprendimos

- **Un titular corto no es uno simple.** Se recorta quitando lo que se repite, no lo que cumple una función.
- **Antes de escribir una frase, revisar qué dato de la app la respalda.** Amiva ve quién escribe, no quién lee, y no ve a quien nunca escribió: por eso "participantes" y no "miembros", y nada de "quién no respondió".
- **Copiar la estructura de otra landing no copia su verdad.** Outlayr dice "te avisa"; Amiva no vigila el grupo, solo ve la última exportación.
- **El copy de una IA suena profesional pero no conoce las reglas del proyecto.** "Inteligencia comunitaria", "anticipa" o "100%" chocan con las reglas duras.
- **El servidor de Astro a veces no carga los estilos de componentes nuevos.** Verificar sobre `astro preview`, o reiniciar con `rm -rf node_modules/.vite .astro`.
