import { CommonModule } from '@angular/common';
import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
  import { FormBuilder, Validators, FormControl, FormArray, AsyncValidatorFn, AbstractControl, ValidationErrors, ValidatorFn, FormGroup, ReactiveFormsModule } from '@angular/forms';
  import { Observable, of, map, catchError } from 'rxjs';
  
@Component({
  selector: 'app-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.scss'
})
export class FormComponent {
  form: FormGroup;
  @Input() isOpen = false;
  @Output() closeForm = new EventEmitter<void>();
 
    currentNumber = 0;
  
    submitted = false;
    constructor(private fb: FormBuilder) { 
  
    this.form = this.fb.group({
      username: ['', [
        Validators.required,
        Validators.minLength(3)
      ]],
      surname: ['', [
        Validators.required,
      ]],
      email: ['end@gmail.com', Validators.required],
      position: [''],
      interesting: [''],
      contacts: ['', Validators.required],
      consulting: [false],
      volunteering: [false],
      technicalHelp: [false],
      infoSupport: [false],
      skills: this.fb.array([
        new FormControl('typescript'),
        new FormControl('angular')
      ])
    })
    }
    get skills(): FormArray {
      return this.form.get('skills') as FormArray;
    }
  
    // get username() {
    //   return this.form.get('username')
    // }
    // get surname() {
    //   return this.form.get('surname')
    // }
    // get email() {
    //   return this.form.get('email')
    // }
    // get position() {
    //   return this.form.get('position')
    // }
    // get interesting() {
    //   return this.form.get('interesting')
    // }
    // get contacts() {
    //   return this.form.get('contacts')
    // }
    // get consulting() {
    //   return this.form.get('consulting')
    // }
    // get volunteering() {
    //   return this.form.get('volunteering')
    // }
    // get technicalHelp() {
    //   return this.form.get('technicalHelp')
    // }
    // get infoSupport() {
    //   return this.form.get('infoSupport')
    // }
  
    addSkill() {
      this.skills.push(this.fb.control(''));
    }
  
    delSkill(i: number) {
      this.skills.removeAt(i)
    }
    
    @HostListener('document:keydown.escape', ['$event'])
    handleEscape(event: Event) {
      this.close();
    }
  
    close() {
      this.closeForm.emit();
    }  

    onSubmit() {
      this.submitted = true;
      if (this.form.invalid) {
        console.log('Форма отправлена:', this.form.value);
        return;
      }
      this.close();
      // console.log(this.form.value.username)
      // console.log(this.form.value.surname)
      // console.log(this.form.value.email)
      // console.log(this.form.value.position)
      // console.log(this.form.value.interesting)
      // console.log(this.form.value.contacts)
      // console.log(this.form.value.consulting)
      // console.log(this.form.value.volunteering)
      // console.log(this.form.value.technicalHelp)
      // console.log(this.form.value.infoSupport)
      // console.log(this.skills.value)
    }
  }
