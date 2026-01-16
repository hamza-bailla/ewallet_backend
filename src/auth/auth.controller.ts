import { Controller, Post, Body, Query } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('ewallet_backend')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login-url')
  loginPostUrl(
    @Body('email') email: string,
    @Body('password') motpass: string // Attention: utilise 'password' si c'est ce que tu as mis dans Postman
  ): any {
    console.log(`Tentative de connexion : Email=${email}, Pass=${motpass}`);
    // 1. On stocke d'abord le résultat dans une variable
    const foundUser = this.authService.validerUtilisateur(email, motpass);
    console.log("Utilisateur trouvé ?", foundUser);

    // 2. On fait le test APRES avoir récupéré l'utilisateur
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
  @Post('sign-up')
  SignUp(@Body() data:any){
    const x = this.authService.AjouterNewUser(data)
    if(x){
      return{
        success: true, 
        massage:"L'utiliasateur cree avec succes :)",

      };
    }else{
      return{
        success: false,
        message: "L'utilisateur Existe deja !!"
      };
    }

  }








}



