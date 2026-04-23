# 🎮 Código Secreto - Backend

Backend del juego multijugador Código Secreto, construido con Node.js, Express, Socket.io y TypeScript.

## 📋 Requisitos

- Node.js >= 18.0.0
- npm o yarn

## 🚀 Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Crear archivo `.env` basado en `.env.example`:
```bash
cp .env.example .env
```

3. Configurar variables de entorno en `.env`:
```env
PORT=3000
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
MAX_ROOMS=100
```

## 💻 Desarrollo

Iniciar servidor en modo desarrollo (con hot reload):
```bash
npm run dev
```

El servidor estará disponible en `http://localhost:3000`

## 🏗️ Compilación

Compilar TypeScript a JavaScript:
```bash
npm run build
```

Los archivos compilados se generarán en la carpeta `dist/`

## 🎯 Producción

Iniciar servidor en modo producción:
```bash
npm start
```

**Nota:** Asegúrate de compilar el proyecto antes con `npm run build`

## 📁 Estructura del Proyecto

```
backend/
├── src/
│   ├── config/          # Configuración y variables de entorno
│   ├── models/          # Modelos e interfaces TypeScript
│   ├── services/        # Lógica de negocio
│   ├── sockets/         # Manejadores de Socket.io
│   ├── utils/           # Utilidades y helpers
│   └── index.ts         # Punto de entrada
├── .env.example         # Ejemplo de variables de entorno
├── package.json         # Dependencias y scripts
├── tsconfig.json        # Configuración de TypeScript
└── README.md           # Este archivo
```

## 🔧 Scripts Disponibles

- `npm run dev` - Inicia el servidor en modo desarrollo con hot reload
- `npm run build` - Compila TypeScript a JavaScript
- `npm start` - Inicia el servidor en modo producción
- `npm run type-check` - Verifica tipos de TypeScript sin compilar

## 🌐 Variables de Entorno

| Variable | Descripción | Valor por defecto |
|----------|-------------|-------------------|
| `PORT` | Puerto del servidor | `3000` |
| `FRONTEND_URL` | URL del frontend (para CORS) | `http://localhost:5173` |
| `NODE_ENV` | Entorno de ejecución | `development` |
| `MAX_ROOMS` | Límite de salas simultáneas | `100` |

## 📡 Eventos de Socket.io

### Eventos del Cliente → Servidor

- `room:create` - Crear una nueva sala
- `room:join` - Unirse a una sala existente
- `room:leave` - Salir de una sala
- `config:update` - Actualizar configuración del juego
- `team:assign` - Asignar equipo a un jugador
- `role:assign` - Asignar rol a un jugador
- `game:start` - Iniciar partida
- `clue:submit` - Enviar pista (Spymaster)
- `card:reveal` - Revelar carta (Operative)
- `lobby:return` - Volver al lobby

### Eventos del Servidor → Cliente

- `room:created` - Sala creada exitosamente
- `room:joined` - Unido a sala exitosamente
- `room:updated` - Estado de sala actualizado
- `player:joined` - Nuevo jugador se unió
- `player:left` - Jugador salió
- `config:updated` - Configuración actualizada
- `game:started` - Partida iniciada
- `clue:submitted` - Pista enviada
- `card:revealed` - Carta revelada
- `turn:changed` - Cambio de turno
- `game:over` - Partida terminada
- `timer:tick` - Actualización del temporizador
- `error` - Error en operación

## 🎲 Características Implementadas

### Fase 1: Backend Base ✅

- ✅ Configuración de proyecto (package.json, tsconfig.json)
- ✅ Validación de variables de entorno
- ✅ Modelos de datos (Room, Player, GameState, GameConfig)
- ✅ Constantes del juego
- ✅ Banco de palabras (260+ palabras en español)
- ✅ Sistema de tracking de palabras usadas
- ✅ Generador de tableros
- ✅ Gestor de temporizadores por sala
- ✅ Utilidades de hashing (bcrypt)

### Próximas Fases

- ⏳ Fase 2: Backend Lógica (GameService, RoomManager)
- ⏳ Fase 3: Backend Sockets (Manejadores de eventos)
- ⏳ Fase 4: Servidor principal (index.ts)

## 🔒 Seguridad

- Contraseñas hasheadas con bcrypt (10 rondas)
- Validación estricta de TypeScript
- CORS configurado para frontend específico
- Límite de salas simultáneas
- Limpieza automática de salas inactivas

## 📝 Notas de Desarrollo

- TypeScript en modo estricto activado
- Sin uso de `any` implícito
- Todas las constantes centralizadas
- Código documentado con JSDoc
- Arquitectura modular y escalable

## 🐛 Solución de Problemas

### Error: "Cannot find module 'dotenv'"

Asegúrate de haber instalado las dependencias:
```bash
npm install
```

### Error: "Port 3000 is already in use"

Cambia el puerto en el archivo `.env`:
```env
PORT=3001
```

### Errores de TypeScript

Verifica que todas las dependencias estén instaladas:
```bash
npm install
npm run type-check
```

## 📄 Licencia

MIT

## 👥 Contribución

Este es un proyecto educativo. Para contribuir, por favor abre un issue o pull request.