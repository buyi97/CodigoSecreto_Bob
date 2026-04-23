import React, { useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { useRoomStore } from '@/store/roomStore';
import { useGameActions } from '@/hooks/useGameActions';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/Card';
import { cn } from '@/utils/formatters';

/**
 * Props del componente ClueInput
 */
export interface ClueInputProps {
  className?: string;
}

/**
 * Componente ClueInput - Formulario para que el Spymaster dé pistas
 * Solo visible para el Spymaster del equipo en turno
 */
export const ClueInput = React.forwardRef<HTMLDivElement, ClueInputProps>(
  ({ className }, ref) => {
    const game = useGameStore((state) => state.game);
    const currentPlayer = useRoomStore((state) => state.getCurrentPlayer());
    const { giveClue, canGiveClue } = useGameActions();
    
    const [word, setWord] = useState('');
    const [count, setCount] = useState<number>(1);
    const [error, setError] = useState<string>('');
    
    const isSpymaster = currentPlayer?.role === 'spymaster';
    const isCurrentTeamTurn = currentPlayer?.team === game?.currentTeam;
    const canGive = canGiveClue();
    
    // Si no es Spymaster o no es su turno, no mostrar el componente
    if (!isSpymaster || !isCurrentTeamTurn || !canGive) {
      return null;
    }
    
    const handleWordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setWord(value);
      setError('');
    };
    
    const handleCountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = parseInt(e.target.value, 10);
      if (!isNaN(value) && value >= 0) {
        setCount(value);
        setError('');
      }
    };
    
    const validateClue = (): boolean => {
      // Validar que la palabra no esté vacía
      if (!word.trim()) {
        setError('Debes ingresar una palabra');
        return false;
      }
      
      // Validar que la palabra no contenga espacios
      if (word.trim().includes(' ')) {
        setError('La pista debe ser una sola palabra');
        return false;
      }
      
      // Validar que el número sea válido
      if (count < 0 || count > 9) {
        setError('El número debe estar entre 0 y 9');
        return false;
      }
      
      // Validar que la palabra no sea una de las palabras del tablero
      if (game?.board) {
        const boardWords = game.board.map(card => card.word.toLowerCase());
        if (boardWords.includes(word.trim().toLowerCase())) {
          setError('No puedes usar una palabra que esté en el tablero');
          return false;
        }
      }
      
      return true;
    };
    
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      
      if (!validateClue()) {
        return;
      }
      
      giveClue(word.trim(), count);
      
      // Limpiar el formulario
      setWord('');
      setCount(1);
      setError('');
    };
    
    const remainingCards = game?.currentTeam === 'red' 
      ? game?.redCardsRemaining 
      : game?.blueCardsRemaining;
    
    return (
      <Card ref={ref} className={cn('w-full', className)}>
        <CardHeader>
          <CardTitle>
            <div className="flex items-center gap-2">
              <span className={cn(
                'w-3 h-3 rounded-full',
                game?.currentTeam === 'red' ? 'bg-red-500' : 'bg-blue-500'
              )} />
              Da una Pista
            </div>
          </CardTitle>
        </CardHeader>
        
        <form onSubmit={handleSubmit}>
          <CardContent>
            <div className="space-y-4">
              {/* Input de palabra */}
              <Input
                type="text"
                label="Palabra Clave"
                value={word}
                onChange={handleWordChange}
                placeholder="Ej: Animal"
                maxLength={30}
                error={!!error && error.includes('palabra')}
                errorMessage={error.includes('palabra') ? error : undefined}
                helperText="Una sola palabra que relacione las tarjetas de tu equipo"
              />
              
              {/* Input de número */}
              <Input
                type="number"
                label="Número de Palabras"
                value={count}
                onChange={handleCountChange}
                min={0}
                max={9}
                error={!!error && error.includes('número')}
                errorMessage={error.includes('número') ? error : undefined}
                helperText={`Cuántas palabras del tablero se relacionan con tu pista (0-9). Quedan ${remainingCards} tarjetas de tu equipo.`}
              />
              
              {/* Información adicional */}
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <h4 className="font-medium text-blue-900 dark:text-blue-100 text-sm mb-2">
                  💡 Consejos
                </h4>
                <ul className="space-y-1 text-xs text-blue-800 dark:text-blue-200">
                  <li>• La pista debe ser una sola palabra</li>
                  <li>• No puede ser una palabra del tablero</li>
                  <li>• El número indica cuántas palabras se relacionan</li>
                  <li>• Usa 0 para "infinitas" palabras (arriesgado)</li>
                  <li>• Piensa bien antes de dar la pista</li>
                </ul>
              </div>
              
              {/* Error general */}
              {error && !error.includes('palabra') && !error.includes('número') && (
                <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                  <p className="text-sm text-red-800 dark:text-red-200">
                    ⚠️ {error}
                  </p>
                </div>
              )}
            </div>
          </CardContent>
          
          <CardFooter>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              disabled={!word.trim() || count < 0}
            >
              🎯 Enviar Pista
            </Button>
          </CardFooter>
        </form>
      </Card>
    );
  }
);

ClueInput.displayName = 'ClueInput';

// Made with Bob
