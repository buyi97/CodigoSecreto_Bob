import { Router, Request, Response } from 'express';

/**
 * Router para health checks
 * Usado por Render y otros servicios para verificar que el servidor está funcionando
 */
const router = Router();

/**
 * GET /health
 * Endpoint de health check básico
 */
router.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
  });
});

/**
 * GET /health/ready
 * Endpoint de readiness check - verifica que el servidor está listo para recibir tráfico
 */
router.get('/health/ready', (_req: Request, res: Response) => {
  // Aquí podrías agregar checks adicionales (base de datos, etc.)
  const isReady = true;
  
  if (isReady) {
    res.status(200).json({
      status: 'ready',
      timestamp: new Date().toISOString(),
    });
  } else {
    res.status(503).json({
      status: 'not ready',
      timestamp: new Date().toISOString(),
    });
  }
});

/**
 * GET /health/live
 * Endpoint de liveness check - verifica que el servidor está vivo
 */
router.get('/health/live', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'alive',
    timestamp: new Date().toISOString(),
  });
});

export default router;

// Made with Bob
