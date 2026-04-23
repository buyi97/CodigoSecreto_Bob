import React from 'react';
import { cn } from '@/utils/formatters';

/**
 * Variantes del badge
 */
export type BadgeVariant = 
  | 'default' 
  | 'primary' 
  | 'success' 
  | 'warning' 
  | 'error'
  | 'info'
  | 'outline'
  | 'red'
  | 'blue';

/**
 * Tamaños del badge
 */
export type BadgeSize = 'sm' | 'md' | 'lg';

/**
 * Props del componente Badge
 */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  children: React.ReactNode;
}

/**
 * Clases base del badge
 */
const baseClasses = [
  'inline-flex',
  'items-center',
  'gap-1',
  'font-medium',
  'rounded-full',
  'transition-colors',
].join(' ');

/**
 * Clases por variante
 */
const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100',
  primary: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  success: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
  error: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
  info: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  outline: 'border border-gray-300 text-gray-700 dark:border-gray-600 dark:text-gray-300',
  red: 'bg-red-500 text-white',
  blue: 'bg-blue-500 text-white',
};

/**
 * Clases por tamaño
 */
const sizeClasses: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-0.5 text-sm',
  lg: 'px-3 py-1 text-base',
};

/**
 * Componente Badge
 */
export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = 'default', size = 'md', dot = false, children, className, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {dot && (
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
        )}
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

/**
 * Componente BadgeGroup - Para agrupar badges
 */
export interface BadgeGroupProps {
  children: React.ReactNode;
  className?: string;
}

export const BadgeGroup: React.FC<BadgeGroupProps> = ({ children, className }) => {
  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      {children}
    </div>
  );
};

BadgeGroup.displayName = 'BadgeGroup';

/**
 * Componente TeamBadge - Badge específico para equipos
 */
export interface TeamBadgeProps extends Omit<BadgeProps, 'variant'> {
  team: 'red' | 'blue' | 'spectator';
}

export const TeamBadge = React.forwardRef<HTMLSpanElement, TeamBadgeProps>(
  ({ team, ...props }, ref) => {
    const variantMap: Record<'red' | 'blue' | 'spectator', BadgeVariant> = {
      red: 'red',
      blue: 'blue',
      spectator: 'default',
    };
    
    const labelMap: Record<'red' | 'blue' | 'spectator', string> = {
      red: 'Rojo',
      blue: 'Azul',
      spectator: 'Espectador',
    };
    
    return (
      <Badge ref={ref} variant={variantMap[team]} {...props}>
        {labelMap[team]}
      </Badge>
    );
  }
);

TeamBadge.displayName = 'TeamBadge';

/**
 * Componente RoleBadge - Badge específico para roles
 */
export interface RoleBadgeProps extends Omit<BadgeProps, 'variant'> {
  role: 'spymaster' | 'operative';
}

export const RoleBadge = React.forwardRef<HTMLSpanElement, RoleBadgeProps>(
  ({ role, ...props }, ref) => {
    const labelMap: Record<'spymaster' | 'operative', string> = {
      spymaster: 'Spymaster',
      operative: 'Operativo',
    };
    
    return (
      <Badge ref={ref} variant="outline" {...props}>
        {labelMap[role]}
      </Badge>
    );
  }
);

RoleBadge.displayName = 'RoleBadge';

/**
 * Componente StatusBadge - Badge para estados de conexión
 */
export interface StatusBadgeProps extends Omit<BadgeProps, 'variant' | 'dot'> {
  status: 'online' | 'offline' | 'away';
}

export const StatusBadge = React.forwardRef<HTMLSpanElement, StatusBadgeProps>(
  ({ status, ...props }, ref) => {
    const variantMap: Record<'online' | 'offline' | 'away', BadgeVariant> = {
      online: 'success',
      offline: 'default',
      away: 'warning',
    };
    
    const labelMap: Record<'online' | 'offline' | 'away', string> = {
      online: 'En línea',
      offline: 'Desconectado',
      away: 'Ausente',
    };
    
    return (
      <Badge ref={ref} variant={variantMap[status]} dot {...props}>
        {labelMap[status]}
      </Badge>
    );
  }
);

StatusBadge.displayName = 'StatusBadge';

// Made with Bob
