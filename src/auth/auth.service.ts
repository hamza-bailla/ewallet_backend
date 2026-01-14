import { Injectable } from '@nestjs/common';
import { user } from '../data'; // Ton fichier de données

@Injectable()
export class AuthService {
  // Cette fonction ne s'occupe QUE de chercher l'utilisateur
  validerUtilisateur(email: string, motpass: string) {
    return user.find(u => u.mail === email && u.password === motpass);
  }
}