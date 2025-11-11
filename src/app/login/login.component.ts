import { Component, NgModule } from '@angular/core';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [FormsModule,CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  username = '';
  password = '';
  apiUrl = 'https://localhost:44372/api/Login/all';

  constructor(
    private router: Router,
    private http: HttpClient,
    public authService: AuthService
  ) {}

  onLogin() {
    console.log('Login button clicked');

    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (users) => {
        console.log('API response:', users);

        const foundUser = users.find(
          (u) => u.username === this.username && u.password === this.password
        );

        if (foundUser) {
          localStorage.setItem('login_id', foundUser.loginId.toString());
          this.authService.login(foundUser);

          alert('Login successful.');
          console.log('Login successful! Redirecting...');
          this.router.navigate(['/profile']);
        } else {
          alert('Invalid username or password');
        }
      },
      error: (err) => {
        console.error('Login API error:', err);
        alert('Login failed. Please try again later.');
      }
    });
  }

  onLogout() {
    this.authService.logout();
    localStorage.removeItem('login_id');
    alert('You have been logged out.');
    this.router.navigate(['/login']);
  }

  // ✅ New method for Register navigation
  goToRegister() {
    this.router.navigate(['/register']);
  }
}