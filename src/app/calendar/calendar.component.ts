import { DatePipe, formatDate, NgFor, NgIf } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import lt from '@angular/common/locales/lt';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';




@Component({
  selector: 'app-calendar',
  imports: [DatePipe,NgFor,NgIf,FormsModule],
  templateUrl: './calendar.component.html',
  styleUrl: './calendar.component.css'
})
export class CalendarComponent implements OnInit {
  bookings: any[] = [];
  selectedName: string = '';
  selectedRanges: string[] = [];
  currentMonthDates: any[] = [];
  today: Date = new Date();
  isEditMode: boolean = false;
  disabledDates: Set<string> = new Set();

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadBookings();
    this.generateCalendar();
  }

  // Load all bookings
  loadBookings(): void {
    this.http.get<any[]>('https://localhost:44372/api/Comment/all').subscribe({
      next: (data) =>
        { (this.bookings = data);
        if (this.selectedName) {
        this.onNameSelect();
      }  
      },
      error: (err) => console.error('Error loading bookings', err)
    });
  }

  // Generate monthly calendar
  generateCalendar(): void {
    const start = new Date(this.today.getFullYear(), this.today.getMonth(), 1);
    const end = new Date(this.today.getFullYear(), this.today.getMonth() + 1, 0);
    const dates = [];

    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const dateStr = formatDate(d, 'yyyy-MM-dd', 'en');
      const isPast = d < new Date(this.today.toDateString());
      const isDisabled = this.disabledDates.has(dateStr);
      dates.push({
        date: new Date(d),
        dateStr,
        disabled: isPast || isDisabled,
        selected: false
      });
    }

    this.currentMonthDates = dates;
  }

  // When name is selected
  onNameSelect(): void {
    this.selectedRanges = [];
    this.disabledDates.clear();

    const selectedBooking = this.bookings.find(b => b.name === this.selectedName);
    if (selectedBooking && selectedBooking.dateRanges) {
      const ranges = selectedBooking.dateRanges.split('|');
      for (const range of ranges) {
        const [start, end] = range.split('~');
        this.disableRange(start, end);
      }
    }

    this.generateCalendar();
    this.isEditMode = false;
  }

  disableRange(start: string, end: string): void {
    const startDate = new Date(start);
    const endDate = new Date(end);

    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      const dateStr = formatDate(d, 'yyyy-MM-dd', 'en');
      this.disabledDates.add(dateStr);
    }
  }

  toggleEditMode(): void {
    this.isEditMode = !this.isEditMode;
    if (!this.isEditMode) {
      this.selectedRanges = [];
      this.generateCalendar();
    }
  }

  toggleDateSelection(dateObj: any): void {
    if (!this.isEditMode || dateObj.disabled) return;
    dateObj.selected = !dateObj.selected;
    const selectedDates = this.currentMonthDates
      .filter(d => d.selected)
      .map(d => d.dateStr)
      .sort();
    this.selectedRanges = this.createRanges(selectedDates);
  }

  createRanges(dates: string[]): string[] {
    if (dates.length === 0) return [];
    const result: string[] = [];
    let start = dates[0];
    let end = start;

    for (let i = 1; i < dates.length; i++) {
      const prev = new Date(end);
      const curr = new Date(dates[i]);
      const diff = (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24);
      if (diff === 1) {
        end = dates[i];
      } else {
        result.push(`${start}~${end}`);
        start = dates[i];
        end = dates[i];
      }
    }

    result.push(`${start}~${end}`);
    return result;
  }

  // ✅ Final fixed PUT request (Option 2 applied)
  updateUnavailableDates(): void {
    if (this.selectedRanges.length === 0) {
      alert('Please select at least one date.');
      return;
    }

    const url = `https://localhost:44372/api/Comment/update-dates/${encodeURIComponent(this.selectedName)}`;

    // Create plain text body (NO JSON)
    //const body = this.selectedRanges.join('|');
    const body = JSON.stringify(this.selectedRanges.join('|'));

    // Send as plain text
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });

    this.http.put(url, body, { headers, responseType: 'json' }).subscribe({
      next: (res) => {
        console.log('✅ Update successful:', res);
        alert('Unavailable dates updated successfully!');
        this.loadBookings();
        //this.onNameSelect();
        
      },
      error: (err) => {
        console.error('❌ Error updating unavailable dates:', err);
        alert('Failed to update unavailable dates.');
      }
    });
  }
}