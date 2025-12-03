import { Component, OnInit, AfterViewInit, ViewChild, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { KENDO_LABEL } from "@progress/kendo-angular-label";
import { KENDO_SCHEDULER, SchedulerEvent, SchedulerComponent } from '@progress/kendo-angular-scheduler';
import { DialogModule } from '@progress/kendo-angular-dialog';
import { InputsModule } from '@progress/kendo-angular-inputs';
import { DateInputsModule } from '@progress/kendo-angular-dateinputs';
import { ButtonsModule } from '@progress/kendo-angular-buttons';
import { KENDO_DROPDOWNS } from '@progress/kendo-angular-dropdowns';

interface MySchedulerEvent extends SchedulerEvent {
  employee?: any;
  employeeId: any,
}

@Component({
  selector: 'app-scheduler-test',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    KENDO_SCHEDULER,
    KENDO_DROPDOWNS,
    KENDO_LABEL,
    DialogModule,
    InputsModule,
    DateInputsModule,
    ButtonsModule
  ],
  templateUrl: './scheduler-test.component.html',
  styleUrls: ['./scheduler-test.component.scss']
})

export class SchedulerTestComponent implements OnInit, AfterViewInit {

  @ViewChild(SchedulerComponent) scheduler!: SchedulerComponent;

  public selectedDate = new Date();
  public events: MySchedulerEvent[] = [];

  // Editable ayarları - Drag & Drop için ZORUNLU
  public editable: any = {
    drag: true,        // Sürüklemeyi aktif et
    resize: true,      // Boyutlandırmayı aktif et
    remove: true,      // Silmeyi aktif et
    add: true,         // Eklemeyi aktif et
    update: true       // Güncellemeyi aktif et
  };

  public group: any = {
    resources: ['Employees'],
    orientation: 'horizontal'
  };

  public gridData: any[] = [
    {
      id: 1,
      name: "Daryl Sweeney",
      title: "Chief Executive Officer",
      phone: "(555) 924-9726",
      managerId: null,
      imgId: 2,
      gender: "M",
    },
    {
      id: 2,
      name: "Guy Wooten",
      title: "Chief Technical Officer",
      phone: "(438) 738-4935",
      managerId: 1,
      imgId: 8,
      gender: "M",
    },
    {
      id: 32,
      name: "Buffy Weber",
      title: "VP, Engineering",
      phone: "(699) 838-6121",
      managerId: 2,
      imgId: 4,
      gender: "F",
    },
    {
      id: 11,
      name: "Hyacinth Hood",
      title: "Team Lead",
      phone: "(889) 345-2438",
      managerId: 32,
      imgId: 1,
      gender: "M",
    },
  ]

  public dialogOpen = false;

  public form = {
    title: '',
    start: new Date(),
    end: new Date(),
    isAllDay: false,
    employeeId: null
  };

  public resources = [
    {
      name: 'Employees',
      field: 'employeeId',
      data: this.gridData,
      valueField: 'id',
      textField: 'name',
      colorField: 'color'
    }
  ];

  constructor(private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    setTimeout(() => {
      this.loadEvents();
      this.assignColorsToEmployees()
    });
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      if (this.scheduler) {
        this.scheduler.onResize();
      }
    }, 0);

    setTimeout(() => {
      if (this.scheduler) {
        this.scheduler.onResize();
      }
    }, 200);

    setTimeout(() => {
      if (this.scheduler) {
        this.scheduler.onResize();
      }
    }, 500);
  }

  // private initializeData(): void {
  //   const colors = [
  //     '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
  //     '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9',
  //     '#82E0AA', '#F8C471', '#F5B7B1', '#D7BDE2', '#A9DFBF'
  //   ];

  //   this.gridData = this.gridData.map(employee => ({
  //     ...employee,
  //     color: colors[employee.id % colors.length] || '#757575'
  //   }));
  // }


  private colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
    '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9',
    '#82E0AA', '#F8C471', '#F5B7B1', '#D7BDE2', '#A9DFBF'
  ];

  private assignColorsToEmployees(): void {
    this.gridData = this.gridData.map((employee, index) => ({
      ...employee,
      color: this.colors[index % this.colors.length]
    }));
  }

  private loadEvents(): void {
    const saved = localStorage.getItem('schedulerEvents');

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        this.events = parsed.map((e: any) => ({
          id: Number(e.id),
          title: e.title,
          start: new Date(e.start),
          end: new Date(e.end),
          isAllDay: e.isAllDay || false,
          employeeId: e.employeeId,
          employee: e.employee ? { ...e.employee } : null
        }));
      } catch (error) {
        console.error('Events yüklenirken hata:', error);
        this.events = [];
      }
    }
  }

  // LocalStorage'a eventleri kaydet
  private saveEventsToStorage(): void {
    localStorage.setItem('schedulerEvents', JSON.stringify(this.events));
    // console.log('Events localStorage\'a kaydedildi');
  }

  // Event drag edildiğinde tetiklenir
  public onEventDrag(event: any): void {
    console.log('Drag event detayı:', event);

    const draggedEvent = event.event;
    const newStart = event.start;
    const newEnd = event.end;
    const newEmployeeId = event.resources?.employeeId || draggedEvent.employeeId;

    // console.log('Güncellenen değerler:', {
    //   id: draggedEvent.id,
    //   newStart,
    //   newEnd,
    //   newEmployeeId
    // });

    // Events dizisinde ilgili eventi bul ve güncelle
    const index = this.events.findIndex(e => e.id === draggedEvent.id);

    if (index !== -1) {
      // Yeni employee bilgisini al
      const newEmployee = this.gridData.find(x => x.id === newEmployeeId);

      // Event'i güncelle
      this.events[index] = {
        ...this.events[index],
        start: newStart,
        end: newEnd,
        employeeId: newEmployeeId,
        employee: newEmployee ? { ...newEmployee } : this.events[index].employee
      };

      // Diziyi yeniden oluştur
      this.events = [...this.events];

      this.saveEventsToStorage();

      // console.log('Event başarıyla güncellendi:', this.events[index]);

      // UI'ı güncelle
      this.cdr.detectChanges();
    } else {
      console.error('Event bulunamadı, ID:', draggedEvent.id);
    }
  }

  // Event resize edildiğinde tetiklenir
  public onEventResize(event: any): void {
    // console.log('Resize event detayı:', event);

    const resizedEvent = event.event;
    const newStart = event.start;
    const newEnd = event.end;

    // console.log('Yeni tarihler:', { newStart, newEnd });

    // Events dizisinde ilgili eventi bul ve güncelle
    const index = this.events.findIndex(e => e.id === resizedEvent.id);

    if (index !== -1) {
      this.events[index] = {
        ...this.events[index],
        start: newStart,
        end: newEnd
      };

      // Diziyi yeniden oluştur (Change Detection için)
      this.events = [...this.events];

      // LocalStorage'ı güncelle
      this.saveEventsToStorage();

      // console.log('Event resize edildi:', this.events[index]);

      // UI'ı güncelle
      this.cdr.detectChanges();
    } else {
      console.error('Event bulunamadı, ID:', resizedEvent.id);
    }
  }

  public openDialog(): void {
    // console.log("Dialog açılıyor...");
    const now = new Date();
    const endTime = new Date(now);
    endTime.setHours(endTime.getHours() + 1);

    this.form = {
      title: '',
      start: now,
      end: endTime,
      isAllDay: false,
      employeeId: null
    };
    this.dialogOpen = true;

    setTimeout(() => {
      document.body.classList.add('dialog-open');
    }, 0);
  }

  public closeDialog(): void {
    this.dialogOpen = false;
    document.body.classList.remove('dialog-open');
  }

  public saveEvent(): void {
    if (!this.form.title.trim()) {
      alert('Lütfen bir başlık girin!');
      return;
    }

    if (this.form.start >= this.form.end && !this.form.isAllDay) {
      alert('Bitiş tarihi başlangıçtan sonra olmalıdır!');
      return;
    }

    const selectedEmployee: any = this.form.employeeId;
    const employeeId = selectedEmployee?.id ?? selectedEmployee;
    const employee = this.gridData.find(x => x.id === employeeId);

    const newEvent: MySchedulerEvent = {
      id: Date.now(),
      title: this.form.title,
      start: this.form.start,
      end: this.form.end,
      isAllDay: this.form.isAllDay,
      employee: employee ? { ...employee } : null,
      employeeId: employeeId
    };

    this.events = [...this.events, newEvent];
    this.saveEventsToStorage();

    // console.log("Event kaydedildi:", newEvent);

    this.closeDialog();
    this.cdr.detectChanges();
  }
}