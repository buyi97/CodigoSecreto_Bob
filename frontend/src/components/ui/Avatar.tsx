import React from 'react';
import * as AvatarPrimitive from '@radix-ui/react-avatar';
import { cn } from '@/utils/formatters';

/**
 * Tamaños del avatar
 */
export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Props del componente Avatar
 */
export interface AvatarProps
  extends React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root> {
  size?: AvatarSize;
}

/**
 * Clases por tamaño
 */
const sizeClasses: Record<AvatarSize, string> = {
  xs: 'h-6 w-6 text-xs',
  sm: 'h-8 w-8 text-sm',
  md: 'h-10 w-10 text-base',
  lg: 'h-12 w-12 text-lg',
  xl: 'h-16 w-16 text-xl',
};

/**
 * Componente Avatar Root
 */
export const Avatar = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Root>,
  AvatarProps
>(({ className, size = 'md', ...props }, ref) => (
  <AvatarPrimitive.Root
    ref={ref}
    className={cn(
      'relative flex shrink-0 overflow-hidden rounded-full',
      sizeClasses[size],
      className
    )}
    {...props}
  />
));

Avatar.displayName = AvatarPrimitive.Root.displayName;

/**
 * Props del componente AvatarImage
 */
export interface AvatarImageProps
  extends React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Image> {}

/**
 * Componente AvatarImage
 */
export const AvatarImage = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Image>,
  AvatarImageProps
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Image
    ref={ref}
    className={cn('aspect-square h-full w-full object-cover', className)}
    {...props}
  />
));

AvatarImage.displayName = AvatarPrimitive.Image.displayName;

/**
 * Props del componente AvatarFallback
 */
export interface AvatarFallbackProps
  extends React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback> {}

/**
 * Componente AvatarFallback
 */
export const AvatarFallback = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Fallback>,
  AvatarFallbackProps
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Fallback
    ref={ref}
    className={cn(
      'flex h-full w-full items-center justify-center rounded-full bg-gray-100 font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-300',
      className
    )}
    {...props}
  />
));

AvatarFallback.displayName = AvatarPrimitive.Fallback.displayName;

/**
 * Props del componente PlayerAvatar
 */
export interface PlayerAvatarProps extends Omit<AvatarProps, 'children'> {
  name: string;
  src?: string;
  team?: 'red' | 'blue' | 'spectator';
  showTeamBorder?: boolean;
}

/**
 * Componente PlayerAvatar - Avatar específico para jugadores
 */
export const PlayerAvatar = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Root>,
  PlayerAvatarProps
>(({ name, src, team, showTeamBorder = false, size = 'md', className, ...props }, ref) => {
  // Generar iniciales del nombre
  const getInitials = (name: string): string => {
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };
  
  // Clases de borde por equipo
  const teamBorderClasses = team && showTeamBorder ? {
    red: 'ring-2 ring-red-500 ring-offset-2 dark:ring-offset-gray-900',
    blue: 'ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-gray-900',
    spectator: 'ring-2 ring-gray-400 ring-offset-2 dark:ring-offset-gray-900',
  }[team] : '';
  
  return (
    <Avatar
      ref={ref}
      size={size}
      className={cn(teamBorderClasses, className)}
      {...props}
    >
      {src && <AvatarImage src={src} alt={name} />}
      <AvatarFallback>{getInitials(name)}</AvatarFallback>
    </Avatar>
  );
});

PlayerAvatar.displayName = 'PlayerAvatar';

/**
 * Props del componente AvatarGroup
 */
export interface AvatarGroupProps {
  children: React.ReactNode;
  max?: number;
  size?: AvatarSize;
  className?: string;
}

/**
 * Componente AvatarGroup - Grupo de avatares con overlap
 */
export const AvatarGroup: React.FC<AvatarGroupProps> = ({
  children,
  max = 5,
  size = 'md',
  className,
}) => {
  const childrenArray = React.Children.toArray(children);
  const visibleChildren = childrenArray.slice(0, max);
  const remainingCount = childrenArray.length - max;
  
  return (
    <div className={cn('flex -space-x-2', className)}>
      {visibleChildren.map((child, index) => (
        <div key={index} className="relative">
          {React.isValidElement(child) &&
            React.cloneElement(child, {
              size,
              className: cn(
                child.props.className,
                'ring-2 ring-white dark:ring-gray-900'
              ),
            } as any)}
        </div>
      ))}
      
      {remainingCount > 0 && (
        <Avatar size={size} className="ring-2 ring-white dark:ring-gray-900">
          <AvatarFallback>+{remainingCount}</AvatarFallback>
        </Avatar>
      )}
    </div>
  );
};

AvatarGroup.displayName = 'AvatarGroup';

/**
 * Props del componente AvatarWithStatus
 */
export interface AvatarWithStatusProps extends PlayerAvatarProps {
  online?: boolean;
}

/**
 * Componente AvatarWithStatus - Avatar con indicador de estado
 */
export const AvatarWithStatus = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Root>,
  AvatarWithStatusProps
>(({ online = false, ...props }, ref) => {
  return (
    <div className="relative inline-block">
      <PlayerAvatar ref={ref} {...props} />
      <span
        className={cn(
          'absolute bottom-0 right-0 block h-3 w-3 rounded-full ring-2 ring-white dark:ring-gray-900',
          online ? 'bg-green-500' : 'bg-gray-400'
        )}
      />
    </div>
  );
});

AvatarWithStatus.displayName = 'AvatarWithStatus';

// Made with Bob
