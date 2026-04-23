import { useEffect } from 'react';
import { useUIStore } from '@/store/uiStore';
import type { Orientation } from '@/store/uiStore';

/**
 * Hook para detectar y gestionar la orientación del dispositivo
 */
export const useOrientation = () => {
  const orientation = useUIStore((state) => state.orientation);
  const setOrientation = useUIStore((state) => state.setOrientation);
  
  useEffect(() => {
    /**
     * Detectar orientación actual
     */
    const detectOrientation = (): Orientation => {
      // Usar Screen Orientation API si está disponible
      if (window.screen?.orientation) {
        const type = window.screen.orientation.type;
        return type.includes('portrait') ? 'portrait' : 'landscape';
      }
      
      // Fallback: usar dimensiones de la ventana
      return window.innerWidth > window.innerHeight ? 'landscape' : 'portrait';
    };
    
    /**
     * Manejar cambio de orientación
     */
    const handleOrientationChange = () => {
      const newOrientation = detectOrientation();
      setOrientation(newOrientation);
    };
    
    // Establecer orientación inicial
    handleOrientationChange();
    
    // Escuchar cambios de orientación
    if (window.screen?.orientation) {
      window.screen.orientation.addEventListener('change', handleOrientationChange);
    }
    
    // Fallback: escuchar resize
    window.addEventListener('resize', handleOrientationChange);
    
    // Cleanup
    return () => {
      if (window.screen?.orientation) {
        window.screen.orientation.removeEventListener('change', handleOrientationChange);
      }
      window.removeEventListener('resize', handleOrientationChange);
    };
  }, [setOrientation]);
  
  return {
    orientation,
    isPortrait: orientation === 'portrait',
    isLandscape: orientation === 'landscape',
  };
};

/**
 * Hook para bloquear orientación (solo funciona en PWA/fullscreen)
 */
export const useLockOrientation = () => {
  /**
   * Bloquear orientación
   */
  const lockOrientation = async (orientation: OrientationLockType): Promise<boolean> => {
    try {
      if (window.screen?.orientation?.lock) {
        await window.screen.orientation.lock(orientation);
        return true;
      }
      return false;
    } catch (error) {
      console.warn('No se pudo bloquear la orientación:', error);
      return false;
    }
  };
  
  /**
   * Desbloquear orientación
   */
  const unlockOrientation = () => {
    try {
      if (window.screen?.orientation?.unlock) {
        window.screen.orientation.unlock();
      }
    } catch (error) {
      console.warn('No se pudo desbloquear la orientación:', error);
    }
  };
  
  return {
    lockOrientation,
    unlockOrientation,
  };
};

/**
 * Hook para obtener información detallada de la orientación
 */
export const useOrientationInfo = () => {
  const { orientation, isPortrait, isLandscape } = useOrientation();
  
  // Obtener ángulo de rotación
  const getRotationAngle = (): number => {
    if (window.screen?.orientation) {
      return window.screen.orientation.angle;
    }
    return 0;
  };
  
  // Obtener tipo de orientación detallado
  const getOrientationType = (): string => {
    if (window.screen?.orientation) {
      return window.screen.orientation.type;
    }
    return orientation;
  };
  
  return {
    orientation,
    isPortrait,
    isLandscape,
    rotationAngle: getRotationAngle(),
    orientationType: getOrientationType(),
  };
};

/**
 * Hook para detectar si el dispositivo es móvil basado en orientación y tamaño
 */
export const useIsMobile = () => {
  const { orientation } = useOrientation();
  
  const isMobile = (() => {
    // Detectar por user agent
    const userAgent = navigator.userAgent.toLowerCase();
    const mobileKeywords = ['android', 'webos', 'iphone', 'ipad', 'ipod', 'blackberry', 'windows phone'];
    const isMobileUA = mobileKeywords.some(keyword => userAgent.includes(keyword));
    
    // Detectar por tamaño de pantalla
    const isMobileSize = window.innerWidth <= 768;
    
    // Detectar por touch support
    const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    return isMobileUA || (isMobileSize && hasTouch);
  })();
  
  return {
    isMobile,
    isTablet: isMobile && window.innerWidth >= 600,
    isPhone: isMobile && window.innerWidth < 600,
    orientation,
  };
};

// Made with Bob
