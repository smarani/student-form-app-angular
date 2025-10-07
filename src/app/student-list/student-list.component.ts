import { Component, OnInit } from '@angular/core';
import { Student } from '../student';
import { StudentService } from '../student.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-student-list',
  standalone: false,
  templateUrl: './student-list.component.html',
  styleUrl: './student-list.component.css'
})
export class StudentListComponent implements OnInit {
  constructor(private studentService: StudentService,
    private router: Router) { }

  students! : Student[];

  ngOnInit(): void {
   
    this.getStudents();
  }

  private getStudents(){
    this.studentService.getStudentList().subscribe(data => {
      this.students = data;
    });
  }
  updateStudent(id: number){
    this.router.navigate(['update-student', id ]);
  }
  deleteStudent(id: number){
    this.studentService.deleteStudent(id).subscribe( data => {
      console.log(data);
      this.getStudents();
    }, error => console.log(error));
  }
  studentDetails(id: number){
    this.router.navigate(['student-details', id]);
  }

}
