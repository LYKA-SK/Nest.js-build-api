import { ApiProperty } from '@nestjs/swagger';

export class LoginResponseDto {
  @ApiProperty({ example: 'eyJhbGciOiJIUzI1Ni...' })
  accessToken: string | undefined;

  @ApiProperty({ example: 'Login successful' })
  message: string | undefined;
}