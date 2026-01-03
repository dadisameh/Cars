import { WebSocketGateway, WebSocketServer, SubscribeMessage, MessageBody } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({ cors: true })
export class CarsGateway {
  @WebSocketServer()
  server: Server;

  // un event client -> server
  @SubscribeMessage('hello')
  handleHello(@MessageBody() payload: any) {
    return { msg: 'Hello from server', payload };
  }

  // méthode pour notifier tous les clients (on l'appellera depuis service si on veut)
  notifyNewCar(car: any) {
    this.server.emit('carCreated', car);
  }
}
