import { Injectable, UnauthorizedException } from '@nestjs/common';
import { LoginRequestDto } from '../dtos/requests/login-request.dto';

@Injectable()
export class AuthService {
  async login(data: LoginRequestDto) {
    // For now, we use a hardcoded check
    if (data.email === 'admin@example.com' && data.password === 'password123') {
      return {
        accessToken: 'secret-jwt-token',
        message: 'Login successful',
      };
    }
    
    throw new UnauthorizedException('Invalid credentials');
  }
}