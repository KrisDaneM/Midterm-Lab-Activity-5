import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { User } from './user.model';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [CommonModule]
})
export class App implements OnInit {

  httpusers: User[] = [];

  constructor(private httpClient: HttpClient) { }

  ngOnInit(): void {
    this.httpusers = [
      { id: 1, name: 'Leanne Graham', username: 'Bret', email: 'Sincere@april.biz', website: 'hildegard.org' },
      { id: 2, name: 'Ervin Howell', username: 'Antonette', email: 'Shanna@melissa.tv', website: 'anastasia.net' },
      { id: 3, name: 'Clementine Bauch', username: 'Samantha', email: 'Nathan@yesenia.net', website: 'ramiro.info' },
      { id: 4, name: 'Patricia Lebsack', username: 'Karianne', email: 'Julianne.OConner@kory.org', website: 'kale.biz' },
      { id: 5, name: 'Chelsey Dietrich', username: 'Leopoldo_Corkery', email: 'Lucio_Hettinger@annie.ca', website: 'demarco.info' },
      { id: 6, name: 'Mrs. Dennis Schulist', username: 'Samantha', email: 'Karley_Dach@jasper.info', website: 'ola.org' },
      { id: 7, name: 'Kris Dane Madlambayan', username: 'Kris', email: 'Krisdane1234@gmail.com', website: 'recowebdation.vercel.app' }
    ];
  }
}
