import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { GameConfig } from '@/types';
import {
  DEFAULT_TURN_TIME_SECONDS,
  DEFAULT_FIRST_TURN_TIME_SECONDS,
  MIN_TURN_TIME_SECONDS,
  MAX_TURN_TIME_SECONDS,
  MIN_FIRST_TURN_TIME_SECONDS,
  MAX_FIRST_TURN_TIME_SECONDS,
} from '@/utils/constants';

/**
 * Estado del store de configuración
 */
interface ConfigStoreState {
  // Configuración del juego
  config: GameConfig;
  
  // Configuración temporal (antes de crear/actualizar sala)
  tempConfig: GameConfig;
  
  // Acciones
  setConfig: (config: GameConfig) => void;
  updateConfig: (updates: Partial<GameConfig>) => void;
  setTempConfig: (config: GameConfig) => void;
  updateTempConfig: (updates: Partial<GameConfig>) => void;
  resetConfig: () => void;
  resetTempConfig: () => void;
  applyTempConfig: () => void;
  
  // Acciones específicas
  setTurnTime: (turnTime: number) => void;
  setFirstTurnTime: (firstTurnTime: number) => void;
  setCustomWordBank: (words: string[]) => void;
  toggleReplaceDefaultWordBank: () => void;
  toggleLimitRule: () => void;
  
  // Validaciones
  isConfigValid: () => boolean;
  getConfigErrors: () => string[];
}

/**
 * Configuración por defecto
 */
const DEFAULT_CONFIG: GameConfig = {
  turnTimeSeconds: DEFAULT_TURN_TIME_SECONDS,
  firstTurnTimeSeconds: DEFAULT_FIRST_TURN_TIME_SECONDS,
  customWordBank: undefined,
  replaceDefaultWordBank: false,
  limitRule: true,
};

/**
 * Validar configuración
 */
const validateConfig = (config: GameConfig): string[] => {
  const errors: string[] = [];
  
  // Validar turnTimeSeconds
  if (config.turnTimeSeconds < MIN_TURN_TIME_SECONDS) {
    errors.push(`El tiempo de turno debe ser al menos ${MIN_TURN_TIME_SECONDS} segundos`);
  }
  if (config.turnTimeSeconds > MAX_TURN_TIME_SECONDS) {
    errors.push(`El tiempo de turno no puede exceder ${MAX_TURN_TIME_SECONDS} segundos`);
  }
  
  // Validar firstTurnTimeSeconds
  if (config.firstTurnTimeSeconds < MIN_FIRST_TURN_TIME_SECONDS) {
    errors.push(`El tiempo del primer turno debe ser al menos ${MIN_FIRST_TURN_TIME_SECONDS} segundos`);
  }
  if (config.firstTurnTimeSeconds > MAX_FIRST_TURN_TIME_SECONDS) {
    errors.push(`El tiempo del primer turno no puede exceder ${MAX_FIRST_TURN_TIME_SECONDS} segundos`);
  }
  
  // Validar customWordBank si está presente
  if (config.customWordBank && config.customWordBank.length > 0) {
    if (config.customWordBank.length < 25) {
      errors.push('El banco de palabras personalizado debe tener al menos 25 palabras');
    }
  }
  
  return errors;
};

/**
 * Store de Zustand para la configuración del juego
 * Persiste la configuración en localStorage
 */
export const useConfigStore = create<ConfigStoreState>()(
  persist(
    (set, get) => ({
      // Estado inicial
      config: DEFAULT_CONFIG,
      tempConfig: DEFAULT_CONFIG,
      
      // Acciones
      setConfig: (config) => {
        set({ config });
      },
      
      updateConfig: (updates) => {
        set((state) => ({
          config: { ...state.config, ...updates },
        }));
      },
      
      setTempConfig: (tempConfig) => {
        set({ tempConfig });
      },
      
      updateTempConfig: (updates) => {
        set((state) => ({
          tempConfig: { ...state.tempConfig, ...updates },
        }));
      },
      
      resetConfig: () => {
        set({ config: DEFAULT_CONFIG });
      },
      
      resetTempConfig: () => {
        set({ tempConfig: DEFAULT_CONFIG });
      },
      
      applyTempConfig: () => {
        const { tempConfig } = get();
        set({ config: tempConfig });
      },
      
      // Acciones específicas
      setTurnTime: (turnTime) => {
        set((state) => ({
          tempConfig: { ...state.tempConfig, turnTimeSeconds: turnTime },
        }));
      },
      
      setFirstTurnTime: (firstTurnTime) => {
        set((state) => ({
          tempConfig: { ...state.tempConfig, firstTurnTimeSeconds: firstTurnTime },
        }));
      },
      
      setCustomWordBank: (words) => {
        set((state) => ({
          tempConfig: { ...state.tempConfig, customWordBank: words },
        }));
      },
      
      toggleReplaceDefaultWordBank: () => {
        set((state) => ({
          tempConfig: {
            ...state.tempConfig,
            replaceDefaultWordBank: !state.tempConfig.replaceDefaultWordBank,
          },
        }));
      },
      
      toggleLimitRule: () => {
        set((state) => ({
          tempConfig: {
            ...state.tempConfig,
            limitRule: !state.tempConfig.limitRule,
          },
        }));
      },
      
      // Validaciones
      isConfigValid: () => {
        const { tempConfig } = get();
        return validateConfig(tempConfig).length === 0;
      },
      
      getConfigErrors: () => {
        const { tempConfig } = get();
        return validateConfig(tempConfig);
      },
    }),
    {
      name: 'codigo-secreto-config',
      partialize: (state) => ({
        config: state.config,
      }),
    }
  )
);

/**
 * Selectores específicos para usar en componentes
 */
export const selectConfig = (state: ConfigStoreState) => state.config;
export const selectTempConfig = (state: ConfigStoreState) => state.tempConfig;
export const selectTurnTime = (state: ConfigStoreState) => state.tempConfig.turnTimeSeconds;
export const selectFirstTurnTime = (state: ConfigStoreState) => state.tempConfig.firstTurnTimeSeconds;
export const selectCustomWordBank = (state: ConfigStoreState) => state.tempConfig.customWordBank;
export const selectReplaceDefaultWordBank = (state: ConfigStoreState) => state.tempConfig.replaceDefaultWordBank;
export const selectLimitRule = (state: ConfigStoreState) => state.tempConfig.limitRule;

/**
 * Hook para obtener la configuración formateada
 */
export const useFormattedConfig = () => {
  return useConfigStore((state) => {
    const { config } = state;
    
    return {
      turnTimeText: `${config.turnTimeSeconds}s`,
      firstTurnTimeText: `${config.firstTurnTimeSeconds}s`,
      wordBankText: config.customWordBank
        ? `Personalizado (${config.customWordBank.length} palabras)`
        : 'Banco por defecto',
      limitRuleText: config.limitRule ? 'Regla de límite activa' : 'Sin límite de intentos',
    };
  });
};

/**
 * Hook para verificar si la configuración temporal ha cambiado
 */
export const useHasConfigChanges = (): boolean => {
  return useConfigStore((state) => {
    const { config, tempConfig } = state;
    
    return (
      config.turnTimeSeconds !== tempConfig.turnTimeSeconds ||
      config.firstTurnTimeSeconds !== tempConfig.firstTurnTimeSeconds ||
      config.replaceDefaultWordBank !== tempConfig.replaceDefaultWordBank ||
      config.limitRule !== tempConfig.limitRule ||
      JSON.stringify(config.customWordBank) !== JSON.stringify(tempConfig.customWordBank)
    );
  });
};

/**
 * Hook para obtener el resumen de la configuración
 */
export const useConfigSummary = () => {
  return useConfigStore((state) => {
    const { config } = state;
    
    const items: string[] = [];
    
    items.push(`Turno: ${config.turnTimeSeconds}s`);
    items.push(`Primer turno: ${config.firstTurnTimeSeconds}s`);
    
    if (config.customWordBank) {
      items.push(`Palabras: ${config.customWordBank.length} personalizadas`);
    } else {
      items.push('Palabras: Banco por defecto');
    }
    
    if (config.limitRule) {
      items.push('Con límite de intentos');
    }
    
    return items;
  });
};

// Made with Bob
