import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {EmployeeModule} from '../pages/employees/employee.module';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private apiUrl = 'http://localhost:8080/employee'

  constructor(private http: HttpClient) {
  }

  public getAllEmployees(): Observable<EmployeeModule[]> {
    return this.http.get<EmployeeModule[]>(this.apiUrl);
  }

  public addNewEmployee(employee: EmployeeModule): Observable<EmployeeModule> {
    return this.http.post<EmployeeModule>(this.apiUrl, employee)
  }

  public getEmployeeById(id: number): Observable<EmployeeModule> {
    return this.http.get<EmployeeModule>(`${this.apiUrl}/${id}`)
  }

  public updateEmployee(id: number, employee: EmployeeModule): Observable<EmployeeModule> {
    return this.http.put<EmployeeModule>(`${this.apiUrl}/${id}`, employee)
  }

  public deleteEmployeeById(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
  }


}
