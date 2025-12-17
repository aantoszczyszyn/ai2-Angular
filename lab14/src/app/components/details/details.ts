import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PersonService } from '../../services/person';
import { Person } from '../../models/person'
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-details',
  imports: [RouterModule, CommonModule,MatCardModule],
  templateUrl: './details.html',
  styleUrls: ['./details.css'],
})
export class DetailsComponent implements OnInit {
  person?: Person;
  index?: number;
  constructor(
    private route: ActivatedRoute,
    private personService: PersonService
  ) {}
  ngOnInit(): void {
    this.route.params.subscribe(params=> {
      this.index=Number(params['id']);
      this.person=this.personService.getOne(this.index);
    });
  }
}
