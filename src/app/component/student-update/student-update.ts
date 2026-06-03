import { Component, input, output } from '@angular/core';
import { IStudent } from '../../models/i-student';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-student-update',
  standalone: true,
  imports: [FormsModule, InputTextModule, ButtonModule, CardModule],
  templateUrl: './student-update.html',
  styleUrls: ['./student-update.css'],
})
export class StudentUpdate {
  student = input<IStudent>({ id: 0, name: '', age: 0 });
  studentUpdated = output<IStudent>();
  cancelUpdate = output<void>();

  save(name: string, age: string) {
    if (!this.student()) return;
    const updated: IStudent = { id: this.student().id, name: name.trim(), age: Number(age) };
    this.studentUpdated.emit(updated);
  }

  cancel() {
    this.cancelUpdate.emit();
  }
}
