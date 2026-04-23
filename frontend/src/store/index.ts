/**
 * Exportaciones centralizadas de todos los stores
 */

// Game Store
export {
  useGameStore,
  selectBoard,
  selectClueHistory,
  selectCurrentClue,
  selectGameStats,
  selectIsSpymasterPhase,
  selectIsOperativePhase,
} from './gameStore';

// Room Store
export {
  useRoomStore,
  selectRoomId,
  selectIsPrivate,
  selectConfig,
  selectConfigLocked,
  selectHistory,
  selectCurrentPlayerId,
  selectCurrentPlayerName,
} from './roomStore';

// UI Store
export {
  useUIStore,
  selectActiveModal,
  selectModalData,
  selectToasts,
  selectTheme,
  selectIsLoading,
  selectLoadingMessage,
  selectOrientation,
  selectIsSidebarOpen,
  selectIsUserMenuOpen,
  useIsModalOpen,
  useHasToasts,
  useIsDarkTheme,
  useIsLandscape,
} from './uiStore';

export type {
  Toast,
  ToastType,
  ModalType,
  Theme,
  Orientation,
} from './uiStore';

// Config Store
export {
  useConfigStore,
  selectConfig as selectGameConfig,
  selectTempConfig,
  selectTurnTime,
  selectFirstTurnTime,
  selectCustomWordBank,
  selectReplaceDefaultWordBank,
  selectLimitRule,
  useFormattedConfig,
  useHasConfigChanges,
  useConfigSummary,
} from './configStore';

// Made with Bob