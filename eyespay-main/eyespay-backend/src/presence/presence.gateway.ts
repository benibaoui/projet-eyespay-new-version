import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import type { Server, Socket } from 'socket.io';
import { PrismaService } from '../prisma/prisma.service';

/**
 * Présence en ligne réelle.
 * - Chaque utilisateur peut avoir plusieurs sockets (plusieurs onglets/appareils).
 * - On marque "en ligne" dès la 1re socket, "hors ligne" quand la dernière part.
 * - Les changements sont diffusés à tous les clients connectés.
 */
@WebSocketGateway({
  cors: { origin: '*' },
  namespace: '/presence',
})
export class PresenceGateway implements OnGatewayDisconnect {
  @WebSocketServer() server: Server;

  constructor(private prisma: PrismaService) {}

  // userId -> ensemble des socketIds actifs pour cet utilisateur
  private online = new Map<string, Set<string>>();
  // socketId -> userId (pour retrouver l'utilisateur à la déconnexion)
  private socketUser = new Map<string, string>();

  private get onlineIds(): string[] {
    return Array.from(this.online.keys());
  }

  @SubscribeMessage('register')
  handleRegister(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { userId: string },
  ) {
    const userId = data?.userId;
    if (!userId) return;

    this.socketUser.set(client.id, userId);
    const wasOffline = !this.online.has(userId);
    if (wasOffline) this.online.set(userId, new Set());
    this.online.get(userId)!.add(client.id);

    // Renvoie au nouveau client la liste complète des utilisateurs en ligne
    client.emit('online-list', this.onlineIds);

    // Diffuse à tout le monde que cet utilisateur vient de passer en ligne
    if (wasOffline) {
      this.server.emit('user-online', { userId });
    }
  }

  // Permet à un client de redemander la liste à jour
  @SubscribeMessage('get-online')
  handleGetOnline(@ConnectedSocket() client: Socket) {
    client.emit('online-list', this.onlineIds);
  }

  async handleDisconnect(client: Socket) {
    const userId = this.socketUser.get(client.id);
    this.socketUser.delete(client.id);
    if (!userId) return;

    const sockets = this.online.get(userId);
    if (!sockets) return;
    sockets.delete(client.id);

    // Plus aucune socket pour cet utilisateur → il passe hors ligne
    if (sockets.size === 0) {
      this.online.delete(userId);

      // Persiste l'horodatage de dernière activité ("Vu à HH:MM")
      const lastSeen = new Date();
      try {
        await this.prisma.utilisateur.update({
          where: { id: userId },
          data: { derniereConnexion: lastSeen },
        });
      } catch {
        // utilisateur supprimé / id invalide → on ignore
      }

      // Diffuse le passage hors ligne avec l'horodatage pour un affichage live
      this.server.emit('user-offline', { userId, lastSeen: lastSeen.toISOString() });
    }
  }
}
