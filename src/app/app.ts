import { Component, signal } from '@angular/core';
import { KENDO_SCHEDULER } from '@progress/kendo-angular-scheduler';
import { SchedulerComponent } from './scheduler/scheduler.component';
import { SchedulerTestComponent } from "./scheduler-test/scheduler-test.component";

@Component({
  selector: 'app-root',
  imports: [KENDO_SCHEDULER, SchedulerTestComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('kendo-angular-app');
}
