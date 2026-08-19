import { Injectable, signal } from '@angular/core';
import { Student } from './student.model';

const seedStudents: Student[] = [
  {
    id: 'STU-1042',
    name: 'Maya Chen',
    email: 'maya.chen@northstar.edu',
    phone: '+1 555 014 2381',
    department: 'Computer Science',
    year: 3,
    createdAt: '2026-08-17T09:30:00.000Z'
  },
  {
    id: 'STU-1041',
    name: 'Jon Bell',
    email: 'jon.bell@northstar.edu',
    phone: '+1 555 014 1884',
    department: 'Business',
    year: 2,
    createdAt: '2026-08-15T13:15:00.000Z'
  },
  {
    id: 'STU-1040',
    name: 'Amara Okafor',
    email: 'amara.okafor@northstar.edu',
    phone: '+1 555 014 9274',
    department: 'Design',
    year: 4,
    createdAt: '2026-08-11T08:45:00.000Z'
  },
  {
    id: 'STU-1039',
    name: 'Leo Martins',
    email: 'leo.martins@northstar.edu',
    phone: '+1 555 014 6310',
    department: 'Engineering',
    year: 1,
    createdAt: '2026-08-06T16:20:00.000Z'
  }
];

@Injectable({ providedIn: 'root' })
export class StudentService {
  private readonly storageKey = 'northstar-students';
  readonly students = signal<Student[]>(this.loadStudents());

  add(student: Omit<Student, 'createdAt'>): void {
    this.students.update((students) => [{ ...student, createdAt: new Date().toISOString() }, ...students]);
    this.persist();
  }

  update(student: Student): void {
    this.students.update((students) => students.map((item) => item.id === student.id ? student : item));
    this.persist();
  }

  remove(id: string): void {
    this.students.update((students) => students.filter((student) => student.id !== id));
    this.persist();
  }

  private loadStudents(): Student[] {
    const saved = localStorage.getItem(this.storageKey);
    return saved ? JSON.parse(saved) as Student[] : seedStudents;
  }

  private persist(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.students()));
  }
}
