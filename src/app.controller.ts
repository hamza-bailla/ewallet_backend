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


//  @Post('login-url')
//   loginPostUrl(
//     @Query('email') email: string,
//     @Query('motpass') motpass: string
//   ): any {
//     // Le serveur cherche maintenant dans la liste "user"
//     const foundUser = user.find(u => u.mail === email && u.password === motpass);

//     if (foundUser) {
//       return {
//         success: true,
//         message: "Loged Successfully ;)",
//         user: foundUser // On renvoie les vraies infos (nom, solde, etc.)
//       };
//     } else {
//       return {
//         success: false,
//         message: "Login ou mot de passe Incorrect !!"
//       };
//     }
//   }













//  @Put('login')
//  loginNew(
//      @Query('email') email:string,
//     @Query('motpass') motpass: string
//  ): any{
//   return{
//     "sucess":true,
//     "message":"changed Successfully ;)",
//     "newProfil":{
//       "email":"hamza@gmail.com",
//       "motpass":"123"
//     }
//   };
// }

// @Delete('login')
// SuppProfil(
//    @Query('email') email:string,
//     @Query('motpass') motpass: string
// ):any{
//   return{
//     sucess:true,
//     message:"The profile was Deleted Succesfully :)"
//   }
// }


// @Options('login')
//   @Header('Allow', 'GET, POST, PUT, OPTIONS') // Indique les méthodes autorisées
//   getLoginOptions() {
//     return {}; // Le body reste généralement vide ou minimal
//   }





































}


    

    

    
  