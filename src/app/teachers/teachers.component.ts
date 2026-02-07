import { CommonModule, JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  FormControl
} from '@angular/forms';
import { HttpService } from '../service/http.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-teachers',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './teachers.component.html',
  styleUrl: './teachers.component.scss',
})
export class TeachersComponent {
  form!: FormGroup;
  // Subdiv: any[] = [];

  constructor(private fb: FormBuilder, private http: HttpService) {
    this.form = this.fb.group(
      {
        username: ['vlad', [Validators.required, Validators.minLength(3)]],
        email: [
          'vladikrodnoy@example.com',
          [Validators.required, Validators.email],
        ],
        password: ['vlad74', [Validators.required, Validators.minLength(6)]],
        skills: this.fb.array([
          new FormControl('Angular'),
          new FormControl('TypeScript'),
        ]),
      }
      // {
      //   validator: this.passwordMatchValidator,
      // }
    );
  }

  ngOnInit() {
    // this.http.getData().subscribe((user: any) => {
    //   this.Subdiv = user;
    //   console.log('Получены пользователи:', user);
    // });
    const newUser = {
      username: this.form.value.name,
      email: this.form.value.email,
      password: this.form.value.password,
    };
  }
  get skills(): FormArray {
    return this.form.get('skills') as FormArray;
  }

  get username() {
    return this.form.get('username');
  }
  get email() {
    return this.form.get('email');
  }
  get password() {
    return this.form.get('password');
  }

  addSkill() {
    this.skills.push(this.fb.control(''));
    // this.form.reset();
    console.log('Кнопка нажата');
  }

  removeSkill(i: number) {
    this.skills.removeAt(i);
  }

  onSubmit() {
    if (this.form.valid) {
      console.log('=== ДАННЫЕ ПРОФИЛЯ ===');
      console.log('Имя:', this.form.value.username);
      console.log('Email:', this.form.value.email);

      console.log('=== ВЕСЬ МАССИВ НАВЫКОВ ===');
      console.log('Количество навыков:', this.skills.length);
      console.log('Навыки:', this.skills.value);
      console.log('Подробно:');

      this.skills.controls.forEach((skill, index) => {
        console.log(`  ${index + 1}. ${skill.value}`);
      });

      alert('Профиль сохранён! Проверь консоль.');
    }
  }
}
