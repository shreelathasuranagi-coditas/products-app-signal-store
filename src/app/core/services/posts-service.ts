import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Post, PostsResponse, CreatePostDto, UpdatePostDto } from '../models/posts.model';

@Injectable({
  providedIn: 'root'
})
export class PostsService {
  private readonly apiUrl = 'https://dummyjson.com/posts';

  constructor(private http: HttpClient) {}

  getAllPosts(): Observable<PostsResponse> {
    return this.http.get<PostsResponse>(this.apiUrl);
  }

  getPostById(id: number): Observable<Post> {
    return this.http.get<Post>(`${this.apiUrl}/${id}`);
  }

  createPost(post: CreatePostDto): Observable<Post> {
    return this.http.post<Post>(`${this.apiUrl}/add`, post);
  }

  updatePost(id: number, post: UpdatePostDto): Observable<Post> {
    return this.http.put<Post>(`${this.apiUrl}/${id}`, post);
  }

  deletePost(id: number): Observable<Post> {
    return this.http.delete<Post>(`${this.apiUrl}/${id}`);
  }
}