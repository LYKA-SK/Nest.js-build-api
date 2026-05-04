import { ApiProperty } from '@nestjs/swagger';

export class LoginRequestDto {
  @ApiProperty({ example: 'admin@example.com', description: 'User email' })
  email: string | undefined;

  @ApiProperty({ example: 'password123', description: 'User password' })
  password: string | undefined;
}