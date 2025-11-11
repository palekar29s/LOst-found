import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { DecimalPipe, NgClass, NgIf, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-c',
  imports: [DecimalPipe,FormsModule,UpperCasePipe,NgClass,NgIf],
  templateUrl: './c.component.html',
  styleUrl: './c.component.css'
})
export class CComponent implements OnInit {

  todayRate: number | null = null;
  yesterdayRate: number | null = null;
  dayBeforeRate: number | null = null;
  rateDifference: number | null = null;
  changeDirection: string = ''; // up / down / same
  loadingError: boolean = false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchRates();
  }

  fetchRates() {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    const dayBefore = new Date(today);
    dayBefore.setDate(today.getDate() - 2);

    const todayDate = today.toISOString().split('T')[0];
    const yesterdayDate = yesterday.toISOString().split('T')[0];
    const dayBeforeDate = dayBefore.toISOString().split('T')[0];

    const todayUrl = `https://api.frankfurter.app/latest?from=USD&to=INR`;
    const yesterdayUrl = `https://api.frankfurter.app/${yesterdayDate}?from=USD&to=INR`;
    const dayBeforeUrl = `https://api.frankfurter.app/${dayBeforeDate}?from=USD&to=INR`;

    this.http.get<any>(todayUrl).subscribe(
      todayData => {
        this.todayRate = todayData?.rates?.INR ?? null;

        this.http.get<any>(yesterdayUrl).subscribe(
          yesterdayData => {
            this.yesterdayRate = yesterdayData?.rates?.INR ?? null;

            this.http.get<any>(dayBeforeUrl).subscribe(
              dayBeforeData => {
                this.dayBeforeRate = dayBeforeData?.rates?.INR ?? null;

                // Calculate difference with yesterday
                if (this.todayRate !== null && this.yesterdayRate !== null) {
                  this.rateDifference = this.todayRate - this.yesterdayRate;
                  this.changeDirection =
                    this.rateDifference > 0 ? 'up' :
                    this.rateDifference < 0 ? 'down' : 'same';
                }
              },
              error => {
                console.error('Failed to fetch day before rate:', error);
                this.loadingError = true;
              }
            );
          },
          error => {
            console.error('Failed to fetch yesterday rate:', error);
            this.loadingError = true;
          }
        );
      },
      error => {
        console.error('Failed to fetch today rate:', error);
        this.loadingError = true;
      }
    );
  }
}