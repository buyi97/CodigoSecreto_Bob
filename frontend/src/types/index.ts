/**
 * Exportación centralizada de todos los tipos
 */

// Game types
export type {
  Team,
  Role,
  CardType,
  Card,
  Clue,
  TurnPhase,
  TurnState,
  GameOverReason,
  GameResult,
  GameStats,
  GameState,
  Player,
  GameConfig,
  GameHistory,
  Room,
  TimerInfo,
} from './game.types';

// Socket types
export type {
  ClientToServerEvents,
  ServerToClientEvents,
  SocketConnectionState,
  SocketConnectionInfo,
  ReconnectionOptions,
} from './socket.types';

// UI types
export type {
  AppView,
  ModalState,
  ToastState,
  Theme,
  Orientation,
  ScreenSize,
  LoadingState,
  BottomSheetState,
  AccessibilitySettings,
  UserPreferences,
} from './ui.types';

// Config types
export type {
  ValidationResult,
  ValueRange,
  TimerConfig,
  WordBankConfig,
  RoomConfig,
  PlayerConfig,
  AppConfig,
} from './config.types';

export { CONFIG_CONSTANTS } from './config.types';

// Made with Bob
