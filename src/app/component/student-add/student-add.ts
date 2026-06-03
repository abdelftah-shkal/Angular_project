import { Component, output } from '@angular/core';
import { IStudent } from '../../models/i-student';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { KeyFilterModule } from 'primeng/keyfilter';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-student-add',
  standalone: true,
  imports: [
    TableModule,
    InputTextModule,
    KeyFilterModule,
    FormsModule,
    ButtonModule,
    CardModule,
  ],
  templateUrl: './student-add.html',
  styleUrls: ['./student-add.css'],
})
export class StudentAdd {
  newStudent: IStudent = { id: 0, name: '', age: 0 };
  studentAdded = output<IStudent>();
  addStudent() {
    if (this.newStudent.id && this.newStudent.name && this.newStudent.age) {
      this.studentAdded.emit(this.newStudent);
      this.newStudent = { id: 0, name: '', age: 0 };
    }
  }
}
