import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private storageKey = 'users';
  private currentKey = 'currentUser';
  private _user = signal<any | null>(this.loadUser());
  isLoggedIn = computed(() => this._user() !== null); 

  // isLoggedIn() {
  //   return this.user() !== null;
  // }
  
  signup(user: any) {
    const users = this.getUsers();
    // Vérifier si email existe déjà
    if (users.some((u: any) => u.email === user.email)) {
      return { success: false, message: 'Email existe déjà' };
    }
    users.push(user);
    this.saveUsers(users);
    return { success: true };
  }

  private loadUser() {
    const currentUser = localStorage.getItem(this.currentKey);
    return currentUser ? JSON.parse(currentUser) : null;
  }

  // Récupérer tous les utilisateurs
  private getUsers() {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  }

  // Sauvegarder tous les utilisateurs
  private saveUsers(users: any[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(users));
  }

  // ---------------------------------------------
  // SIGNIN
  // ---------------------------------------------
  signin(email: string, password: string) {
    const users = this.getUsers();

    const found = users.find(
      (u: any) => u.email === email && u.password === password
    );

    if (!found) {
      return { success: false, message: 'Email ou mot de passe incorrect' };
    }

    localStorage.setItem(this.currentKey, JSON.stringify(found));
    this._user.set(found);

    console.log('ready to sign in');
    return { success: true };
  }

  getCurrentUser() {
    return JSON.parse(localStorage.getItem(this.currentKey) || 'null');
  }

  
}


