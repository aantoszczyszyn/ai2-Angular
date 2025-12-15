import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PersonService } from './services/person.service';
import { Person } from './models/person';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  title = 'Lab13 - osoby z backendu Spring';

  persons: Person[] = [];

  newPerson: Person = {
    firstName: '',
    lastName: '',
    age: undefined
  };

  editingPerson: Person | null = null;

  loading = false;
  errorMessage = '';

  constructor(private personService: PersonService) {}

  ngOnInit(): void {
    this.loadPersons();
  }

  loadPersons(): void {
    this.loading = true;
    this.errorMessage = '';

    this.personService.getAll().subscribe({
      next: data => {
        this.persons = data;
        this.loading = false;
      },
      error: err => {
        console.error(err);
        this.errorMessage = 'Nie udało się pobrać listy osób';
        this.loading = false;
      }
    });
  }

  saveNewPerson(): void {
    if (!this.newPerson.firstName || !this.newPerson.lastName) {
      this.errorMessage = 'Imię i nazwisko są wymagane';
      return;
    }

    this.errorMessage = '';

    this.personService.add(this.newPerson).subscribe({
      next: () => {
        this.newPerson = { firstName: '', lastName: '', age: undefined };
        this.loadPersons();
      },
      error: err => {
        console.error(err);
        this.errorMessage = 'Nie udało się dodać osoby';
      }
    });
  }

  startEdit(person: Person) {
     this.errorMessage = ''; // <--- DODAJ TĄ LINIĘ
    if (!person || person.id == null) {
      console.error('startEdit: brak osoby lub ID', person);
        return;
    }
    this.editingPerson = { ...person };
  }

  cancelEdit(): void {
    this.editingPerson = null;
  }

  saveEdit(): void {
    if (!this.editingPerson) {
        console.error('Błąd wewnętrzny: próba zapisu, gdy editingPerson jest null.');
        return; 
    }
    this.errorMessage = ''; 
    this.personService.update(this.editingPerson).subscribe({
      next: () => {
        this.editingPerson = null;
        this.errorMessage = '';
        this.loadPersons();
      },
      error: err => {
        console.error(err);
        this.errorMessage = 'Nie udało się zapisać zmian';
      }
    });
  }

  patchAge(id: number, newAge: number) {
    this.personService.patch(id, { age: newAge }).subscribe({
      next: () => this.loadPersons(),
      error: err => {
        console.error(err);
        this.errorMessage = 'Nie udalo sie wykonac PATCH';
      }
    });
  }

  deletePerson(id: number | undefined) {
    if (id == null) return;
    if (!confirm('Na pewno usunąć?')) return;

    this.personService.delete(id).subscribe({
      next: () => this.loadPersons(),
      error: err => {
        console.error(err);
        this.errorMessage = 'Nie udało się usunąć';
      }
    });
  }

}
