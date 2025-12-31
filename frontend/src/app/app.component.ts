import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StudentsComponent } from "./components/students/students.component";
import { SubjectsComponent } from "./components/subjects/subjects.component";
import { MarksComponent } from "./components/marks/marks.component";
import { ReportsComponent } from "./components/reports/reports.component";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule, StudentsComponent, SubjectsComponent, MarksComponent, ReportsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Student Marks Management System';
  currentView: string = 'students';

  setView(view: string) {
    this.currentView = view;
  }
}
