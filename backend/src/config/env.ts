import dotenv from 'dotenv';

// Cargar variables de entorno
dotenv.config();

interface EnvConfig {
  PORT: number;
  FRONTEND_URL: string;
  NODE_ENV: 'development' | 'production' | 'test';
  MAX_ROOMS: number;
}

/**
 * Valida y parsea una variable de entorno como número
 */
function parseNumber(value: string | undefined, defaultValue: number, name: string): number {
  if (!value) {
    return defaultValue;
  }
  
  const parsed = parseInt(value, 10);
  
  if (isNaN(parsed)) {
    throw new Error(`Variable de entorno ${name} debe ser un número válido`);
  }
  
  return parsed;
}

/**
 * Valida y retorna una variable de entorno requerida
 */
function getRequiredEnv(name: string, defaultValue?: string): string {
  const value = process.env[name] || defaultValue;
  
  if (!value) {
    throw new Error(`Variable de entorno requerida ${name} no está definida`);
  }
  
  return value;
}

/**
 * Valida el entorno de ejecución
 */
function validateNodeEnv(value: string): 'development' | 'production' | 'test' {
  const validEnvs = ['development', 'production', 'test'];
  
  if (!validEnvs.includes(value)) {
    throw new Error(`NODE_ENV debe ser uno de: ${validEnvs.join(', ')}`);
  }
  
  return value as 'development' | 'production' | 'test';
}

/**
 * Configuración validada de variables de entorno
 */
export const env: EnvConfig = {
  PORT: parseNumber(process.env.PORT, 3000, 'PORT'),
  FRONTEND_URL: getRequiredEnv('FRONTEND_URL', 'http://localhost:5173'),
  NODE_ENV: validateNodeEnv(getRequiredEnv('NODE_ENV', 'development')),
  MAX_ROOMS: parseNumber(process.env.MAX_ROOMS, 100, 'MAX_ROOMS'),
};

/**
 * Valida que todas las configuraciones sean correctas
 */
export function validateEnv(): void {
  // Validar puerto
  if (env.PORT < 1 || env.PORT > 65535) {
    throw new Error('PORT debe estar entre 1 y 65535');
  }
  
  // Validar URL del frontend
  try {
    new URL(env.FRONTEND_URL);
  } catch {
    throw new Error('FRONTEND_URL debe ser una URL válida');
  }
  
  // Validar límite de salas
  if (env.MAX_ROOMS < 1 || env.MAX_ROOMS > 1000) {
    throw new Error('MAX_ROOMS debe estar entre 1 y 1000');
  }
  
  console.log('✅ Configuración de entorno validada correctamente');
  console.log(`   - Puerto: ${env.PORT}`);
  console.log(`   - Frontend URL: ${env.FRONTEND_URL}`);
  console.log(`   - Entorno: ${env.NODE_ENV}`);
  console.log(`   - Máximo de salas: ${env.MAX_ROOMS}`);
}

// Made with Bob
