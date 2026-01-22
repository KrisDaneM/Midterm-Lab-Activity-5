import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { User } from './user.model';

@Injectable({ providedIn: 'root' })
export class Httpclient {

  constructor() {}

  getUsersRemotely(): Observable<User[]> {
    const users: User[] = [
      { id: 1, name: 'Leanne Graham', username: 'Bret', email: 'Sincere@april.biz', website: 'hildegard.org' },
      { id: 2, name: 'Ervin Howell', username: 'Antonette', email: 'Shanna@melissa.tv', website: 'anastasia.net' },
      { id: 3, name: 'Clementine Bauch', username: 'Samantha', email: 'Nathan@yesenia.net', website: 'ramiro.info' },
      { id: 4, name: 'Patricia Lebsack', username: 'Karianne', email: 'Julianne.OConner@kory.org', website: 'kale.biz' },
      { id: 5, name: 'Chelsey Dietrich', username: 'Leopoldo_Corkery', email: 'Lucio_Hettinger@annie.ca', website: 'demarco.info' },
      { id: 6, name: 'Kris Dane Madlambayan', username: 'Kris', email: 'Krisdane1234@gmail.com', website: 'recowebdation.vercel.app' }
    ];

    return of(users.slice(0, 5));
  }
}
