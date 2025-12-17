import { Injectable } from '@angular/core';
import { Person } from '../models/person';

@Injectable({
  providedIn: 'root',
})
export class PersonService {
  private storageKey = 'persons';

  private load(): Person[]{
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }
  private save(data: Person[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(data));
  }
  getAll(): Person[]{
    return this.load();
  }
  getOne(index: number): Person | undefined{
    return this.load()[index];
  }
  delete(index: number): void{
    const people = this.load();
    people.splice(index,1);
    this.save(people);
  }
  add(person: Person): void{
    const people = this.load();
    people.push(person);
    this.save(people);
  }
}
