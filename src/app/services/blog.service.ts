import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';

export interface BlogRequestDTO {
  blogName: string;
  category: string;
  article: string;
  authorName: string;
}

export interface BlogResponseDTO {
  blogId?: string;
  blogName: string;
  category: string;
  article: string;
  authorName: string;
  authorEmail?: string;
  createdAt?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp?: string;
}

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) { }

  private getHeaders(): { headers?: HttpHeaders } {
    const token = this.authService.getToken();
    const user = this.authService.currentUserValue;
    let headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    if (token && user) {
      headers = headers.set('Authorization', `Bearer ${token}`);
      headers = headers.set('X-User-Id', user.userId || '');
      headers = headers.set('X-User-Email', user.email || '');
    }
    return { headers };
  }

  addBlog(blogData: BlogRequestDTO): Observable<ApiResponse<BlogResponseDTO>> {
    const encodedBlogName = encodeURIComponent(blogData.blogName);
    const url = `${environment.apiGateway}${environment.endpoints.addBlog}/${encodedBlogName}`;
    return this.http.post<ApiResponse<BlogResponseDTO>>(url, blogData, this.getHeaders());
  }

  deleteBlog(blogName: string): Observable<ApiResponse<void>> {
    const encoded = encodeURIComponent(blogName);
    const url = `${environment.apiGateway}${environment.endpoints.deleteBlog}/${encoded}`;
    return this.http.delete<ApiResponse<void>>(url, this.getHeaders());
  }

  getUserBlogs(): Observable<ApiResponse<BlogResponseDTO[]>> {
    const url = `${environment.apiGateway}${environment.endpoints.getUserBlogs}`;
    return this.http.get<ApiResponse<BlogResponseDTO[]>>(url, this.getHeaders());
  }

  getBlogsByCategory(category: string): Observable<ApiResponse<BlogResponseDTO[]>> {
    const encoded = encodeURIComponent(category);
    const url = `${environment.apiGateway}${environment.endpoints.getBlogsByCategory}/${encoded}`;
    return this.http.get<ApiResponse<BlogResponseDTO[]>>(url);
  }

  getBlogsByDateRange(category: string, fromDate: string, toDate: string): Observable<ApiResponse<BlogResponseDTO[]>> {
    const encoded = encodeURIComponent(category);
    const url = `${environment.apiGateway}${environment.endpoints.getBlogsByDateRange}/${encoded}/${fromDate}/${toDate}`;
    return this.http.get<ApiResponse<BlogResponseDTO[]>>(url);
  }
}
