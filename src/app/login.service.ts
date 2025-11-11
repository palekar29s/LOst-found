import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';



export interface Student {
  student_id: number;
  name: string;
  current_academic_year: string;
  roll_number: string;
  dob: string;
  barcode: string;
  login_id: number;
}

@Injectable({
  providedIn: 'root'
})
export class LoginService {

   private insertUrl = 'https://localhost:44372/api/student/insert'; // update as per your backend
   private getUrl = 'https://localhost:44372/api/Login/all';

  constructor(private http: HttpClient) {}

  insertProfile(data: any): Observable<any> {
    return this.http.post(this.insertUrl, data);
  }

  getProfile(): Observable<any> {
    return this.http.get(this.getUrl);
  }


            private apiUrl = 'https://localhost:44372/api/student';



              // fetch all students
              getAllStudents(): Observable<Student[]> {
                return this.http.get<Student[]>(`${this.apiUrl}/all`);
              }

            // fetch student by login_id
            getStudentByLoginId(loginId: string): Observable<Student> {
              return this.http.get<Student>(`${this.apiUrl}/bylogin/${loginId}`);
            }
            // fetch student by username
            getStudentByUsername(username: string): Observable<Student> {
              return this.http.get<Student>(`${this.apiUrl}/byusername/${username}`);
            }


}
