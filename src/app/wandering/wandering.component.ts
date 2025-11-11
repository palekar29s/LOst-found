import { CommonModule, NgClass, NgFor, NgIf } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { Router } from '@angular/router';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-wandering',
  imports: [NgIf, NgFor, CommonModule,FormsModule],
  templateUrl: './wandering.component.html',
  styleUrl: './wandering.component.css'
})
export class WanderingComponent implements OnInit {
  data: any[] = [];
  isLoading = true;
  hasError = false;

  constructor(
    private http: HttpClient,
    private router: Router,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.fetchWanderingData();
  }

  fetchWanderingData(): void {
    this.http.get<any[]>('https://localhost:44372/alll')
      .subscribe({
        next: res => {
          this.data = res;
          this.isLoading = false;
          this.hasError = false;
        },
        error: err => {
          console.error('Error fetching data', err);
          this.isLoading = false;
          this.hasError = true;
        }
      });
  }

  getImageUrl(base64String: string): SafeUrl {
    if (!base64String) return '';
    const cleanBase64 = base64String.replace(/^"|"$/g, '').trim();
    const imageUrl = 'data:image/jpeg;base64,' + cleanBase64;
    return this.sanitizer.bypassSecurityTrustUrl(imageUrl);
  }

  goToDetail(item: any): void {
    this.router.navigate(['/s', item.wanderingId]);
  }
}