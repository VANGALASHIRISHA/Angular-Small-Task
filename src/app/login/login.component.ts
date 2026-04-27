import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  username:any;
  password:any;
  reqpwd:any;
  constructor(private bs:Router){}
  checkLogin(){
this.reqpwd=this.username.slice(0,3)+"123";
  if(this.password==this.reqpwd)
  {
    alert("Login Successful");
    localStorage.setItem("userloggedin",this.username);
    this.bs.navigateByUrl("/dashboard");
  }
  else{
    alert("Login Failed");
  }
}

}
