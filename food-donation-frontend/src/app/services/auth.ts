import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  apiUrl = 'http://localhost:3000/dev';

  constructor(private http: HttpClient) {}

  register(data:any){
    return this.http.post(`${this.apiUrl}/register`, data);
  }

  login(data:any){
    return this.http.post(`${this.apiUrl}/login`, data);
  }
}