---
name: sync-from-app
description: Compara lo que afirma la landing con lo que hace de verdad la app en ../grupero_app y marca cada afirmación que la app no respalda. Usar antes de publicar copy nuevo, cuando la app saca versión, cuando cambia algo de privacidad o IA, y cuando piden "sincronizar con la app", "revisar claims" o "¿la web dice algo falso?".
---

# Sincronizar la web con la app

La web promete; la app cumple. Este skill encuentra donde la web promete de más. Es de solo lectura sobre `../grupero_app`: nunca edites ese repo.

## 1. Lee la verdad de la app

En este orden, y anota la fecha de cada uno:

1. `../grupero_app/.agents/product.md`: posicionamiento, tono y qué no decir.
2. `../grupero_app/CHANGELOG.md`: la última versión publicada en las tiendas.
3. `../grupero_app/docs/features.md`: qué puede tocar el usuario.
4. `../grupero_app/docs/internals/ia.md`: estado de la IA.
5. `../grupero_app/android/app/src/main/AndroidManifest.xml`: permisos. Si aparece `android.permission.INTERNET`, la afirmación "la beta no tiene permiso de internet" **deja de ser cierta**.
6. `grep -rln "http\|firebase\|analytics\|sentry" ../grupero_app/pubspec.yaml ../grupero_app/lib/core`: cualquier SDK o llamada de red nueva.

## 2. Lee lo que afirma la web

- `src/content/*.ts` (copy de la home y la FAQ), `src/pages/**/*.astro` (ayuda, features, legales).
- `.agents/product-marketing.md`, tabla "Lo que se puede afirmar".

## 3. Cruza

Para cada afirmación de la web, busca su respaldo en el paso 1. Clasifica:

- **OK**: la app lo hace hoy.
- **FALSO**: la app no lo hace, o hace lo contrario (por ejemplo, la web dice "sin internet" y el manifest pide `INTERNET`).
- **SIN RESPALDO**: no encuentras evidencia ni a favor ni en contra.
- **FALTA EN LA WEB**: la app tiene una feature nueva que la web no menciona (solo informativo).

## 4. Reporta

Una línea por hallazgo, lo más grave primero:

`ruta:línea` → la afirmación → FALSO / SIN RESPALDO → la evidencia en la app → el cambio propuesto.

No edites nada salvo que te lo pidan. Si corriges, actualiza también la tabla de `.agents/product-marketing.md` y súbele la versión con una línea en su changelog.
