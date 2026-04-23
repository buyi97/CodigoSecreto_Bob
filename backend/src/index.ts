import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { env, validateEnv } from './config/env';
import { setupSocketHandlers } from './sockets/socketHandlers';
import { roomManager } from './services/RoomManager';
import { wordTracker } from './utils/wordTracker';

/**
 * Inicializa y configura el servidor
 */
async function startServer() {
  try {
    // Validar variables de entorno
    validateEnv();
    
    // Crear aplicación Express
    const app = express();
    
    // Configurar middlewares
    app.use(cors({
      origin: env.FRONTEND_URL,
      credentials: true,
    }));
    
    app.use(express.json());
    
    // Crear servidor HTTP
    const httpServer = createServer(app);
    
    // Configurar Socket.io
    const io = new Server(httpServer, {
      cors: {
        origin: env.FRONTEND_URL,
        credentials: true,
      },
      pingTimeout: 60000,
      pingInterval: 25000,
    });
    
    // Configurar manejadores de Socket.io
    setupSocketHandlers(io);
    
    // ========================================================================
    // RUTAS HTTP
    // ========================================================================
    
    /**
     * Ruta de health check
     */
    app.get('/health', (req, res) => {
      const roomStats = roomManager.getStats();
      const wordStats = wordTracker.getStats();
      
      res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: env.NODE_ENV,
        stats: {
          rooms: roomStats,
          words: wordStats,
        },
      });
    });
    
    /**
     * Ruta raíz
     */
    app.get('/', (req, res) => {
      res.json({
        name: 'Código Secreto API',
        version: '1.0.0',
        status: 'running',
        endpoints: {
          health: '/health',
          socket: 'Socket.io connection available',
        },
      });
    });
    
    /**
     * Ruta para obtener estadísticas públicas
     */
    app.get('/stats', (req, res) => {
      const roomStats = roomManager.getStats();
      
      res.json({
        totalRooms: roomStats.totalRooms,
        activeGames: roomStats.activeGames,
        // No exponer número exacto de jugadores por privacidad
        hasActivePlayers: roomStats.totalPlayers > 0,
      });
    });
    
    /**
     * Manejador de rutas no encontradas
     */
    app.use((req, res) => {
      res.status(404).json({
        error: 'Ruta no encontrada',
        path: req.path,
      });
    });
    
    /**
     * Manejador de errores global
     */
    app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
      console.error('❌ Error no manejado:', err);
      
      res.status(500).json({
        error: 'Error interno del servidor',
        message: env.NODE_ENV === 'development' ? err.message : undefined,
      });
    });
    
    // ========================================================================
    // INICIAR SERVIDOR
    // ========================================================================
    
    httpServer.listen(env.PORT, () => {
      console.log('');
      console.log('🎮 ═══════════════════════════════════════════════════════');
      console.log('🎮  Código Secreto - Servidor Backend');
      console.log('🎮 ═══════════════════════════════════════════════════════');
      console.log('');
      console.log(`   🌐 Servidor HTTP: http://localhost:${env.PORT}`);
      console.log(`   🔌 Socket.io: ws://localhost:${env.PORT}`);
      console.log(`   🎯 Entorno: ${env.NODE_ENV}`);
      console.log(`   🌍 Frontend: ${env.FRONTEND_URL}`);
      console.log(`   🏠 Máximo de salas: ${env.MAX_ROOMS}`);
      console.log('');
      console.log('🎮 ═══════════════════════════════════════════════════════');
      console.log('');
      console.log('✅ Servidor listo para recibir conexiones');
      console.log('');
    });
    
    // ========================================================================
    // MANEJO DE SEÑALES DE CIERRE
    // ========================================================================
    
    /**
     * Cierre graceful del servidor
     */
    const gracefulShutdown = async (signal: string) => {
      console.log('');
      console.log(`⚠️  Señal ${signal} recibida. Cerrando servidor...`);
      
      // Detener timers
      roomManager.stopCleanupTimer();
      wordTracker.stopCleanupTimer();
      
      // Cerrar servidor HTTP
      httpServer.close(() => {
        console.log('✅ Servidor HTTP cerrado');
      });
      
      // Cerrar conexiones de Socket.io
      io.close(() => {
        console.log('✅ Socket.io cerrado');
      });
      
      // Dar tiempo para que se cierren las conexiones
      setTimeout(() => {
        console.log('👋 Servidor cerrado completamente');
        process.exit(0);
      }, 5000);
    };
    
    // Escuchar señales de cierre
    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));
    
    // Manejar errores no capturados
    process.on('uncaughtException', (error) => {
      console.error('❌ Excepción no capturada:', error);
      gracefulShutdown('uncaughtException');
    });
    
    process.on('unhandledRejection', (reason, promise) => {
      console.error('❌ Promesa rechazada no manejada:', reason);
      gracefulShutdown('unhandledRejection');
    });
    
  } catch (error) {
    console.error('❌ Error fatal al iniciar el servidor:', error);
    process.exit(1);
  }
}

// Iniciar servidor
startServer();

// Made with Bob
