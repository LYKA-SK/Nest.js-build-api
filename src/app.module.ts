import { Module } from '@nestjs/common';
import { AuthController } from './controllers/auth.controller';
import { AuthService } from './services/auth.service';

@Module({
  imports: [],
  controllers: [AuthController], // Add the controller here
  providers: [AuthService],      // Add the service here
})
export class AppModule {}