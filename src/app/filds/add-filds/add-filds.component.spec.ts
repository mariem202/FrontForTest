import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddFildsComponent } from './add-filds.component';

describe('AddFildsComponent', () => {
  let component: AddFildsComponent;
  let fixture: ComponentFixture<AddFildsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddFildsComponent]
    });
    fixture = TestBed.createComponent(AddFildsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
