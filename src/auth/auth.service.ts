import { Injectable } from '@nestjs/common';
import { user } from '../data'; // Ton fichier de données

@Injectable()
export class AuthService {
  // Cette fonction ne s'occupe QUE de chercher l'utilisateur
  validerUtilisateur(emailRecu: string, passRecu: string) {
    return user.find(u => u.mail === emailRecu && u.password === passRecu);
  }
  // fonction pour ajouter un nouveau utilisateur

  AjouterNewUser(newUser :any){

    const Userexist = user.find(u=>u.mail === newUser.mail);
    if(Userexist){
      return null;
    }
    user.push(newUser)  //pour ajouter le newUser dans le fichier data.js et dans user
    return newUser

  }








}