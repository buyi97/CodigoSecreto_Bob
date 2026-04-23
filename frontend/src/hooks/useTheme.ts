import { useEffect } from 'react';
import { useUIStore } from '@/store/uiStore';
import type { Theme } from '@/store/uiStore';

/**
 * Hook para gestionar el tema de la aplicación
 */
export const useTheme = () => {
  const theme = useUIStore((state) => state.theme);
  const setTheme = useUIStore((state) => state.setTheme);
  const toggleTheme = useUIStore((state) => state.toggleTheme);
  
  /**
   * Obtener el tema efectivo (resuelve 'system' a 'light' o 'dark')
   */
  const getEffectiveTheme = (): 'light' | 'dark' => {
    if (theme === 'system') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return theme;
  };
  
  const effectiveTheme = getEffectiveTheme();
  const isDark = effectiveTheme === 'dark';
  const isLight = effectiveTheme === 'light';
  
  /**
   * Aplicar tema al documento
   */
  useEffect(() => {
    const root = document.documentElement;
    
    // Remover clases de tema anteriores
    root.classList.remove('light', 'dark');
    
    // Aplicar nueva clase de tema
    root.classList.add(effectiveTheme);
    
    // Actualizar meta theme-color para navegadores móviles
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      const color = effectiveTheme === 'dark' ? '#1a1a1a' : '#ffffff';
      metaThemeColor.setAttribute('content', color);
    }
  }, [effectiveTheme]);
  
  /**
   * Escuchar cambios en preferencias del sistema
   */
  useEffect(() => {
    if (theme !== 'system') return;
    
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleChange = () => {
      const root = document.documentElement;
      const newTheme = mediaQuery.matches ? 'dark' : 'light';
      root.classList.remove('light', 'dark');
      root.classList.add(newTheme);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, [theme]);
  
  return {
    theme,
    effectiveTheme,
    isDark,
    isLight,
    setTheme,
    toggleTheme,
  };
};

/**
 * Hook para obtener colores del tema actual
 */
export const useThemeColors = () => {
  const { effectiveTheme } = useTheme();
  
  const colors = {
    // Colores base
    background: effectiveTheme === 'dark' ? '#1a1a1a' : '#ffffff',
    foreground: effectiveTheme === 'dark' ? '#ffffff' : '#1a1a1a',
    
    // Colores de superficie
    surface: effectiveTheme === 'dark' ? '#2a2a2a' : '#f5f5f5',
    surfaceHover: effectiveTheme === 'dark' ? '#3a3a3a' : '#e5e5e5',
    
    // Colores de borde
    border: effectiveTheme === 'dark' ? '#3a3a3a' : '#e5e5e5',
    borderHover: effectiveTheme === 'dark' ? '#4a4a4a' : '#d5d5d5',
    
    // Colores de texto
    textPrimary: effectiveTheme === 'dark' ? '#ffffff' : '#1a1a1a',
    textSecondary: effectiveTheme === 'dark' ? '#a0a0a0' : '#666666',
    textTertiary: effectiveTheme === 'dark' ? '#707070' : '#999999',
    
    // Colores de acento
    primary: effectiveTheme === 'dark' ? '#3b82f6' : '#2563eb',
    primaryHover: effectiveTheme === 'dark' ? '#2563eb' : '#1d4ed8',
    
    // Colores de estado
    success: effectiveTheme === 'dark' ? '#10b981' : '#059669',
    error: effectiveTheme === 'dark' ? '#ef4444' : '#dc2626',
    warning: effectiveTheme === 'dark' ? '#f59e0b' : '#d97706',
    info: effectiveTheme === 'dark' ? '#3b82f6' : '#2563eb',
    
    // Colores de equipos
    red: '#ef4444',
    blue: '#3b82f6',
    neutral: effectiveTheme === 'dark' ? '#a0a0a0' : '#666666',
    assassin: effectiveTheme === 'dark' ? '#1a1a1a' : '#000000',
  };
  
  return colors;
};

/**
 * Hook para detectar preferencia de tema del sistema
 */
export const useSystemThemePreference = () => {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  
  return {
    prefersDark,
    prefersLight,
    systemTheme: prefersDark ? 'dark' : 'light',
  };
};

/**
 * Hook para aplicar tema a elementos específicos
 */
export const useElementTheme = (elementRef: React.RefObject<HTMLElement>) => {
  const { effectiveTheme } = useTheme();
  
  useEffect(() => {
    if (!elementRef.current) return;
    
    const element = elementRef.current;
    element.classList.remove('light', 'dark');
    element.classList.add(effectiveTheme);
  }, [elementRef, effectiveTheme]);
};

/**
 * Hook para obtener clase de tema CSS
 */
export const useThemeClass = (): string => {
  const { effectiveTheme } = useTheme();
  return effectiveTheme;
};

/**
 * Hook para transiciones suaves de tema
 */
export const useThemeTransition = () => {
  const setTheme = useUIStore((state) => state.setTheme);
  
  const setThemeWithTransition = (newTheme: Theme) => {
    // Agregar clase de transición
    document.documentElement.classList.add('theme-transition');
    
    // Cambiar tema
    setTheme(newTheme);
    
    // Remover clase de transición después de la animación
    setTimeout(() => {
      document.documentElement.classList.remove('theme-transition');
    }, 300);
  };
  
  return {
    setThemeWithTransition,
  };
};

// Made with Bob
