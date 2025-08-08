import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppComparisonAnalysisComponent } from './app-comparison-analysis.component';

describe('AppComparisonAnalysisComponent', () => {
  let component: AppComparisonAnalysisComponent;
  let fixture: ComponentFixture<AppComparisonAnalysisComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AppComparisonAnalysisComponent]
    });
    fixture = TestBed.createComponent(AppComparisonAnalysisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
