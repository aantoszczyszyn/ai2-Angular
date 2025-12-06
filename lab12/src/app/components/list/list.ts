import { Component, OnInit } from '@angular/core';
import { PersonService } from '../../services/person';
import { Person } from '../../models/person';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-list',
  imports: [RouterModule],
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
