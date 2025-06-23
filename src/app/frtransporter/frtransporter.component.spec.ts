import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FRTransporterComponent } from './frtransporter.component';

describe('FRTransporterComponent', () => {
  let component: FRTransporterComponent;
  let fixture: ComponentFixture<FRTransporterComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FRTransporterComponent]
    });
    fixture = TestBed.createComponent(FRTransporterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
