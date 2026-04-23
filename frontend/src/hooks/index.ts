/**
 * Exportaciones centralizadas de todos los hooks personalizados
 */

// Socket Hook
export { useSocket } from './useSocket';

// Orientation Hooks
export {
  useOrientation,
  useLockOrientation,
  useOrientationInfo,
  useIsMobile,
} from './useOrientation';

// Theme Hooks
export {
  useTheme,
  useThemeColors,
  useSystemThemePreference,
  useElementTheme,
  useThemeClass,
  useThemeTransition,
} from './useTheme';

// Game Actions Hooks
export {
  useGameActions,
  useRoomActions,
} from './useGameActions';

// Made with Bob