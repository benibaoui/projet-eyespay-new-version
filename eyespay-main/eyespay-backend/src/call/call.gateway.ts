import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import type { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: { origin: '*' },
  namespace: '/call',
})
export class CallGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server: Server;

  handleConnection(_client: Socket) {}

  handleDisconnect(_client: Socket) {}

  @SubscribeMessage('register')
  handleRegister(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { userId: string },
  ) {
    // Each user joins a room named by their userId
    client.join(data.userId);
  }

  @SubscribeMessage('call-offer')
  handleOffer(
    @MessageBody()
    payload: {
      fromUserId: string;
      toUserId: string;
      offer: object;
      callType: string;
      callerName: string;
    },
  ) {
    this.server.to(payload.toUserId).emit('call-incoming', {
      fromUserId: payload.fromUserId,
      offer: payload.offer,
      callType: payload.callType,
      callerName: payload.callerName,
    });
  }

  @SubscribeMessage('call-answer')
  handleAnswer(@MessageBody() payload: { toUserId: string; answer: object }) {
    this.server.to(payload.toUserId).emit('call-answered', { answer: payload.answer });
  }

  @SubscribeMessage('ice-candidate')
  handleIce(@MessageBody() payload: { toUserId: string; candidate: object }) {
    this.server.to(payload.toUserId).emit('ice-candidate', { candidate: payload.candidate });
  }

  @SubscribeMessage('call-decline')
  handleDecline(@MessageBody() payload: { toUserId: string }) {
    this.server.to(payload.toUserId).emit('call-declined');
  }

  @SubscribeMessage('call-end')
  handleEnd(@MessageBody() payload: { toUserId: string }) {
    this.server.to(payload.toUserId).emit('call-ended');
  }
}
