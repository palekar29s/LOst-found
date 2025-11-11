import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import Tesseract from 'tesseract.js';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';

import { DatePipe, NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-s',
  imports: [FormsModule,DatePipe,NgFor,NgIf],
  templateUrl: './s.component.html',
  styleUrl: './s.component.css'
})
export class SComponent implements OnInit {
  image: any = null;
  comments: any[] = [];
  newComment: string = '';

  studentId: number = 0;
  studentName: string = '';

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    const profile = JSON.parse(localStorage.getItem('profile') || '{}');
    this.studentId = profile.studentId || 0;
    this.studentName = profile.name || '';

    const wanderingIdParam = this.route.snapshot.paramMap.get('id');
    if (!wanderingIdParam) return;

    // ✅ Use correct API URL (matches working endpoint)
    this.http.get<any[]>('https://localhost:44372/alll').subscribe({
      next: res => {
        if (!res || res.length === 0) return;

        // ✅ Select the single image based on the clicked ID
        this.image = res.find(item => item.wanderingId.toString() === wanderingIdParam);

        // ✅ (Optional) Filter comments if your backend returns them in the same array
        this.comments = res.filter(c => c.wanderingId.toString() === wanderingIdParam);
      },
      error: err => {
        console.error('Error loading image details', err);
      }
    });
  }

  // ✅ Proper image handling with sanitizer and base64 cleaning
  getImageUrl(base64String: string): SafeUrl {
    if (!base64String) return '';
    const cleanBase64 = base64String.replace(/^"|"$/g, '').trim();
    const imageUrl = 'data:image/jpeg;base64,' + cleanBase64;
    return this.sanitizer.bypassSecurityTrustUrl(imageUrl);
  }

  addComment() {
    if (!this.newComment.trim() || !this.image) return;

    const payload = {
      wanderingId: this.image.wanderingId,
      studentId: this.studentId,
      name: this.studentName,
      message: this.newComment,
      createdAt: new Date()
    };

    this.http.post('https://localhost:44372/add', payload).subscribe({
      next: () => {
        this.comments.push(payload); // Update locally for instant feedback
        this.newComment = '';
      },
      error: err => {
        console.error('Error posting comment', err);
      }
    });
  }
}