import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Organizers } from '../models/organizers';

@Injectable({
  providedIn: 'root',
})
export class OrganizersServices {
  urlBackend: string = 'http://localhost:8084/api/organizers';
  //service in order to connect HttpClient  
  // methode 1 in order to inject a serivce 
  //constructor(private http: HttpClient) {}
  //methode 2 in order to inject a serivce
  private http=inject(HttpClient);
  getAll(){ 
    //send http request to the http method Get to the backend side
    return this.http.get<Organizers[]>(this.urlBackend);
  }
}
