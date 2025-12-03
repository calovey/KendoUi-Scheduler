import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { sampleData, displayDate } from './scheduler.sample-data';
import { SchedulerEvent, KENDO_SCHEDULER } from '@progress/kendo-angular-scheduler';

@Component({
  selector: 'app-scheduler',
  standalone: true,
  imports: [CommonModule, KENDO_SCHEDULER],
  templateUrl: './scheduler.component.html',
  styleUrls: ['./scheduler.component.css']
})
export class SchedulerComponent {
	public selectedDate: Date = displayDate;
  public events: SchedulerEvent[] = sampleData;
}