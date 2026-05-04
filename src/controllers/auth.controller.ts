import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { LoginRequestDto } from 'src/dtos/requests/login-request.dto';
import { LoginResponseDto } from 'src/dtos/respone/login-response.dto';
import { AuthService } from 'src/services/auth.service';


@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @ApiOperation({ summary: 'Login with email and password' })
  @ApiResponse({ status: 200, type: LoginResponseDto })
  async login(@Body() loginRequest: LoginRequestDto) {
    return this.authService.login(loginRequest);
  }
}