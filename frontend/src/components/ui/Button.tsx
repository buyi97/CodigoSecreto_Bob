import React from 'react';
import { cn } from '@/utils/formatters';

/**
 * Variantes del botón
 */
export type ButtonVariant = 
  | 'primary' 
  | 'secondary' 
  | 'outline' 
  | 'ghost' 
  | 'danger'
  | 'success';

/**
 * Tamaños del botón
 */
export type ButtonSize = 'sm' | 'md' | 'lg';

/**
 * Props del componente Button
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * Clases base del botón
 */
const baseClasses = [
  'inline-flex',
  'items-center',
  'justify-center',
  'gap-2',
  'rounded-lg',
  'font-medium',
  'transition-all',
  'duration-200',
  'focus:outline-none',
  'focus:ring-2',
  'focus:ring-offset-2',
  'disabled:opacity-50',
  'disabled:cursor-not-allowed',
  'disabled:pointer-events-none',
].join(' ');

/**
 * Clases por variante
 */
const variantClasses: Record<ButtonVariant, string> = {
  primary: [
    'bg-blue-600',
    'text-white',
    'hover:bg-blue-700',
    'active:bg-blue-800',
    'focus:ring-blue-500',
  ].join(' '),
  
  secondary: [
    'bg-gray-600',
    'text-white',
    'hover:bg-gray-700',
    'active:bg-gray-800',
    'focus:ring-gray-500',
  ].join(' '),
  
  outline: [
    'bg-transparent',
    'border-2',
    'border-gray-300',
    'text-gray-700',
    'hover:bg-gray-50',
    'active:bg-gray-100',
    'focus:ring-gray-500',
    'dark:border-gray-600',
    'dark:text-gray-300',
    'dark:hover:bg-gray-800',
    'dark:active:bg-gray-700',
  ].join(' '),
  
  ghost: [
    'bg-transparent',
    'text-gray-700',
    'hover:bg-gray-100',
    'active:bg-gray-200',
    'focus:ring-gray-500',
    'dark:text-gray-300',
    'dark:hover:bg-gray-800',
    'dark:active:bg-gray-700',
  ].join(' '),
  
  danger: [
    'bg-red-600',
    'text-white',
    'hover:bg-red-700',
    'active:bg-red-800',
    'focus:ring-red-500',
  ].join(' '),
  
  success: [
    'bg-green-600',
    'text-white',
    'hover:bg-green-700',
    'active:bg-green-800',
    'focus:ring-green-500',
  ].join(' '),
};

/**
 * Clases por tamaño
 */
const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
};

/**
 * Componente Button
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      loading = false,
      leftIcon,
      rightIcon,
      children,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;
    
    return (
      <button
        ref={ref}
        className={cn(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          fullWidth && 'w-full',
          className
        )}
        disabled={isDisabled}
        {...props}
      >
        {loading && (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        
        {!loading && leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
        
        <span>{children}</span>
        
        {!loading && rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';

/**
 * Componente IconButton - Botón solo con icono
 */
export interface IconButtonProps extends Omit<ButtonProps, 'leftIcon' | 'rightIcon' | 'children'> {
  icon: React.ReactNode;
  'aria-label': string;
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, size = 'md', className, ...props }, ref) => {
    const sizeMap = {
      sm: 'p-1.5',
      md: 'p-2',
      lg: 'p-3',
    };
    
    return (
      <button
        ref={ref}
        className={cn(
          baseClasses,
          variantClasses[props.variant || 'primary'],
          sizeMap[size],
          'aspect-square',
          className
        )}
        {...props}
      >
        {icon}
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';

/**
 * Componente ButtonGroup - Grupo de botones
 */
export interface ButtonGroupProps {
  children: React.ReactNode;
  className?: string;
}

export const ButtonGroup: React.FC<ButtonGroupProps> = ({ children, className }) => {
  return (
    <div className={cn('inline-flex rounded-lg shadow-sm', className)} role="group">
      {React.Children.map(children, (child, index) => {
        if (!React.isValidElement(child)) return child;
        
        const isFirst = index === 0;
        const isLast = index === React.Children.count(children) - 1;
        
        return React.cloneElement(child, {
          className: cn(
            child.props.className,
            !isFirst && 'rounded-l-none border-l-0',
            !isLast && 'rounded-r-none'
          ),
        } as any);
      })}
    </div>
  );
};

ButtonGroup.displayName = 'ButtonGroup';

// Made with Bob
