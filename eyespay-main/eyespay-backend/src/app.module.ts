import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { PrismaModule } from './prisma/prisma.module';
import { PortefeuilleModule } from './portefeuille/portefeuille.module';
import { AuthModule } from './auth/auth.module';
import { ReunionModule } from './reunion/reunion.module';
import { MessageModule } from './message/message.module';
import { PublicationModule } from './publication/publication.module';
import { NotificationModule } from './notification/notification.module';
import { AvisClientModule } from './avis-client/avis-client.module';
import { ParticipationModule } from './participation/participation.module';
import { LitigesModule } from './litiges/litiges.module';
import { BoutiquesModule } from './boutiques/boutiques.module';
import { TransactionsModule } from './transactions/transactions.module';
import { StatsModule } from './stats/stats.module';
import { NabooPayModule } from './naboopay/naboopay.module';
import { CallModule } from './call/call.module';
import { PresenceModule } from './presence/presence.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '7d' },
    }),
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'uploads'),
      serveRoot: '/uploads',
    }),
    PrismaModule,
    UsersModule,
    PortefeuilleModule,
    AuthModule,
    ReunionModule,
    MessageModule,
    PublicationModule,
    NotificationModule,
    AvisClientModule,
    ParticipationModule,
    LitigesModule,
    BoutiquesModule,
    TransactionsModule,
    StatsModule,
    NabooPayModule,
    CallModule,
    PresenceModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
