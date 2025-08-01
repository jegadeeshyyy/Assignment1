import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { UserService } from './services/userService';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  providers: [UserService],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  users: any[] = [];

  constructor(private userService: UserService) {
    this.userService.getUsers().subscribe(
      (users: any[]) => {
        this.users = users;
      },
      (error: any) => {
        console.error('Error fetching users:', error);
      }
    );
  }
}
