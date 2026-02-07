# Diploma

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 18.2.5.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.


1. Откуда данные? ИСТОЧНИК ДАННЫХ (откуда поток берется?)
Это запрос к серверу? → http.get (Observable).
Это поле ввода? → valueChanges (Observable).
Мне нужно передать сигнал между компонентами? → Subject в сервисе.
Мне нужно хранить значение и раздавать его всем? → BehaviorSubject.
Мне нужно превратить обычный массив в поток? → of.

  - new Subject() для ручного управления
  - fromEvent(input, 'input') для событий
  - http.get,
  - of(1,2,3) для статических данных
  - from(fetch(...)) для промисов

  2. ЦЕПОЧКА ОБРАБОТКИ (Что с ними сделать по пути? ?)
  - .pipe( ... ) здесь цепочка операторов
  - .map(value => transform(value)) - преобразование
  - .filter(value => condition(value)) - фильтрация
  - .debounceTime(300) - убрать лишние события
  - .switchMap(value => новый_поток) - для запросов (отменяет предыдущий!)
  - .catchError(err => обработать_ошибку) - обработка ошибок

  3. ПОДПИСКА И РЕАКЦИЯ (что сделать с результатом?)
  - .subscribe({
       next: value => { console.log(value); обновить_интерфейс(value) },
       error: err => console.error(err),
       complete: () => console.log('Поток завершен')
    });
  - Либо | async в шаблоне

    tap — Вставляйте его в цепочку pipe, чтобы заглянуть внутрь потока, не меняя его.
  .pipe(
    tap(value => console.log('До фильтра:', value)),
    filter(x => x > 2),
    tap(value => console.log('После фильтра:', value)),
  )



  map: Превратить event в event.target.value.
filter: Пропустить только если в строке больше 3 символов.
debounceTime: Подождать 300мс (чтобы не спамить запросами).
distinctUntilChanged: Не делать ничего, если текст не изменился.
switchMap: Самый важный. Остановить старый запрос и начать новый (идеально для поиска).