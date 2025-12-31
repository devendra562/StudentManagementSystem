import { Component } from '@angular/core';
import { DataService } from '../../services/data.service';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.css'
})
export class ReportsComponent {
  reports: any[] = [];
  loading: boolean = false;

  constructor(private dataService: DataService) { }

  ngOnInit(): void {
    this.loadReports();
  }

  loadReports(): void {
    this.loading = true;
    this.dataService.getAllReports().subscribe(
      (response) => {
        this.reports = response.data;
        this.loading = false;
      },
      error => {
        console.error('Error loading reports:', error);
        Swal.fire('Error', 'Error loading reports', 'error');
        this.loading = false;
      }
    );
  }

  getSubjectName(mark: any): string {
    if (mark.subjectId && typeof mark.subjectId === 'object') {
      return mark.subjectId.name;
    }
    return 'Unknown';
  }

  getGrade(average: number): string {
    if (average >= 90) return 'A+';
    if (average >= 80) return 'A';
    if (average >= 70) return 'B';
    if (average >= 60) return 'C';
    if (average >= 50) return 'D';
    return 'F';
  }
}
