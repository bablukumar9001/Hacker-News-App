import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SearchBarComponent } from './search-bar.component';
import { By } from '@angular/platform-browser';

describe('SearchBarComponent', () => {
  let component: SearchBarComponent;
  let fixture: ComponentFixture<SearchBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchBarComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the current value', () => {
    component.value = 'angular';
    fixture.detectChanges();
    const input = fixture.debugElement.query(By.css('input')).nativeElement;
    expect(input.value).toBe('angular');
  });

  it('should emit onChange when user types', () => {
    const spy = spyOn(component.onChange, 'emit');
    const input = fixture.debugElement.query(By.css('input')).nativeElement;
    input.value = 'react';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(spy).toHaveBeenCalledWith('react');
  });

  it('should show clear button when value is not empty', () => {
    component.value = 'hello';
    fixture.detectChanges();
    const clearBtn = fixture.debugElement.query(By.css('[aria-label="Clear search"]'));
    expect(clearBtn).toBeTruthy();
  });

  it('should hide clear button when value is empty', () => {
    component.value = '';
    fixture.detectChanges();
    const clearBtn = fixture.debugElement.query(By.css('[aria-label="Clear search"]'));
    expect(clearBtn).toBeNull();
  });

  it('should emit empty string when clear is clicked', () => {
    component.value = 'test';
    fixture.detectChanges();
    const spy = spyOn(component.onChange, 'emit');
    const clearBtn = fixture.debugElement.query(By.css('[aria-label="Clear search"]'));
    clearBtn.nativeElement.click();
    expect(spy).toHaveBeenCalledWith('');
  });
});
