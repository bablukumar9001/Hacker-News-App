import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Story, PaginatedResponse } from '../models/story.model';

export interface StoriesParams {
  page?: number;
  limit?: number;
  search?: string;
}

@Injectable({
  providedIn: 'root',
})
export class HackerNewsService {
  private readonly baseUrl = '/api/stories';

  constructor(private readonly http: HttpClient) {}

  getNewestStories(params: StoriesParams = {}): Observable<PaginatedResponse<Story>> {
    const { page = 1, limit = 25, search = '' } = params;

    let httpParams = new HttpParams()
      .set('page', page.toString())
      .set('limit', limit.toString());

    if (search.trim()) {
      httpParams = httpParams.set('search', search);
    }

    return this.http.get<PaginatedResponse<Story>>(this.baseUrl, { params: httpParams });
  }
}
