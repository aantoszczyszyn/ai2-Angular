import { Component, OnInit } from '@angular/core';
import { PersonService } from '../../services/person';
import { Person } from '../../models/person';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-list',
  imports: [RouterModule,MatButtonModule,MatCardModule],
  templateUrl: './list.html',
  styleUrls: ['./list.css'],
})
export class ListComponent implements OnInit {
  persons: Person[] = [];
  constructor(private personService: PersonService) {}
  ngOnInit(): void {
    this.persons = this.personService.getAll();
  }
  delete(index: number){
    this.personService.delete(index);
    this.persons = this.personService.getAll();
  }
}
