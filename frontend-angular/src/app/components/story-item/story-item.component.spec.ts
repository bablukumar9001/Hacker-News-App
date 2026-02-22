import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StoryItemComponent } from './story-item.component';
import { By } from '@angular/platform-browser';
import { Story } from '../../models/story.model';

const mockStory: Story = {
  id: 42,
  title: 'Angular is Awesome',
  url: 'https://angular.io/article',
  by: 'angularfan',
  score: 300,
  time: Math.floor(Date.now() / 1000) - 3600,
  type: 'story',
  descendants: 50,
};

describe('StoryItemComponent', () => {
  let component: StoryItemComponent;
  let fixture: ComponentFixture<StoryItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StoryItemComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StoryItemComponent);
    component = fixture.componentInstance;
    component.story = mockStory;
    component.rank = 5;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display rank', () => {
    const rank = fixture.debugElement.query(By.css('.rank'));
    expect(rank.nativeElement.textContent.trim()).toBe('5');
  });

  it('should display story title', () => {
    const title = fixture.debugElement.query(By.css('.title'));
    expect(title.nativeElement.textContent.trim()).toBe('Angular is Awesome');
  });

  it('should link to story URL when url exists', () => {
    const link = fixture.debugElement.query(By.css('.title'));
    expect(link.nativeElement.href).toBe('https://angular.io/article');
  });

  it('should link to HN comments page when URL is missing', () => {
    component.story = { ...mockStory, url: undefined };
    component.ngOnInit();
    fixture.detectChanges();
    const link = fixture.debugElement.query(By.css('.title'));
    expect(link.nativeElement.href).toContain(`item?id=${mockStory.id}`);
  });

  it('should show domain for stories with url', () => {
    const domain = fixture.debugElement.query(By.css('.domain'));
    expect(domain.nativeElement.textContent).toContain('angular.io');
  });

  it('should show self badge for stories without url', () => {
    component.story = { ...mockStory, url: undefined };
    component.ngOnInit();
    fixture.detectChanges();
    const selfBadge = fixture.debugElement.query(By.css('.self-post'));
    expect(selfBadge).toBeTruthy();
  });

  it('should display score', () => {
    const score = fixture.debugElement.query(By.css('.score'));
    expect(score.nativeElement.textContent).toContain('300');
  });

  it('should display comment count', () => {
    const comments = fixture.debugElement.query(By.css('.comments'));
    expect(comments.nativeElement.textContent).toContain('50');
  });
});
