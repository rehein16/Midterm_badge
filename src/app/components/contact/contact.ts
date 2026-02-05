import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  // Model for template-driven form
  contactData = {
    name: '',
    email: '',
    message: ''
  };

  onSubmit() {
    alert('Form submitted locally!');
  }
}
