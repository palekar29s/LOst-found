import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-contactus',
  imports: [FormsModule],
  templateUrl: './contactus.component.html',
  styleUrl: './contactus.component.css'
})
export class ContactusComponent {

  contact = {
    contactId: 0,
    name: '',
    email: '',
    message: '',
    createdAt: new Date().toISOString()
  };

  constructor(private http: HttpClient) {}

  onSubmit(): void {
    // Simple validation
    if (!this.contact.name || !this.contact.email || !this.contact.message) {
      alert('Please fill in all fields.');
      return;
    }

    // Send POST request to API
    this.http.post('https://localhost:44372/api/Contact/add', this.contact)
      .subscribe({
        next: (response) => {
          console.log('Contact Form Submitted:', response);
          alert('Your message has been sent successfully!');

          // Clear form
          this.contact = {
            contactId: 0,
            name: '',
            email: '',
            message: '',
            createdAt: new Date().toISOString()
          };
        },
        error: (error) => {
          console.error('Error submitting contact form:', error);
          alert('There was an error sending your message. Please try again.');
        }
      });
  }
}