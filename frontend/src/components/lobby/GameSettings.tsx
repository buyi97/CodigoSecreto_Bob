import React, { useState } from 'react';
import { useConfigStore } from '@/store/configStore';
import { useRoomStore } from '@/store/roomStore';
import { useSocket } from '@/hooks/useSocket';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/utils/formatters';
import {
  MIN_TURN_TIME_SECONDS,
  MAX_TURN_TIME_SECONDS,
  MIN_FIRST_TURN_TIME_SECONDS,
  MAX_FIRST_TURN_TIME_SECONDS,
} from '@/utils/constants';

/**
 * Props del componente GameSettings
 */
export interface GameSettingsProps {
  className?: string;
}

/**
 * Componente GameSettings - Configuración del juego
 */
export const GameSettings: React.FC<GameSettingsProps> = ({ className }) => {
  const socket = useSocket();
  const isAdmin = useRoomStore((state) => state.isCurrentPlayerAdmin());
  const configLocked = useRoomStore((state) => state.room?.configLocked ?? false);
  const roomConfig = useRoomStore((state) => state.room?.config);
  
  const tempConfig = useConfigStore((state) => state.tempConfig);
  const setTurnTime = useConfigStore((state) => state.setTurnTime);
  const setFirstTurnTime = useConfigStore((state) => state.setFirstTurnTime);
  const resetTempConfig = useConfigStore((state) => state.resetTempConfig);
  const getConfigErrors = useConfigStore((state) => state.getConfigErrors);
  
  const [hasChanges, setHasChanges] = useState(false);
  
  // Sincronizar con la configuración de la sala
  React.useEffect(() => {
    if (roomConfig) {
      setTurnTime(roomConfig.turnTimeSeconds);
      setFirstTurnTime(roomConfig.firstTurnTimeSeconds);
      setHasChanges(false);
    }
  }, [roomConfig, setTurnTime, setFirstTurnTime]);
  
  const handleTurnTimeChange = (value: string) => {
    const numValue = parseInt(value, 10);
    if (!isNaN(numValue)) {
      setTurnTime(numValue);
      setHasChanges(true);
    }
  };
  
  const handleFirstTurnTimeChange = (value: string) => {
    const numValue = parseInt(value, 10);
    if (!isNaN(numValue)) {
      setFirstTurnTime(numValue);
      setHasChanges(true);
    }
  };
  
  const handleSave = () => {
    const errors = getConfigErrors();
    if (errors.length > 0) {
      return;
    }
    
    socket.updateConfig(tempConfig);
    setHasChanges(false);
  };
  
  const handleReset = () => {
    if (roomConfig) {
      setTurnTime(roomConfig.turnTimeSeconds);
      setFirstTurnTime(roomConfig.firstTurnTimeSeconds);
      setHasChanges(false);
    } else {
      resetTempConfig();
      setHasChanges(false);
    }
  };
  
  const errors = getConfigErrors();
  const canSave = isAdmin && !configLocked && hasChanges && errors.length === 0;
  
  if (!isAdmin) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle>Configuración del Juego</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Tiempo de Turno
              </label>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">
                {roomConfig?.turnTimeSeconds || 90}s
              </p>
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Tiempo del Primer Turno
              </label>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">
                {roomConfig?.firstTurnTimeSeconds || 120}s
              </p>
            </div>
            
            <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                ℹ️ Solo el administrador puede cambiar la configuración.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }
  
  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Configuración del Juego</CardTitle>
          {configLocked && (
            <Badge variant="warning" size="sm">
              Bloqueado
            </Badge>
          )}
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-6">
          {/* Tiempo de Turno */}
          <div>
            <Input
              type="number"
              label="Tiempo de Turno (segundos)"
              value={tempConfig.turnTimeSeconds}
              onChange={(e) => handleTurnTimeChange(e.target.value)}
              min={MIN_TURN_TIME_SECONDS}
              max={MAX_TURN_TIME_SECONDS}
              disabled={configLocked}
              helperText={`Entre ${MIN_TURN_TIME_SECONDS} y ${MAX_TURN_TIME_SECONDS} segundos`}
              error={errors.some(e => e.includes('turno'))}
              errorMessage={errors.find(e => e.includes('turno'))}
            />
          </div>
          
          {/* Tiempo del Primer Turno */}
          <div>
            <Input
              type="number"
              label="Tiempo del Primer Turno (segundos)"
              value={tempConfig.firstTurnTimeSeconds}
              onChange={(e) => handleFirstTurnTimeChange(e.target.value)}
              min={MIN_FIRST_TURN_TIME_SECONDS}
              max={MAX_FIRST_TURN_TIME_SECONDS}
              disabled={configLocked}
              helperText={`Entre ${MIN_FIRST_TURN_TIME_SECONDS} y ${MAX_FIRST_TURN_TIME_SECONDS} segundos. El primer turno suele ser más largo.`}
              error={errors.some(e => e.includes('primer turno'))}
              errorMessage={errors.find(e => e.includes('primer turno'))}
            />
          </div>
          
          {/* Información adicional */}
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
              💡 Consejos
            </h4>
            <ul className="space-y-1 text-sm text-blue-800 dark:text-blue-200">
              <li>• El tiempo de turno estándar es 90 segundos</li>
              <li>• El primer turno suele ser 120 segundos para dar tiempo a pensar</li>
              <li>• Tiempos más cortos hacen el juego más dinámico</li>
              <li>• Tiempos más largos permiten estrategias más elaboradas</li>
            </ul>
          </div>
          
          {configLocked && (
            <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                ⚠️ La configuración está bloqueada. No se pueden hacer cambios.
              </p>
            </div>
          )}
        </div>
      </CardContent>
      
      {!configLocked && (
        <CardFooter>
          <div className="flex items-center gap-2 w-full">
            <Button
              variant="outline"
              onClick={handleReset}
              disabled={!hasChanges}
              className="flex-1"
            >
              Restablecer
            </Button>
            <Button
              variant="primary"
              onClick={handleSave}
              disabled={!canSave}
              className="flex-1"
            >
              Guardar Cambios
            </Button>
          </div>
        </CardFooter>
      )}
    </Card>
  );
};

GameSettings.displayName = 'GameSettings';

// Made with Bob
