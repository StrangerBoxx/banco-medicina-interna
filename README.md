# Banco de Preguntas · Medicina Interna

Página para estudiar con preguntas de pruebas y clases. Se abre con doble clic en `index.html` y no necesita internet ni instalar nada.

## Qué hay en cada carpeta

```
Preguntas/
├── index.html              ← la página (ábrela con doble clic)
├── app/
│   ├── models/             ← datos y reglas
│   │   ├── temas.model.js          temas, especialidades y evaluaciones (+ los que crees tú)
│   │   ├── bancoBase.data.js       las 656 preguntas base (pautas y de clase)
│   │   ├── banco.model.js          guardar, borrar, pendientes y casos clínicos
│   │   └── importador.model.js     lee lo que pegas o subes (.txt / .docx)
│   ├── views/              ← lo que se dibuja en pantalla
│   ├── controllers/        ← qué pasa al hacer clic
│   └── main.js             ← arranque
├── assets/
│   ├── css/                ← estilos (tokens = colores, layout = estructura, components = piezas)
│   └── img/                ← Kuromi y My Melody
└── plantillas/             ← plantilla Word para escribir preguntas
```

## Dónde quedan tus cosas

Las preguntas que subes, tus respuestas y los temas que creas se guardan **en el navegador**, no en estos archivos. Para no perderlas, o para pasarlas a otro computador, usa **Banco → Descargar respaldo (.json)** y después **Cargar respaldo** en el otro equipo.

## Cómo agregar preguntas

1. **Subir preguntas** → elige especialidad y tema (o créalos con **+ Nueva** / **+ Nuevo**).
2. Si tienes las preguntas en un PDF, Word, foto o apuntes: **Instrucciones para IA (.txt)** (o **Copiar instrucciones**),
   y envíalas a ChatGPT / Gemini / Claude **junto con tu archivo**. La IA responde con el formato exacto.
3. Pega la respuesta de la IA en el cuadro → **Revisar preguntas** → **Guardar**.
   (También puedes escribirlas tú con la plantilla para escribir a mano, o pegar el texto copiado del PDF.)

Formato básico:

```
Caso 1                      ← opcional: un caso compartido por varias preguntas
Texto del caso…

1. Enunciado de la pregunta
a) Alternativa
*b) Alternativa correcta    ← * = correcta. Sin marcar = queda PENDIENTE
c) Alternativa
EXPLICACIÓN: opcional

FIN CASO                    ← opcional: termina el caso
```
