import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Person } from '../models/person';

@Injectable({
  providedIn: 'root'
})
export class PersonService {

    private apiUrl = 'http://localhost:50787/api/persons';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Person[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(res => {
        if (!res._embedded || !res._embedded.persons) {
          return [];
        }
        return (res._embedded.persons as any[]).map(p => {
            const selfLink = p._links?.self?.href;
            let id: number | undefined = undefined;
            if (selfLink) {
                const parts = selfLink.split('/');
                const idString = parts[parts.length - 1];
                id = parseInt(idString, 10);
            }
            return {
                id: id,
                firstName: p.firstName,
                lastName: p.lastName,
                age: p.age,
            } as Person;
        });
      })
    );
  }

  getOne(id: number): Observable<Person> {
    return this.http.get<Person>(`${this.apiUrl}/${id}`);
  }

  add(person: Person): Observable<Person> {
    return this.http.post<Person>(this.apiUrl, person);
  }

  update(person: Person): Observable<Person> {
    return this.http.put<Person>(`${this.apiUrl}/${person.id}`, person);
  }

  patch(id: number, partial: Partial<Person>): Observable<Person> {
    return this.http.patch<Person>(`${this.apiUrl}/${id}`, partial);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
