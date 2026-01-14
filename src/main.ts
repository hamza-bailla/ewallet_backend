import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();//c'est pour que le navigateur ne bloque pas la requete de laison entre back et front.
  await app.listen(process.env.PORT ?? 3000);

  
}
bootstrap();
//la creation d'un server web dans l@ IP = localhost avec port = 3000