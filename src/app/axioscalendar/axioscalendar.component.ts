import { Component, OnInit } from '@angular/core';
import axios from 'axios';
import { DatePipe, formatDate, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-axioscalendar',
  imports: [FormsModule,DatePipe],
  templateUrl: './axioscalendar.component.html',
  styleUrl: './axioscalendar.component.css'
})
export class AxioscalendarComponent {

  today = new Date();
  month = this.today.getMonth();
  year = this.today.getFullYear();

  weekDays = ['S','M','T','W','Th','F','S'];

  blankDays: number[] = [];
  monthDays: number[] = [];

  highlightedDates = [11, 14, 25]; // red dots or highlight

  constructor() {
    this.generateCalendar();
  }

  generateCalendar() {
    const firstDay = new Date(this.year, this.month, 1).getDay();
    const totalDays = new Date(this.year, this.month + 1, 0).getDate();

    this.blankDays = Array(firstDay).fill(0);
    this.monthDays = Array.from({ length: totalDays }, (_, i) => i + 1);
  }

  nextMonth() {
    if (this.month === 11) {
      this.month = 0;
      this.year++;
    } else {
      this.month++;
    }
    this.generateCalendar();
  }

  prevMonth() {
    if (this.month === 0) {
      this.month = 11;
      this.year--;
    } else {
      this.month--;
    }
    this.generateCalendar();
  }

  isToday(day: number): boolean {
    return (
      day === this.today.getDate() &&
      this.month === this.today.getMonth() &&
      this.year === this.today.getFullYear()
    );
  }

  hasDot(day: number): boolean {
    return this.highlightedDates.includes(day);
  }
}