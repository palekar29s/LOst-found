import { DatePipe, NgFor, NgIf } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import lt from '@angular/common/locales/lt';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';


interface Booking {
  bookingID: number;
  name: string;
  dateRanges: string;
}

@Component({
  selector: 'app-calendar',
  imports: [DatePipe,NgFor,NgIf,FormsModule],
  templateUrl: './calendar.component.html',
  styleUrl: './calendar.component.css'
})
export class CalendarComponent implements OnInit {
  @Input() startDate?: Date;
  @Output() dateSelected = new EventEmitter<Date>();

  today = new Date();
  viewDate!: Date;
  weeks: (Date | null)[][] = [];
  weekdays = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

  bookings: Booking[] = [];
  disabledDates: Date[] = [];
  selectedName: string = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.viewDate = this.startDate ? new Date(this.startDate) : new Date(this.today);
    this.viewDate.setDate(1);
    this.buildCalendar();
    this.loadBookings();
  }

  // 🔹 Fetch data from backend
  loadBookings() {
    this.http.get<Booking[]>('https://localhost:44372/api/Comment/all').subscribe(data => {
      this.bookings = data;
      // Optionally preselect first name
      if (this.bookings.length > 0) {
        this.selectedName = this.bookings[0].name;
        this.onNameChange();
      }
    });
  }

  // 🔹 Update disabled dates when name changes
  onNameChange() {
    const selectedBooking = this.bookings.find(b => b.name === this.selectedName);
    this.disabledDates = [];

    if (selectedBooking) {
      const ranges = selectedBooking.dateRanges.split('|');
      for (let range of ranges) {
        const [start, end] = range.split('~');
        const startDate = new Date(start);
        const endDate = new Date(end);

        for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
          this.disabledDates.push(new Date(d));
        }
      }
    }

    this.buildCalendar();
  }

  private buildCalendar() {
    const year = this.viewDate.getFullYear();
    const month = this.viewDate.getMonth();
    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: (Date | null)[] = [];

    for (let i = 0; i < firstDayIndex; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
    while (cells.length % 7 !== 0) cells.push(null);

    this.weeks = [];
    for (let i = 0; i < cells.length; i += 7) {
      this.weeks.push(cells.slice(i, i + 7));
    }
  }

  prevMonth() {
    this.viewDate = new Date(this.viewDate.getFullYear(), this.viewDate.getMonth() - 1, 1);
    this.buildCalendar();
  }

  nextMonth() {
    this.viewDate = new Date(this.viewDate.getFullYear(), this.viewDate.getMonth() + 1, 1);
    this.buildCalendar();
  }

  selectDate(d: Date | null) {
    if (!d || this.isDisabled(d)) return; // Prevent selecting disabled dates
    this.dateSelected.emit(d);
  }

  isToday(d: Date | null) {
    if (!d) return false;
    const t = this.today;
    return d.getFullYear() === t.getFullYear() &&
           d.getMonth() === t.getMonth() &&
           d.getDate() === t.getDate();
  }

  isDisabled(d: Date | null) {
    if (!d) return false;
    return this.disabledDates.some(dis =>
      dis.getFullYear() === d.getFullYear() &&
      dis.getMonth() === d.getMonth() &&
      dis.getDate() === d.getDate()
    );
  }
}