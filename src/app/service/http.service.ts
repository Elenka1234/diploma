import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class HttpService {
  constructor(private http: HttpClient) { 
  }

    // getData(): Observable<number>{
    //   return this.http.get<number>('assets/date.json');
    // } 
    // getDataById(id: number): Observable<any> {
    //   return this.http.get<any>(`assets/date.json?id=${id}`);
    // }
}
