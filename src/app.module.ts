import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';

import { CookieController } from './cookie.controller';
import { SessionController } from './session.controller';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '270506',
      database: 'nest_auth_db',

      autoLoadEntities: true,
      synchronize: true,
    }),

    UsersModule,
    AuthModule,
  ],

  controllers: [CookieController, SessionController],
})
export class AppModule {}
