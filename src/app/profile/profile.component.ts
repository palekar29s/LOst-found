
import { CommonModule, DatePipe, NgIf } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginService } from '../login.service';
export interface Student {
  student_id: number;
  name: string;
  current_academic_year: string;
  roll_number: string;
  dob: string;
  barcode: string;
  login_id: number;
}

@Component({
  selector: 'app-profile',
  imports: [FormsModule,ReactiveFormsModule,CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {
  loginId: string | null = null;
  student: Student | null = null;
  apiUrl = 'https://localhost:44372/api/student/bylogin'; // backend route

  constructor(private router: Router, private http: HttpClient) {}

  ngOnInit() {
    // 1️⃣ Get login_id from localStorage (set at login)
    this.loginId = localStorage.getItem('login_id');

    if (!this.loginId) {
      alert('Not logged in!');
      this.router.navigate(['/login']);
      return;
    }

    // 2️⃣ Fetch student profile using login_id
    this.http.get<Student>(`${this.apiUrl}/${this.loginId}`).subscribe({
      next: (student) => {
        console.log('Student profile:', student);
        this.student = student;

        // 3️⃣ Save student profile to localStorage for global access
        localStorage.setItem('profile', JSON.stringify({
          studentId: student.student_id,
          name: student.name,
          loginId: student.login_id
        }));
      },
      error: (err) => {
        console.error('Error fetching profile:', err);
        alert('Failed to load profile. Please try again.');
      }
    });
  }
}