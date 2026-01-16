import { Controller, Get,Post, Query,Put,Delete,Head,Options,HttpCode,Header, Body } from '@nestjs/common';
import { AppService } from './app.service';
import { queryObjects } from 'node:v8';

import { user } from './data'; // Importe tes utilisateurs ici

@Controller('ewallet_backend') //pour decorer la class AppController, sinon devient un class normale et une route oint
export class AppController {
  constructor(private readonly appService: AppService) {}

@Head('status')
  @HttpCode(200)
  @Header('X-Server-Status', 'Active') // Ajoute une information dans l'en-tête
  checkStatus(){
    // On ne retourne RIEN ici. 
    // Même si on mettait un texte, NestJS ne l'enverrait pas.
  };

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  @Get('login')
  getlogin(): string{
    return "Bonjour ILSI2026";
  }






































}


    

    

    
  