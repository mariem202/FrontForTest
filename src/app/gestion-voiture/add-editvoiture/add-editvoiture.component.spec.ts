import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditvoitureComponent } from './add-editvoiture.component';

describe('AddEditvoitureComponent', () => {
  let component: AddEditvoitureComponent;
  let fixture: ComponentFixture<AddEditvoitureComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddEditvoitureComponent]
    });
    fixture = TestBed.createComponent(AddEditvoitureComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
