import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, NgModule } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [FormsModule,ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  registerForm: FormGroup;
  selectedFiles: { [key: string]: File } = {};
  isSubmitting = false;

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.registerForm = this.fb.group({
      name: [''],
      currentAcademicYear: [''],
      rollNumber: [''],
      dob: [''],
      barcode: [''],
      username: [''],
      password: ['']
    });
  }

  onFileSelect(event: any, field: string) {
    if (event.target.files.length > 0) {
      this.selectedFiles[field] = event.target.files[0];
    }
  }

  private convertFileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        resolve(base64);
      };
      reader.onerror = error => reject(error);
    });
  }

  async onSubmit() {
    this.isSubmitting = true;

    try {
      const payload: any = {
        name: this.registerForm.value.name,
        currentAcademicYear: this.registerForm.value.currentAcademicYear,
        rollNumber: this.registerForm.value.rollNumber,
        dob: this.registerForm.value.dob,
        barcode: this.registerForm.value.barcode,
        username: this.registerForm.value.username,
        password: this.registerForm.value.password
      };

      if (this.selectedFiles['idImage1']) {
        payload.idImage1 = await this.convertFileToBase64(this.selectedFiles['idImage1']);
      }
      if (this.selectedFiles['idImage2']) {
        payload.idImage2 = await this.convertFileToBase64(this.selectedFiles['idImage2']);
      }

      console.log('Sending payload:', payload);

      this.http.post('https://localhost:44372/api/student/insert', payload, {
        headers: new HttpHeaders({ 'Content-Type': 'application/json' })
      })
      .subscribe({
        next: () => {
          alert('✅ Registration Successful!');
          this.registerForm.reset();
          this.selectedFiles = {};
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Error response:', err);
          alert('❌ Registration Failed: ' + err.message);
          this.isSubmitting = false;
        }
      });
    } catch (error) {
      alert('❌ Error while processing files');
      this.isSubmitting = false;
    }
  }     
}