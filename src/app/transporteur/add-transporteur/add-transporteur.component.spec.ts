import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddTransporteurComponent } from './add-transporteur.component';

describe('AddTransporteurComponent', () => {
  let component: AddTransporteurComponent;
  let fixture: ComponentFixture<AddTransporteurComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddTransporteurComponent]
    });
    fixture = TestBed.createComponent(AddTransporteurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
