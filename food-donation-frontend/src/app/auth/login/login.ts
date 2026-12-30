import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';   // ✅ Add RouterLink
import { ApiService } from '../../core/services/api';

@Component({
  standalone: true,
  imports: [FormsModule, RouterLink],   // ✅ Add RouterLink here
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

  email = '';
  password = '';

  constructor(private api: ApiService, private router: Router) {}

  login() {
    this.api.login({
      email: this.email,
      password: this.password
    }).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('role', res.role);
        this.router.navigate(['/' + res.role]);
      },
      error: () => alert("Login Failed")
    });
  }
}