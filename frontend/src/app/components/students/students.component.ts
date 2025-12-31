import { Component } from '@angular/core';
import { DataService } from '../../services/data.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './students.component.html',
  styleUrl: './students.component.css'
})
export class StudentsComponent {
  students: any[] = [];
  showForm: boolean = false;
  editMode: boolean = false;
  studentForm: FormGroup;

  private editingId: string | null = null;

  constructor(private dataService: DataService, private fb: FormBuilder) {
    this.studentForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      rollNumber: ['', [Validators.required, Validators.pattern('^[0-9]*$')]],
      class: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents() {
    this.dataService.getStudents().subscribe((response: any) => {
      this.students = response.data;
    },
      error => {
        console.error('Error fetching students', error);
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
    this.studentForm.reset({ name: '', email: '', rollNumber: '', class: '' });
    this.editMode = false;
    this.editingId = null;
  }

  onSubmit(): void {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    const payload = this.studentForm.value;

    if (this.editMode && this.editingId) {
      this.dataService.updateStudent(this.editingId, payload).subscribe(
        () => {
          this.loadStudents();
          this.toggleForm();
          Swal.fire('Success', 'Student updated successfully', 'success');
        },
        error => {
          console.error('Error updating student:', error);
          if (error.status === 409 && error.error && error.error.message) {
            Swal.fire('Error', error.error.message, 'error');
          } else {
            Swal.fire('Error', 'Error updating student', 'error');
          }
        }
      );
    } else {
      this.dataService.addStudent(payload).subscribe(
        () => {
          this.loadStudents();
          this.toggleForm();
          Swal.fire('Success', 'Student added successfully', 'success');
        },
        error => {
          console.error('Error adding student:', error);
          if (error.status === 409 && error.error && error.error.message) {
            Swal.fire('Error', error.error.message, 'error');
          } else {
            Swal.fire('Error', 'Error adding student. Check if email/roll number already exists.', 'error');
          }
        }
      );
    }
  }

  editStudent(student: any): void {
    this.studentForm.patchValue({
      name: student.name || '',
      email: student.email || '',
      rollNumber: student.rollNumber || '',
      class: student.class || ''
    });
    this.editingId = student._id || null;
    this.editMode = true;
    this.showForm = true;
  }

  deleteStudent(id: string): void {
    Swal.fire({
      title: 'Are you sure?',
      text: 'Do you want to delete this student?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        this.dataService.deleteStudent(id).subscribe(
          () => {
            this.loadStudents();
            Swal.fire('Deleted!', 'Student deleted successfully', 'success');
          },
          error => {
            console.error('Error deleting student:', error);
            Swal.fire('Error', 'Error deleting student', 'error');
          }
        );
      }
    });
  }

}
