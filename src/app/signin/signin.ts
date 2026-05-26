import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signin',
  imports: [FormsModule, RouterLink],
  templateUrl: './signin.html',
  styleUrls: ['./signin.css']
})
export class Signin {

  constructor(private auth: AuthService, private router: Router) {}

  submit(form: any) {
    if (form.invalid) return;

    const result = this.auth.signin(form.value.email, form.value.password);

    if (result.success) {

    console.log('done redirecte to /tasks');
      this.router.navigate(['/tasks']);
    } else {
      alert(result.message);
    }
  }
}
