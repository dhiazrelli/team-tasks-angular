import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signup',
  imports: [FormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class Signup {

  constructor(private auth: AuthService, private router: Router) {}

  submit(form: any) {
    if (form.invalid) return;

    const result = this.auth.signup(form.value);

    if (result.success) {
      this.router.navigate(['/signin']);
    } else {
      alert(result.message);
    }
  }
}
