import React from 'react';
import { cn } from '@/utils/formatters';

/**
 * Tamaños del input
 */
export type InputSize = 'sm' | 'md' | 'lg';

/**
 * Props del componente Input
 */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  size?: InputSize;
  error?: boolean;
  errorMessage?: string;
  helperText?: string;
  label?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

/**
 * Clases base del input
 */
const baseClasses = [
  'w-full',
  'rounded-lg',
  'border',
  'bg-white',
  'text-gray-900',
  'placeholder-gray-400',
  'transition-all',
  'duration-200',
  'focus:outline-none',
  'focus:ring-2',
  'focus:ring-offset-0',
  'disabled:opacity-50',
  'disabled:cursor-not-allowed',
  'disabled:bg-gray-50',
  'dark:bg-gray-800',
  'dark:text-gray-100',
  'dark:placeholder-gray-500',
  'dark:disabled:bg-gray-900',
].join(' ');

/**
 * Clases por tamaño
 */
const sizeClasses: Record<InputSize, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-5 py-3 text-lg',
};

/**
 * Clases para estado normal
 */
const normalClasses = [
  'border-gray-300',
  'focus:border-blue-500',
  'focus:ring-blue-500',
  'dark:border-gray-600',
  'dark:focus:border-blue-400',
  'dark:focus:ring-blue-400',
].join(' ');

/**
 * Clases para estado de error
 */
const errorClasses = [
  'border-red-500',
  'focus:border-red-500',
  'focus:ring-red-500',
  'dark:border-red-400',
  'dark:focus:border-red-400',
  'dark:focus:ring-red-400',
].join(' ');

/**
 * Componente Input
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      size = 'md',
      error = false,
      errorMessage,
      helperText,
      label,
      leftIcon,
      rightIcon,
      fullWidth = true,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    const hasIcons = leftIcon || rightIcon;
    
    return (
      <div className={cn('flex flex-col gap-1', !fullWidth && 'inline-flex')}>
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            {label}
          </label>
        )}
        
        <div className="relative">
          {leftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
              {leftIcon}
            </div>
          )}
          
          <input
            ref={ref}
            id={inputId}
            className={cn(
              baseClasses,
              sizeClasses[size],
              error ? errorClasses : normalClasses,
              leftIcon && 'pl-10',
              rightIcon && 'pr-10',
              className
            )}
            {...props}
          />
          
          {rightIcon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
              {rightIcon}
            </div>
          )}
        </div>
        
        {errorMessage && (
          <p className="text-sm text-red-600 dark:text-red-400">
            {errorMessage}
          </p>
        )}
        
        {!errorMessage && helperText && (
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

/**
 * Componente Textarea
 */
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
  errorMessage?: string;
  helperText?: string;
  label?: string;
  fullWidth?: boolean;
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      error = false,
      errorMessage,
      helperText,
      label,
      fullWidth = true,
      resize = 'vertical',
      className,
      id,
      ...props
    },
    ref
  ) => {
    const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;
    
    const resizeClasses = {
      none: 'resize-none',
      vertical: 'resize-y',
      horizontal: 'resize-x',
      both: 'resize',
    };
    
    return (
      <div className={cn('flex flex-col gap-1', !fullWidth && 'inline-flex')}>
        {label && (
          <label
            htmlFor={textareaId}
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            {label}
          </label>
        )}
        
        <textarea
          ref={ref}
          id={textareaId}
          className={cn(
            baseClasses,
            'px-4 py-2 text-base min-h-[100px]',
            error ? errorClasses : normalClasses,
            resizeClasses[resize],
            className
          )}
          {...props}
        />
        
        {errorMessage && (
          <p className="text-sm text-red-600 dark:text-red-400">
            {errorMessage}
          </p>
        )}
        
        {!errorMessage && helperText && (
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

/**
 * Componente InputGroup - Para agrupar inputs con addons
 */
export interface InputGroupProps {
  children: React.ReactNode;
  leftAddon?: React.ReactNode;
  rightAddon?: React.ReactNode;
  className?: string;
}

export const InputGroup: React.FC<InputGroupProps> = ({
  children,
  leftAddon,
  rightAddon,
  className,
}) => {
  return (
    <div className={cn('flex items-stretch', className)}>
      {leftAddon && (
        <div className="flex items-center px-3 bg-gray-100 border border-r-0 border-gray-300 rounded-l-lg text-gray-600 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-400">
          {leftAddon}
        </div>
      )}
      
      <div className="flex-1">
        {React.Children.map(children, (child) => {
          if (!React.isValidElement(child)) return child;
          
          return React.cloneElement(child, {
            className: cn(
              child.props.className,
              leftAddon && 'rounded-l-none',
              rightAddon && 'rounded-r-none'
            ),
          } as any);
        })}
      </div>
      
      {rightAddon && (
        <div className="flex items-center px-3 bg-gray-100 border border-l-0 border-gray-300 rounded-r-lg text-gray-600 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-400">
          {rightAddon}
        </div>
      )}
    </div>
  );
};

InputGroup.displayName = 'InputGroup';

// Made with Bob
