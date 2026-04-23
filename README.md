# 🕵️ Código Secreto

Juego multijugador de palabras inspirado en Codenames. Forma equipos, da pistas y descubre las palabras secretas antes que el equipo contrario.

## 📋 Tabla de Contenidos

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Requisitos Previos](#requisitos-previos)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Ejecución](#ejecución)
- [Deployment](#deployment)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Cómo Jugar](#cómo-jugar)
- [Desarrollo](#desarrollo)
- [Scripts Disponibles](#scripts-disponibles)
- [Licencia](#licencia)

## ✨ Características

### Funcionalidades del Juego
- 🎮 **Multijugador en tiempo real** con Socket.io
- 👥 **Dos equipos**: Rojo y Azul, cada uno con Spymaster y Operativos
- 🎯 **Tablero 5x5** con 25 palabras (9 rojas, 8 azules, 7 neutrales, 1 asesino)
- ⏱️ **Temporizador de turno** configurable
- 💬 **Sistema de pistas** con validación
- 📊 **Marcador en tiempo real** y estadísticas
- 🏆 **Pantalla de victoria** con resumen de partida
- 👀 **Modo espectador** para observar sin jugar

### Características Técnicas
- 🌓 **Dark mode** completo
- 📱 **Responsive design** (móvil, tablet, desktop)
- ♿ **Accesibilidad** (ARIA labels, keyboard navigation)
- 🎨 **UI moderna** con Radix UI y Tailwind CSS v4
- 🔄 **Estado persistente** con Zustand
- 🚀 **Optimizado** para rendimiento
- 🔒 **Salas privadas** con contraseña
- 🌐 **Idioma**: Español

## 🛠️ Tecnologías

### Backend
- **Node.js** 18+
- **TypeScript** 5.x
- **Express** 4.x
- **Socket.io** 4.x
- **bcrypt** para encriptación

### Frontend
- **React** 18.x
- **TypeScript** 5.x
- **Vite** 5.x
- **Zustand** para estado global
- **Socket.io-client** 4.x
- **Radix UI** para componentes
- **Tailwind CSS** v4
- **Lucide React** para iconos

## 📦 Requisitos Previos

- **Node.js** 18.0.0 o superior
- **npm** 9.0.0 o superior (o **yarn** 1.22.0+)
- **Git** (opcional, para clonar el repositorio)

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/codigo-secreto.git
cd codigo-secreto
```

### 2. Instalar dependencias del Backend

```bash
cd backend
npm install
```

### 3. Instalar dependencias del Frontend

```bash
cd ../frontend
npm install
```

## ⚙️ Configuración

### Backend

1. Crear archivo `.env` en la carpeta `backend`:

```bash
cd backend
cp .env.example .env
```

2. Editar `.env` con tus configuraciones:

```env
# Puerto del servidor
PORT=3000

# Entorno (development, production)
NODE_ENV=development

# CORS - Origen permitido para el frontend
CORS_ORIGIN=http://localhost:5173

# Socket.io
SOCKET_PATH=/socket.io

# Configuración de salas
MAX_ROOMS=100
MAX_PLAYERS_PER_ROOM=20
ROOM_CODE_LENGTH=6

# Configuración de juego
DEFAULT_TURN_TIME_SECONDS=90
DEFAULT_FIRST_TURN_TIME_SECONDS=120
MIN_PLAYERS_TO_START=4
```

### Frontend

El frontend usa variables de entorno de Vite. Crear archivo `.env` en la carpeta `frontend`:

## 🚀 Deployment

El proyecto está listo para ser deployado en producción usando Render (backend) y Vercel (frontend).

### Quick Start

1. **Backend en Render:**
   - Conecta tu repositorio en [Render](https://render.com)
   - Render detectará automáticamente `backend/render.yaml`
   - Configura `CORS_ORIGIN` con la URL de tu frontend

2. **Frontend en Vercel:**
   - Conecta tu repositorio en [Vercel](https://vercel.com)
   - Configura las variables de entorno:
     - `VITE_API_URL`: URL de tu backend en Render
     - `VITE_SOCKET_URL`: URL de tu backend en Render

### Documentación Completa

Para instrucciones detalladas de deployment, consulta [DEPLOYMENT.md](./DEPLOYMENT.md).

La guía incluye:
- ✅ Configuración paso a paso para Render y Vercel
- ✅ Variables de entorno necesarias
- ✅ Troubleshooting común
- ✅ Configuración de dominios personalizados
- ✅ Monitoreo y logs


```bash
cd frontend
cp .env.example .env
```

Editar `.env`:

```env
# URL del backend
VITE_API_URL=http://localhost:3000

# URL de Socket.io
VITE_SOCKET_URL=http://localhost:3000
```

## 🎮 Ejecución

### Modo Desarrollo

#### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

El servidor estará disponible en `http://localhost:3000`

#### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Modo Producción

#### Backend
```bash
cd backend
npm run build
npm start
```

#### Frontend
```bash
cd frontend
npm run build
npm run preview
```

## 📁 Estructura del Proyecto

```
codigo-secreto/
├── backend/
│   ├── src/
│   │   ├── config/          # Configuración (env.ts)
│   │   ├── models/          # Modelos de datos
│   │   ├── services/        # Lógica de negocio
│   │   ├── sockets/         # Manejadores de Socket.io
│   │   ├── utils/           # Utilidades y constantes
│   │   └── index.ts         # Punto de entrada
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/      # Componentes React
│   │   │   ├── ui/          # Componentes base (Button, Input, etc.)
│   │   │   ├── lobby/       # Componentes del lobby
│   │   │   ├── game/        # Componentes del juego
│   │   │   ├── hud/         # HUD (Timer, ScoreBoard, etc.)
│   │   │   └── layout/      # Layouts (MainLayout, GameView)
│   │   ├── store/           # Zustand stores
│   │   ├── hooks/           # Custom hooks
│   │   ├── types/           # Definiciones de tipos
│   │   ├── utils/           # Utilidades
│   │   ├── App.tsx          # Componente raíz
│   │   ├── main.tsx         # Punto de entrada
│   │   └── index.css        # Estilos globales
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── tailwind.config.ts
│
├── PLAN_ARQUITECTURA.md     # Documentación de arquitectura
├── PLAN_IMPLEMENTACION.md   # Plan de implementación
└── README.md                # Este archivo
```

## 🎲 Cómo Jugar

### Crear una Sala

1. Abre la aplicación en tu navegador
2. Ingresa tu nombre
3. Haz clic en "Crear Sala"
4. Opcionalmente, establece una contraseña
5. Comparte el código de sala con otros jugadores

### Unirse a una Sala

1. Ingresa tu nombre
2. Ingresa el código de sala
3. Si la sala tiene contraseña, ingrésala
4. Haz clic en "Unirse"

### Configurar el Juego

1. Selecciona tu equipo (Rojo o Azul)
2. Selecciona tu rol:
   - **Spymaster** 👁️: Da pistas a tu equipo
   - **Operativo** 🎯: Adivina las palabras
3. El administrador puede configurar:
   - Tiempo de turno
   - Tiempo del primer turno

### Jugar

#### Como Spymaster:
1. Observa el tablero con los colores revelados
2. Piensa en una palabra que relacione varias palabras de tu equipo
3. Da una pista: palabra + número de palabras relacionadas
4. Observa cómo tu equipo adivina

#### Como Operativo:
1. Escucha la pista de tu Spymaster
2. Selecciona las palabras que crees que corresponden
3. Evita las palabras del equipo contrario
4. ¡Cuidado con el asesino! 💀

### Ganar

- Revela todas las palabras de tu equipo antes que el otro
- O el equipo contrario revela al asesino

## 👨‍💻 Desarrollo

### Comandos Útiles

#### Backend
```bash
# Desarrollo con hot reload
npm run dev

# Compilar TypeScript
npm run build

# Ejecutar en producción
npm start

# Linting
npm run lint

# Formatear código
npm run format
```

#### Frontend
```bash
# Desarrollo con hot reload
npm run dev

# Compilar para producción
npm run build

# Preview de producción
npm run preview

# Linting
npm run lint

# Type checking
npm run type-check
```

### Agregar Nuevas Palabras

Edita `backend/src/utils/wordBank.ts` y agrega palabras al array `WORD_BANK`.

### Personalizar Estilos

Los estilos globales están en `frontend/src/index.css`. Usa las variables CSS para mantener consistencia:

```css
:root {
  --color-primary: #3b82f6;
  --color-red-team: #ef4444;
  --color-blue-team: #3b82f6;
  /* ... más variables */
}
```

## 📜 Scripts Disponibles

### Backend

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Inicia el servidor en modo desarrollo |
| `npm run build` | Compila TypeScript a JavaScript |
| `npm start` | Inicia el servidor en producción |
| `npm run lint` | Ejecuta ESLint |
| `npm run format` | Formatea el código con Prettier |

### Frontend

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Inicia Vite dev server |
| `npm run build` | Compila para producción |
| `npm run preview` | Preview de la build de producción |
| `npm run lint` | Ejecuta ESLint |
| `npm run type-check` | Verifica tipos de TypeScript |

## 🐛 Solución de Problemas

### El backend no inicia

- Verifica que el puerto 3000 no esté en uso
- Asegúrate de tener Node.js 18+ instalado
- Revisa el archivo `.env`

### El frontend no se conecta al backend

- Verifica que el backend esté corriendo
- Revisa la variable `VITE_SOCKET_URL` en `.env`
- Verifica la configuración de CORS en el backend

### Errores de TypeScript

- Ejecuta `npm install` en ambas carpetas
- Verifica que las versiones de Node y npm sean correctas
- Ejecuta `npm run type-check` para ver errores específicos

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👏 Créditos

- Inspirado en el juego de mesa **Codenames** de Vlaada Chvátil
- Desarrollado con ❤️ por [Tu Nombre]

## 📞 Contacto

- GitHub: [@tu-usuario](https://github.com/tu-usuario)
- Email: tu-email@ejemplo.com

---

**¡Disfruta jugando Código Secreto!** 🎉