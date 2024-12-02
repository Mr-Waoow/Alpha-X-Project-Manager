import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { User } from '../../models/user';

@Component({
  selector: 'x-register',
  templateUrl: './register.component.html',
  styleUrl: '../../auth.style.css'
})
export class RegisterComponent {
  user:User = new User();

constructor() { }
register(_t15: NgForm) {
}

}
