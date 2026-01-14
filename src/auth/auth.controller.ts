import { Controller, Post, Query } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('ewallet_backend')
export class AuthController {
  // NestJS "injecte" le service ici pour qu'on puisse l'utiliser
  constructor(private readonly authService: AuthService) {}

  @Post('login-url')
  loginPostUrl(
    @Query('email') email: string,
    @Query('motpass') motpass: string
  ): any {
    // 1. On demande au cuisinier (Service) de vérifier les infos
    const foundUser = this.authService.validerUtilisateur(email, motpass);

    // 2. Le serveur (Controller) prépare l'assiette (la réponse HTTP)
    if (foundUser) {
      return {
        success: true,
        message: "Loged Successfully ;)",
        user: foundUser
      };
    } else {
      return {
        success: false,
        message: "Login ou mot de passe Incorrect !!"
      };
    }
  }
}