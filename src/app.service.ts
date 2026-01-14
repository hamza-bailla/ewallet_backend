import { Controller, Get,Post, Query,Put,Delete,Head,Options,HttpCode,Header, Body } from '@nestjs/common';
import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {        //une class la on met la logique metier.
  getHello(): string {
    return 'Hello World!';
  }
  login(email,motpass) :any {
  
    //const (email,password) = user; la destrecturation.
    if(email === "test@gmail.com" && motpass === "1234"){
      return{
        success: true,
        message: "Loged Successfully ;)"
      }

    }else{
      return{
        sucess:false,
        message: "Login ou mot de passe Incorrect !!"
      }

    }
  }






  
}


