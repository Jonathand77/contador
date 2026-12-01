# **🪷 Game Countdown - Cuenta Regresiva de Cumpleaños**

---

## 🛠️ Stack tecnologico y Arquitectura

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Animaciones-1572B6?logo=css3&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20.19%2B-339933?logo=node.js&logoColor=white)
![Architecture](https://img.shields.io/badge/Architecture-SPA%20(Hooks%20%2F%20Components)-blue)
![License](https://img.shields.io/badge/License-BSD%202--Clause-orange)
![GitHub repo size](https://img.shields.io/github/repo-size/Jonathand77/contador)
![GitHub last commit](https://img.shields.io/github/last-commit/Jonathand77/contador)
![Languages](https://img.shields.io/github/languages/count/Jonathand77/contador)

## 👤 Autor

| 👨‍💻 Nombre | 📧 Correo | 🏫 Link directo al repositorio | 🐙 Usuario GitHub |
|---|---|---|---|
| **Jonathan David Fernandez Vargas** | jonathanfdez62@gmail.com | [LinkRepositorio](https://github.com/Jonathand77/contador) | [jonathand77](https://github.com/jonathand77) |

**Cuenta regresiva interactiva, con estética arcade de 8 bits y temática tailandesa, para celebrar un cumpleaños muy especial.** 🎂

---

## 1. 🔍 Introducción
Este proyecto es una página web que muestra una cuenta regresiva hasta el momento del cumpleaños. Mientras se espera, la escena recrea una noche del festival tailandés **Loy Krathong / Yi Peng**: linternas de papel subiendo al cielo, krathongs flotando en el río y un templo dorado en el horizonte, todo en **pixel art** con un efecto de pantalla CRT retro.

Cuando el tiempo llega a cero, la página se **desbloquea**: aparece un destello, lluvia de confeti, un regalo flotando, el mensaje **"¡ES HORA, CUMPLEAÑERA!"**, un *"Feliz cumpleaños"* en tailandés (**สุขสันต์วันเกิด**) con el nombre de la cumpleañera, y un botón que lleva a la sorpresa final.

La aplicación es una **SPA** hecha con React + Vite, sin backend ni base de datos. Toda la lógica del tiempo vive en un hook propio y toda la parte visual está hecha con CSS y SVG en pixel art, sin imágenes ni librerías de animación.

## 2. ⚙️ Requisitos Previos
Antes de comenzar, asegúrate de contar con:
- Git
- [Node.js](https://nodejs.org/) v20.19+ o v22.12+ (incluye npm), requerido por Vite 8
- Un navegador web moderno (Chrome, Edge, Firefox, Safari, etc.)
- Un editor de código como Visual Studio Code (opcional)

## 📦 Estructura del Proyecto

```
contador/
├──  RAÍZ
│   ├── .gitignore
│   ├── .git/
│   ├── index.html                  # Punto de entrada HTML (fuentes, metadatos)
│   ├── vite.config.js              # Configuración de Vite (puerto 3000, salida en build/)
│   ├── package.json
│   ├── LICENSE
│   ├── README.md
│   ├── public/                     # Archivos estáticos servidos tal cual
│   │   ├── favicon.svg                 # Ícono de la pestaña (flor de loto)
│   │   ├── logo192.png
│   │   ├── logo512.png
│   │   ├── manifest.json
│   │   └── robots.txt
│   └── src/
│       ├── main.jsx                # Monta React en #root
│       ├── App.jsx
│       ├── config.js               # 🎯 Fecha, nombre, enlace y mensajes personalizables
│       ├── index.css               # Variables de diseño (paleta, fuentes), reset y accesibilidad
│       ├── CountdownPage.jsx       # Página principal: decide qué pantalla mostrar
│       ├── CountdownPage.css       # Estilos de la escena y todas las animaciones
│       ├── hooks/
│       │   ├── useCountdown.js     # Lógica de la cuenta regresiva
│       │   └── useRotatingItem.js  # Rotación de los mensajes de la terminal
│       └── components/
│           ├── CountdownScreen.jsx # Pantalla de espera (contador + terminal)
│           ├── FinalScreen.jsx     # Pantalla de desbloqueo
│           ├── TimeUnit.jsx        # Casilla de días / horas / min / seg
│           ├── Starfield.jsx       # Estrellas, luna y estrella fugaz
│           ├── Lanterns.jsx        # Linternas de papel (khom loi)
│           ├── River.jsx           # Río, templo y krathongs en pixel art
│           ├── Confetti.jsx        # Lluvia de confeti pixelado
│           └── WaveText.jsx        # Texto con letras saltando en ola
```

---

## 3. 🖥️ Guía Paso a Paso para Levantar el Proyecto
### 3.1 Clonar el repositorio

```bash
git clone https://github.com/Jonathand77/contador.git
cd contador
```

### 3.2 Instalar dependencias

```bash
npm install
```

**⚠️ Nota:** El proyecto no necesita base de datos, backend ni variables de entorno. Solo usa React y Vite.

### 3.3 Ejecutar en modo desarrollo

```bash
npm start
```

**Ya puedes abrir en el navegador y ver la cuenta regresiva:**
`http://localhost:3000`

> Si el puerto 3000 está ocupado (por ejemplo, porque otra terminal ya tiene el servidor abierto), cierra ese proceso con `Ctrl + C` o Vite usará el siguiente puerto libre.

### 3.4 Probar la pantalla final sin esperar
Agrega el parámetro `?demo=` con la cantidad de segundos que quieres esperar:

```
http://localhost:3000/?demo=15
```

En ese ejemplo el contador termina en 15 segundos, así que puedes ver el **último minuto**, los **últimos 10 segundos** y el **desbloqueo**.

### 3.5 Generar la versión de producción

```bash
npm run build     # genera la carpeta build/
npm run preview   # sirve build/ localmente para revisarla
```

---

## 4. 🎯 Personalización
Todo lo que se puede cambiar sin tocar el resto del código está en **`src/config.js`**:

| Constante | Qué controla | Valor actual |
|---|---|---|
| `TARGET_DATE` | Momento del desbloqueo (hora local del dispositivo) | `2026-12-01T00:00:00` (01/12/2026, 12:00 a. m.) |
| `BIRTHDAY_NAME` | Nombre que aparece en el saludo final | `Valeria` |
| `BIRTHDAY_NAME_THAI` | El nombre escrito en tailandés | `วาเลเรีย` |
| `TREASURE_URL` | A dónde lleva el botón **ENTRAR** | `https://mapa-tesoro-one.vercel.app/` |
| `LOADING_MESSAGES` | Mensajes que rotan en la terminal mientras se espera | 7 mensajes temáticos |

**⚠️ Nota sobre la hora:** `TARGET_DATE` se interpreta con la zona horaria del dispositivo que abre la página. Para fijar una hora exacta sin importar dónde esté la persona, agrega el desfase, por ejemplo `2026-12-01T00:00:00-05:00`.

La paleta de colores y las fuentes se cambian en las variables CSS de **`src/index.css`** (`--primary`, `--pink`, `--saffron`, `--jade`, `--font-pixel`, etc.).

---

## 5. 🎮 Estados de la Cuenta Regresiva
La página cambia de "ánimo" según el tiempo restante, mediante clases CSS en el contenedor principal:

| Estado | Cuándo | Qué se ve |
|---|---|---|
| Normal | Más de 60 s | Contador dorado, dígitos que caen con rebote, mensajes rotando en la terminal |
| `is-urgent` | Último minuto | Todo cambia a rosa y las casillas laten |
| `is-final-seconds` | Últimos 10 s | La pantalla tiembla y el latido se acelera |
| `is-finished` | Llega a 0 | Destello, confeti, regalo con rayos de luz, saludo en español y tailandés, y botón **ENTRAR** |

Si la página se abre **después** de la fecha objetivo, muestra directamente la pantalla final.

---

## 6. 🎨 Diseño y Escena
### 6.1 Tipografías
- **Press Start 2P**: títulos, etiquetas y botón (estilo arcade).
- **VT323**: números del contador y terminal (estilo monitor antiguo).
- **Kanit**: textos en tailandés, porque las fuentes pixeladas no tienen esos caracteres.

Las fuentes se cargan desde Google Fonts en `index.html` con `preconnect`, para que aparezcan lo antes posible.

### 6.2 Elementos de la escena
- **Cielo**: estrellas pixeladas que titilan, luna llena pixelada y una estrella fugaz ocasional.
- **Linternas (khom loi)**: suben balanceándose con su llama encendida, como en el festival Yi Peng.
- **Templo (wat)**: pixel art en SVG con chedi central, techos escalonados, palmeras y detalles dorados que brillan.
- **Río**: dos capas de olas en movimiento, reflejo dorado sobre el agua y **krathongs** (ofrendas en forma de flor de loto con vela) flotando.
- **Efecto CRT**: líneas horizontales y viñeta para dar la sensación de pantalla retro.

---

## 7. 🧱 Buenas Prácticas y Arquitectura
- **Separación de responsabilidades**: configuración (`config.js`), lógica (`hooks/`), presentación (`components/`) y estilos (`*.css`).
- **Contador preciso y eficiente**: `useCountdown` revisa el reloj 4 veces por segundo para no saltarse segundos, pero solo vuelve a renderizar cuando el segundo cambia, y detiene el intervalo al llegar a cero.
- **Animaciones solo con CSS**: no se usan librerías de animación; los dígitos se animan al cambiar gracias a la `key` de React, que vuelve a montar el elemento.
- **Pixel art en SVG**: el templo y los krathongs son SVG con `shape-rendering: crispEdges`, nítidos en cualquier tamaño y sin imágenes externas.
- **Diseño adaptable**: tamaños con `clamp()`, y en celulares el contador se acomoda en una cuadrícula de 2×2.
- **Accesibilidad**:
  - El contador usa `role="timer"` con una etiqueta descriptiva para lectores de pantalla.
  - Los elementos decorativos llevan `aria-hidden` y los textos en tailandés su atributo `lang="th"`.
  - Si el dispositivo tiene activada la opción de **reducir movimiento**, las animaciones se desactivan.
  - El botón final tiene un contorno visible al navegar con teclado.
- **Proyecto ligero**: solo dos dependencias de ejecución (`react` y `react-dom`), sin advertencias al compilar.

---

## 8. 📜 Scripts Disponibles
| Comando | Descripción |
|---|---|
| `npm start` | Inicia el servidor de desarrollo en `http://localhost:3000` |
| `npm run dev` | Igual que `npm start` |
| `npm run build` | Genera la versión de producción en `build/` |
| `npm run preview` | Sirve localmente la versión de producción |

---

## 9. 🚀 Despliegue
La salida de `npm run build` es una carpeta estática (`build/`), así que se puede publicar en cualquier hosting de sitios estáticos (Vercel, Netlify, GitHub Pages, etc.).

En **Vercel**, por ejemplo:
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `build`

---

## 10. 📄 Licencia
Distribuido bajo la licencia **BSD 2-Clause**. Consulta el archivo [`LICENSE`](LICENSE) para más detalles.

---
## **Fin de la guía y manual de usuario.** 🪷🐘🎁
---
