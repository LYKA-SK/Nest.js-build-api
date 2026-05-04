import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const port = 3000;

  // Swagger Configuration
  const config = new DocumentBuilder()
    .setTitle('My First API')
    .setDescription('The API description')
    .setVersion('1.0')
    .addBearerAuth() // Added this so you can test Login tokens later
    .build();
    
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); 

  await app.listen(port);
  
  // This line will print the clickable link in your terminal
  console.log(`\n🚀 Application is running on: http://localhost:${port}`);
  console.log(`📖 Swagger documentation: http://localhost:${port}/api\n`);
}
bootstrap();