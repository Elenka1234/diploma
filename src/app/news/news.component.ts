import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subject, debounceTime, distinctUntilChanged, filter, switchMap, Subscription, fromEvent, map, tap } from 'rxjs';
import { DataService } from '../service/data.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [RouterLink, FormsModule, AsyncPipe, ReactiveFormsModule],
  templateUrl: './news.component.html',
  styleUrl: './news.component.scss'
})
export class NewsComponent {
  
  private dataService = inject(DataService);
  
    favorites$ = this.dataService.favorites$;
    count$ = this.dataService.count$;
    loading$ = this.dataService.loading$

  // constructor(private dataService: DataService) { }

  addRandom() {
    this.dataService.toggle(Math.floor(Math.random() * 100));
  }

  clearAll(){
    this.dataService.clearAll()
  }
  
  searchControl = new FormControl('');
  private destroy$ = new Subject<void>();


  // ngOnInit() {

  //   this.searchControl.valueChanges.pipe(
  //     debounceTime(500),
  //     distinctUntilChanged(),
  //     filter(value => value !== null && value.length > 2),
  //     switchMap(val => this.dataService.getProducts(val)),
  //   ).subscribe(value => {
  //     console.log('Ищем:', value);
  //   });
  // }

  // @ViewChild('myInput') inputRef!: ElementRef;
  // private subscription!: Subscription;

  // ngAfterViewInit() {
  //   const inputEl = this.inputRef.nativeElement;

  //   const quest$ = fromEvent<Event>(inputEl, 'input');

  //   this.subscription = quest$.pipe(
  //     map(event => (event.target as HTMLInputElement).value),
  //     debounceTime(500),
  //     distinctUntilChanged(),
  //     tap(value => console.log('', value))
  //   ).subscribe();
  // }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
