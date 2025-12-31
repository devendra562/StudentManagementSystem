import { Component } from '@angular/core';
import { DataService } from '../../services/data.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-subjects',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './subjects.component.html',
  styleUrl: './subjects.component.css'
})
export class SubjectsComponent {
  subjects: any[] = [];
  showForm: boolean = false;
  subjectForm: FormGroup;

  editingId: string | null = null;

  constructor(private dataService: DataService, private fb: FormBuilder) {
    this.subjectForm = this.fb.group({
      name: ['', [Validators.required, Validators.pattern('^[a-zA-Z ]*$')]],
      code: ['', [Validators.required]],
      maxMarks: [100, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.loadSubjects();
  }

  loadSubjects() {
    this.dataService.getSubjects().subscribe((response: any) => {
      this.subjects = response.data;
    },
      error => {
        console.error('Error fetching subjects', error);
      }
    )
  };

  toggleForm(): void {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.resetForm();
    }
  }

  resetForm(): void {
    this.subjectForm.reset({ name: '', code: '', maxMarks: 100 });
    this.editingId = null;
  }

  onSubmit(): void {
    if (this.subjectForm.invalid) {
      this.subjectForm.markAllAsTouched();
      return;
    }

    const payload = this.subjectForm.value;

    if (this.editingId) {
      this.dataService.updateSubject(this.editingId, payload).subscribe(
        () => {
          this.loadSubjects();
          this.toggleForm();
          Swal.fire('Success', 'Subject updated successfully', 'success');
        },
        error => {
          console.error('Error updating subject:', error);
          if (error.status === 409 && error.error && error.error.message) {
            Swal.fire('Error', error.error.message, 'error');
          } else {
            Swal.fire('Error', 'Error updating subject.', 'error');
          }
        }
      );
    } else {
      this.dataService.addSubject(payload).subscribe(
        () => {
          this.loadSubjects();
          this.toggleForm();
          Swal.fire('Success', 'Subject added successfully', 'success');
        },
        error => {
          console.error('Error adding subject:', error);
          if (error.status === 409 && error.error && error.error.message) {
            Swal.fire('Error', error.error.message, 'error');
          } else {
            Swal.fire('Error', 'Error adding subject. Subject code might already exist.', 'error');
          }
        }
      );
    }
  }

  editSubject(subject: any): void {
    this.subjectForm.patchValue({
      name: subject.name || '',
      code: subject.code || '',
      maxMarks: subject.maxMarks ?? 100
    });
    this.editingId = subject._id || null;
    this.showForm = true;
  }
}
