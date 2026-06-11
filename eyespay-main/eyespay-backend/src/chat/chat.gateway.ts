import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import type { Server, Socket } from 'socket.io';

/**
 * Messagerie temps réel.
 * Chaque utilisateur rejoint une room nommée par son userId. Quand un message
 * est créé (texte, vocal, paiement…), on le pousse en direct à l'expéditeur
 * et au destinataire.
 */
@WebSocketGateway({
  cors: { origin: '*' },
  namespace: '/chat',
})
export class ChatGateway {
  @WebSocketServer() server: Server;

  @SubscribeMessage('register')
  handleRegister(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { userId: string },
  ) {
    if (data?.userId) client.join(data.userId);
  }

  // Appelé par le service après création d'un message.
  notifyNewMessage(message: any) {
    if (!message) return;
    const payload = { message };
    // Émis aux deux interlocuteurs (rooms = userId)
    if (message.destinataireId) {
      this.server.to(message.destinataireId).emit('new-message', payload);
    }
    if (message.expediteurId) {
      this.server.to(message.expediteurId).emit('new-message', payload);
    }
  }

  // Indicateur "en train d'écrire" relayé au destinataire.
  @SubscribeMessage('typing')
  handleTyping(
    @MessageBody() data: { fromUserId: string; toUserId: string; typing: boolean },
  ) {
    if (data?.toUserId) {
      this.server.to(data.toUserId).emit('typing', {
        fromUserId: data.fromUserId,
        typing: !!data.typing,
      });
    }
  }

  // Appelé par le service quand `lecteurId` a lu les messages de `expediteurId`.
  // On prévient l'expéditeur pour qu'il passe ses bulles en ✓✓ (lu).
  notifyRead(expediteurId: string, lecteurId: string) {
    if (!expediteurId) return;
    this.server.to(expediteurId).emit('messages-read', { byUserId: lecteurId });
  }

  // ── Position en direct (live location) ──────────────────────────
  // Relais éphémère des coordonnées : pas de stockage en base, on pousse
  // simplement la nouvelle position au destinataire en temps réel.
  @SubscribeMessage('live-location')
  handleLiveLocation(
    @MessageBody()
    data: { fromUserId: string; toUserId: string; sessionId: string; lat: number; lng: number },
  ) {
    if (data?.toUserId) {
      this.server.to(data.toUserId).emit('live-location', {
        fromUserId: data.fromUserId,
        sessionId: data.sessionId,
        lat: data.lat,
        lng: data.lng,
      });
    }
  }

  @SubscribeMessage('live-location-stop')
  handleLiveLocationStop(
    @MessageBody() data: { fromUserId: string; toUserId: string; sessionId: string },
  ) {
    if (data?.toUserId) {
      this.server.to(data.toUserId).emit('live-location-stop', {
        fromUserId: data.fromUserId,
        sessionId: data.sessionId,
      });
    }
  }
}
