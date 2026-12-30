import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = 'http://localhost:3000/dev';

  constructor(private http: HttpClient) {}

  private getHeaders() {
    const token = localStorage.getItem('token');

    return {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`
      })
    };
  }

  register(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, data);
  }

  login(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, data);
  }

  addDonation(data: any): Observable<any> {
    return this.http.post(
      `${this.baseUrl}/donation`,
      data,
      this.getHeaders()
    );
  }

  getDonations(): Observable<any> {
    return this.http.get(
      `${this.baseUrl}/donations`,
      this.getHeaders()
    );
  }

  acceptDonation(id: string) {
  return this.http.put(
    `${this.baseUrl}/donations/${id}/accept`,
    {}
  );
}

getAcceptedDonations() {
  return this.http.get<any[]>(
    `${this.baseUrl}/donations/accepted`
  );
}
}