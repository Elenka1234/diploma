import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Observable, Subscription } from 'rxjs';

@Component({
  selector: 'app-applicant',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './applicant.component.html',
  styleUrl: './applicant.component.scss',
})
export class ApplicantComponent implements OnInit, OnDestroy {
  vladik = new Observable((sub) => {
    console.log(':)');

    // sub.error('сообщение об ошибке')
    sub.next('Какие-то данные');

    setTimeout(() => {
      sub.next('hello');
    }, 2000);
  });
  private sub!: Subscription;
  ngOnInit() {
    this.vladik.subscribe(console.log);
    this.vladik.subscribe((value) => console.log('2 next:', value));
    this.vladik.subscribe({
      next: (value) => console.log('3 next:', value),
    });

    this.vladik.subscribe({
      next(value) {
        console.log('4 next:', value);
      },
    });
  }
  ngOnDestroy() {
    this.sub.unsubscribe(); 
  }
}
