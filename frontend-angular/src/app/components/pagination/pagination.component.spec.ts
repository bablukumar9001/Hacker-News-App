import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaginationComponent } from './pagination.component';
import { By } from '@angular/platform-browser';

describe('PaginationComponent', () => {
  let component: PaginationComponent;
  let fixture: ComponentFixture<PaginationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginationComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PaginationComponent);
    component = fixture.componentInstance;
    component.currentPage = 1;
    component.totalPages = 5;
    component.total = 100;
    component.limit = 25;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display story count info', () => {
    const info = fixture.debugElement.query(By.css('.info'));
    expect(info.nativeElement.textContent).toContain('Showing 1–25 of 100 stories');
  });

  it('should disable prev button on first page', () => {
    const prevBtn = fixture.debugElement.query(By.css('[aria-label="Previous page"]'));
    expect(prevBtn.nativeElement.disabled).toBeTrue();
  });

  it('should disable next button on last page', () => {
    component.currentPage = 5;
    fixture.detectChanges();
    const nextBtn = fixture.debugElement.query(By.css('[aria-label="Next page"]'));
    expect(nextBtn.nativeElement.disabled).toBeTrue();
  });

  it('should emit page change when next is clicked', () => {
    const spy = spyOn(component.onPageChange, 'emit');
    fixture.debugElement.query(By.css('[aria-label="Next page"]')).nativeElement.click();
    expect(spy).toHaveBeenCalledWith(2);
  });

  it('should not render when totalPages is 1', () => {
    component.totalPages = 1;
    fixture.detectChanges();
    const nav = fixture.debugElement.query(By.css('nav'));
    expect(nav).toBeNull();
  });
});
