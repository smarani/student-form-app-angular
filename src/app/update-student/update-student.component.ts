import { Component, OnInit } from '@angular/core';
import { Student } from '../student';
import { StudentService } from '../student.service';
import { ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-update-student',
  standalone: false,
  templateUrl: './update-student.component.html',
  styleUrl: './update-student.component.css'
})
export class UpdateStudentComponent implements OnInit {

  id!:number;
  student:Student = new Student();
  constructor(private studentService: StudentService,
    private route: ActivatedRoute,
  private router: Router) { }

  ngOnInit(): void {
    this.id= this.route.snapshot.params['id'];  

    this.studentService.getStudentById(this.id).subscribe(data => {
      this.student = data;
    }, error => console.log(error)) ;
  }
   goToStudentList(){
    this.router.navigate(['/students']);
  }

  onSubmit(){
    this.studentService.updateStudent(this.id, this.student).subscribe( data =>{
      this.goToStudentList();
      console.log(data);
    }, error => console.log(error));
  
  }

  

}