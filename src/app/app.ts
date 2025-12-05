import { Component } from '@angular/core';
import { UserTableComponent } from './components/user-table/user-table';

@Component({
  selector: 'app-root',
  imports: [UserTableComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
