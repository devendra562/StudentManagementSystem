import { Component } from '@angular/core';
import { DataService } from '../../services/data.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-marks',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './marks.component.html',
  styleUrl: './marks.component.css'
})
export class MarksComponent {
  marks: any[] = [];
  students: any[] = [];
  subjects: any[] = [];
  showForm: boolean = false;
  markForm: FormGroup;

  editingId: string | null = null;

  constructor(private dataService: DataService, private fb: FormBuilder) {
    this.markForm = this.fb.group({
      studentId: ['', [Validators.required]],
      subjectId: ['', [Validators.required]],
      marksObtained: [0, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.loadMarks();
    this.loadStudents();
    this.loadSubjects();
  }

  loadMarks(): void {
    this.dataService.getMarks().subscribe(
      (response) => {
        this.marks = response.data;
      },
      error => {
        console.error('Error loading marks:', error);
      }
    );
  }

  loadStudents(): void {
    this.dataService.getStudents().subscribe(
      (response) => {
        this.students = response.data;
      },
      error => {
        console.error('Error loading students:', error);
      }
    );
  }

  loadSubjects(): void {
    this.dataService.getSubjects().subscribe(
      (response) => {
        this.subjects = response.data;
      },
      error => {
        console.error('Error loading subjects:', error);
      }
    );
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.resetForm();
    }
  }

  resetForm(): void {
    this.markForm.reset({ studentId: '', subjectId: '', marksObtained: 0 });
    this.editingId = null;
  }

  onSubmit(): void {
    if (this.markForm.invalid) {
      this.markForm.markAllAsTouched();
      return;
    }

    const payload = this.markForm.value;

    if (this.editingId) {
      this.dataService.updateMarks(this.editingId, payload).subscribe(
        () => {
          this.loadMarks();
          this.toggleForm();
          Swal.fire('Success', 'Marks updated successfully', 'success');
        },
        error => {
          console.error('Error updating marks:', error);
          Swal.fire('Error', 'Error updating marks', 'error');
        }
      );
    } else {
      this.dataService.addMarks(payload).subscribe(
        () => {
          this.loadMarks();
          this.toggleForm();
          Swal.fire('Success', 'Marks added successfully', 'success');
        },
        error => {
          console.error('Error adding marks:', error);
          if (error.status === 409 && error.error && error.error.message) {
            Swal.fire('Error', error.error.message, 'error');
          } else {
            Swal.fire('Error', 'Error adding marks', 'error');
          }
        }
      );
    }
  }

  getStudentName(studentId: any): string {
    if (typeof studentId === 'object' && studentId.name) {
      return studentId.name;
    }
    const student = this.students.find(s => s._id === studentId);
    return student ? student.name : 'Unknown';
  }

  getSubjectName(subjectId: any): string {
    if (typeof subjectId === 'object' && subjectId.name) {
      return subjectId.name;
    }
    const subject = this.subjects.find(s => s._id === subjectId);
    return subject ? subject.name : 'Unknown';
  }

  deleteMark(id: string): void {
    Swal.fire({
      title: 'Are you sure?',
      text: 'Do you want to delete this mark entry?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        this.dataService.deleteMarks(id).subscribe(
          () => {
            this.loadMarks();
            Swal.fire('Deleted!', 'Mark deleted successfully', 'success');
          },
          error => {
            console.error('Error deleting mark:', error);
            Swal.fire('Error', 'Error deleting mark', 'error');
          }
        );
      }
    });
  }

  editMark(mark: any): void {
    this.markForm.patchValue({
      studentId: typeof mark.studentId === 'object' ? mark.studentId._id : mark.studentId,
      subjectId: typeof mark.subjectId === 'object' ? mark.subjectId._id : mark.subjectId,
      marksObtained: mark.marksObtained ?? 0
    });
    this.editingId = mark._id || null;
    this.showForm = true;
  }
}
