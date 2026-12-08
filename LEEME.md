# Fierro — cómo instalarla en tu celular

Fierro es una app web instalable (PWA). Funciona sin internet una vez instalada y guarda tus datos solo en tu celular.

## 1. Súbela a GitHub Pages (una sola vez, ~10 min)

1. Entra a github.com con tu cuenta y crea un repositorio nuevo **público** llamado `fierro` (sin README).
2. En el repositorio vacío, toca **"uploading an existing file"**.
3. Descomprime el .zip en tu computador y arrastra los 7 archivos sueltos (sin carpetas): `index.html`, `sw.js`, `manifest.webmanifest`, `LEEME.md` y los tres `icon-*.png`. Luego toca **Commit changes**.
   - Importante: `index.html` tiene que quedar en la raíz del repositorio, no dentro de otra carpeta.
4. Ve a **Settings → Pages**. En "Branch" elige `main` y la carpeta `/ (root)`, y toca **Save**.
5. Espera 1–2 minutos. Arriba aparecerá tu enlace: `https://TU-USUARIO.github.io/fierro/`

## 2. Instálala en el iPhone

1. Abre el enlace en **Safari**.
2. Toca **Compartir** (el cuadrado con la flecha) → **Agregar a pantalla de inicio** → **Agregar**.
3. Abre Fierro siempre desde el ícono de la pantalla de inicio, no desde Safari. Así se abre en pantalla completa y tus datos quedan en la app.

En **Android**: abre el enlace en Chrome → menú ⋮ → **Instalar app** (o "Agregar a la pantalla principal").

## 3. Activa los recordatorios (Atajos del iPhone)

En la app, ve a **Avisos**: elige el tono y la hora, y copia el mensaje de cada día. Después:

1. Abre **Atajos** → pestaña **Automatización** → **Nueva automatización**.
2. Elige **Hora del día**, pon la hora, repetir **Semanalmente** y marca el día (por ejemplo, lunes). Selecciona **Ejecutar inmediatamente**.
3. Agrega la acción **Mostrar notificación** y pega el mensaje de ese día.
4. Repite para cada día que entrenas.

El botón **"Probar notificación"** en Avisos te deja confirmar que tu iPhone acepta notificaciones de la app (solo funciona si la abriste desde el ícono de inicio).

## Lo que trae esta versión

- **Semana**: dashboard con los días entrenados, el reto de hoy, entrenos, volumen y los ejercicios en los que subiste peso.
- **Hoy**: calentamiento y cardio inicial, la rutina del día con check y registro de peso, y cardio final + estiramiento.
- **Rutina**: tu semana por día. Agrega ejercicios desde la biblioteca (14 grupos musculares, 32 ejercicios con ilustración) o quítalos con el ícono de la caneca.
- **Avisos**: tono de los mensajes, hora y guía de Atajos.
- Viene cargada con la rutina de tu gym: lunes pierna y pantorrilla, martes espalda/bíceps/tríceps/cintura, miércoles pecho/hombro/antebrazo/abdomen, jueves pierna/glúteo/femoral, con lumbar 4×15 los días de pierna. Los pesos empiezan en 0: regístralos la primera vez que hagas cada ejercicio.

## Novedades de la versión 2

- **Biblioteca más grande:** 87 ejercicios de gym en 14 grupos (máquinas, poleas, Smith, barra, mancuernas y peso corporal) y 27 movimientos de CrossFit. Tiene buscador.
- **Tipo de día:** en Rutina eliges Gym, CrossFit o Descanso (Natación llega más adelante).
- **CrossFit:** armas el WOD (AMRAP, EMOM, Por tiempo o Tabata) y en Hoy tienes cronómetro con pitidos y registro del resultado.
- **Mover rutinas:** mantén presionado un día en Rutina y arrástralo a otro, o usa el botón "Mover". Puedes hacerlo solo esta semana o todas las semanas. Si hoy es descanso, en Hoy puedes traer la rutina de otro día.
- **Calentamiento y cierre:** en cada día eliges qué calentamiento y qué cierre vas a hacer, y cuántos minutos.
- **Figuras animadas:** cada ejercicio muestra cómo se ejecuta. En la ficha puedes pausar la animación.

Para actualizar desde la versión 1: sube estos archivos al repositorio reemplazando los anteriores. Tus datos se conservan. Los archivos .svg viejos ya no se usan; puedes borrarlos del repositorio si quieres.

## Respaldo de tus datos

Todo vive en tu celular. En **Avisos → Tus datos** puedes **Exportar respaldo** (descarga un archivo .json) e **Importarlo** si cambias de celular o borras la app.

## Actualizar la app más adelante

Cuando te dé una versión nueva, sube los archivos al mismo repositorio (reemplazando los anteriores). Si el iPhone sigue mostrando la versión vieja, cierra la app por completo y ábrela de nuevo.
