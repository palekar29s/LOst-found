import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
 // Save user on login
  login(user: any) {
    localStorage.setItem('loggedInUser', JSON.stringify(user));
  }

  // Remove user on logout
  logout() {
    localStorage.removeItem('loggedInUser');
  }

  // Check if logged in
  isLoggedIn(): boolean {
    return !!localStorage.getItem('loggedInUser'); // ✅ checks storage
  }

  // Get user details
  getUser() {
    const user = localStorage.getItem('loggedInUser');
    return user ? JSON.parse(user) : null;
  }
}
