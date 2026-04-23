# 🎯 Plan de Implementación - Código Secreto Multijugador

## 📋 Decisiones Técnicas Confirmadas

### Stack y Herramientas
- **Backend**: Node.js + Express + Socket.io + TypeScript (Render)
- **Frontend**: React 18 + Vite + TypeScript + Tailwind v4 (Vercel)
- **Estado**: Zustand (4 stores separados)
- **Iconografía**: Solo Lucide React (sin emojis)
- **Routing**: Estado condicional simple (sin React Router)
- **Testing**: No incluido (solo implementación funcional)

### Arquitectura de Comunicación
- Socket.io con eventos granulares
- Backend = source of truth
- Frontend nunca emite directamente desde componentes
- Reconexión con backoff exponencial

### Responsive Design
- Mobile-first obligatorio
- Layout con 3 zonas fijas (GameBar + Board + Controls)
- Tipografía fluida con clamp()
- Breakpoints: mobile/tablet/desktop

---

## 📁 Estructura de Archivos

### Backend (`/backend`)
```
backend/
├── src/
│   ├── config/
│   │   └── env.ts
│   ├── models/
│   │   ├── GameConfig.ts
│   │   ├── Room.ts
│   │   ├── Player.ts
│   │   └── GameState.ts
│   ├── services/
│   │   ├── GameService.ts
│   │   └── RoomManager.ts
│   ├── sockets/
│   │   ├── socketHandlers.ts
│   │   └── roomEvents.ts
│   ├── utils/
│   │   ├── boardGenerator.ts
│   │   ├── wordBank.ts (250+ palabras)
│   │   ├── timerManager.ts
│   │   ├── hashUtils.ts
│   │   ├── wordTracker.ts
│   │   └── constants.ts
│   └── index.ts
├── .env.example
├── package.json
├── tsconfig.json
└── README.md
```

### Frontend (`/frontend`)
```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/ (Radix/Shadcn base)
│   │   ├── game/ (Board, Card, Clue, etc.)
│   │   ├── layout/ (Header, GameBar, BottomSheet, etc.)
│   │   ├── lobby/ (Home, Create, Join, RoomLobby, etc.)
│   │   ├── config/ (GameConfigPanel, TimerConfig, etc.)
│   │   ├── hud/ (ScoreTracker, TurnTimer, etc.)
│   │   └── endgame/ (EndGameOverlay, FinalBoard, etc.)
│   ├── hooks/
│   │   ├── useSocket.ts
│   │   ├── useOrientation.ts
│   │   ├── useTheme.ts
│   │   └── useGameActions.ts
│   ├── store/
│   │   ├── gameStore.ts
│   │   ├── roomStore.ts
│   │   ├── uiStore.ts
│   │   └── configStore.ts
│   ├── types/
│   │   ├── game.types.ts
│   │   ├── socket.types.ts
│   │   ├── ui.types.ts
│   │   └── config.types.ts
│   ├── utils/
│   │   ├── formatters.ts
│   │   ├── validators.ts
│   │   ├── constants.ts
│   │   └── socketClient.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── theme.css
├── .env.example
├── package.json
├── tsconfig.json
├── vite.config.ts
└── vercel.json
```

---

## 🔄 Orden de Implementación

### Fase 1: Backend Base
1. package.json + tsconfig.json + .env.example
2. /config/env.ts (validación de variables)
3. /models/* (interfaces TypeScript)
4. /utils/constants.ts
5. /utils/wordBank.ts (250+ palabras en español)
6. /utils/wordTracker.ts
7. /utils/boardGenerator.ts
8. /utils/timerManager.ts
9. /utils/hashUtils.ts

### Fase 2: Backend Lógica
10. /services/GameService.ts (motor de reglas)
11. /services/RoomManager.ts (gestión de salas)
12. /sockets/socketHandlers.ts
13. /sockets/roomEvents.ts
14. index.ts (servidor principal)

### Fase 3: Frontend Base
15. package.json + tsconfig.json + vite.config.ts
16. theme.css (Tailwind v4 + variables CSS)
17. /types/* (todos los tipos)
18. /utils/constants.ts
19. /utils/socketClient.ts
20. /utils/formatters.ts + validators.ts

### Fase 4: Frontend Estado
21. /store/gameStore.ts
22. /store/roomStore.ts
23. /store/uiStore.ts
24. /store/configStore.ts

### Fase 5: Frontend Hooks
25. /hooks/useSocket.ts
26. /hooks/useOrientation.ts
27. /hooks/useTheme.ts
28. /hooks/useGameActions.ts

### Fase 6: Frontend UI Base
29. /components/ui/* (Button, Input, Dialog, Badge, Tooltip, Toggle, Slider, Switch)

### Fase 7: Frontend Lobby
30. /components/lobby/HomeScreen.tsx
31. /components/lobby/CreateRoomForm.tsx
32. /components/lobby/JoinRoomForm.tsx
33. /components/lobby/RoomPasswordDialog.tsx
34. /components/lobby/RoomLobby.tsx
35. /components/lobby/PlayerList.tsx
36. /components/lobby/TeamAssignment.tsx

### Fase 8: Frontend Configuración
37. /components/config/GameConfigPanel.tsx
38. /components/config/TimerConfig.tsx
39. /components/config/WordBankConfig.tsx
40. /components/config/RuleConfig.tsx

### Fase 9: Frontend HUD
41. /components/hud/GameBar.tsx
42. /components/hud/ScoreTracker.tsx
43. /components/hud/RoomHistory.tsx
44. /components/hud/TurnTimer.tsx
45. /components/hud/TeamStatus.tsx
46. /components/hud/RoomIdBadge.tsx

### Fase 10: Frontend Juego
47. /components/game/Board.tsx
48. /components/game/Card.tsx
49. /components/game/ClueInput.tsx
50. /components/game/ClueHistory.tsx
51. /components/game/RoleTag.tsx
52. /components/game/AssassinCard.tsx
53. /components/game/SpymasterView.tsx
54. /components/game/AgentView.tsx

### Fase 11: Frontend Fin de Partida
55. /components/endgame/EndGameOverlay.tsx
56. /components/endgame/FinalBoard.tsx
57. /components/endgame/ReturnToLobbyControls.tsx

### Fase 12: Frontend Layout
58. /components/layout/Header.tsx
59. /components/layout/BottomSheet.tsx
60. /components/layout/Sidebar.tsx
61. /components/layout/OrientationGuard.tsx

### Fase 13: Frontend App
62. App.tsx (routing condicional + lógica principal)
63. main.tsx (entry point)

### Fase 14: Configuración de Despliegue
64. vercel.json
65. .env.example (ambos proyectos)
66. README.md (ambos proyectos)

### Fase 15: Revisión Final
67. Verificar accesibilidad (ARIA, contraste, teclado)
68. Verificar responsive (mobile/tablet/desktop)
69. Verificar calidad de código (ESLint, TypeScript strict)

---

## 🎮 Flujos Principales

### 1. Creación de Sala
```
Usuario → Nombre + "Crear Sala" → Backend genera ID 4 dígitos
→ Público/Privado → Si privado: contraseña (hash bcrypt)
→ Backend crea Room + asigna ADMIN → Redirige a Lobby
```

### 2. Unirse a Sala
```
Usuario → Nombre + ID sala → Backend valida sala existe
→ Si privada: modal contraseña → Backend valida hash
→ Backend añade jugador → Broadcast player_joined → Redirige a Lobby
```

### 3. Configuración Pre-Partida (ADMIN)
```
Lobby → Panel Config → Tiempo turno + Tiempo 1er turno
→ Banco palabras (agregar/reemplazar) → Regla límite (toggle)
→ Asignar equipos (drag & drop) → Asignar Spymasters
→ Validar (min 1 por equipo + 1 Spymaster c/u) → "Iniciar Partida"
```

### 4. Generación de Tablero
```
Backend valida equipos + banco (min 25 palabras disponibles)
→ WordTracker filtra usadas → getRandomWords(25)
→ Asignar colores: 9/8/7/1 → Shuffle → Registrar usadas
→ Iniciar timer (firstTurnTime) → Broadcast game:started
```

### 5. Turno Spymaster
```
SpymasterView (colores visibles) → Input pista + número
→ Validar palabra no en tablero → Emit submit_clue
→ Backend actualiza clue + history → Cambiar a 'operative'
→ Reset timer (turnTime) → Broadcast clue:submitted + turn:changed
```

### 6. Turno Agentes
```
AgentView (sin colores) → Click carta → Emit reveal_card
→ Backend valida + procesa:
  - Propia: +10s timer, seguir (según límite)
  - Neutral: cambiar turno
  - Enemiga: revelar + cambiar turno
  - Asesina: GAME OVER
→ Broadcast card:revealed → Si victoria: game:over
```

### 7. Modo Solitario
```
1 jugador → Secuencia: Líder Rojo → Agente Rojo → Líder Azul → Agente Azul
→ Visibilidad estricta por rol → Transición con overlay 2s
→ Backend emite role:change → Frontend actualiza vista
```

### 8. Fin de Partida
```
Victoria/Derrota → Backend emite game:over
→ EndGameOverlay + tablero revelado → Actualizar historial sala
→ Botones: "Volver al lobby" (individual) + "Volver todos" (ADMIN broadcast)
→ Backend emite config:unlocked
```

---

## 🔑 Constantes Clave

```typescript
// Backend y Frontend
MAX_PLAYERS_PER_ROOM = 8
TIMER_WARNING_SECONDS = 10
TIMER_DANGER_SECONDS = 5
TIMER_ULTIMATUM_SECONDS = 5
TIMER_BONUS_ON_CORRECT = 10
ROOM_CLEANUP_DELAY_MS = 600_000
MAX_ROOMS = 100
MIN_WORD_BANK_SIZE = 25
DEFAULT_WORD_BANK_SIZE = 250
DEFAULT_TURN_TIME_SECONDS = 90
DEFAULT_FIRST_TURN_TIME_SECONDS = 120
ROOM_ID_MIN = 1000
ROOM_ID_MAX = 9999
RECONNECT_TIMEOUT_MS = 30_000
```

---

## 🎨 Sistema de Theming

### Variables CSS (theme.css)
```css
@theme {
  /* Equipos */
  --color-team-red: #DC2626;
  --color-team-blue: #2563EB;
  
  /* Cartas */
  --color-card-hidden-bg: #F9FAFB;
  --color-card-neutral: #9CA3AF;
  --color-card-assassin-bg: #111827;
  
  /* Timer */
  --color-timer-normal: #10B981;
  --color-timer-warning: #F59E0B;
  --color-timer-danger: #EF4444;
  
  /* Tipografía fluida */
  --font-size-card: clamp(0.5rem, 1.8vw + 0.3vh, 1.1rem);
  
  /* Safe areas */
  --spacing-safe-bottom: calc(env(safe-area-inset-bottom) + 1rem);
  --spacing-safe-top: calc(env(safe-area-inset-top) + 0.5rem);
}

/* Modo oscuro */
[data-theme="dark"] {
  --color-card-hidden-bg: #1F2937;
  /* ... resto de variables oscuras */
}
```

---

## 🚀 Variables de Entorno

### Backend (.env.example)
```
PORT=3000
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
MAX_ROOMS=100
```

### Frontend (.env.example)
```
VITE_BACKEND_URL=http://localhost:3000
```

---

## ✅ Checklist de Calidad

- [ ] TypeScript strict mode activado
- [ ] Sin `any` implícito
- [ ] Sin valores hardcodeados
- [ ] Todas las variables CSS en theme.css
- [ ] CORS configurado correctamente
- [ ] Reconexión con backoff implementada
- [ ] Responsive mobile-first verificado
- [ ] Accesibilidad WCAG AA
- [ ] Navegación por teclado funcional
- [ ] Modo claro y oscuro completos
- [ ] Safe areas iOS/Android respetadas
- [ ] Gestos móviles manejados
- [ ] Timer por sala (no global)
- [ ] Palabras usadas trackeadas
- [ ] Contraseñas hasheadas (bcrypt)
- [ ] Admin transferible
- [ ] Modo solitario funcional
- [ ] Historial de sala persistente

---

**Estado**: Plan completo - Listo para implementación
**Próximo paso**: Cambiar a modo Code para comenzar implementación