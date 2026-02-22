import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HackerNewsService } from './hacker-news.service';
import { PaginatedResponse, Story } from '../models/story.model';

const mockStory: Story = {
  id: 1,
  title: 'Test Story',
  url: 'https://example.com',
  by: 'testuser',
  score: 100,
  time: 1700000000,
  type: 'story',
  descendants: 5,
};

const mockResponse: PaginatedResponse<Story> = {
  data: [mockStory],
  total: 1,
  page: 1,
  limit: 25,
  totalPages: 1,
};

describe('HackerNewsService', () => {
  let service: HackerNewsService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [HackerNewsService],
    });
    service = TestBed.inject(HackerNewsService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch stories with default params', () => {
    service.getNewestStories().subscribe((result) => {
      expect(result).toEqual(mockResponse);
    });

    const req = httpMock.expectOne((r) => r.url === '/api/stories');
    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('page')).toBe('1');
    expect(req.request.params.get('limit')).toBe('25');
    req.flush(mockResponse);
  });

  it('should include search param when provided', () => {
    service.getNewestStories({ search: 'angular' }).subscribe();

    const req = httpMock.expectOne((r) => r.url === '/api/stories');
    expect(req.request.params.get('search')).toBe('angular');
    req.flush(mockResponse);
  });

  it('should not include empty search param', () => {
    service.getNewestStories({ search: '' }).subscribe();

    const req = httpMock.expectOne((r) => r.url === '/api/stories');
    expect(req.request.params.has('search')).toBeFalse();
    req.flush(mockResponse);
  });

  it('should fetch the correct page', () => {
    service.getNewestStories({ page: 3, limit: 25 }).subscribe();

    const req = httpMock.expectOne((r) => r.url === '/api/stories');
    expect(req.request.params.get('page')).toBe('3');
    req.flush(mockResponse);
  });
});
