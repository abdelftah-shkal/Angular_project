import { Component } from '@angular/core';
import { TableModule } from 'primeng/table';
import { IStudent } from '../../models/i-student';
import { InputTextModule } from 'primeng/inputtext';
import { KeyFilterModule } from 'primeng/keyfilter';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { StudentAdd } from '../student-add/student-add';
import { StudentDetails } from '../student-details/student-details';
import { StudentUpdate } from '../student-update/student-update';
@Component({
  selector: 'app-student',
  standalone: true,
  imports: [
    TableModule, 
    InputTextModule, 
    KeyFilterModule, 
    FormsModule, 
    ButtonModule, 
    CardModule,
    StudentAdd,
    StudentDetails,
    StudentUpdate
  ],
  templateUrl: './student.html',
  styleUrls: ['./student.css']
})
export class Student {

  studentdetails: IStudent | null = null;
  studentToUpdate: IStudent | null = null;

  students: IStudent[] = [
    { id: 1, name: 'Alice', age: 20 },
    { id: 2, name: 'Bob', age: 22 },
    { id: 3, name: 'Charlie', age: 21 }
  ];

  get averageAge(): number {
    if (!this.students.length) return 0;
    return Math.round(this.students.reduce((sum, student) => sum + student.age, 0) / this.students.length);
  }

  get highlightedStudent(): IStudent | null {
    return this.students[0] ?? null;
  }

  addStudent(student: IStudent) {
    this.students = [...this.students, student];
  }
  updateStudent(updatedStudent: IStudent) {
    this.students = this.students.map(student =>
      student.id === updatedStudent.id
        ? updatedStudent
        : student
    );
  }



}
