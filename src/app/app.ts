import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { Student } from './student.model';
import { StudentService } from './student.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, ReactiveFormsModule, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private readonly formBuilder = inject(FormBuilder);
  private readonly studentService = inject(StudentService);
  private readonly router = inject(Router);

  readonly students = this.studentService.students;
  readonly searchTerm = signal('');
  readonly departmentFilter = signal('All departments');
  readonly yearFilter = signal('All years');
  readonly selectedStudent = signal<Student | null>(null);
  readonly isFormOpen = signal(false);
  readonly isEditing = signal(false);
  readonly showDetails = signal(false);
  readonly showDeleteConfirm = signal(false);
  readonly departments = ['Computer Science', 'Engineering', 'Business', 'Design', 'Arts'];
  readonly years = [1, 2, 3, 4];
  readonly currentPage = signal('overview');

  constructor() {
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((event) => {
      this.currentPage.set((event as NavigationEnd).urlAfterRedirects.split('/')[1] || 'overview');
    });
  }

  readonly studentForm = this.formBuilder.nonNullable.group({
    id: ['', [Validators.required, Validators.pattern(/^STU-\d{4}$/)]],
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.minLength(7)]],
    department: ['', Validators.required],
    year: [1, Validators.required]
  });

  readonly filteredStudents = computed(() => {
    const search = this.searchTerm().toLowerCase().trim();
    return this.students().filter((student) => {
      const matchesSearch = !search || student.name.toLowerCase().includes(search) || student.id.toLowerCase().includes(search);
      const matchesDepartment = this.departmentFilter() === 'All departments' || student.department === this.departmentFilter();
      const matchesYear = this.yearFilter() === 'All years' || student.year === Number(this.yearFilter());
      return matchesSearch && matchesDepartment && matchesYear;
    });
  });

  readonly recentStudents = computed(() => this.students().slice(0, 3));
  readonly departmentCount = computed(() => new Set(this.students().map((student) => student.department)).size);

  openAddForm(): void {
    this.studentForm.reset({ id: '', name: '', email: '', phone: '', department: '', year: 1 });
    this.isEditing.set(false);
    this.isFormOpen.set(true);
  }

  openEditForm(student: Student): void {
    this.studentForm.patchValue(student);
    this.selectedStudent.set(student);
    this.isEditing.set(true);
    this.isFormOpen.set(true);
  }

  submitForm(): void {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }
    const value = this.studentForm.getRawValue();
    const student = { ...value, year: Number(value.year) };
    if (this.isEditing()) {
      this.studentService.update({ ...this.selectedStudent()!, ...student });
    } else {
      this.studentService.add(student);
    }
    this.closeForm();
  }

  viewDetails(student: Student): void {
    this.selectedStudent.set(student);
    this.showDetails.set(true);
  }

  requestDelete(student: Student): void {
    this.selectedStudent.set(student);
    this.showDeleteConfirm.set(true);
  }

  confirmDelete(): void {
    const student = this.selectedStudent();
    if (student) this.studentService.remove(student.id);
    this.showDeleteConfirm.set(false);
    this.selectedStudent.set(null);
  }

  closeForm(): void {
    this.isFormOpen.set(false);
    this.studentForm.reset({ id: '', name: '', email: '', phone: '', department: '', year: 1 });
  }

  clearFilters(): void {
    this.searchTerm.set('');
    this.departmentFilter.set('All departments');
    this.yearFilter.set('All years');
  }

  formatDate(date: string): string {
    return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(date));
  }
}
