import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  // Student APIs
  getStudents(): Observable<any> {
    return this.http.get(`${this.apiUrl}/student`);
  }

  getStudent(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/students/${id}`);
  }

  addStudent(student: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/student/createStudents`, student);
  }

  updateStudent(id: string, student: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/student/updateStudents/${id}`, student);
  }

  deleteStudent(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/student/deleteStudents/${id}`);
  }

  // Subject APIs
  getSubjects(): Observable<any> {
    return this.http.get(`${this.apiUrl}/subject/subjects`);
  }

  updateSubject(id: string, subject: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/subject/subjects/${id}`, subject);
  }

  addSubject(subject: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/subject/createSubjects`, subject);
  }

  // Marks APIs
  getMarks(): Observable<any> {
    return this.http.get(`${this.apiUrl}/marks`);
  }

  getMarksByStudent(studentId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/marks/student/${studentId}`);
  }

  addMarks(marks: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/marks/addMarks`, marks);
  }

  updateMarks(id: string, marks: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/marks/update/${id}`, marks);
  }

  deleteMarks(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/marks/delete/${id}`);
  }

  // Reports APIs
  getStudentReport(studentId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/student/reports/${studentId}`);
  }

  getAllReports(): Observable<any> {
    return this.http.get(`${this.apiUrl}/student/reports/all`);
  }
}
