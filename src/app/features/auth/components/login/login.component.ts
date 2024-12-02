import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { User } from '../../models/user';

@Component({
  selector: 'x-login',
  templateUrl: './login.component.html',
  styleUrls: ['../../auth.style.css', './login.component.css'],
})
export class LoginComponent {
  user:User = new User();

  constructor() { }

  login(_t15: NgForm) {
    console.log('login');
  }

}
