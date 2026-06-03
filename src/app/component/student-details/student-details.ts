import { Component, input } from '@angular/core';
import { IStudent } from '../../models/i-student';

@Component({
  selector: 'app-student-details',
  standalone: true,
  templateUrl: './student-details.html',
  styleUrls: ['./student-details.css'],
})
export class StudentDetails {
  student = input<IStudent | null>(null);
}
