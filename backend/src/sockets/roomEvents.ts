import { Server } from 'socket.io';

/**
 * Emite un evento a todos los jugadores en una sala
 */
export function emitToRoom(
  io: Server,
  roomId: string,
  event: string,
  data: any,
  excludeSocketId?: string
): void {
  if (excludeSocketId) {
    // Emitir a todos excepto al socket especificado
    io.to(roomId).except(excludeSocketId).emit(event, data);
  } else {
    // Emitir a todos en la sala
    io.to(roomId).emit(event, data);
  }
}

/**
 * Emite un evento a un jugador específico
 */
export function emitToPlayer(
  io: Server,
  socketId: string,
  event: string,
  data: any
): void {
  io.to(socketId).emit(event, data);
}

/**
 * Emite un evento a múltiples salas
 */
export function emitToRooms(
  io: Server,
  roomIds: string[],
  event: string,
  data: any
): void {
  for (const roomId of roomIds) {
    io.to(roomId).emit(event, data);
  }
}

/**
 * Emite un evento a todos los jugadores conectados
 */
export function emitToAll(
  io: Server,
  event: string,
  data: any
): void {
  io.emit(event, data);
}

/**
 * Obtiene todos los sockets en una sala
 */
export async function getSocketsInRoom(
  io: Server,
  roomId: string
): Promise<Set<string>> {
  const sockets = await io.in(roomId).fetchSockets();
  return new Set(sockets.map(socket => socket.id));
}

/**
 * Verifica si un socket está en una sala
 */
export async function isSocketInRoom(
  io: Server,
  socketId: string,
  roomId: string
): Promise<boolean> {
  const socketsInRoom = await getSocketsInRoom(io, roomId);
  return socketsInRoom.has(socketId);
}

/**
 * Obtiene el número de sockets en una sala
 */
export async function getRoomSocketCount(
  io: Server,
  roomId: string
): Promise<number> {
  const sockets = await io.in(roomId).fetchSockets();
  return sockets.length;
}

/**
 * Desconecta todos los sockets de una sala
 */
export async function disconnectRoomSockets(
  io: Server,
  roomId: string
): Promise<void> {
  const sockets = await io.in(roomId).fetchSockets();
  
  for (const socket of sockets) {
    socket.disconnect(true);
  }
}

/**
 * Hace que todos los sockets salgan de una sala
 */
export async function leaveRoom(
  io: Server,
  roomId: string
): Promise<void> {
  const sockets = await io.in(roomId).fetchSockets();
  
  for (const socket of sockets) {
    socket.leave(roomId);
  }
}

// Made with Bob
