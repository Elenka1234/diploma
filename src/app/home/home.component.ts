import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormComponent } from "../form/form.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, FormComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  isModalOpen = false;

  openModal() {
    this.isModalOpen = true;
  }
  
  closeModal() {
    this.isModalOpen = false;
    document.body.style.overflow = '';
  }
}
