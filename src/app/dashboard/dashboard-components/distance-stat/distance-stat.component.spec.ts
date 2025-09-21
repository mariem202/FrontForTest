import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DistanceStatComponent } from './distance-stat.component';

describe('DistanceStatComponent', () => {
  let component: DistanceStatComponent;
  let fixture: ComponentFixture<DistanceStatComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DistanceStatComponent]
    });
    fixture = TestBed.createComponent(DistanceStatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
