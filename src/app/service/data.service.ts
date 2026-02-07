import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  BehaviorSubject,
  map,
  finalize,
  Observable,
  of,
  delay,
  take,
  filter,
  toArray,
} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  constructor(private http: HttpClient) {}
  private nameSource = new BehaviorSubject<number[]>([]);
  bild$ = this.nameSource.asObservable();
  check$ = this.bild$.pipe(map((id) => id.length));

  private idsSource = new BehaviorSubject<number[]>([]);

  favorites$ = this.idsSource.asObservable();

  count$ = this.favorites$.pipe(map((ids) => ids.length));

  toggle(id: number) {
    const current = this.idsSource.value;
    const updated = current.includes(id)
      ? current.filter((i) => i !== id)
      : [...current, id];

    this.idsSource.next(updated);
  }
  //компонент, где есть список и кнопка «Очистить»,
  private loadingSource = new BehaviorSubject<boolean>(false);
  loading$ = this.loadingSource.asObservable();

  clearAll() {
    this.loadingSource.next(true);

    of(null)
      .pipe(
        delay(1000),
        finalize(() => {
          this.loadingSource.next(false);
        }),
        take(1)
      )
      .subscribe({
        next: () => {
          this.idsSource.next([]);
        },
        error: (err) => {},
      });
  }

  count() {
    of(1, 2, 3, 4, 5)
      .pipe(
        filter((num) => num % 2 == 0),
        map((num) => num ** 10),
        toArray(),
        map((arr) => `Результат: ${arr.join(', ')}`)
      )
      .subscribe((result) => console.log(result));
  }
  // products = [
  //   { id: 1, name: 'Ноутбук', price: 45000 },
  //   { id: 2, name: 'Смартфон', price: 25000 },
  //   { id: 3, name: 'Наушники', price: 5000 }
  // ];
  // // dataService: DataService = inject(DataService)

  // getProducts(val: any) {
  //   return this.products
  // }

  // private takenUsernames = ['admin', 'user', 'test', 'john', 'alex'];

  // isUsernameTaken(username: string): Observable<boolean> {
  //   const normalizedUsername = username.toLowerCase().trim();

  //   const isTakenInMock = this.takenUsernames.includes(normalizedUsername);
  //   return of(isTakenInMock).pipe(
  //     delay(500)
  //   );
  // }
}
