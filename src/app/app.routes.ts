import { Routes } from '@angular/router';
import { Signin } from './signin/signin';
import { Signup } from './signup/signup';
import { Tasklist } from './tasklist/tasklist';
import { Taskdetails } from './taskdetails/taskdetails';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: 'signin', component: Signin },
  { path: 'signup', component: Signup },
  { path: 'tasks', component: Tasklist },
  { path: 'tasks/:id', component: Taskdetails },


  { path: '', redirectTo: 'signin', pathMatch: 'full' }
];
